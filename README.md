[![make.fun bounty](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/Sakura486-prog/black-friday-deal-finder/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/Sakura486-prog/black-friday-deal-finder/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01)

# 黑五验价所 — Black Friday Deal Finder

A static deal-finder site for Black Friday 2026, entered in the
[make.fun Black Friday deal finder bounty](https://make.fun/bounty/black-friday-deal-finder-01):
36 real deals, each with its product, store, store link (where a citable one
exists), sale price, usual price, discount, and the date its price was
checked — plus an honest "is it really a deal" signal with its evidence.
Search and filters by category, store and discount all work client-side,
on desktop and on a phone, with zero network requests.

## How the deals were checked

Every price was checked on **2026-11-26** at the store or in a deals source
that names the store, from the research report in
`data/deals.json` (source: `research_notes/black-friday-2026-deals-20261125-1937/report.md`).
Each card states its check date and its source. Three deals are marked
**未核实** (unverified) with a clear caveat: their exact prices were only
visible after login or came from secondary reposts / community roundups, so
the site says so instead of presenting them as confirmed.

The verdict on each card is one of **强力好价** (strong), **常规优惠**
(routine), **先涨后降** (inflated — e.g. Meta Quest 3S, raised from $299.99
to $349.99 in April 2026, so $296.99 is still above the 2025 Black Friday
price of $249.99), or **未核实**. No deal is called a new low: no verified
deal in the report is stated to be one.

Store links use only URLs named in the research report or its notes. Where
no citable store/product URL exists for a deal, the card says
"直达链接未在来源中提供" and links to the cited source page instead —
no URL was invented.

## Run it

```sh
node serve.ts            # serves app/ at http://localhost:8080
```

No build step, no dependencies. `app/` is plain static files: `index.html`,
`style.css`, and ES modules (`main.js`, `render.js`, `filters.js`,
`verdict.js`, `data.js`). Nothing is fetched from another origin.

## Hand in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) copies `app/` and `screenshots/`
to the output directory and writes `dossier.json` with the vendored
`vendor/makefun-frontend.ts`. Running it twice writes identical bytes.

## Layout

- `app/` — the site
- `app/data.js` — the 36 deals (generated from `data/deals.json`, the only
  deal source, with store/source URLs and verdicts added from the report)
- `screenshots/` — 4 real renders of the site in a browser (cover, games
  filter, phone, discount filter)
- `main.ts` — the hand-in program
- `serve.ts` — local dev server
- `vendor/makefun-frontend.ts` — the kit's dossier library, unchanged
- `LICENSE` — MIT
