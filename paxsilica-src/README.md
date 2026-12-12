# Pax Silica and the Philippines

Fact-only static site served at **yobie.com/paxsilica**. Every number lives once in `data/facts.yaml` with its evidence label, as-of date and sources; pages refer to facts by name. The build refuses to publish if anything is unsourced, stale, inconsistent or off-base.

## One command

```bash
npm ci
npm run check      # build + all validations + validator self-test → prints "PROBLEMS: none" and "SELFTEST: all validator checks fire"
npm run serve      # preview at http://localhost:8080/paxsilica/
DEPLOY_TARGET=user@host:/var/www/yobie.com/paxsilica npm run deploy
```

`DEPLOY_TARGET` can be an rsync/SSH target, an `s3://` bucket path, or a local folder. Set `BASE_PATH` to build for a different path.

## What the build checks (any failure stops it)

1. Schema: every fact has a value, tier, as-of date and known sources; every source has publisher, title, URL, dates.
2. Derived facts are recomputed from their formulas; drift over 1% fails.
3. No bare numbers in page prose or summaries (years, law numbers, model names excepted).
4. Unknown facts, charts, maps or calculators referenced from a page.
5. Live facts (signing status, signatories, groundbreakings) reviewed within 60 days (warning after 30).
6. Internal links resolve under the base path.
7. Images only with a confirmed licence record in `data/images.yaml`.
8. Calculator and news-fetcher unit tests (`npm test`).
9. Map features carry name, tier and source.
10. Loaded-word lint on the site's own prose (list in `site.config.json`).
11. A published fact that changes without an entry in `data/corrections.yaml` fails (snapshot written on `--publish`).

`npm run selftest` injects one fault of each main kind into a temporary copy and confirms the build catches it.

## Layout

| Path | What |
| --- | --- |
| `content/*.md` | Pages. Tokens: `{{f:id}}` fact, `{{chart:id}}`, `{{map:id}}`, `{{calc:id}}`, `{{u:/path}}` link, `{{box:steelman|change|caveat}}…{{/box}}` |
| `data/facts.yaml` | All numbers. Tiers: M measured, P official projection, E industry estimate, D disputed (with `pos`), X derived (with `calc`), N no data |
| `data/sources.yaml` | Bibliography. `exact: false` marks the few sources still linking to a publisher home page |
| `data/charts.yaml`, `data/maps.yaml`, `data/geo/` | Build-time SVG charts; Leaflet maps with table fallbacks (`npm run geo` regenerates layers) |
| `data/claims.yaml`, `timeline.yaml`, `glossary.yaml`, `corrections.yaml` | Reference pages |
| `data/compare.csv`, `data/cables_asia.csv` | Downloadable comparison tables |
| `assets/calc-core.js` | Pure calculator functions shared by the browser and the tests |
| `scripts/fetch-news.mjs` | News feed (headline, outlet, date, link only; failure-safe) |
| `.github/workflows/news.yml` | Every two hours: fetch news, open a review issue if a headline may change a live fact, build, commit, deploy |

## Updating a fact

Edit the line in `data/facts.yaml`, add a line to `data/corrections.yaml` if the fact was already published, and for live facts update `_meta.reviewed`. Run `npm run check`.

## Known gaps (shown on the site as NO DATA or noted)

- 2025 manufacturing share and food-manufacturing value added (PSA).
- Cable ownership tallies for countries other than the Philippines.
- Six sources still need their exact article URLs (see build warnings).
- No photographs: Wikimedia Commons was unreachable from the build environment, so licences could not be confirmed. Two candidates are pre-registered in `data/images.yaml`.
- Not run here (need network or a browser service): external link checking, axe/Lighthouse audits. Run them against the deployed site.
