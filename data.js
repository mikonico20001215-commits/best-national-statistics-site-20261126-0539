// Canada by the Numbers — the figures behind the site.
//
// Every number here was checked against a published release before it was
// written in. The source and the date of each figure are recorded next to it,
// and the Data & sources page in the site lists the same references. Nothing
// in this file is estimated by us: where a figure could not be verified it
// was left out.

// Population — Statistics Canada, Table 17-10-0009-01 (quarterly estimates).
// July 1 figures are the annual estimates; the latest point is the
// preliminary October 1, 2025 estimate (released December 17, 2025).
export const population = {
  latest: { value: 41575585, label: '41,575,585', date: 'October 1, 2025' },
  quarterlyChange: { value: -76068, pct: -0.2, note: 'July 1 to October 1, 2025' },
  nonPermanent: { value: 2847737, pct: 6.8, date: 'October 1, 2025' },
  // July 1 population, millions, 2015-2025 (2025 preliminary).
  series: [
    { year: 2015, pop: 35.7 }, { year: 2016, pop: 36.1 }, { year: 2017, pop: 36.5 },
    { year: 2018, pop: 37.1 }, { year: 2019, pop: 37.6 }, { year: 2020, pop: 38.0 },
    { year: 2021, pop: 38.2 }, { year: 2022, pop: 38.9 }, { year: 2023, pop: 40.1 },
    { year: 2024, pop: 41.3 }, { year: 2025, pop: 41.7 },
  ],
};

// Age structure — Statistics Canada, "Canada's population estimates:
// Age and gender, July 1, 2024" (released September 25, 2024).
export const ageStructure = {
  date: 'July 1, 2024',
  medianAge: 40.3,
  averageAge: 41.6,
  groups: [
    { label: 'Aged 0 to 14', pct: 15.2 },
    { label: 'Aged 15 to 64', pct: 65.9 },
    { label: 'Aged 65 and older', pct: 18.9 },
  ],
  oldestProvince: { name: 'Newfoundland and Labrador', medianAge: 47.8 },
  youngestProvince: { name: 'Nunavut', medianAge: 26.8 },
};

// Provinces and territories — population: Statistics Canada Table
// 17-10-0009-01, October 1, 2025 (preliminary). Unemployment: Labour Force
// Survey, October 2025, seasonally adjusted.
export const provinces = [
  { code: 'ON', name: 'Ontario', pop: 16191372, unemp: 7.6, capital: 'Toronto' },
  { code: 'QC', name: 'Quebec', pop: 9058089, unemp: 5.3, capital: 'Quebec City' },
  { code: 'BC', name: 'British Columbia', pop: 5683201, unemp: 6.6, capital: 'Victoria' },
  { code: 'AB', name: 'Alberta', pop: 5040871, unemp: 7.8, capital: 'Edmonton' },
  { code: 'MB', name: 'Manitoba', pop: 1507057, unemp: 5.8, capital: 'Winnipeg' },
  { code: 'SK', name: 'Saskatchewan', pop: 1266234, unemp: 5.5, capital: 'Regina' },
  { code: 'NS', name: 'Nova Scotia', pop: 1091857, unemp: 6.7, capital: 'Halifax' },
  { code: 'NB', name: 'New Brunswick', pop: 868630, unemp: 7.9, capital: 'Fredericton' },
  { code: 'NL', name: 'Newfoundland and Labrador', pop: 549738, unemp: 10.1, capital: "St. John's" },
  { code: 'PE', name: 'Prince Edward Island', pop: 182508, unemp: 8.5, capital: 'Charlottetown' },
  { code: 'YT', name: 'Yukon', pop: 48261, unemp: 4.9, capital: 'Whitehorse' },
  // Territories are published as three-month moving averages; the October
  // 2025 figures for the Northwest Territories and Nunavut were not in the
  // releases checked, so they are shown as not available rather than guessed.
  { code: 'NT', name: 'Northwest Territories', pop: 45848, unemp: null, capital: 'Yellowknife' },
  { code: 'NU', name: 'Nunavut', pop: 41919, unemp: null, capital: 'Iqaluit' },
];

// Economy — nominal GDP: Statistics Canada, Income and Expenditure Accounts
// (revised November 28, 2025). Real growth: World Bank, World Development
// Indicators. GDP per capita: IMF, World Economic Outlook (2024).
export const economy = {
  nominalGdp2024: { value: 3108.6, label: '$3,108.6 billion', unit: 'CAD, 2024' },
  nominalGdpUsd2024: { value: 2.42, label: 'US$2.42 trillion', unit: 'IMF, 2024' },
  gdpPerCapitaUsd2024: { value: 60745, label: 'US$60,745', unit: 'IMF, 2024' },
  realGrowth2024: 1.5,
  // Real GDP growth, annual %, 2015-2024 (World Bank WDI).
  growthSeries: [
    { year: 2015, g: 0.7 }, { year: 2016, g: 1.0 }, { year: 2017, g: 3.0 },
    { year: 2018, g: 2.8 }, { year: 2019, g: 1.9 }, { year: 2020, g: -5.1 },
    { year: 2021, g: 5.3 }, { year: 2022, g: 3.8 }, { year: 2023, g: 1.5 },
    { year: 2024, g: 1.5 },
  ],
  // Nominal GDP, CAD billions, 2015-2024 (Statistics Canada, revised series).
  nominalSeries: [
    { year: 2015, v: 1990.3 }, { year: 2016, v: 2027.0 }, { year: 2017, v: 2141.1 },
    { year: 2018, v: 2222.4 }, { year: 2019, v: 2302.4 }, { year: 2020, v: 2209.5 },
    { year: 2021, v: 2556.5 }, { year: 2022, v: 2864.2 }, { year: 2023, v: 2965.2 },
    { year: 2024, v: 3108.6 },
  ],
};

// Labour — Statistics Canada, Labour Force Survey, October 2025
// (released November 7, 2025), seasonally adjusted unless noted.
// Annual average unemployment rates: LFS annual averages.
export const labour = {
  latest: { date: 'October 2025', unemp: 6.9, employed: 21082000, labourForce: 22639100, empRate: 60.8, youthUnemp: 14.1 },
  unempSeries: [
    { year: 2015, u: 6.9 }, { year: 2016, u: 7.0 }, { year: 2017, u: 6.3 },
    { year: 2018, u: 5.8 }, { year: 2019, u: 5.7 }, { year: 2020, u: 9.6 },
    { year: 2021, u: 7.5 }, { year: 2022, u: 5.3 }, { year: 2023, u: 5.4 },
    { year: 2024, u: 6.3 }, { year: 2025, u: 6.9 },
  ],
  groupsOct2025: [
    { label: 'Youth, aged 15 to 24', u: 14.1 },
    { label: 'Core-aged men, 25 to 54', u: 6.0 },
    { label: 'Core-aged women, 25 to 54', u: 5.7 },
    { label: 'Aged 55 and older', u: 5.3 },
  ],
  monthlyNote: 'October 2025 added 66,600 jobs, the second straight monthly gain.',
};

// Prices — Statistics Canada, Consumer Price Index.
// Annual average inflation: CPI annual review (2025: 2.1%, 2024: 2.4%).
// Annual average CPI index, 2002 = 100, Table 18-10-0005-01.
export const prices = {
  latest: { date: 'October 2025', yoy: 2.2, note: 'CPI rose 2.2% year over year in October 2025' },
  annualAverage2025: 2.1,
  policyRate: { value: 2.25, date: 'October 29, 2025', source: 'Bank of Canada' },
  inflationSeries: [
    { year: 2015, i: 1.1 }, { year: 2016, i: 1.4 }, { year: 2017, i: 1.6 },
    { year: 2018, i: 2.3 }, { year: 2019, i: 1.9 }, { year: 2020, i: 0.7 },
    { year: 2021, i: 3.4 }, { year: 2022, i: 6.8 }, { year: 2023, i: 3.9 },
    { year: 2024, i: 2.4 }, { year: 2025, i: 2.1 },
  ],
  // Annual average CPI index, 2002 = 100 — powers the "what was it worth" tool.
  cpiIndex: [
    { year: 2015, v: 126.6 }, { year: 2016, v: 128.4 }, { year: 2017, v: 130.4 },
    { year: 2018, v: 133.4 }, { year: 2019, v: 136.0 }, { year: 2020, v: 137.0 },
    { year: 2021, v: 141.6 }, { year: 2022, v: 151.2 }, { year: 2023, v: 157.1 },
    { year: 2024, v: 160.9 }, { year: 2025, v: 164.2 },
  ],
};

// Trade — Statistics Canada / Global Affairs Canada, customs basis, 2024.
// Domestic exports $721.1B; imports $765.7B; United States took 75.9% of
// exports and supplied 49.2% of imports (country of origin).
export const trade = {
  year: 2024,
  exports: 721.1,
  imports: 765.7,
  deficit: 44.5,
  usExportShare: 75.9,
  usExportValue: 547.4,
  usImportShare: 49.2,
  exportCategories: [
    { label: 'Energy products', v: 195.3, usShare: 88.0 },
    { label: 'Metal and non-metallic mineral products', v: 91.7, usShare: 56.9 },
    { label: 'Motor vehicles and parts', v: 80.3, usShare: 94.1 },
  ],
  importCategories: [
    { label: 'Consumer goods', v: 157.0, usShare: 36.2 },
    { label: 'Motor vehicles and parts', v: 141.6, usShare: 57.9 },
    { label: 'Energy products', v: 40.1, usShare: 72.7 },
  ],
};

// The overview dashboard: every card is searchable from the home page.
export const indicators = [
  { id: 'population', name: 'Population', value: '41.58 million', detail: 'October 1, 2025, preliminary', route: '#/population', keywords: 'people residents census demography growth' },
  { id: 'gdp', name: 'Nominal GDP', value: '$3.11 trillion', detail: 'CAD, 2024', route: '#/economy', keywords: 'economy output gross domestic product dollars' },
  { id: 'growth', name: 'Real GDP growth', value: '1.5%', detail: '2024, same pace as 2023', route: '#/economy', keywords: 'economy growth recession expansion' },
  { id: 'unemployment', name: 'Unemployment rate', value: '6.9%', detail: 'October 2025, seasonally adjusted', route: '#/labour', keywords: 'jobs labour employment jobless workers' },
  { id: 'employment', name: 'Employment', value: '21.08 million', detail: 'October 2025', route: '#/labour', keywords: 'jobs labour workers employed' },
  { id: 'inflation', name: 'Inflation (CPI)', value: '2.1%', detail: 'Annual average, 2025', route: '#/prices', keywords: 'prices cpi cost of living inflation' },
  { id: 'policy-rate', name: 'Policy interest rate', value: '2.25%', detail: 'Bank of Canada, October 29, 2025', route: '#/prices', keywords: 'interest rate bank of canada borrowing mortgage' },
  { id: 'exports', name: 'Merchandise exports', value: '$721.1 billion', detail: '2024, customs basis', route: '#/trade', keywords: 'trade exports goods us' },
  { id: 'imports', name: 'Merchandise imports', value: '$765.7 billion', detail: '2024, customs basis', route: '#/trade', keywords: 'trade imports goods' },
  { id: 'median-age', name: 'Median age', value: '40.3 years', detail: 'July 1, 2024', route: '#/population', keywords: 'age median ageing demographics' },
  { id: 'ontario', name: 'Largest province', value: 'Ontario, 16.19 million', detail: 'October 1, 2025', route: '#/provinces', keywords: 'ontario province toronto population' },
  { id: 'youth', name: 'Youth unemployment', value: '14.1%', detail: 'Aged 15 to 24, October 2025', route: '#/labour', keywords: 'youth young jobs students' },
];
