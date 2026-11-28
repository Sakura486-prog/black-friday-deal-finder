// "Is it really a deal" verdicts: pure helpers over the deal data.
// A verdict level comes from the data (see data.js); this file only turns it
// into display text and numbers, so the judgement stays in one place.

export const VERDICT_TEXT = {
  strong: '真便宜',
  routine: '常规优惠',
  inflated: '先涨后降',
  unverified: '未核实',
};

// Discount percent from the two prices, or null when either price is text
// (for example "登录后才显示") rather than a number.
export function discountPct(deal) {
  if (typeof deal.price !== 'number' || typeof deal.originalPrice !== 'number') return null;
  if (deal.originalPrice <= 0 || deal.price > deal.originalPrice) return null;
  return Math.round((1 - deal.price / deal.originalPrice) * 100);
}

// The discount chip: a computed "-55%" when the prices add up, else the
// deal's own discount wording from the source.
export function discountLabel(deal) {
  const pct = discountPct(deal);
  return pct === null ? deal.discount : `−${pct}%`;
}

// Days from the fixed reference day (the day the list was built, 2026-11-28)
// to a deal's deadline, or null when no deadline was published.
export function daysLeft(deal, referenceDay = '2026-11-28') {
  if (!deal.deadline) return null;
  const ms = Date.parse(deal.deadline + 'T00:00:00Z') - Date.parse(referenceDay + 'T00:00:00Z');
  return Math.round(ms / 86400000);
}
