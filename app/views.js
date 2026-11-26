// Page templates for Canada by the Numbers. Every view is plain HTML built
// from the figures in data.js; charts are <canvas> elements that main.js
// draws after the view is inserted. Every figure carries its source and date.

import { ageStructure, economy, indicators, labour, population, prices, provinces, trade } from './data.js';

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const fmtPop = (n) => n.toLocaleString('en-CA');
const fmtMoney = (n) => `$${n.toLocaleString('en-CA')}`;
const source = (text) => `<p class="source">Source: ${esc(text)}</p>`;

function kpiCard(ind) {
  return `<a class="card" href="${ind.route}" data-search="${esc((ind.name + ' ' + ind.value + ' ' + ind.keywords).toLowerCase())}">
    <span class="card-name">${esc(ind.name)}</span>
    <span class="card-value">${esc(ind.value)}</span>
    <span class="card-detail">${esc(ind.detail)}</span>
  </a>`;
}

export function overview() {
  return `<h1>Canada, by the numbers</h1>
<p class="lede">The country's headline statistics, each with its source and date —
no estimates of ours, no figures without a publisher behind them.</p>
<label class="search">Search the indicators
  <input id="indicator-search" type="search" placeholder="Try “jobs”, “prices”, “Ontario”…" autocomplete="off">
</label>
<div class="cards" id="indicator-cards">${indicators.map(kpiCard).join('')}</div>
<p class="empty" id="search-empty" hidden>No indicator matches that search. Try “jobs”, “trade” or “prices”.</p>
<section>
  <h2>Population growth, 2015–2025</h2>
  <canvas id="chart-pop-mini" data-height="240"></canvas>
  ${source('Statistics Canada, Table 17-10-0009-01, July 1 estimates; 2025 preliminary.')}
  <p><a href="#/population">Population in full &rarr;</a></p>
</section>
<section>
  <h2>At a glance</h2>
  <ul class="facts">
    <li>Canada's population stood at <strong>41,575,585 on October 1, 2025</strong> — down 76,068 in the quarter, the first quarterly fall since the pandemic, driven by fewer non-permanent residents.</li>
    <li>Real GDP grew <strong>1.5% in 2024</strong>, the same pace as 2023; nominal GDP reached <strong>$3.11 trillion</strong>.</li>
    <li>Unemployment was <strong>6.9% in October 2025</strong>, with 66,600 jobs added in the month.</li>
    <li>Consumer prices rose <strong>2.1% on an annual average basis in 2025</strong>; the Bank of Canada's policy rate is <strong>2.25%</strong>.</li>
  </ul>
  ${source('Statistics Canada, The Daily; Bank of Canada, October 29, 2025.')}
</section>`;
}

export function populationPage() {
  const range = `<div class="toggle" role="group" aria-label="Chart range">
    <button data-range="5" aria-pressed="false">Last 5 years</button>
    <button data-range="10" aria-pressed="true">Last 10 years</button>
    <button data-range="all" aria-pressed="false">All years</button>
  </div>`;
  return `<h1>Population</h1>
<p class="lede">41,575,585 people on October 1, 2025 — and how the country got there.</p>
<div class="stat-row">
  <div class="stat"><span class="stat-value">41,575,585</span><span class="stat-label">Population, October 1, 2025 (preliminary)</span></div>
  <div class="stat"><span class="stat-value">&minus;76,068</span><span class="stat-label">Change in the third quarter of 2025 (&minus;0.2%)</span></div>
  <div class="stat"><span class="stat-value">2,847,737</span><span class="stat-label">Non-permanent residents — 6.8% of the population</span></div>
</div>
<section>
  <h2>Population, July 1 each year</h2>
  ${range}
  <canvas id="chart-pop" data-height="280"></canvas>
  ${source('Statistics Canada, Table 17-10-0009-01. July 1 estimates; 2025 preliminary; October 1, 2025 figure from The Daily, December 17, 2025.')}
  <p>The quarterly fall in late 2025 was the largest drop in non-permanent residents on record — 176,479 fewer in one quarter — as temporary-resident numbers fell.</p>
</section>
<section>
  <h2>Age structure</h2>
  <canvas id="chart-age" data-height="120"></canvas>
  <p>Median age <strong>${ageStructure.medianAge} years</strong>, average age <strong>${ageStructure.averageAge} years</strong> (${ageStructure.date}). The oldest province is ${esc(ageStructure.oldestProvince.name)} (median ${ageStructure.oldestProvince.medianAge}); the youngest is ${esc(ageStructure.youngestProvince.name)} (median ${ageStructure.youngestProvince.medianAge}).</p>
  ${source('Statistics Canada, "Canada\'s population estimates: Age and gender, July 1, 2024", September 25, 2024.')}
</section>
<section>
  <h2>Where people live</h2>
  <label class="picker">Highlight a province
    <select id="province-picker">
      <option value="">All provinces</option>
      ${provinces.map((p) => `<option value="${p.code}">${esc(p.name)}</option>`).join('')}
    </select>
  </label>
  <canvas id="chart-prov-pop" data-height="120"></canvas>
  <p id="province-note">Ontario holds 38.9% of Canadians; the four largest provinces hold 86.5%.</p>
  ${source('Statistics Canada, Table 17-10-0009-01, October 1, 2025 (preliminary).')}
  <p><a href="#/provinces">Compare all provinces and territories &rarr;</a></p>
</section>`;
}

export function economyPage() {
  return `<h1>Economy</h1>
<p class="lede">Output, growth and what each Canadian's share of it is worth.</p>
<div class="stat-row">
  <div class="stat"><span class="stat-value">$3.11 trillion</span><span class="stat-label">Nominal GDP, 2024 (CAD)</span></div>
  <div class="stat"><span class="stat-value">US$2.42 trillion</span><span class="stat-label">Nominal GDP, 2024 (IMF)</span></div>
  <div class="stat"><span class="stat-value">US$60,745</span><span class="stat-label">GDP per capita, 2024 (IMF)</span></div>
  <div class="stat"><span class="stat-value">+1.5%</span><span class="stat-label">Real GDP growth, 2024</span></div>
</div>
<section>
  <h2>Nominal GDP, 2015–2024</h2>
  <div class="toggle" role="group" aria-label="Chart type">
    <button data-chart="bar" aria-pressed="true">Bars</button>
    <button data-chart="line" aria-pressed="false">Line</button>
  </div>
  <canvas id="chart-gdp" data-height="280"></canvas>
  ${source('Statistics Canada, Income and Expenditure Accounts, revised November 28, 2025.')}
</section>
<section>
  <h2>Real GDP growth, 2015–2024</h2>
  <canvas id="chart-growth" data-height="260"></canvas>
  <p>The pandemic year, 2020, saw output fall 5.1% — the sharpest annual drop in the series — followed by a 5.3% rebound in 2021. Growth has run at 1.5% in each of the last two years shown.</p>
  ${source('World Bank, World Development Indicators, annual % growth of GDP.')}
</section>
<section>
  <h2>How to read it</h2>
  <ul class="facts">
    <li><strong>Nominal GDP</strong> is the value of everything produced, at current prices.</li>
    <li><strong>Real growth</strong> strips out price changes, so it shows how much more was actually produced.</li>
    <li><strong>GDP per capita</strong> divides output by population — a rough gauge of average living standards, not of how income is shared.</li>
  </ul>
</section>`;
}

export function labourPage() {
  return `<h1>Labour</h1>
<p class="lede">Who is working, who is looking, and where the jobs are scarce.</p>
<div class="stat-row">
  <div class="stat"><span class="stat-value">6.9%</span><span class="stat-label">Unemployment rate, October 2025</span></div>
  <div class="stat"><span class="stat-value">21.08 million</span><span class="stat-label">Employed, October 2025</span></div>
  <div class="stat"><span class="stat-value">60.8%</span><span class="stat-label">Employment rate, October 2025</span></div>
  <div class="stat"><span class="stat-value">14.1%</span><span class="stat-label">Youth unemployment, aged 15 to 24</span></div>
</div>
<section>
  <h2>Unemployment rate, annual average</h2>
  <div class="toggle" role="group" aria-label="Chart range">
    <button data-range="5" aria-pressed="false">Last 5 years</button>
    <button data-range="all" aria-pressed="true">All years</button>
  </div>
  <canvas id="chart-unemp" data-height="260"></canvas>
  ${source('Statistics Canada, Labour Force Survey, annual averages; 2025 is the October 2025 monthly rate.')}
  <p>${esc(labour.monthlyNote)} The rate had reached 7.1% in August and September 2025, its highest since May 2016 outside the pandemic years.</p>
</section>
<section>
  <h2>Unemployment by group, October 2025</h2>
  <canvas id="chart-groups" data-height="120"></canvas>
  ${source('Statistics Canada, Labour Force Survey, October 2025, seasonally adjusted.')}
</section>
<section>
  <h2>Unemployment by province, October 2025</h2>
  <canvas id="chart-prov-unemp" data-height="120"></canvas>
  <p>Newfoundland and Labrador (10.1%) has the highest provincial rate; Quebec (5.3%) the lowest. Territorial rates are three-month moving averages and are not directly comparable.</p>
  ${source('Statistics Canada, Labour Force Survey, October 2025, seasonally adjusted.')}
</section>`;
}

export function pricesPage() {
  return `<h1>Prices</h1>
<p class="lede">What inflation has done to the dollar, and what the central bank is doing about it.</p>
<div class="stat-row">
  <div class="stat"><span class="stat-value">2.1%</span><span class="stat-label">CPI, annual average, 2025</span></div>
  <div class="stat"><span class="stat-value">2.2%</span><span class="stat-label">CPI, year over year, October 2025</span></div>
  <div class="stat"><span class="stat-value">2.25%</span><span class="stat-label">Bank of Canada policy rate, October 29, 2025</span></div>
</div>
<section>
  <h2>Annual average inflation, 2015–2025</h2>
  <canvas id="chart-cpi" data-height="260"></canvas>
  <p>Inflation peaked at 6.8% in 2022 — the highest annual average in forty years — and has since fallen back inside the Bank of Canada's 1% to 3% control range.</p>
  ${source('Statistics Canada, Consumer Price Index, annual review 2025; Table 18-10-0005-01.')}
</section>
<section>
  <h2>What was it worth?</h2>
  <p>Turn an amount from one year into another year's dollars, using the annual average CPI (2002 = 100).</p>
  <form id="worth-form" class="worth">
    <label>$ <input id="worth-amount" type="number" min="1" max="100000000" step="any" value="100" required></label>
    <label>in <select id="worth-from">${prices.cpiIndex.map((r) => `<option value="${r.year}">${r.year}</option>`).join('')}</select></label>
    <label>is worth in <select id="worth-to">${prices.cpiIndex.map((r) => `<option value="${r.year}"${r.year === 2025 ? ' selected' : ''}>${r.year}</option>`).join('')}</select></label>
    <button type="submit">Convert</button>
  </form>
  <p class="worth-result" id="worth-result" aria-live="polite"></p>
  ${source('Statistics Canada, Table 18-10-0005-01, annual average CPI.')}
</section>`;
}

export function tradePage() {
  const total = trade.exports + trade.imports;
  return `<h1>Trade</h1>
<p class="lede">What Canada sells, what it buys, and who it trades with — 2024, customs basis.</p>
<div class="stat-row">
  <div class="stat"><span class="stat-value">$721.1B</span><span class="stat-label">Merchandise exports, 2024</span></div>
  <div class="stat"><span class="stat-value">$765.7B</span><span class="stat-label">Merchandise imports, 2024</span></div>
  <div class="stat"><span class="stat-value">&minus;$44.5B</span><span class="stat-label">Merchandise trade balance, 2024</span></div>
  <div class="stat"><span class="stat-value">75.9%</span><span class="stat-label">Share of exports going to the United States</span></div>
</div>
<section>
  <h2>Exports and imports, 2024</h2>
  <canvas id="chart-trade" data-height="240"></canvas>
  <p>Exports grew 1.3% and imports 1.5% in 2024. Total merchandise trade was $${total.toFixed(1)} billion.</p>
  ${source('Statistics Canada, Table 12-10-0173-01; Global Affairs Canada, Chief Economist, May 2025.')}
</section>
<section>
  <h2>Top export and import categories</h2>
  <div class="toggle" role="group" aria-label="Trade categories">
    <button data-trade="exports" aria-pressed="true">Exports</button>
    <button data-trade="imports" aria-pressed="false">Imports</button>
  </div>
  <canvas id="chart-cats" data-height="120"></canvas>
  <p id="trade-note">Energy products were the top export by far at $195.3 billion, with 88.0% of them going to the United States.</p>
  ${source('Statistics Canada, Canadian international merchandise trade, February 2025 release.')}
</section>
<section>
  <h2>The United States dominates</h2>
  <ul class="facts">
    <li>Exports to the United States: <strong>$547.4 billion (75.9%)</strong> of all domestic exports.</li>
    <li>Imports from the United States: <strong>49.2%</strong> of all imports, on a country-of-origin basis.</li>
    <li>Motor vehicles and parts are the most US-bound category: <strong>94.1%</strong> of the $80.3 billion exported went south.</li>
  </ul>
</section>`;
}

export function provincesPage() {
  const total = provinces.reduce((s, p) => s + p.pop, 0);
  const rows = provinces
    .map((p) => `<tr data-code="${p.code}">
      <td>${esc(p.name)}</td>
      <td data-value="${p.pop}">${fmtPop(p.pop)}</td>
      <td data-value="${((p.pop / total) * 100).toFixed(2)}">${((p.pop / total) * 100).toFixed(1)}%</td>
      <td data-value="${p.unemp === null ? -1 : p.unemp}">${p.unemp === null ? 'n/a' : `${p.unemp.toFixed(1)}%`}</td>
      <td>${esc(p.capital)}</td>
    </tr>`)
    .join('');
  return `<h1>Provinces &amp; territories</h1>
<p class="lede">Thirteen jurisdictions, one table. Click any column heading to sort it; click a row to see that place's details.</p>
<table class="sortable" id="prov-table">
  <thead><tr>
    <th data-sort="text" aria-sort="none">Place</th>
    <th data-sort="num" aria-sort="none">Population</th>
    <th data-sort="num" aria-sort="none">Share of Canada</th>
    <th data-sort="num" aria-sort="none">Unemployment</th>
    <th data-sort="text" aria-sort="none">Capital</th>
  </tr></thead>
  <tbody>${rows}</tbody>
</table>
<p class="table-note">Population: October 1, 2025 (preliminary). Unemployment: October 2025, seasonally adjusted; territorial figures are three-month moving averages and are not shown where they were not in the releases checked.</p>
<section id="prov-detail">
  <h2>Place in focus</h2>
  <p id="prov-detail-text">Select a row above, or pick a place:</p>
  <label class="picker">Place
    <select id="prov-select">
      <option value="">— choose —</option>
      ${provinces.map((p) => `<option value="${p.code}">${esc(p.name)}</option>`).join('')}
    </select>
  </label>
</section>
<section>
  <h2>Population by place</h2>
  <canvas id="chart-prov-bars" data-height="120"></canvas>
  ${source('Statistics Canada, Table 17-10-0009-01, October 1, 2025; Labour Force Survey, October 2025.')}
</section>`;
}

export function aboutPage() {
  return `<h1>Data &amp; sources</h1>
<p class="lede">Every figure on this site comes from a published release. Nothing here is our own estimate, and nothing is shown without its source and date.</p>
<section>
  <h2>Sources used</h2>
  <table class="sources">
    <thead><tr><th>Figures</th><th>Publisher</th><th>Release</th></tr></thead>
    <tbody>
      <tr><td>Population, provinces, age structure</td><td>Statistics Canada</td><td>Demographic Estimates Program; Tables 17-10-0009-01 and 17-10-0005-01; The Daily, September 25, 2024 and December 17, 2025</td></tr>
      <tr><td>GDP, nominal</td><td>Statistics Canada</td><td>Income and Expenditure Accounts, revised November 28, 2025</td></tr>
      <tr><td>Real GDP growth</td><td>World Bank</td><td>World Development Indicators, annual % growth</td></tr>
      <tr><td>GDP per capita (US$)</td><td>International Monetary Fund</td><td>World Economic Outlook, 2024</td></tr>
      <tr><td>Employment, unemployment</td><td>Statistics Canada</td><td>Labour Force Survey, October 2025 (released November 7, 2025); Tables 14-10-0287-01/02</td></tr>
      <tr><td>Consumer prices, inflation</td><td>Statistics Canada</td><td>Consumer Price Index, annual review 2025; Table 18-10-0005-01</td></tr>
      <tr><td>Policy interest rate</td><td>Bank of Canada</td><td>Rate announcement, October 29, 2025</td></tr>
      <tr><td>Merchandise trade</td><td>Statistics Canada; Global Affairs Canada</td><td>Table 12-10-0173-01; Chief Economist annual review, May 2025</td></tr>
    </tbody>
  </table>
</section>
<section>
  <h2>How to read the figures</h2>
  <ul class="facts">
    <li><strong>Preliminary</strong> means Statistics Canada may revise the number in a later release; the latest population figures carry that label.</li>
    <li><strong>Seasonally adjusted</strong> labour figures have regular seasonal patterns removed, so one month can be compared with the next.</li>
    <li><strong>Customs basis</strong> trade figures count goods as they cross the border; the balance-of-payments basis used elsewhere can differ.</li>
    <li><strong>Annual average CPI</strong> compares the average price level of a whole year with the year before — not the same as a single month's year-over-year rate.</li>
  </ul>
</section>
<section>
  <h2>About this site</h2>
  <p>Canada by the Numbers is an independent explainer built from public releases. It is not affiliated with Statistics Canada, the Bank of Canada, the World Bank or the IMF, and it copies none of their branding, text or images. Figures are shown as published to late 2025; the site stores no personal data and makes no network requests.</p>
  <p><a href="#/">Back to the overview &rarr;</a></p>
</section>`;
}

export function missing() {
  return `<h1>Not found</h1>
<p>There is no page at this address. <a href="#/">Back to the overview</a>.</p>`;
}
