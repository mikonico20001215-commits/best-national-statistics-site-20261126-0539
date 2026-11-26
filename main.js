// Canada by the Numbers — routing, chart drawing and controls.
//
//   #/               overview dashboard (searchable indicators)
//   #/population     population, age structure, provincial populations
//   #/economy        GDP and growth
//   #/labour         unemployment and employment
//   #/prices         inflation and the "what was it worth" converter
//   #/trade          exports, imports and partners
//   #/provinces      sortable comparison table
//   #/about-data     sources and reading notes
//
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { ageStructure, economy, indicators, labour, population, prices, provinces, trade } from './data.js';
import { barChart, hbarChart, lineChart } from './charts.js';
import { aboutPage, economyPage, labourPage, missing, overview, populationPage, pricesPage, provincesPage, tradePage } from './views.js';

const app = document.getElementById('app');
let currentDraw = null;

function sliceSeries(series, range) {
  if (range === '5') return series.slice(-5);
  if (range === '10') return series.slice(-10);
  return series;
}

function drawOverview() {
  const c = document.getElementById('chart-pop-mini');
  if (c) lineChart(c, population.series.map((p) => ({ x: p.year, y: p.pop })), {
    format: (v) => `${v.toFixed(0)}M`, aria: 'Population in millions, 2015 to 2025',
  });
  const search = document.getElementById('indicator-search');
  if (search) {
    search.addEventListener('input', () => {
      const q = search.value.trim().toLowerCase();
      let shown = 0;
      document.querySelectorAll('#indicator-cards .card').forEach((card) => {
        const hit = !q || card.dataset.search.includes(q);
        card.style.display = hit ? '' : 'none';
        if (hit) shown++;
      });
      document.getElementById('search-empty').hidden = shown > 0;
    });
  }
}

function drawPopulation() {
  const canvas = document.getElementById('chart-pop');
  let range = '10';
  const render = () => {
    lineChart(canvas, sliceSeries(population.series, range).map((p) => ({ x: p.year, y: p.pop })), {
      format: (v) => `${v.toFixed(1)}M`, aria: 'Population in millions by year',
    });
  };
  render();
  document.querySelectorAll('[data-range]').forEach((b) => {
    b.addEventListener('click', () => {
      range = b.dataset.range;
      document.querySelectorAll('[data-range]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      render();
    });
  });
  const age = document.getElementById('chart-age');
  if (age) hbarChart(age, ageStructure.groups.map((g) => ({ x: g.label, y: g.pct })), {
    format: (v) => `${v.toFixed(1)}%`, aria: 'Share of population by age group',
  });
  const prov = document.getElementById('chart-prov-pop');
  const note = document.getElementById('province-note');
  let highlight = -1;
  const drawProv = () => {
    hbarChart(prov, provinces.map((p) => ({ x: p.name, y: p.pop / 1000000 })), {
      format: (v) => `${v.toFixed(2)}M`, highlight,
      aria: 'Population by province in millions',
    });
  };
  drawProv();
  document.getElementById('province-picker').addEventListener('change', (e) => {
    const code = e.target.value;
    highlight = provinces.findIndex((p) => p.code === code);
    drawProv();
    if (highlight >= 0) {
      const p = provinces[highlight];
      const total = provinces.reduce((s, x) => s + x.pop, 0);
      note.textContent = `${p.name}: ${p.pop.toLocaleString('en-CA')} people — ${((p.pop / total) * 100).toFixed(1)}% of Canada. Capital: ${p.capital}.`;
    } else {
      note.textContent = 'Ontario holds 38.9% of Canadians; the four largest provinces hold 86.5%.';
    }
  });
}

function drawEconomy() {
  const canvas = document.getElementById('chart-gdp');
  let type = 'bar';
  const render = () => {
    const pts = economy.nominalSeries.map((d) => ({ x: d.year, y: d.v }));
    if (type === 'bar') {
      barChart(canvas, pts, { format: (v) => `$${(v / 1000).toFixed(2)}T`, showValues: false, aria: 'Nominal GDP in billions of Canadian dollars by year' });
    } else {
      lineChart(canvas, pts, { format: (v) => `$${(v / 1000).toFixed(2)}T`, aria: 'Nominal GDP in billions of Canadian dollars by year' });
    }
  };
  render();
  document.querySelectorAll('[data-chart]').forEach((b) => {
    b.addEventListener('click', () => {
      type = b.dataset.chart;
      document.querySelectorAll('[data-chart]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      render();
    });
  });
  const growth = document.getElementById('chart-growth');
  if (growth) lineChart(growth, economy.growthSeries.map((d) => ({ x: d.year, y: d.g })), {
    format: (v) => `${v.toFixed(1)}%`, aria: 'Real GDP growth in percent by year',
  });
}

function drawLabour() {
  const canvas = document.getElementById('chart-unemp');
  let range = 'all';
  const render = () => {
    lineChart(canvas, sliceSeries(labour.unempSeries, range).map((d) => ({ x: d.year, y: d.u })), {
      format: (v) => `${v.toFixed(1)}%`, aria: 'Unemployment rate in percent by year',
    });
  };
  render();
  document.querySelectorAll('[data-range]').forEach((b) => {
    b.addEventListener('click', () => {
      range = b.dataset.range;
      document.querySelectorAll('[data-range]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      render();
    });
  });
  const groups = document.getElementById('chart-groups');
  if (groups) hbarChart(groups, labour.groupsOct2025.map((g) => ({ x: g.label, y: g.u })), {
    format: (v) => `${v.toFixed(1)}%`, aria: 'Unemployment rate by group, October 2025',
  });
  const prov = document.getElementById('chart-prov-unemp');
  if (prov) hbarChart(prov, provinces.filter((p) => p.unemp !== null).map((p) => ({ x: p.name, y: p.unemp })), {
    format: (v) => `${v.toFixed(1)}%`, aria: 'Unemployment rate by province, October 2025',
  });
}

function drawPrices() {
  const c = document.getElementById('chart-cpi');
  if (c) lineChart(c, prices.inflationSeries.map((d) => ({ x: d.year, y: d.i })), {
    format: (v) => `${v.toFixed(1)}%`, aria: 'Annual average inflation in percent by year',
  });
  const form = document.getElementById('worth-form');
  const result = document.getElementById('worth-result');
  const convert = () => {
    const amount = Number(document.getElementById('worth-amount').value);
    const from = Number(document.getElementById('worth-from').value);
    const to = Number(document.getElementById('worth-to').value);
    if (!amount || amount <= 0) { result.textContent = 'Enter an amount greater than zero.'; return; }
    const fi = prices.cpiIndex.find((r) => r.year === from);
    const ti = prices.cpiIndex.find((r) => r.year === to);
    const value = (amount * ti.v) / fi.v;
    result.textContent = `$${amount.toLocaleString('en-CA')} in ${from} buys what $${value.toFixed(2)} buys in ${to} (CPI ${fi.v} → ${ti.v}).`;
  };
  form.addEventListener('submit', (e) => { e.preventDefault(); convert(); });
  form.addEventListener('change', convert);
  convert();
}

function drawTrade() {
  const c = document.getElementById('chart-trade');
  if (c) barChart(c, [
    { x: 'Exports', y: trade.exports },
    { x: 'Imports', y: trade.imports },
  ], { format: (v) => `$${v.toFixed(1)}B`, showValues: true, aria: 'Merchandise exports and imports in billions of dollars, 2024' });
  const cats = document.getElementById('chart-cats');
  const note = document.getElementById('trade-note');
  let kind = 'exports';
  const render = () => {
    const list = kind === 'exports' ? trade.exportCategories : trade.importCategories;
    hbarChart(cats, list.map((d) => ({ x: d.label, y: d.v })), {
      format: (v) => `$${v.toFixed(1)}B`, aria: `Top ${kind} categories in billions of dollars, 2024`,
    });
    note.textContent = kind === 'exports'
      ? 'Energy products were the top export by far at $195.3 billion, with 88.0% of them going to the United States.'
      : 'Consumer goods were the top import at $157.0 billion, with 36.2% of them of United States origin.';
  };
  render();
  document.querySelectorAll('[data-trade]').forEach((b) => {
    b.addEventListener('click', () => {
      kind = b.dataset.trade;
      document.querySelectorAll('[data-trade]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      render();
    });
  });
}

function drawProvinces() {
  const table = document.getElementById('prov-table');
  const detail = document.getElementById('prov-detail-text');
  const select = document.getElementById('prov-select');
  const showDetail = (code) => {
    const p = provinces.find((x) => x.code === code);
    if (!p) { detail.textContent = 'Select a row above, or pick a place:'; return; }
    const total = provinces.reduce((s, x) => s + x.pop, 0);
    detail.textContent = `${p.name} — population ${p.pop.toLocaleString('en-CA')} (${((p.pop / total) * 100).toFixed(1)}% of Canada), capital ${p.capital}. Unemployment, October 2025: ${p.unemp === null ? 'not available in the releases checked' : `${p.unemp.toFixed(1)}%`}.`;
    select.value = code;
  };
  table.querySelectorAll('tbody tr').forEach((row) => {
    row.addEventListener('click', () => showDetail(row.dataset.code));
  });
  select.addEventListener('change', (e) => showDetail(e.target.value));
  table.querySelectorAll('th[data-sort]').forEach((th, col) => {
    th.addEventListener('click', () => {
      const tbody = table.querySelector('tbody');
      const rows = [...tbody.querySelectorAll('tr')];
      const numeric = th.dataset.sort === 'num';
      const current = th.getAttribute('aria-sort');
      const asc = current !== 'ascending';
      table.querySelectorAll('th').forEach((h) => h.setAttribute('aria-sort', 'none'));
      th.setAttribute('aria-sort', asc ? 'ascending' : 'descending');
      rows.sort((a, b) => {
        const av = a.children[col].dataset.value ?? a.children[col].textContent;
        const bv = b.children[col].dataset.value ?? b.children[col].textContent;
        const cmp = numeric ? Number(av) - Number(bv) : String(av).localeCompare(String(bv));
        return asc ? cmp : -cmp;
      });
      rows.forEach((r) => tbody.appendChild(r));
    });
  });
  const bars = document.getElementById('chart-prov-bars');
  if (bars) hbarChart(bars, provinces.map((p) => ({ x: p.name, y: p.pop / 1000000 })), {
    format: (v) => `${v.toFixed(2)}M`, aria: 'Population by province in millions',
  });
}

const routes = {
  '/': [overview, drawOverview],
  '/population': [populationPage, drawPopulation],
  '/economy': [economyPage, drawEconomy],
  '/labour': [labourPage, drawLabour],
  '/prices': [pricesPage, drawPrices],
  '/trade': [tradePage, drawTrade],
  '/provinces': [provincesPage, drawProvinces],
  '/about-data': [aboutPage, null],
};

function render() {
  window.__shotReady = false;
  const path = (location.hash.match(/^#(\/[^?]*)/) || [])[1] || '/';
  const [view, draw] = routes[path] || [missing, null];
  const titles = {
    '/': 'Canada by the Numbers',
    '/population': 'Population | Canada by the Numbers',
    '/economy': 'Economy | Canada by the Numbers',
    '/labour': 'Labour | Canada by the Numbers',
    '/prices': 'Prices | Canada by the Numbers',
    '/trade': 'Trade | Canada by the Numbers',
    '/provinces': 'Provinces & territories | Canada by the Numbers',
    '/about-data': 'Data & sources | Canada by the Numbers',
  };
  document.title = titles[path] || 'Not found | Canada by the Numbers';
  document.querySelectorAll('nav a').forEach((a) => {
    a.setAttribute('aria-current', a.getAttribute('href') === `#${path}` ? 'page' : 'false');
  });
  app.innerHTML = view();
  currentDraw = draw;
  if (draw) draw();
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener('hashchange', render);
window.addEventListener('resize', () => { if (currentDraw) currentDraw(); });
render();
