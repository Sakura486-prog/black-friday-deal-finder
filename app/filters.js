// Search, filter and sort for the deal list. Pure functions over the deal
// data, so they can be checked without a browser.

import { discountPct, daysLeft } from './verdict.js';

export function categoriesOf(deals) {
  return [...new Set(deals.map((d) => d.category))];
}

export function merchantsOf(deals) {
  return [...new Set(deals.map((d) => d.merchant))].sort((a, b) => a.localeCompare(b, 'zh-CN'));
}

export function filterDeals(deals, state) {
  const q = state.query.trim().toLowerCase();
  return deals.filter((deal) => {
    if (state.category !== '全部' && deal.category !== state.category) return false;
    if (state.store !== '全部' && deal.merchant !== state.store) return false;
    if (state.verifiedOnly && !deal.verified) return false;
    if (state.minDiscount > 0) {
      const pct = discountPct(deal);
      if (pct === null || pct < state.minDiscount) return false;
    }
    if (q !== '') {
      const hay = `${deal.title} ${deal.merchant} ${deal.category} ${deal.description}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}

export function sortDeals(deals, sort) {
  const list = [...deals];
  if (sort === 'price') {
    list.sort((a, b) => {
      const pa = typeof a.price === 'number' ? a.price : Infinity;
      const pb = typeof b.price === 'number' ? b.price : Infinity;
      return pa - pb || a.title.localeCompare(b.title, 'zh-CN');
    });
  } else if (sort === 'deadline') {
    list.sort((a, b) => {
      const da = daysLeft(a);
      const db = daysLeft(b);
      const va = da === null ? Infinity : da;
      const vb = db === null ? Infinity : db;
      return va - vb || a.title.localeCompare(b.title, 'zh-CN');
    });
  } else if (sort === 'name') {
    list.sort((a, b) => a.title.localeCompare(b.title, 'zh-CN'));
  } else {
    // Default: biggest discount first; deals without a computable discount
    // go last, then by title so the order is stable.
    list.sort((a, b) => {
      const pa = discountPct(a);
      const pb = discountPct(b);
      const va = pa === null ? -1 : pa;
      const vb = pb === null ? -1 : pb;
      return vb - va || a.title.localeCompare(b.title, 'zh-CN');
    });
  }
  return list;
}

// The three strongest verified deals by computed discount, for the hero strip.
export function topPicks(deals) {
  return sortDeals(deals.filter((d) => d.verified), 'discount').slice(0, 3);
}
