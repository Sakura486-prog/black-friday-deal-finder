// Wires the deal finder together: reads the toolbar state, filters and sorts
// the deals, and renders the cards. No network: the deals live in data.js.

import { DEALS, CHECKED_DATE } from './data.js';
import { categoriesOf, merchantsOf, filterDeals, sortDeals, topPicks } from './filters.js';
import { dealCard, pickCard, statsHtml } from './render.js';

const state = { query: '', category: '全部', store: '全部', minDiscount: 0, verifiedOnly: false, sort: 'discount' };

const grid = document.getElementById('grid');
const empty = document.getElementById('empty');
const resultLine = document.getElementById('resultLine');
const searchInput = document.getElementById('search');
const sortSelect = document.getElementById('sort');
const storeSelect = document.getElementById('store');
const discountSelect = document.getElementById('minDiscount');
const verifiedBox = document.getElementById('verifiedOnly');
const categoriesBox = document.getElementById('categories');
const resetButton = document.getElementById('reset');

document.getElementById('stats').innerHTML = statsHtml(DEALS);
document.getElementById('picks').innerHTML =
  `<h2 class="picks-title" hidden>今日最值得看</h2>` +
  topPicks(DEALS)
    .map((deal, i) => pickCard(deal, i + 1))
    .join('');

for (const name of merchantsOf(DEALS)) {
  const option = document.createElement('option');
  option.value = name;
  option.textContent = name;
  storeSelect.append(option);
}
storeSelect.insertAdjacentHTML('afterbegin', '<option value="全部">全部商店</option>');
storeSelect.value = '全部';

for (const name of ['全部', ...categoriesOf(DEALS)]) {
  const chip = document.createElement('button');
  chip.type = 'button';
  chip.className = 'chip';
  chip.textContent = name;
  chip.setAttribute('aria-pressed', name === '全部' ? 'true' : 'false');
  chip.addEventListener('click', () => {
    state.category = name;
    for (const other of categoriesBox.querySelectorAll('.chip')) {
      other.setAttribute('aria-pressed', other === chip ? 'true' : 'false');
    }
    render();
  });
  categoriesBox.append(chip);
}

function render() {
  window.__shotReady = false;
  const shown = sortDeals(filterDeals(DEALS, state), state.sort);
  grid.innerHTML = shown.map(dealCard).join('');
  empty.hidden = shown.length !== 0;
  const active = [];
  if (state.query) active.push(`含“${state.query}”`);
  if (state.category !== '全部') active.push(state.category);
  if (state.store !== '全部') active.push(state.store);
  if (state.minDiscount > 0) active.push(`至少 −${state.minDiscount}%`);
  if (state.verifiedOnly) active.push('只看已核实');
  resultLine.textContent =
    `共 ${DEALS.length} 个优惠，当前显示 ${shown.length} 个` +
    (active.length ? `（${active.join(' · ')}）` : '') +
    ` · 价格核查于 ${CHECKED_DATE}`;
  window.__shotReady = true;
}

function resetFilters() {
  state.query = '';
  state.category = '全部';
  state.store = '全部';
  state.minDiscount = 0;
  state.verifiedOnly = false;
  state.sort = 'discount';
  searchInput.value = '';
  sortSelect.value = 'discount';
  storeSelect.value = '全部';
  discountSelect.value = '0';
  verifiedBox.checked = false;
  for (const chip of categoriesBox.querySelectorAll('.chip')) {
    chip.setAttribute('aria-pressed', chip.textContent === '全部' ? 'true' : 'false');
  }
  render();
}

searchInput.addEventListener('input', () => {
  state.query = searchInput.value;
  render();
});
sortSelect.addEventListener('change', () => {
  state.sort = sortSelect.value;
  render();
});
storeSelect.addEventListener('change', () => {
  state.store = storeSelect.value;
  render();
});
discountSelect.addEventListener('change', () => {
  state.minDiscount = Number(discountSelect.value);
  render();
});
verifiedBox.addEventListener('change', () => {
  state.verifiedOnly = verifiedBox.checked;
  render();
});
resetButton.addEventListener('click', resetFilters);

render();
