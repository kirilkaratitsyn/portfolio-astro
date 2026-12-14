// The shop scan behind /de/shopify-umzug: GET /api/umzug-scan?domain=shop.de answers with a stream of server-sent
// events while it reads the shop's public pages: the platform (from the homepage HTML, headers and cookies), the
// languages (hreflang), and products, categories, pages and all URLs (robots.txt -> sitemaps). Nothing is stored.
//
// Safety: only public http(s) hosts on ports 80/443, no IP literals. Every connection resolves the name itself and
// refuses private, loopback, link-local, metadata and other special addresses (custom `lookup`, so the address that
// was checked is the one connected to; this runs again on every redirect hop). Size caps on every body, also after
// gunzip; one request at most 8 s, the whole scan at most 28 s; a few scans per IP and a few at a time per instance.
// Served by server.mjs (Railway) and by the Vercel function api/umzug-scan.js (previews of dev); both go through
// runScan, so the limits are the same. `?format=json` returns all events at once, for clients that cannot stream.
import http from 'node:http';
import https from 'node:https';
import dns from 'node:dns';
import net from 'node:net';
import zlib from 'node:zlib';

// A plain browser-like agent; a branded one (with the site address) is a question for the live launch.
const UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36';
const LIMIT = {
  total: 28_000,
  request: 8_000,
  redirects: 5,
  homepage: 3 * 1024 * 1024,
  robots: 256 * 1024,
  sitemap: 12 * 1024 * 1024, // after gunzip; the sitemap protocol allows 50 MB, a shop of this size gets "mindestens"
  sitemaps: 30,
  keys: 300_000, // distinct URLs kept in memory; past that the count says "mindestens"
  parallel: 4,
};
const RATE = { max: 8, window: 10 * 60 * 1000 };
const MAX_RUNNING = 6;

// ---------------------------------------------------------------------------------------------------- addresses

const blocked = new net.BlockList();
for (const [prefix, bits] of [
  ['0.0.0.0', 8], ['10.0.0.0', 8], ['100.64.0.0', 10], ['127.0.0.0', 8], ['169.254.0.0', 16], ['172.16.0.0', 12],
  ['192.0.0.0', 24], ['192.0.2.0', 24], ['192.88.99.0', 24], ['192.168.0.0', 16], ['198.18.0.0', 15],
  ['198.51.100.0', 24], ['203.0.113.0', 24], ['224.0.0.0', 4], ['240.0.0.0', 4],
]) blocked.addSubnet(prefix, bits, 'ipv4');
for (const [prefix, bits] of [
  ['::', 128], ['::1', 128], ['64:ff9b::', 96], ['64:ff9b:1::', 48], ['100::', 64],
  ['2001::', 32], ['2001:db8::', 32], ['2002::', 16], ['fc00::', 7], ['fe80::', 10], ['fec0::', 10], ['ff00::', 8],
]) blocked.addSubnet(prefix, bits, 'ipv6');

export function isPublicAddress(address) {
  const family = net.isIP(address);
  if (!family) return false;
  return !blocked.check(address, family === 4 ? 'ipv4' : 'ipv6');
}

/** dns.lookup that refuses a name if any of its addresses is not public. Handles both callback shapes. */
function safeLookup(hostname, options, callback) {
  if (typeof options === 'function') [callback, options] = [options, {}];
  dns.lookup(hostname, { all: true, verbatim: true, family: options.family || 0 }, (error, addresses) => {
    if (error) return callback(error);
    if (!addresses.length || addresses.some((a) => !isPublicAddress(a.address))) {
      const refused = Object.assign(new Error(`refused address for ${hostname}`), { code: 'EBLOCKED' });
      return callback(refused);
    }
    if (options.all) return callback(null, addresses);
    callback(null, addresses[0].address, addresses[0].family);
  });
}

/** "https://www.Shop.de/x" or "shop.de" -> "www.shop.de", or '' if it is not a public-looking host name. */
export function normalizeDomain(input) {
  let value = String(input || '').trim().toLowerCase();
  if (!value || value.length > 253) return '';
  if (!/^[a-z][a-z0-9+.-]*:\/\//.test(value)) value = `https://${value}`;
  let host;
  try {
    const url = new URL(value);
    if (url.protocol !== 'http:' && url.protocol !== 'https:') return '';
    if (url.username || url.password) return '';
    if (url.port && url.port !== '80' && url.port !== '443') return '';
    host = url.hostname.replace(/\.$/, ''); // IDN comes back as punycode
  } catch {
    return '';
  }
  if (net.isIP(host.replace(/^\[|\]$/g, ''))) return '';
  if (!/^(?=.{4,253}$)([a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+(?:[a-z]{2,63}|xn--[a-z0-9-]{2,59})$/.test(host)) return '';
  if (/\.(local|localhost|internal|lan|home|corp|intranet|test|invalid|example|onion)$/.test(host)) return '';
  return host;
}

function checkUrl(raw) {
  const url = new URL(raw);
  if (url.protocol !== 'http:' && url.protocol !== 'https:') throw new Error('protocol');
  if (url.username || url.password) throw new Error('credentials');
  if (url.port && url.port !== '80' && url.port !== '443') throw new Error('port');
  if (!normalizeDomain(url.hostname)) throw new Error('host');
  return url;
}

// ---------------------------------------------------------------------------------------------------- fetching

/** One GET without following redirects; the body is capped at `max` bytes after decompression. */
function getOnce(url, { max, signal }) {
  return new Promise((resolve, reject) => {
    const client = url.protocol === 'https:' ? https : http;
    const timeout = AbortSignal.timeout(LIMIT.request);
    const both = AbortSignal.any([signal, timeout]);
    const request = client.request(
      url,
      {
        method: 'GET',
        lookup: safeLookup,
        signal: both,
        agent: false,
        headers: {
          'user-agent': UA,
          accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,text/plain;q=0.8,*/*;q=0.5',
          'accept-language': 'de-DE,de;q=0.9,en;q=0.5',
          'accept-encoding': 'gzip, deflate, br',
        },
      },
      (response) => {
        const status = response.statusCode || 0;
        if (status >= 300 && status < 400 && response.headers.location) {
          response.resume();
          return resolve({ status, headers: response.headers, location: response.headers.location });
        }
        const encoding = String(response.headers['content-encoding'] || '').toLowerCase();
        let stream = response;
        if (encoding === 'gzip' || encoding === 'x-gzip') stream = response.pipe(zlib.createGunzip());
        else if (encoding === 'deflate') stream = response.pipe(zlib.createInflate());
        else if (encoding === 'br') stream = response.pipe(zlib.createBrotliDecompress());
        collect(stream, max)
          .then(({ buffer, truncated }) => {
            response.destroy();
            resolve({ status, headers: response.headers, buffer, truncated });
          })
          .catch(reject);
      },
    );
    request.on('error', reject);
    request.end();
  });
}

/** Reads a stream up to `max` bytes; more than that is cut off (truncated), not an error. */
function collect(stream, max) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let size = 0;
    let done = false;
    const finish = (truncated) => {
      if (done) return;
      done = true;
      resolve({ buffer: Buffer.concat(chunks), truncated });
    };
    stream.on('data', (chunk) => {
      if (done) return;
      if (size + chunk.length > max) {
        chunks.push(chunk.subarray(0, max - size));
        size = max;
        stream.destroy();
        return finish(true);
      }
      chunks.push(chunk);
      size += chunk.length;
    });
    stream.on('end', () => finish(false));
    stream.on('close', () => finish(size >= max));
    stream.on('error', (error) => (done ? undefined : ((done = true), reject(error))));
  });
}

/** GET with redirects followed by hand (each hop checked again). A .gz body is unpacked with the same cap. */
async function get(raw, { max, signal }) {
  let url = checkUrl(raw);
  for (let hop = 0; hop <= LIMIT.redirects; hop++) {
    const result = await getOnce(url, { max, signal });
    if (result.location) {
      url = checkUrl(new URL(result.location, url).toString());
      continue;
    }
    let { buffer, truncated } = result;
    if (buffer[0] === 0x1f && buffer[1] === 0x8b) {
      ({ buffer, truncated } = await gunzipCapped(buffer, max));
    }
    return { status: result.status, headers: result.headers, url: url.toString(), text: buffer.toString('utf8'), truncated };
  }
  throw new Error('too many redirects');
}

function gunzipCapped(buffer, max) {
  const stream = zlib.createGunzip();
  const result = collect(stream, max);
  stream.end(buffer);
  return result.catch(() => ({ buffer: Buffer.alloc(0), truncated: true }));
}

// ---------------------------------------------------------------------------------------------------- reading

const PLATFORMS = [
  {
    id: 'shopify',
    label: 'Shopify',
    test: ({ html, headers, cookies }) =>
      /cdn\.shopify\.com|Shopify\.theme|shopify-section|myshopify\.com/.test(html) || 'x-shopid' in headers || 'x-shopify-stage' in headers || /_shopify_y|_shopify_s/.test(cookies),
  },
  {
    id: 'shopware6',
    label: 'Shopware 6',
    test: ({ html, headers, cookies }) =>
      /\/bundles\/storefront\/|window\.router\s*=\s*\{|frontend\.(?:checkout|account|detail)\.|data-offcanvas-cart|"frontend\.home\.page"|SWSC[A-Z0-9]{20,}/.test(html) ||
      'sw-invalidation-states' in headers || 'sw-version-id' in headers || /sw-states|sw-cache-hash|sw-context-token/.test(cookies),
  },
  {
    id: 'shopware5',
    label: 'Shopware 5',
    test: ({ html, cookies }) =>
      /\/themes\/Frontend\/|\/web\/cache\/\d+_|StateManager\.init|data-ajax-wishlist|\/engine\/Shopware\/|shopware\.php/i.test(html) || /__csrf_token-\d|session-\d+=/.test(cookies),
  },
  {
    id: 'woocommerce',
    label: 'WooCommerce',
    test: ({ html }) => /wp-content\/plugins\/woocommerce|woocommerce-no-js|class="[^"]*\bwoocommerce\b|wc-block-|\/wp-json\/wc\/|wc_add_to_cart_params|wc-cart-fragments/.test(html),
  },
  {
    id: 'gambio',
    label: 'Gambio',
    test: ({ html, cookies }) => /GXModules|GXMainComponents|gambio|Honeygrid|gm_dynamic\.css|gx_shop/i.test(html) || /GXsid/i.test(cookies),
  },
  {
    id: 'jtl',
    label: 'JTL-Shop',
    test: ({ html, cookies }) => /templates\/NOVA|templates\/Evo|jtl-shop|jtl_token|JTL-Shop|jtl\.io|\/includes\/plugins\/jtl_/i.test(html) || /JTLSHOP/.test(cookies),
  },
  {
    id: 'magento',
    label: 'Magento',
    test: ({ html, cookies }) => /Mage\.Cookies|\/static\/version\d+\/|data-mage-init|mage\/cookies|Magento_[A-Z]|requirejs-config\.js/.test(html) || /mage-cache-|form_key/.test(cookies),
  },
];

/** The platform from the homepage, or { id: 'other' } with whatever the generator tag says. */
export function detectPlatform(html, headers, setCookie) {
  const cookies = [].concat(setCookie || []).join('\n');
  const lower = Object.fromEntries(Object.entries(headers || {}).map(([k, v]) => [k.toLowerCase(), v]));
  for (const platform of PLATFORMS) {
    if (platform.test({ html, headers: lower, cookies })) return { id: platform.id, label: platform.label };
  }
  const generator = /<meta[^>]+name=["']generator["'][^>]+content=["']([^"']{1,60})["']/i.exec(html)?.[1] || '';
  if (/shopware/i.test(generator)) return { id: /\b6/.test(generator) ? 'shopware6' : 'shopware5', label: `Shopware ${/\b6/.test(generator) ? 6 : 5}` };
  if (/shopware/i.test(html)) return { id: 'shopware', label: 'Shopware' };
  if (/wp-content|wordpress/i.test(html)) return { id: 'other', label: 'WordPress (ohne WooCommerce erkannt)' };
  return { id: 'other', label: generator ? generator.replace(/[<>]/g, '') : 'nicht erkannt' };
}

/** Languages from hreflang (x-default left out), one per primary subtag; else the html lang attribute. */
export function detectLanguages(html) {
  const found = new Set();
  for (const [tag] of html.matchAll(/<link\b[^>]*>/gi)) {
    if (!/rel=["']?alternate/i.test(tag)) continue;
    const lang = /hreflang=["']?([a-zA-Z-]{2,12})/i.exec(tag)?.[1]?.toLowerCase();
    if (lang && lang !== 'x-default') found.add(lang.split('-')[0]);
  }
  if (found.size) return [...found].sort();
  const lang = /<html\b[^>]*\blang=["']?([a-zA-Z]{2})/i.exec(html)?.[1]?.toLowerCase();
  return lang ? [lang] : [];
}

const isChallenge = (result) =>
  (result.status === 403 || result.status === 503 || result.status === 429) &&
  (/challenge|cf-chl|just a moment|captcha|access denied|attention required/i.test(result.text) || 'cf-mitigated' in result.headers);

/** What a child sitemap holds, by its file name. */
function sitemapKind(url) {
  const path = new URL(url).pathname.toLowerCase() + new URL(url).search.toLowerCase();
  // Blog categories and tags, shipping classes, authors: URLs to redirect, but neither products nor shop categories.
  if (/wp-sitemap-taxonomies-(?!product_cat)|_category-sitemap|(?:^|\/)(?:category|post_tag|product_tag|author)-sitemap|users-\d/.test(path)) return 'other';
  if (/sitemap_products|product[-_]?sitemap|wp-sitemap-posts-product-\d|produkt|artikel|\/products?[-_.]/.test(path) && !/product_cat|product-cat|categor/.test(path)) return 'products';
  if (/sitemap_collections|product_cat|product-cat|categor|kategor|collection|wp-sitemap-taxonomies-product_cat/.test(path)) return 'categories';
  if (/sitemap_pages|sitemap_blogs|page[-_]?sitemap|post[-_]?sitemap|wp-sitemap-posts-(page|post)|cms|blog|static|content/.test(path)) return 'pages';
  return 'other';
}

/** "/en/sitemap_products_1.xml" -> "en": sitemaps per language count once for products, all for redirects. */
function sitemapLocale(url) {
  const first = new URL(url).pathname.split('/')[1] || '';
  return /^[a-z]{2}(?:-[a-z]{2})?$/i.test(first) ? first.toLowerCase() : '';
}

const locs = (xml) => [...xml.matchAll(/<loc>\s*(?:<!\[CDATA\[)?\s*([^<\]\s]+)/gi)].map((m) => m[1].replace(/&amp;/g, '&'));

// ---------------------------------------------------------------------------------------------------- the scan

export async function scan(input, emit, signal) {
  const domain = normalizeDomain(input);
  if (!domain) return emit('fail', { reason: 'domain' });
  emit('start', { domain });

  // Homepage: https first, then www., then http.
  let home = null;
  const tries = [`https://${domain}/`];
  if (!domain.startsWith('www.')) tries.push(`https://www.${domain}/`);
  tries.push(`http://${domain}/`);
  let lastError = '';
  for (const candidate of tries) {
    try {
      home = await get(candidate, { max: LIMIT.homepage, signal });
      if (home.status < 500 || isChallenge(home)) break;
    } catch (error) {
      if (signal.aborted) throw error;
      lastError = error.code || error.message;
      home = null;
    }
  }
  if (!home) return emit('fail', { reason: lastError === 'EBLOCKED' ? 'blocked' : 'unreachable' });
  if (isChallenge(home)) return emit('fail', { reason: 'protected' });
  if (home.status >= 400) return emit('fail', { reason: 'unreachable', status: home.status });

  const origin = new URL(home.url).origin;
  const platform = detectPlatform(home.text, home.headers, home.headers['set-cookie']);
  emit('platform', platform);
  const languages = detectLanguages(home.text);
  emit('languages', { count: Math.max(1, languages.length), list: languages });

  // robots.txt -> sitemaps, else the usual addresses.
  let roots = [];
  try {
    const robots = await get(`${origin}/robots.txt`, { max: LIMIT.robots, signal });
    if (robots.status === 200) roots = [...robots.text.matchAll(/^\s*sitemap:\s*(\S+)/gim)].map((m) => m[1]);
  } catch (error) {
    if (signal.aborted) throw error;
  }
  if (!roots.length) roots = [`${origin}/sitemap.xml`, `${origin}/sitemap_index.xml`, `${origin}/wp-sitemap.xml`];
  // Only sitemaps on the shop's own site (or its www/apex twin).
  const site = new URL(origin).hostname.replace(/^www\./, '');
  const own = (url) => {
    try {
      const host = new URL(url).hostname.replace(/^www\./, '');
      return host === site;
    } catch {
      return false;
    }
  };

  // URLs are counted once by path (sitemaps for www and the bare domain often list the same shop twice). Products,
  // categories and pages count per language folder and take the largest; all URLs together are what needs a 301.
  const buckets = { products: new Map(), categories: new Map(), pages: new Map(), other: new Map() };
  const all = new Set();
  const samples = {};
  let partial = false;
  let files = 0;
  let readAny = false;
  const queue = [...new Set(roots.filter(own))].map((url) => ({ url, kind: sitemapKind(url) }));
  const seen = new Set();
  const size = (kind) => Math.max(0, ...[...buckets[kind].values()].map((set) => set.size));
  const report = () =>
    emit('count', { products: size('products'), categories: size('categories'), pages: size('pages'), urls: all.size, partial, typed: buckets.products.size > 0 });

  async function read(item) {
    if (seen.has(item.url)) return;
    seen.add(item.url);
    if (files >= LIMIT.sitemaps) return void (partial = true);
    files++;
    let result;
    try {
      result = await get(item.url, { max: LIMIT.sitemap, signal });
    } catch (error) {
      if (signal.aborted) throw error;
      return;
    }
    if (result.status !== 200 || !/<(urlset|sitemapindex)\b/i.test(result.text)) return;
    readAny = true;
    if (result.truncated) partial = true;
    if (/<sitemapindex\b/i.test(result.text)) {
      for (const child of locs(result.text)) {
        if (own(child) && !seen.has(child)) queue.push({ url: child, kind: sitemapKind(child) === 'other' ? item.kind : sitemapKind(child) });
      }
      return;
    }
    const list = locs(result.text);
    const kind = item.kind;
    const locale = sitemapLocale(item.url);
    if (!buckets[kind].has(locale)) buckets[kind].set(locale, new Set());
    const bucket = buckets[kind].get(locale);
    for (const loc of list) {
      if (all.size >= LIMIT.keys) {
        partial = true;
        break;
      }
      let key;
      try {
        const url = new URL(loc);
        if (!own(loc)) continue;
        key = url.pathname + url.search;
      } catch {
        continue;
      }
      all.add(key);
      bucket.add(key);
    }
    if ((kind === 'products' || kind === 'categories') && !samples[kind]) samples[kind] = list.find((u) => new URL(u).pathname.length > 1);
    report();
  }

  while (queue.length && !signal.aborted) {
    const batch = queue.splice(0, LIMIT.parallel);
    await Promise.all(batch.map(read));
    if (files >= LIMIT.sitemaps && queue.length) {
      partial = true;
      break;
    }
  }
  if (signal.aborted) throw new Error('timeout');

  const summary = {
    platform,
    languages: Math.max(1, languages.length),
    sitemap: readAny,
    products: size('products') || null,
    categories: size('categories') || null,
    pages: size('pages') || null,
    urls: readAny ? all.size : null,
    partial,
    samples: Object.fromEntries(Object.entries(samples).filter(([, v]) => v).map(([k, v]) => [k, new URL(v).pathname.slice(0, 160)])),
  };
  emit('done', summary);
  return summary;
}

// ---------------------------------------------------------------------------------------------------- the route

const scans = new Map(); // ip -> times
let running = 0;

function overLimit(ip) {
  if (!ip) return false;
  const now = Date.now();
  if (scans.size > 2000) scans.clear();
  const recent = (scans.get(ip) || []).filter((time) => now - time < RATE.window);
  if (recent.length >= RATE.max) {
    scans.set(ip, recent);
    return true;
  }
  scans.set(ip, [...recent, now]);
  return false;
}

/**
 * One scan with all limits: per-IP rate, concurrency, 28 s in total, aborted when `signal` fires (the visitor left).
 * Used by the Railway route below and by the Vercel function (api/umzug-scan.js).
 */
export async function runScan(domain, ip, emit, signal) {
  if (overLimit(ip)) return emit('fail', { reason: 'rate' });
  if (running >= MAX_RUNNING) return emit('fail', { reason: 'busy' });
  running++;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), LIMIT.total);
  const stop = () => controller.abort();
  signal?.addEventListener('abort', stop);
  try {
    await scan(domain, emit, controller.signal);
  } catch (error) {
    if (!controller.signal.aborted) console.error('umzug-scan:', error?.message || error);
    emit('fail', { reason: controller.signal.aborted ? 'timeout' : 'failed' });
  } finally {
    clearTimeout(timer);
    signal?.removeEventListener('abort', stop);
    running--;
  }
}

export const SSE_HEADERS = {
  'content-type': 'text/event-stream; charset=utf-8',
  'cache-control': 'no-store',
  'x-accel-buffering': 'no',
  'x-robots-tag': 'noindex',
};

/** Node handler for server.mjs: writes the events straight to the response (no buffering, no compression). */
export async function handleScan(req, res, url) {
  if (req.method !== 'GET') {
    res.writeHead(405, { allow: 'GET' });
    return res.end();
  }
  const ip = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim() || req.socket.remoteAddress || '';
  const gone = new AbortController();
  res.on('close', () => gone.abort());
  if (url.searchParams.get('format') === 'json') {
    const events = [];
    await runScan(url.searchParams.get('domain'), ip, (event, data) => events.push([event, data]), gone.signal);
    res.writeHead(200, { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', 'x-robots-tag': 'noindex' });
    return res.end(JSON.stringify({ events }));
  }
  res.writeHead(200, { ...SSE_HEADERS, connection: 'keep-alive' });
  const emit = (event, data) => {
    if (!res.writableEnded) res.write(`event: ${event}\ndata: ${JSON.stringify(data)}\n\n`);
  };
  await runScan(url.searchParams.get('domain'), ip, emit, gone.signal);
  res.end();
}
