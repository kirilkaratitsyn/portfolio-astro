// The move calculator of /de/shopify-umzug: starts the scan (server/umzug-scan.mjs; on Vercel api/umzug-scan.js) and
// shows what it finds as it comes, pre-fills the quiz, walks the visitor through it one question per screen, adds up
// the receipt from the price list (lib/umzug-price.ts) and keeps the hidden message of the "Preis sichern" form in step
// with it. The form itself is sent by scripts/contact-form.ts.
import { PRICES, quote, formatEuro, productTier, type Answers } from '../lib/umzug-price';

const $ = <T extends Element = HTMLElement>(selector: string, root: ParentNode = document) => root.querySelector<T>(selector)!;
const $$ = <T extends Element = HTMLElement>(selector: string, root: ParentNode = document) => [...root.querySelectorAll<T>(selector)];
const SCAN_TIMEOUT = 30_000;

const scanForm = $<HTMLFormElement>('[data-uz-scan]');
const domainInput = $<HTMLInputElement>('input[name="domain"]', scanForm);
const domainError = $('[data-uz-domain-error]');
const calc = $('[data-uz-calc]');
const findings = $('[data-uz-findings]');
const status = $('[data-uz-status]');
const nameEl = $('[data-uz-name]');
const scanCard = $('[data-uz-scancard]');
const confirmScan = $('[data-uz-confirm]');
const shopifyCard = $('[data-uz-shopify]');
const shopifyFor = $('[data-uz-shopify-for]');
const shopifyFacts = $('[data-uz-shopify-facts]');
const grid = $('[data-uz-grid]');
const aside = $('[data-uz-aside]');
const wizard = $('[data-uz-wizard]');
const questions = $<HTMLFormElement>('[data-uz-questions]');
const steps = $$<HTMLFieldSetElement>('[data-uz-step]', questions);
const progress = $('[data-uz-progress]');
const progressBar = $('[data-uz-progress-bar]');
const live = $('[data-uz-live]');
const stepError = $('[data-uz-step-error]');
const backButton = $<HTMLButtonElement>('[data-uz-back]');
const nextButton = $<HTMLButtonElement>('[data-uz-next]');
const result = $('[data-uz-result]');
// The receipt is drawn twice: in the last step and in the desktop column next to the wizard.
const linesEls = $$('[data-uz-lines]');
const totalEls = $$('[data-uz-total]');
const totalNotes = $$('[data-uz-total-note]');
const receiptFors = $$('[data-uz-receipt-for]');
const lead = $<HTMLFormElement>('[data-uz-lead]');
const leadShop = $<HTMLInputElement>('input[name="shop"]', lead);
const leadMessage = $<HTMLTextAreaElement>('textarea[name="message"]', lead);
const redirectsBody = $('[data-uz-redirects]');
const redirectNote = $('[data-uz-redirect-note]');
const bar = $('[data-uz-bar]');
const barWrap = $('[data-uz-barwrap]');
const mini = $('[data-uz-mini]');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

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
  const items = q.lines.map((l) => {
    const li = document.createElement('li');
      li.className = 'flex justify-between gap-4';
      const label = document.createElement('span');
      label.textContent = l.label;
      const price = document.createElement('span');
      price.className = 'max-w-[45%] shrink-0 text-right font-semibold';
      price.textContent = l.note === 'individuell' ? 'individuelles Angebot' : l.note === 'offen' ? 'offen' : l.note === 'inklusive' ? 'inklusive' : formatEuro(l.price!);
      li.append(label, price);
      return li;
  });
  for (const list of linesEls) list.replaceChildren(...items.map((item) => item.cloneNode(true)));
  const domain = scan?.domain || leadShop.value.trim();
  for (const el of receiptFors) el.textContent = domain ? `für ${domain}` : '';
  const small = q.missing || q.individual;
  for (const el of totalEls) {
    el.textContent = q.individual ? 'Preis nach kurzem Check' : q.missing ? 'Produktzahl wählen' : formatEuro(q.total);
    el.classList.toggle('text-[24px]', small);
    el.classList.toggle('md:text-[28px]', small);
  }
  const note = q.individual
    ? `Die übrigen Positionen ergeben ${formatEuro(q.total)}. Für die Punkte mit „individuelles Angebot“ nenne ich den Preis nach einem kurzen Blick in Ihr Backend.`
    : q.missing
      ? 'Wählen Sie in Schritt 2 die Anzahl Ihrer Produkte, dann steht hier Ihr Festpreis.'
      : 'Endpreise, keine Umsatzsteuer nach § 19 UStG';
  for (const el of totalNotes) el.textContent = note;
  bar.textContent = q.individual ? 'nach kurzem Check' : q.missing ? `ab ${formatEuro(q.total)}` : formatEuro(q.total);
  mini.textContent = bar.textContent;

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
      ? `Ergebnis: Preis nach kurzem Check (übrige Positionen ${formatEuro(q.total)})`
      : q.missing
        ? `Ergebnis: Produktzahl nicht gewählt (übrige Positionen ${formatEuro(q.total)})`
        : `Summe: ${formatEuro(q.total)}`,
    '',
    `Preisliste: ${PRICES.status}`,
  ].join('\n');
}

leadShop.addEventListener('input', render);

// ------------------------------------------------------------------------------------------------ the wizard

let step = 0;
const prefilled = new Map<number, string>(); // step -> what the scan found there
const RADIO_ONLY = new Set(steps.flatMap((fieldset, i) => (fieldset.querySelector('input[type="checkbox"]') ? [] : [i])));

/** "Vom Scan erkannt: …" above the choices of the current step, so a pre-filled answer is one click on Weiter. */
function showHint() {
  const hint = steps[step].querySelector<HTMLElement>('[data-uz-hint]');
  if (!hint) return;
  hint.textContent = prefilled.has(step) ? `Vom Scan erkannt: ${prefilled.get(step)}.` : '';
  hint.hidden = !prefilled.has(step);
}

function showStep(index: number, focus = true) {
  step = Math.max(0, Math.min(steps.length - 1, index));
  result.hidden = true;
  questions.hidden = false;
  barWrap.style.display = '';
  stepError.hidden = true;
  steps.forEach((fieldset, i) => (fieldset.hidden = i !== step));
  const fieldset = steps[step];
  showHint();
  progress.textContent = `Schritt ${step + 1} von ${steps.length}`;
  progressBar.style.width = `${((step + 1) / (steps.length + 1)) * 100}%`;
  backButton.disabled = step === 0;
  nextButton.textContent = step === steps.length - 1 ? 'Preis anzeigen' : 'Weiter';
  if (focus) {
    live.textContent = `Schritt ${step + 1} von ${steps.length}: ${fieldset.querySelector('legend')?.textContent ?? ''}`;
    fieldset.focus({ preventScroll: true });
    keepInView();
  }
}

/** On phones the wizard top can scroll away while answering; bring it back for the next question. */
function keepInView() {
  const box = $('[data-uz-wizard]').getBoundingClientRect();
  if (box.top < 0 || box.top > innerHeight * 0.6) $('[data-uz-wizard]').scrollIntoView({ behavior: reducedMotion.matches ? 'auto' : 'smooth', block: 'start' });
}

function stepValid(index: number) {
  if (steps[index].querySelector('input[name="products"]') && !answers().products) {
    stepError.textContent = 'Bitte eine Anzahl wählen.';
    stepError.hidden = false;
    steps[index].querySelector<HTMLInputElement>('input[name="products"]')?.focus();
    return false;
  }
  return true;
}

function showResult() {
  const productsStep = steps.findIndex((fieldset) => fieldset.querySelector('input[name="products"]'));
  if (!answers().products) {
    showStep(productsStep);
    stepValid(productsStep);
    return;
  }
  render();
  questions.hidden = true;
  barWrap.style.display = 'none'; // the result shows the total itself
  result.hidden = false;
  progress.textContent = 'Ihr Ergebnis';
  progressBar.style.width = '100%';
  live.textContent = `Ihr Ergebnis: ${totalEls[0].textContent}`;
  result.focus({ preventScroll: true });
  keepInView();
}

questions.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!stepValid(step)) return;
  if (step === steps.length - 1) showResult();
  else showStep(step + 1);
});
backButton.addEventListener('click', () => showStep(step - 1));
$('[data-uz-edit]').addEventListener('click', () => showStep(0));
confirmScan.addEventListener('click', () => {
  scanCard.hidden = true;
  wizard.hidden = false;
  showStep(0);
});

questions.addEventListener('change', () => {
  stepError.hidden = true;
  render();
});
// A mouse or finger pick on a one-choice question moves on by itself; arrow keys (click with detail 0) do not.
questions.addEventListener('click', (event) => {
  const input = (event.target as HTMLElement).closest('label')?.querySelector<HTMLInputElement>('input[type="radio"]');
  if (!input || event.detail === 0 || !RADIO_ONLY.has(step)) return;
  const at = step;
  setTimeout(() => {
    if (step === at && input.checked && !questions.hidden) questions.requestSubmit();
  }, 250);
});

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
    tr.dataset.sample = '';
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

// ------------------------------------------------------------------------------------------------ already on Shopify

/** A shop on Shopify needs no move: the wizard and the receipt give way to the free Shop-Check (and come back on request). */
function showShopify(on: boolean) {
  shopifyCard.hidden = !on;
  scanCard.hidden = on;
  wizard.hidden = on;
  aside.style.display = on ? 'none' : '';
  grid.style.gridTemplateColumns = on ? 'minmax(0, 1fr)' : '';
  if (on) barWrap.style.display = 'none';
  else if (result.hidden) barWrap.style.display = '';
  if (!on) return;
  shopifyFor.textContent = scan?.domain ? `für ${scan.domain}` : '';
  shopifyFactsRender();
  shopifyCard.focus({ preventScroll: true });
}

function shopifyFactsRender() {
  const rows: [string, string][] = [['System', 'Shopify']];
  const languages = findings.querySelector('[data-key="languages"] > span:last-child')?.textContent;
  const products = findings.querySelector('[data-key="products"] > span:last-child')?.textContent;
  if (languages) rows.push(['Sprachen', languages]);
  if (products) rows.push(['Produkte', products]);
  shopifyFacts.replaceChildren(
    ...rows.map(([label, value]) => {
      const li = document.createElement('li');
      li.className = 'flex flex-wrap justify-between gap-x-4 border-b border-line pb-2 last:border-0';
      const a = document.createElement('span');
      a.className = 'text-mute';
      a.textContent = label;
      const b = document.createElement('span');
      b.className = 'font-semibold';
      b.textContent = value;
      li.append(a, b);
      return li;
    }),
  );
}

// The Shop-Check form on the home page fills its shop field from here (scripts/contact-form.ts); the link itself
// is counted as cta_shop_check by lib/track.ts.
$('[data-uz-check]').addEventListener('click', () => {
  try {
    if (scan?.domain) sessionStorage.setItem('shop-check-domain', scan.domain);
  } catch {
    /* storage off: the visitor types the domain */
  }
});

$('[data-uz-move-anyway]').addEventListener('click', () => {
  showShopify(false);
  setRadio('system', 'other');
  render();
  showStep(0);
});

// ------------------------------------------------------------------------------------------------ the scan

const FAIL: Record<string, string> = {
  domain: 'Bitte eine Domain wie ihrshop.de eingeben.',
  rate: 'Von Ihrem Anschluss kamen gerade viele Scans. Bitte die Fragen unten von Hand beantworten.',
  busy: 'Gerade laufen viele Scans gleichzeitig. Bitte die Fragen unten von Hand beantworten.',
  protected: 'Der Shop blockt automatische Abrufe. Bitte die Fragen unten von Hand beantworten.',
  blocked: 'Diese Adresse kann der Scan nicht abrufen. Bitte die Fragen unten von Hand beantworten.',
  unreachable: 'Den Shop konnte der Scan nicht erreichen. Bitte die Fragen unten von Hand beantworten.',
  timeout: 'Der Scan hat länger als 30 Sekunden gedauert. Was bis dahin gefunden wurde, ist eingetragen; den Rest bitte von Hand.',
  failed: 'Der Scan ist abgebrochen. Bitte die Fragen unten von Hand beantworten.',
};

const SYSTEM_FROM_SCAN: Record<string, string> = { shopware5: 'shopware5', shopware6: 'shopware6', woocommerce: 'woocommerce', magento: 'magento' };

function open(domain: string) {
  calc.hidden = false;
  questions.reset();
  findings.replaceChildren();
  showShopify(false);
  nameEl.textContent = domain || 'Ihrem Shop';
  // A new scan starts without a product tier; the scan sets one only when it can read the count.
  for (const input of questions.querySelectorAll<HTMLInputElement>('input[name="products"]')) input.checked = false;
  leadShop.value = domain;
  confirmScan.hidden = true;
  wizard.hidden = !!domain;
  redirectNote.hidden = true;
  redirectsBody.querySelectorAll('[data-sample]').forEach((row) => row.remove());
  prefilled.clear();
  showStep(0, false);
  calc.scrollIntoView({ behavior: reducedMotion.matches ? 'auto' : 'smooth', block: 'start' });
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
    if (SYSTEM_FROM_SCAN[data.id]) prefilled.set(0, data.label);
    if (data.id === 'shopify') showShopify(true);
  } else if (event === 'languages') {
    scan.languages = data.count;
    finding('languages', 'Sprachen', `${data.count}${data.list?.length ? ` (${data.list.join(', ')})` : ''}`);
    setRadio('languages', String(Math.min(6, Math.max(1, data.count))));
    prefilled.set(3, data.count === 1 ? 'eine Sprache' : `${data.count} Sprachen`);
  } else if (event === 'count') {
    if (data.typed && data.products) finding('products', 'Produkte', `~${num(data.products)}`);
    if (data.urls) finding('urls', 'Alte Adressen für Weiterleitungen', `~${num(data.urls)}`);
  } else if (event === 'done') {
    Object.assign(scan, { products: data.products, urls: data.urls, partial: data.partial });
    if (data.products) {
      finding('products', 'Produkte', `~${num(data.products)}`);
      setRadio('products', productTier(data.products).id);
      prefilled.set(1, `etwa ${num(data.products)} Produkte`);
    } else if (data.urls) {
      finding('products', 'Produkte', 'aus der Sitemap nicht ablesbar');
      // The sitemap holds every page, so a small one also caps the product count.
      if (data.urls <= (PRICES.products[0].max ?? 0)) {
        setRadio('products', PRICES.products[0].id);
        prefilled.set(1, `nur ${num(data.urls)} Adressen in der Sitemap, also höchstens so viele Produkte`);
      }
    }
    if (data.urls) finding('urls', 'Alte Adressen für Weiterleitungen', `${data.partial ? 'mindestens ' : '~'}${num(data.urls)}`);
    else finding('urls', 'Alte Adressen', 'keine Sitemap gefunden');
    status.textContent = data.products
      ? 'Scan fertig. Die erkannten Angaben sind vorausgefüllt.'
      : 'Scan fertig. Die Produktzahl wählen Sie in Schritt 2.';
    if (data.samples) showSamples(scan.domain, data.samples);
  } else if (event === 'fail') {
    scan.note = data.reason;
    for (const value of findings.querySelectorAll('li > span:last-child')) if (value.textContent === '…') value.textContent = 'bitte von Hand';
    if (data.reason === 'domain') {
      domainError.hidden = false;
      status.textContent = FAIL.domain;
    } else status.textContent = FAIL[data.reason] || FAIL.failed;
  }
  if (event === 'done' || event === 'fail') {
    confirmScan.textContent = event === 'done' ? 'Angaben prüfen →' : 'Von Hand ausfüllen →';
    confirmScan.hidden = false;
  }
  showHint();
  if (!shopifyCard.hidden) shopifyFactsRender();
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
  const deliver = (event: string, data: unknown) => {
    if (controller !== mine || finished) return;
    if (event === 'done' || event === 'fail') finished = true;
    onEvent(event, data);
  };
  try {
    await streamScan(domain, mine.signal, deliver);
  } catch {
    // Streaming did not get through (a proxy or host that buffers): ask once more for all events in one answer.
    if (controller === mine && !finished && !mine.signal.aborted) {
      try {
        const response = await fetch(`/api/umzug-scan?domain=${encodeURIComponent(domain)}&format=json`, { signal: mine.signal });
        if (!response.ok) throw new Error(String(response.status));
        const { events } = (await response.json()) as { events: [string, unknown][] };
        for (const [event, data] of events) deliver(event, data);
      } catch {
        /* reported below */
      }
    }
  } finally {
    clearTimeout(timer);
  }
  if (controller === mine && !finished) deliver('fail', { reason: mine.signal.aborted ? 'timeout' : 'failed' });
}

/** Reads the server-sent events of one scan; throws when the stream breaks before "done" or "fail". */
async function streamScan(domain: string, signal: AbortSignal, deliver: (event: string, data: unknown) => void) {
  let ended = false;
  const response = await fetch(`/api/umzug-scan?domain=${encodeURIComponent(domain)}`, { signal, headers: { accept: 'text/event-stream' } });
  if (!response.ok || !response.body || !response.headers.get('content-type')?.includes('event-stream')) throw new Error(String(response.status));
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
      if (event === 'done' || event === 'fail') ended = true;
      deliver(event, JSON.parse(data));
    }
  }
  if (!ended) throw new Error('stream ended early');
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

const finalForm = $<HTMLFormElement>('[data-uz-final]');
finalForm.addEventListener('submit', (event) => {
  event.preventDefault();
  domainInput.value = $<HTMLInputElement>('input', finalForm).value;
  scanForm.requestSubmit();
});

// Without a domain: straight to the questions, no scan card.
for (const button of $$('[data-uz-manual]')) {
  button.addEventListener('click', () => {
    controller?.abort();
    controller = null;
    scan = { domain: '', note: 'nicht gelaufen, ohne Domain' };
    open('');
    scanCard.hidden = true;
    setRadio('system', button.dataset.uzManual!);
    render();
    steps[0].focus({ preventScroll: true });
  });
}

render();
showStep(0, false);
