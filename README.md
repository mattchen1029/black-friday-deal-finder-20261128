[![Black Friday Deal Finder](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![Rank](https://make.fun/badge/black-friday-deal-finder-01/mattchen1029/black-friday-deal-finder-20261128/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![Reward](https://make.fun/badge/black-friday-deal-finder-01/mattchen1029/black-friday-deal-finder-20261128/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01)

# Deal Beacon — Black Friday 2026

A deal finder for Black Friday and Cyber Monday shoppers, entered in the [Black Friday deal finder bounty](https://make.fun/bounty/black-friday-deal-finder-01) on make.fun.

## What it is

**34 real deals** across 8 categories (Audio, Laptops, TVs, Smart Home, Kitchen, Home & Cleaning, Beauty, Toys & Games) from 4 stores — Amazon, Best Buy, Target and Walmart. Every price was read on **November 28, 2026** at the named store or in a deals roundup that names that store, and every deal carries its check date and its source on the card.

Each deal has an honest verdict:

- **New low** — the lowest price reported for that product (an all-time low, or the cheapest anywhere this weekend)
- **Strong price** — a genuinely large cut, usually 30% or more off
- **Routine sale** — a real discount, but a small one, or a price the product hits often

Where the same product is cheaper or dearer elsewhere, the detail page shows a **cross-store price comparison** (AirPods Pro 3, MacBook Air M5, MacBook Neo, AirPods Max 2, AirTag 2, Apple Watch Series 12).

## How it works

- **Search** — matches product name, store and category
- **Filters** — category chips, store, minimum discount (20/30/40/50%), and verdict
- **Sort** — biggest discount, biggest dollar saving, lowest price, best verdict first, or A–Z
- **Detail pages** — click any deal for its full verdict, the cross-store comparison and where the price was checked

## Run it

The site is plain static files under `app/` — no build step, no network requests. Serve `app/` with any static server:

```sh
cd app && python3 -m http.server 8080
```

Then open http://localhost:8080. `main.ts` (Node 22, standard library only) hands the entry in: it copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with the vendored make.fun library:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Files

- `app/index.html` — the page shell: header, search and filter controls, deal grid
- `app/style.css` — the midnight-sale look (deep navy, gold, red for the cut)
- `app/deals.js` — the 34 checked deals, each with store, prices, source and verdict
- `app/filters.js` — searching, filtering, sorting and the summary numbers
- `app/render.js` — deal cards and the detail view
- `app/main.js` — wiring: controls, hash routing (`#/deal/<id>`), rendering
- `main.ts` — the hand-in program
- `vendor/makefun-frontend.ts` — the kit's dossier library, unchanged
- `screenshots/` — renders of the site running in a browser
