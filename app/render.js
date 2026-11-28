// HTML for the deal cards, the hero picks and the header stats. Every value
// from the data is escaped before it goes into the page.

import { discountLabel, discountPct, daysLeft, VERDICT_TEXT } from './verdict.js';

export function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
}

function money(deal, value) {
  if (typeof value !== 'number') return escapeHtml(value);
  const symbol = deal.currency === 'CNY' ? '¥' : '$';
  return `${symbol}${value.toLocaleString('en-US')}`;
}

function deadlineText(deal) {
  if (!deal.deadline) return '截止日未公布';
  const left = daysLeft(deal);
  if (left === null) return `截止 ${escapeHtml(deal.deadline)}`;
  if (left < 0) return `已截止 ${escapeHtml(deal.deadline)}`;
  if (left === 0) return `今天截止 ${escapeHtml(deal.deadline)}`;
  return `<span class="deadline">剩 ${left} 天</span> · 截止 ${escapeHtml(deal.deadline)}`;
}

export function dealCard(deal) {
  const pct = discountPct(deal);
  const off = pct === null ? '' : `<span class="off">−${pct}%</span>`;
  const was =
    typeof deal.originalPrice === 'number'
      ? `<s class="was">原价 ${money(deal, deal.originalPrice)}</s>`
      : `<span class="was">${escapeHtml(deal.discount)}</span>`;
  const caveat = deal.verified
    ? ''
    : `<p class="evidence">⚠ 未核实：${escapeHtml(deal.verdict.evidence)}购买前请在商店内确认。</p>`;
  const storeLink = deal.storeUrl
    ? `<a class="store-link" href="${escapeHtml(deal.storeUrl)}" target="_blank" rel="noopener">去 ${escapeHtml(deal.merchant)} 看看 →</a>`
    : `<p class="no-link">直达链接未在来源中提供，请在商店内搜索商品名。</p>`;
  return `<article class="card${deal.verified ? '' : ' unverified'}">
  <div class="card-top">
    <span class="cat">${escapeHtml(deal.category)} · ${escapeHtml(deal.region)}</span>
    <span class="badge ${escapeHtml(deal.verdict.level)}">${escapeHtml(deal.verdict.label)}</span>
  </div>
  <h3>${escapeHtml(deal.title)}</h3>
  <p class="merchant">${escapeHtml(deal.merchant)}</p>
  <div class="price-row">
    <span class="price">${money(deal, deal.price)}</span>
    ${was}
    ${off}
  </div>
  <p class="desc">${escapeHtml(deal.description)}</p>
  <p class="evidence">${escapeHtml(VERDICT_TEXT[deal.verdict.level])}：${escapeHtml(deal.verdict.evidence)}</p>
  ${caveat}
  ${deal.notes ? `<p class="desc">注意：${escapeHtml(deal.notes)}</p>` : ''}
  <div class="meta">
    <p>${deadlineText(deal)}</p>
    <p>价格核查于 ${escapeHtml(deal.checked)} · 来源：${escapeHtml(deal.source)}</p>
    <p><a class="source-link" href="${escapeHtml(deal.sourceUrl)}" target="_blank" rel="noopener">查看来源页 ↗</a></p>
  </div>
  ${storeLink}
</article>`;
}

export function pickCard(deal, rank) {
  const pct = discountPct(deal);
  return `<article class="pick">
  <span class="pick-rank">第 ${rank} 名 · ${escapeHtml(deal.verdict.label)}${pct === null ? '' : ` −${pct}%`}</span>
  <h3>${escapeHtml(deal.title)}</h3>
  <p>${escapeHtml(deal.merchant)} · ${escapeHtml(deal.category)}</p>
  <p class="pick-price">${money(deal, deal.price)}${typeof deal.originalPrice === 'number' ? `<s>原价 ${money(deal, deal.originalPrice)}</s>` : ''}</p>
  <p>${escapeHtml(deal.verdict.evidence)}</p>
</article>`;
}

export function statsHtml(deals) {
  const verified = deals.filter((d) => d.verified).length;
  const best = Math.max(...deals.map((d) => discountPct(d) ?? 0));
  const merchants = new Set(deals.map((d) => d.merchant)).size;
  return `<div><dt>优惠</dt><dd>${deals.length} 个</dd></div>
<div><dt>已核实</dt><dd>${verified} 个</dd></div>
<div><dt>商店</dt><dd>${merchants} 家</dd></div>
<div><dt>最大折扣</dt><dd>−${best}%</dd></div>`;
}

// Exposed for the unit check in node: the label the toolbar shows.
export { discountLabel };
