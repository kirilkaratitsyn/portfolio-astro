// The fixed price of a move to Shopify (/de/shopify-umzug): one calculation for the quiz in the browser
// (scripts/umzug.ts) and for the open price list and the worked examples on the page.
//
// DRAFT: every number in data/umzug-preise.json is a draft pending Kiril's yes (his quiz of 14.12.2026). Change
// prices there, not here. An item with `price` adds to the total; an `individual` one (over 5,000 products, another
// ERP, configurator or subscriptions) turns the result into "Preis nach kurzem Check": no total on screen, the lead
// is still collected.
import prices from '../data/umzug-preise.json';

export const PRICES = prices;

export interface Answers {
  system: string; // info only, no surcharge
  products: string; // id of a products tier, '' while not chosen
  variants: string;
  languages: number; // 1 = one language
  content: string[]; // ids from prices.content (the fixed one is always in)
  erp: string;
  design: string;
  special: string[]; // ids from prices.special
}

export interface Line {
  label: string;
  price: number | null; // null: individual
  note?: 'inklusive' | 'individuell' | 'offen';
}

export interface Quote {
  lines: Line[];
  total: number;
  individual: boolean; // no fixed price on screen: an individual offer after a short check
  missing: boolean; // the product count is not chosen yet: no total either
}

type Item = { id: string; label: string; price?: number; individual?: boolean; included?: boolean };

const euro = new Intl.NumberFormat('de-DE', { maximumFractionDigits: 0 });
export const formatEuro = (value: number) => `${euro.format(value)} €`;

/** The tier for a product count from the scan. */
export function productTier(count: number | null | undefined) {
  if (!count || count <= 0) return prices.products[0];
  return prices.products.find((tier) => tier.max !== null && count <= tier.max) ?? prices.products[prices.products.length - 1];
}

/** What an item adds, as the price list and the quiz show it. */
export function priceText(item: { price?: number; individual?: boolean; included?: boolean }) {
  if (item.individual) return 'individuelles Angebot';
  if (item.included || !item.price) return 'inklusive';
  return `+${formatEuro(item.price)}`;
}

function line(item: Item, label = item.label): Line {
  if (item.individual) return { label, price: null, note: 'individuell' };
  if (item.included || !item.price) return { label, price: 0, note: 'inklusive' };
  return { label, price: item.price };
}

const pick = <T extends { id: string }>(list: T[], id: string) => list.find((item) => item.id === id) ?? list[0];

export function quote(answers: Answers): Quote {
  const lines: Line[] = [{ label: prices.basis.label, price: prices.basis.price }];
  // No tier chosen (a scan that could not read the product count): no total until the visitor picks one.
  const tier = prices.products.find((t) => t.id === answers.products);
  lines.push(tier ? line(tier as Item) : { label: 'Produkte: Anzahl noch nicht gewählt', price: null, note: 'offen' });
  lines.push(line(pick(prices.variants, answers.variants) as Item));

  const extra = Math.max(0, Math.round(answers.languages || 1) - 1);
  lines.push(extra > 0 ? { label: `${extra} weitere Sprache${extra > 1 ? 'n' : ''}`, price: extra * prices.language.price } : { label: 'eine Sprache', price: 0, note: 'inklusive' });

  for (const item of prices.content as (Item & { fixed?: boolean })[]) {
    if (item.fixed || answers.content.includes(item.id)) lines.push(line(item));
  }
  lines.push(line(pick(prices.erp, answers.erp) as Item));
  lines.push(line(pick(prices.design, answers.design) as Item));
  for (const item of prices.special as Item[]) {
    if (answers.special.includes(item.id)) lines.push(line(item));
  }

  return {
    lines,
    total: lines.reduce((sum, l) => sum + (l.price ?? 0), 0),
    individual: lines.some((l) => l.note === 'individuell'),
    missing: !tier,
  };
}
