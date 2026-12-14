// The move calculator of /de/shopify-umzug: starts the scan (server/umzug-scan.mjs) and shows what it finds as it
// comes, pre-fills the quiz, adds up the receipt from the price list (lib/umzug-price.ts) and keeps the hidden message
// of the "Preis sichern" form in step with it. The form itself is sent by scripts/contact-form.ts.
import { PRICES, quote, formatEuro, productTier, type Answers } from '../lib/umzug-price';

const $ = <T extends Element = HTMLElement>(selector: string, root: ParentNode = document) => root.querySelector<T>(selector)!;
const SCAN_TIMEOUT = 30_000;

const scanForm = $<HTMLFormElement>('[data-uz-scan]');
const domainInput = $<HTMLInputElement>('input[name="domain"]', scanForm);
const domainError = $('[data-uz-domain-error]');
const calc = $('[data-uz-calc]');
const findings = $('[data-uz-findings]');
const status = $('[data-uz-status]');
const nameEl = $('[data-uz-name]');
const shopifyBox = $('[data-uz-shopify]');
const questions = $<HTMLFormElement>('[data-uz-questions]');
const linesEl = $('[data-uz-lines]');
const totalEl = $('[data-uz-total]');
const totalNote = $('[data-uz-total-note]');
const receiptFor = $('[data-uz-receipt-for]');
const lead = $<HTMLFormElement>('[data-uz-lead]');
const leadShop = $<HTMLInputElement>('input[name="shop"]', lead);
const leadMessage = $<HTMLTextAreaElement>('textarea[name="message"]', lead);
const leadSummary = $('[data-uz-lead-summary]');
const redirectsBody = $('[data-uz-redirects]');
const redirectNote = $('[data-uz-redirect-note]');
const bar = $('[data-uz-bar]');

interface Scan {
  domain: string;
  platform?: string;
  languages?: number;
  products?: number | null;
  urls?: number | null;
  partial?: boolean;
  note?: string;
}
let scan: Scan | null = null;
let controller: AbortController | null = null;

// ------------------------------------------------------------------------------------------------ findings list

function finding(key: string, label: string, value: string) {
  let item = findings.querySelector<HTMLElement>(`[data-key="${key}"]`);
  if (!item) {
    item = document.createElement('li');
    item.dataset.key = key;
    item.className = 'flex flex-wrap justify-between gap-x-4 border-b border-line pb-2 last:border-0';
    item.innerHTML = '<span class="text-mute"></span><span class="font-semibold"></span>';
    findings.append(item);
  }
  item.children[0].textContent = label;
  item.children[1].textContent = value;
}

const num = (n: number) => new Intl.NumberFormat('de-DE').format(n);

// ------------------------------------------------------------------------------------------------ the quiz

function setRadio(name: string, value: string) {
  const input = questions.querySelector<HTMLInputElement>(`input[name="${name}"][value="${value}"]`);
  if (input) input.checked = true;
}

function answers(): Answers {
  const data = new FormData(questions);
  return {
    system: String(data.get('system') || 'other'),
    products: String(data.get('products') || ''),
    variants: String(data.get('variants') || PRICES.variants[0].id),
    languages: Number(data.get('languages') || 1),
    content: data.getAll('content').map(String),
    erp: String(data.get('erp') || 'none'),
    design: String(data.get('design') || 'theme'),
    special: data.getAll('special').map(String),
  };
}

const labelOf = (list: { id: string; label: string }[], id: string) => list.find((item) => item.id === id)?.label ?? id;

function render() {
  const a = answers();
  const q = quote(a);
  linesEl.replaceChildren(
    ...q.lines.map((l) => {
      const li = document.createElement('li');
      li.className = 'flex justify-between gap-4';
      const label = document.createElement('span');
      label.textContent = l.label;
      const price = document.createElement('span');
      price.className = 'shrink-0 text-right font-semibold';
      price.textContent = l.note === 'individuell' ? 'individuelles Angebot' : l.note === 'offen' ? 'offen' : l.note === 'inklusive' ? 'inklusive' : formatEuro(l.price!);
      li.append(label, price);
      return li;
    }),
  );
  const domain = scan?.domain || leadShop.value.trim();
  receiptFor.textContent = domain ? `für ${domain}` : '';
  if (q.missing && !q.individual) {
    totalEl.textContent = 'Produktzahl wählen';
    totalEl.classList.add('text-[24px]', 'md:text-[28px]');
    totalNote.textContent = 'Wählen Sie im Quiz unter 2. die Anzahl Ihrer Produkte, dann steht hier Ihr Festpreis.';
  } else if (q.individual) {
    totalEl.textContent = 'Preis nach kurzem Check';
    totalEl.classList.add('text-[24px]', 'md:text-[28px]');
    totalNote.textContent = `Die übrigen Positionen ergeben ${formatEuro(q.total)} netto. Für die Punkte mit „individuelles Angebot“ nenne ich den Preis nach einem kurzen Blick in Ihr Backend.`;
  } else {
    totalEl.textContent = formatEuro(q.total);
    totalEl.classList.remove('text-[24px]', 'md:text-[28px]');
    totalNote.textContent = 'Festpreis netto, ohne Shopify-Abo und Apps.';
  }
  leadSummary.textContent = q.individual
    ? `Ihr Ergebnis${domain ? ` für ${domain}` : ''}: Preis nach kurzem Check.`
    : q.missing
      ? 'Bitte wählen Sie im Rechner noch die Anzahl Ihrer Produkte.'
      : `Ihr Festpreis${domain ? ` für ${domain}` : ''}: ${formatEuro(q.total)} netto.`;
  leadSummary.hidden = false;
  bar.textContent = q.individual ? 'nach kurzem Check' : q.missing ? 'Produktzahl wählen' : `${formatEuro(q.total)} netto`;

  // The message Kiril gets with "Preis sichern".
  const scanLines = scan?.platform
    ? [
        `System (Scan): ${scan.platform}`,
        `Sprachen (Scan): ${scan.languages ?? '–'}`,
        `Produkte (Scan): ${scan.products ? `~${num(scan.products)}` : 'nicht ablesbar'}`,
        `Adressen in der Sitemap: ${scan.urls ? `${scan.partial ? 'mindestens ' : '~'}${num(scan.urls)}` : 'keine Sitemap gelesen'}`,
      ]
    : [scan?.note ? `Scan: ${scan.note}` : 'Scan: nicht gelaufen, Angaben von Hand'];
  leadMessage.value = [
    'Festpreis-Rechner Umzug zu Shopify',
    '',
    ...scanLines,
    '',
    'Antworten:',
    `1. System: ${labelOf(PRICES.systems, a.system)}`,
    `2. Produkte: ${a.products ? labelOf(PRICES.products, a.products) : 'nicht gewählt'}`,
    `3. Varianten: ${labelOf(PRICES.variants, a.variants)}`,
    `4. Sprachen: ${a.languages}`,
    `5. Zieht mit um: ${PRICES.content.filter((c) => c.fixed || a.content.includes(c.id)).map((c) => c.label).join('; ')}`,
    `6. Warenwirtschaft: ${labelOf(PRICES.erp, a.erp)}`,
    `7. Design: ${labelOf(PRICES.design, a.design)}`,
    `8. Besonderheiten: ${PRICES.special.filter((s) => a.special.includes(s.id)).map((s) => s.label).join('; ') || 'keine'}`,
    '',
    'Beleg:',
    ...q.lines.map((l) => `- ${l.label}: ${l.note === 'individuell' ? 'individuelles Angebot' : l.note === 'offen' ? 'offen' : l.note === 'inklusive' ? 'inklusive' : formatEuro(l.price!)}`),
    q.individual
      ? `Ergebnis: Preis nach kurzem Check (übrige Positionen ${formatEuro(q.total)} netto)`
      : q.missing
        ? `Ergebnis: Produktzahl nicht gewählt (übrige Positionen ${formatEuro(q.total)} netto)`
        : `Summe: ${formatEuro(q.total)} netto`,
    '',
    `Preisliste: ${PRICES.status}`,
  ].join('\n');
}

questions.addEventListener('change', render);
leadShop.addEventListener('input', render);

// ------------------------------------------------------------------------------------------------ redirects table

/** "/gartenmoebel/stuehle/klappstuhl-eiche.html" -> "klappstuhl-eiche" */
function handle(path: string) {
  const last = path.split('?')[0].split('/').filter(Boolean).pop() || '';
  return decodeURIComponent(last)
    .toLowerCase()
    .replace(/\.(html?|php)$/, '')
    .replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function showSamples(domain: string, samples: Record<string, string>) {
  const rows: [string, string, string][] = [];
  if (samples.products && handle(samples.products)) rows.push(['Produkt aus Ihrer Sitemap', samples.products, `/products/${handle(samples.products)}`]);
  if (samples.categories && handle(samples.categories)) rows.push(['Kategorie aus Ihrer Sitemap', samples.categories, `/collections/${handle(samples.categories)}`]);
  if (!rows.length) return;
  for (const [kind, from, to] of rows.reverse()) {
    const tr = document.createElement('tr');
    tr.className = 'border-b border-line bg-[#edf3fc]';
    for (const [text, mono] of [[kind, false], [from, true], [to, true]] as const) {
      const td = document.createElement('td');
      td.className = mono ? 'break-all px-6 py-3 font-mono text-[14px]' : 'px-6 py-3 font-semibold';
      td.textContent = text;
      tr.append(td);
    }
    redirectsBody.prepend(tr);
  }
  redirectNote.textContent = `Die hervorgehobenen Zeilen stammen aus der Sitemap von ${domain}.`;
  redirectNote.hidden = false;
}

// ------------------------------------------------------------------------------------------------ the scan

const FAIL: Record<string, string> = {
  domain: 'Bitte eine Domain wie ihrshop.de eingeben.',
  rate: 'Von Ihrem Anschluss kamen gerade viele Scans. Bitte füllen Sie das Quiz unten von Hand aus.',
  busy: 'Gerade laufen viele Scans gleichzeitig. Bitte füllen Sie das Quiz unten von Hand aus.',
  protected: 'Der Shop blockt automatische Abrufe. Bitte füllen Sie das Quiz unten von Hand aus.',
  blocked: 'Diese Adresse kann der Scan nicht abrufen. Bitte füllen Sie das Quiz unten von Hand aus.',
  unreachable: 'Den Shop konnte der Scan nicht erreichen. Bitte füllen Sie das Quiz unten von Hand aus.',
  timeout: 'Der Scan hat länger als 30 Sekunden gedauert. Was bis dahin gefunden wurde, ist eingetragen; den Rest bitte von Hand.',
  failed: 'Der Scan ist abgebrochen. Bitte füllen Sie das Quiz unten von Hand aus.',
};

const SYSTEM_FROM_SCAN: Record<string, string> = { shopware5: 'shopware5', shopware6: 'shopware6', woocommerce: 'woocommerce', magento: 'magento' };

function open(domain: string) {
  calc.hidden = false;
  findings.replaceChildren();
  shopifyBox.hidden = true;
  nameEl.textContent = domain || 'Ihrem Shop';
  // A new scan starts without a product tier; the scan sets one only when it can read the count.
  for (const input of questions.querySelectorAll<HTMLInputElement>('input[name="products"]')) input.checked = false;
  if (domain) leadShop.value = domain;
  calc.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
}

function onEvent(event: string, data: any) {
  if (!scan) return;
  if (event === 'start') {
    scan.domain = data.domain;
    nameEl.textContent = data.domain;
    leadShop.value = data.domain;
  } else if (event === 'platform') {
    scan.platform = data.label;
    finding('platform', 'System', data.label);
    setRadio('system', SYSTEM_FROM_SCAN[data.id] || 'other');
    if (data.id === 'shopify') shopifyBox.hidden = false;
  } else if (event === 'languages') {
    scan.languages = data.count;
    finding('languages', 'Sprachen', `${data.count}${data.list?.length ? ` (${data.list.join(', ')})` : ''}`);
    setRadio('languages', String(Math.min(6, Math.max(1, data.count))));
  } else if (event === 'count') {
    if (data.typed && data.products) finding('products', 'Produkte', `~${num(data.products)}`);
    if (data.urls) finding('urls', 'Alte Adressen für Weiterleitungen', `~${num(data.urls)}`);
  } else if (event === 'done') {
    Object.assign(scan, { products: data.products, urls: data.urls, partial: data.partial });
    if (data.products) {
      finding('products', 'Produkte', `~${num(data.products)}`);
      setRadio('products', productTier(data.products).id);
    } else if (data.urls) {
      finding('products', 'Produkte', 'aus der Sitemap nicht ablesbar');
      // The sitemap holds every page, so a small one also caps the product count.
      if (data.urls <= (PRICES.products[0].max ?? 0)) setRadio('products', PRICES.products[0].id);
    }
    if (data.urls) finding('urls', 'Alte Adressen für Weiterleitungen', `${data.partial ? 'mindestens ' : '~'}${num(data.urls)}`);
    else finding('urls', 'Alte Adressen', 'keine Sitemap gefunden');
    status.textContent = data.products
      ? 'Scan fertig. Prüfen Sie die Angaben im Quiz; Ihr Preis steht im Beleg.'
      : 'Scan fertig. Die Produktzahl bitte im Quiz wählen; Ihr Preis steht im Beleg.';
    if (data.samples) showSamples(scan.domain, data.samples);
  } else if (event === 'fail') {
    scan.note = data.reason;
    for (const value of findings.querySelectorAll('li > span:last-child')) if (value.textContent === '…') value.textContent = 'bitte von Hand';
    if (data.reason === 'domain') {
      domainError.hidden = false;
      status.textContent = FAIL.domain;
    } else status.textContent = FAIL[data.reason] || FAIL.failed;
  }
  render();
}

async function runScan(domain: string) {
  controller?.abort();
  const mine = (controller = new AbortController());
  const timer = setTimeout(() => mine.abort(), SCAN_TIMEOUT);
  scan = { domain };
  open(domain);
  // Placeholders in a fixed order; each fills in when its finding arrives.
  finding('platform', 'System', '…');
  finding('languages', 'Sprachen', '…');
  finding('products', 'Produkte', '…');
  finding('urls', 'Alte Adressen für Weiterleitungen', '…');
  status.textContent = 'Scan läuft: Startseite, robots.txt, Sitemap …';
  render();
  let finished = false;
  try {
    const response = await fetch(`/api/umzug-scan?domain=${encodeURIComponent(domain)}`, { signal: mine.signal, headers: { accept: 'text/event-stream' } });
    if (!response.ok || !response.body) throw new Error(String(response.status));
    const reader = response.body.pipeThrough(new TextDecoderStream()).getReader();
    let buffer = '';
    for (;;) {
      const { value, done } = await reader.read();
      if (done) break;
      buffer += value;
      let cut;
      while ((cut = buffer.indexOf('\n\n')) >= 0) {
        const block = buffer.slice(0, cut);
        buffer = buffer.slice(cut + 2);
        const event = /^event: (.+)$/m.exec(block)?.[1];
        const data = /^data: (.+)$/m.exec(block)?.[1];
        if (!event || !data) continue;
        if (event === 'done' || event === 'fail') finished = true;
        onEvent(event, JSON.parse(data));
      }
    }
    if (!finished) onEvent('fail', { reason: 'failed' });
  } catch {
    if (controller === mine && !finished) onEvent('fail', { reason: mine.signal.aborted ? 'timeout' : 'failed' });
  } finally {
    clearTimeout(timer);
  }
}

scanForm.addEventListener('submit', (event) => {
  event.preventDefault();
  domainError.hidden = true;
  const value = domainInput.value.trim();
  if (!/^(https?:\/\/)?[^\s/]+\.[^\s/]{2,}/i.test(value)) {
    domainError.hidden = false;
    domainInput.focus();
    return;
  }
  runScan(value);
});

for (const button of document.querySelectorAll<HTMLButtonElement>('[data-uz-system]')) {
  button.addEventListener('click', () => {
    controller?.abort();
    scan = { domain: '', note: 'nicht gelaufen, System gewählt' };
    open('');
    finding('platform', 'System', button.textContent || '');
    setRadio('system', button.dataset.uzSystem!);
    status.textContent = 'Ohne Scan: Bitte prüfen Sie die Angaben im Quiz. Ihr Preis steht im Beleg.';
    render();
  });
}

render();
