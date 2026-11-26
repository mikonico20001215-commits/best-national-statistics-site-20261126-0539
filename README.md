# Canada by the Numbers

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/mikonico20001215-commits/best-national-statistics-site-20261126-0539/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/mikonico20001215-commits/best-national-statistics-site-20261126-0539/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

An independent, working national-statistics site for Canada. Eight pages —
overview dashboard, population, economy, labour, prices, trade, provinces
& territories, and data & sources — with real, sourced figures (Statistics
Canada, Bank of Canada, World Bank, IMF), charts drawn in plain Canvas 2D,
and every control doing what it says: searchable indicators, chart range
and type toggles, a province picker, a sortable comparison table, and a
CPI converter that turns an amount from one year into another year's dollars.

## Run it

```sh
node serve.ts
```

Then open <http://localhost:8080>. The site is static files under `app/`
only — no build step, no libraries, no network requests. It works on a
desktop and on a phone.

## Hand it in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `app/` and `screenshots/` to the output directory and
writes `dossier.json` with the vendored `vendor/makefun-frontend.ts`.
