# seo_pages: static per-substance SEO pages for ChemIP (Cloudflare Pages)

This builds plain HTML pages, one per substance, at `/cas/<CAS>` (no trailing slash). The pages need no backend, no JavaScript and no request-time rendering, so they keep working when the home PC is off. They replace the request-time Next.js pages (`frontend/app/chemip/cas/[cas]/page.tsx`, seed list `frontend/lib/chemip-seed.ts`, `no-store`).

## URL layout (2026-11-29: ChemIP at the site root)

Two values in `config.py` set every page URL, link, sitemap entry and output path: `APP_PATH = "/"` (the SPA; views are queries, `/?view=product&...`, English `/?lang=en`) and `PAGE_PREFIX = ""` (static pages at `/cas/`, `/en/`, `/glossary/`). `CAS_BASE`, `LIST_BASE`, `EN_PREFIX`, `EN_CAS_BASE`, `EN_LIST_BASE`, `GLOSSARY_BASE`, `EN_GLOSSARY_BASE` and the output folders (`OUT_PAGE_DIRS`) are derived from them.

| | now | before 2026-11-29 (301 by the Worker, not by this generator) |
|---|---|---|
| SPA home | `/` , `/?lang=en` | `/chemip` , `/chemip?lang=en` |
| SPA deep link | `/?view=product&pv=chemical&chem=<id>` , `/?q=<CAS>` | `/chemip?view=...` , `/chemip?q=...` |
| substance page | `/cas/<CAS>` , `/en/cas/<CAS>` | `/chemip/cas/<CAS>` , `/chemip/en/cas/<CAS>` |
| hubs / lists | `/cas/` , `/cas/list/<list>/` , `/en/cas/...` | `/chemip/cas/...` |
| glossary | `/glossary/...` , `/en/glossary/...` | `/chemip/glossary/...` |
| calculators (2026-11-29) | `/calc/` , `/calc/<slug>/` , `/en/calc/...` | (new; the SPA keeps `/?view=calc&calc=<key>`) |
| tools (2026-11-29) | `/tools/` , `/tools/<slug>/` , `/en/tools/...` | (new; the SPA keeps `/?view=<screen>`) |

SPA static assets stay under `/chemip/` (css, `vendor/`, `data/`); the generator does not build asset URLs from `PAGE_PREFIX`. The generator emits only the new URLs. The build deletes the old `out/chemip/` folder (`config.OUT_LEGACY_DIRS`). `live_sitemap.py` checks live URLs under the old prefix (`config.LEGACY_PAGE_PREFIX`) at the URL they moved to and counts them as `moved_from_legacy_prefix`.

All page facts come from the backend's own `build_trade_controls()` (import and export), imported read-only, plus the KOSHA MSDS section 2 stored in `terminology.db`. The page therefore shows what `GET /api/regulations/trade-controls/{cas}` returns. `live_check.py` confirms this against the production API.

## Run

```
python -I -B -X utf8 G:\MSDS\scripts\seo_pages\run.py                          # build, validate, sitemap_live, live, shots
python -I -B -X utf8 G:\MSDS\scripts\seo_pages\run.py --steps build,validate,sitemap_live   # no live API sample, no screenshots
```

- Run with `-I -B`. Nothing is written under G:\MSDS (no `__pycache__`), and every sqlite connection uses `mode=ro`.
- Output goes to `E:\dev-cache\chemip-seo\out\` (the Pages site root). Reports go to `E:\dev-cache\chemip-seo\reports\` (`summary.json`, `selection.json`, `selection.csv`, `facts.jsonl`, `run.log`).
- The `sitemap_live` step GETs `https://chemip.org/sitemap.xml` once (read-only) and checks that every live URL is in the static sitemap, has a page file, is indexable and has itself as canonical. Extra static URLs are counted, not failed.
- The `live` step calls `http://127.0.0.1:7011/api` with one request at a time, at least 0.55 s apart, using a `bot` user agent. It sends 3 requests for each of the 20 sampled pages.
- Screenshots go to `out\_screenshots\`. **Do not deploy that folder.**

## Selection (seeds + quality bar)

**Live seeds first.** `seeds.py` parses `SEED_CHEMICALS` out of `frontend/lib/chemip-seed.ts` at build time (the list is never copied here). Every seed CAS is put in tier 1 (`config.SEED_TIER`) whatever its score, because those URLs are live and submitted to Search Console. Seeds keep their seed-list Korean name (what the live title uses); the generated KOSHA/NCIS name becomes an alternate name. `config.SEED_NAME_USE_GENERATED` lists seeds whose seed name is wrong or ambiguous; those use the generated name. Seeds with no KOSHA record (29 of 216 today) still get a page from the trade-controls data; their MSDS section says there is no KOSHA MSDS, the title says "규제 요약" (not "규제·MSDS"), and the button opens the SPA search `/?q=<CAS>` (there is no KOSHA `chem_id` to open).

**Then the rest by score.** `TIER_SIZES` are totals: tier 1 = 216 seeds + the 184 best-scoring eligible substances = 400.

A non-seed substance gets a page only if it has a **KOSHA MSDS** (section 2 present) **and** meets at least one of: 3 or more Korean statutory lists, 1 or more permits/notifications, or 2 or more foreign regulatory lists (`config.QUALITY_BAR`). Eligible substances are ranked by `config.SCORE_WEIGHTS`. Tier 1 is the seeds plus the top scorers up to 400 and is indexable now. Tier 2 is the next 3,000 eligible substances (2,769 today). Its pages are generated with `noindex,follow`, are left out of the sitemap, and get no links from tier 1. To promote it, add `"tier2"` to `config.INDEX_TIERS`, optionally set `config.TIER_MIN_SCORE["tier2"]`, and re-run. `reports/selection.json` gives counts for each threshold and score floor.

Counting choices (all set in `config.py`; the inventory ids, the inventory NCIS category and the kr_lists skip rule are read from the app's `frontend/public/chemip/reg_counts.jsx` JSON block, so the app's substance-header tally (`regCounts` → `chemHdrTally`) uses the same definitions and shows the same numbers as these pages — checked 2026-12-06 for 71-43-2, 108-88-3, 7664-93-9, 67-56-1, 7647-01-0; the app header's fact sentence (`chem_header_fact.jsx` → `chemHdrFactText`) repeats the `_summary` sentence with the `labels.py` "summary*" / "cl_*" templates copied into `product_labels*.jsx` — `frontend/scripts/tests/test_chem_fact.cjs` checks templates, counts and sentences):
- **Import/export duties**: rules of both directions (union by `rule_id`), minus the generic rules below.
- **Foreign jurisdiction count**: only the trade-controls `intl_lists/` collection (51 lists), taken as the union of both directions. The old page used `/api/regulations/international` (`intl_regulatory` codes: EPCRA, CERCLA, NL Bal, …). That is a different list set, and its counts disagree with what the trade tab shows (it also mixes in non-foreign and non-list rows such as `KR_OSHA_PSM`, `US_OSHA_PEL` and threshold tables). Here those codes are used only for what the backend uses them for: permit and rule triggers. The app's 국가별 규제 tab still shows them with its own stats; the header tally does not count them.
- Inventory lists (`US_TSCA_INVENTORY`, `CA_DSL`, `CA_NDSL`, `AU_AIIC_INVENTORY`) and the NCIS category `기존화학물질` say that a substance is in commerce, not that it is regulated. They appear on the page as inventory listings but do not count toward any total.
- `kr_lists/*_unverified.json` and `_index*.json` are not statutory lists and are skipped.
- Obligation rules that apply to every substance (`any_substance`) or to every existing chemical are folded into one "공통" line. They are not counted as substance-specific obligations.

## File → role

| File | Role |
|---|---|
| `config.py` | every path, URL, threshold, weight, tier size and switch (defined once) |
| `seeds.py` | parses the live seed list `frontend/lib/chemip-seed.ts` (read-only); rows for seeds without a KOSHA record |
| `backend_ro.py` | puts G:\MSDS on sys.path, patches TerminologyDB to read-only, re-exports trade_controls |
| `sources.py` | bulk read-only loaders: KOSHA rows, MSDS section 2 XML, NCIS, intl_regulatory codes, country names from `intl_regions.jsx` |
| `msds.py` | KOSHA section 2 XML → signal word, pictograms, H-statements, hazard classes (pure) |
| `names.py` | display names (KOSHA → Korean, English, alternates), group-name dedupe, seed-name preference, index initials (Hangul, A–Z, 가나다 then A–Z for glossary terms) (pure) |
| `selection.py` | CAS indexes over the trade_controls list files, score components, quality bar, seeds-first tiers, threshold + seed report |
| `facts.py` | per-page facts from `build_trade_controls` (import + export) + MSDS, reshaped for HTML |
| `related.py` | ~5 related pages per page by shared Korean lists (idf-weighted), linking only to indexable pages |
| `labels.py` | every visible string (Korean and English), title patterns, language switch label, GHS pictogram names, fixed source list |
| `en_terms.json` | data: English for Korean-only values (laws, notices, permits, rules, agencies, NCIS categories, GHS classes, signal words, common English names). List names come from the SPA's `reg_list_names_en.jsx`, H-statements from `assets/ghs/phrases.json` |
| `localize.py` | Korean facts → English copy for `/en/**` (dictionary lookups + legal citation converter `제11조의2제1항` → `Art. 11-2(1)`) (pure) |
| `en_check.py` | validation: no Hangul in visible text/title/meta/JSON-LD of English pages (except the Korean name under h1, the 한국어 switch, `alternateName`), reciprocal ko/en hreflang, visible switch on both sides, English labels |
| `urls.py` | URL paths of generated pages and their output files (and the inverse, file → path); calculator/tool slug = key with `_` → `-` (`slug()`) |
| `layout.py` | escaping, `<head>` (title, meta, canonical, OG, hreflang, JSON-LD, linked site stylesheet + linked app tokens `config.TOKENS_CSS` with `?v=<content hash>` + async web font), document frame (site header + `<main id="main">` + site footer), breadcrumbs, language switch (two-option 한/EN toggle + language script), length fitting |
| `styles.py` | the one stylesheet of every page, written once to `out/seo-assets/site.<hash>.css` (~14.6 KB) and linked: token fallbacks (names and light values of `frontend/public/chemip/tokens.css`), layout values, components, mobile rules |
| `nav_data.py` | site menu read from the app's single source `frontend/public/chemip/nav_data.jsx` (JSON block between the NAV-JSON markers, `config.NAV_DATA_JSX`): 4 groups (substances / regulations / knowledge / tools & ask), items, related links, footer utility links and the footer "data sources" column (`sources()`, the same list the app footer draws); static pages link an item's static path when it has one, else the app screen (`?view=…`, `&lang=en` on English pages). `check()` / `nav_check()` (run at the start of `build.generate`): every view an app screen, every static path a generated hub, every footer source with ko/en label and https URL |
| `layout_header.py` | site header, same groups and look as the app header (design standard 4.8): skip link, brand, 4 groups with CSS-only panels (`:hover` / `:focus-within`), search form (GET `/?view=search&q=`, the SPA unified search), 한/EN toggle (`layout.lang_switch`, rendered once, stays in the row on narrow screens), narrow screens (≤960px): search link + `<details>` menu sheet. No JavaScript needed |
| `layout_footer.py` | site footer like the app's (design standard 4.9): blurb, the 4 groups (`nav_data.py`), data sources (`nav_data.sources`, shared with the app footer; `labels.SOURCES` stays for the substance page's own sources section); secondary links (requests, data sources, R&D, app home, GitHub, licence, README); licence + paper DOI + not-legal-advice line |
| `components.py` | shared HTML blocks: card, section (title + rule), table of contents (`sheet=True`: plain title + mobile "이 페이지 ▾" `<details>`), stat tiles, one-line tally, source line, buttons, badges (pure) |
| `render.py` | substance page template (2026-12-06 design standard): one reading surface `<div class="sp">` with the head block, sticky table of contents and sections as title + rule (not cards) in the order MSDS hazards, Korean lists, permits, obligations, foreign lists, trade controls, HS, structure, incidents, related, sources; source lines from `labels.SECTION_SOURCES` |
| `styles_substance.py` | substance-page rules (all scoped to `.sp`, tokens `--t-*`/`--s-*`/`--r-*`) appended to `styles.CSS` |
| `structure.py` | drawn structures (2026-12-05): reads the structure-search build (`data/struct_cache/structures.json` + `g/struct_index.json` for InChIKey), writes `struct/<CAS>.svg`; `render.py` shows a "구조식" section after HS (image, SMILES, InChIKey, nofollow link to `/?view=struct&smiles=`), a 120px copy in the head block, and puts the image in the WebPage JSON-LD. Missing files = no section |
| `incidents.py` | related accident cases (2026-12-06): reads the Chem_Eng incident DB (`config.INCIDENTS_DB`, `mode=ro`; CSB, eMARS, KOSHA 재해사례, 화학물질안전원, EPA RMP; same CAS join as `backend/integrations/incident_store.py`) and keeps, per CAS and language, up to `config.INCIDENTS_PER_PAGE` cases: written accounts first (`INCIDENT_SOURCE_RANK`), newest first; text as recorded, summary cut at `INCIDENT_SUMMARY_MAX`. English pages get only Hangul-free records. `render.py` shows a "관련 사고 사례" section after the structure section with source credits (eMARS: "Source: eMARS, European Commission JRC / EEA", CC BY 4.0, summaries shortened) and a for-reference note. Missing DB = no section |
| `render_hero.py` | substance head block: h1 + other-language name, CAS chip \| signal-word badge, small GHS pictograms (`/chemip/assets/ghs/`), 120px structure; summary + source line, one-line tally (links to sections), one primary + one secondary button with the description beside them |
| `hub.py` | hub `/cas/` (by law list and by initial, with stat tiles and a name/CAS filter) and per-list pages `/cas/list/<list>/` |
| `hub_filter.js` | filter box of the substance hub and the glossary hub (inlined by `hub.py`, `glossary_pages.py`; lines are joined, so no `//` comments): hides non-matching items, opens matching `<details>` groups, a `#i-…` jump opens its group; hidden without JavaScript |
| `geo_lang_switch.js` | language script after the language link of every page with a pair (2026-12-06, replaces the notice bar `geo_en_banner.js`, kept in `_legacy_geo_banner/`). Inlined by `layout.lang_switch` behind the app's rule module `frontend/public/chemip/geo_lang_core.jsx` (one definition for app and static pages). A click on the link records an explicit choice (localStorage + cookie `chemip-lang-choice`, Path=/; the app reads it too). On a Korean page a visitor whose country (Worker cookie `chemip-geo`, else `/cdn-cgi/trace` within 1.5 s and before any input) is known and not KR, who is not a bot, whose browser languages contain no Korean and who has no explicit choice is sent to the English page with `location.replace`. English pages never redirect; blocked storage = no redirect. Unit test: `frontend/scripts/tests/test_geo_lang.cjs`; browser test: `frontend/scripts/tests/browser_geo_lang_check.cjs` |
| `sitemap.py` | `sitemap.xml` = sitemap index of the listed `sitemaps/<group>.xml` (groups core, priority, tools, cas-ko, cas-en, glossary; listed: `config.SITEMAP_LISTED_GROUPS`; 2026-11-22, tools 2026-11-29) (indexable pages, real `lastmod`, no changefreq/priority; SPA home `/` once, hreflang en = static English hub `config.APP_EN_ALTERNATE` (never `?lang=en`, whose server HTML is Korean), glossary section) and `robots.txt` |
| `glossary_terms.py` | glossary term keys for the sitemap section `/?view=glossary&term=<key>` (ko + `&lang=en`), read from the SPA data files (`data.jsx`, `term_glossary.jsx`, `glossary_registry.jsx` → `glossary_<k>.jsx`); empty until app.jsx registers the glossary screen. Same rule as `frontend/lib/chemip-glossary-terms.ts` (Next sitemap) |
| `glossary_export.cjs` | runs the SPA's own pure glossary modules (vm + vendored Babel, same file filter as `test_glossary.cjs`) and writes `reports/glossary.json` (entries ko/en, categories, labels, calculator names). Each entry also carries `guide: {ko: {use, faq: [{q, a}], src} | null, en: … | null}` (2026-12-06) from the SPA's practice notes `glossary_guide_<cat>.jsx` + `_en.jsx` via `glossaryGuide(key, lang)` of `glossary_guide_registry.jsx`: trimmed non-empty strings, FAQ items with both q and a, `null` when there is no use and no FAQ (also when the files are empty) |
| `glossary_guide.py` | "실무 활용" (`id="practice"`: uses + "근거: …" source line) and "자주 묻는 질문" (`id="faq"`: question `<h3>` numbered Q1… by CSS, answer `<p>`, no JavaScript) sections of a term page and its FAQPage JSON-LD (only with >= `config.GLOSSARY_FAQ_LD_MIN` questions), from the export's `guide`. A page uses only its own language's notes: no English notes = no sections on the English page; English items with Hangul are dropped. Meta description unchanged (pure) |
| `glossary_labels.py` | page-shell strings of the glossary pages (ko/en); term/category/field names come from the SPA labels in the export |
| `glossary_pages.py` | static glossary (design standard v1, 2026-12-06: one reading sheet per page, `sheet_kit.py`; hub = labelled counts "설명 페이지가 있는 용어 N개 / 전체 M개", term filter, "자주 찾는 용어" `config.GLOSSARY_HUB_PICKS` as a text link row, category list "name + count" (all terms, same count as the app), sticky 가나다/A–Z letter bar over per-letter multi-column lists; the app link is a text link in the path line, not a button; term pages show the formulas of up to `config.GLOSSARY_TERM_CALCS` calculators that use the term, from the calculator export): hub `/glossary/`, category pages `/glossary/cat/<cat>/` (every term), term pages `/glossary/<slug>` (sections in the app's order: definition + summary list, 실무 활용 `#practice`, 자주 묻는 질문 `#faq` (`glossary_guide.py`), 관련 계산식 `#formulas`, 관련 KOSHA 기술지침, 관련 항목 `#related`, same category `#same-cat`; only terms whose Korean definition has >= `GLOSSARY_TERM_MIN_DEF` characters), English under `/en/glossary/`, DefinedTerm JSON-LD. The hub also lists every term page 가나다/A–Z (one click from the hub) |
| `kosha_match.py` | KOSHA Guide matching rules (2026-12-06, pure): a term's names (primary: KO/EN term, parentheticals, abbreviation; aliases weaker, an alias that is another entry's primary name dropped), word-boundary regexes (no Hangul before a Korean name; after it a break, a particle + break, or for 3+ letter names a compound head noun: "에틸렌" ≠ "에틸렌글리콜"/"산화에틸렌", "화염" ≠ "화염방지기"; abbreviations case-sensitive), title subject and coverage, short excerpts (definitions preferred; TOC lines, footers, reference lists skipped) |
| `latex_plain.py` | LaTeX → readable HTML (sub/sup, Unicode symbols) for a known command set; anything else → `None` (the formula is not shown). No math library |
| `kosha_guides_export.py` | glossary terms → KOSHA Guides, written to `reports/kosha_guides.json`: reads the EPC project's KOSHA Guide DB (`config.KOSHA_GUIDE_DB`, `mode=ro`) and API index (`config.KOSHA_GUIDE_INDEX`, public `portal.kosha.or.kr` file link). Title matches first (broad names only where they are most of the subject), then text matches (FTS prefilter + boundary count, `KOSHA_FTS_*`); abbreviation matches need the term written out in the guide; same-subject older guides dropped; up to `config.GLOSSARY_KOSHA_GUIDES` per term; formulas only `glyph_match`, only from title-matched guides, only if `latex_plain` converts them (max `KOSHA_FORMULAS`). Run alone: `python -I -B -X utf8 kosha_guides_export.py` |
| `kosha_guides.py` | loader used by `build.py`: reuses `reports/kosha_guides.json` while its source stamp and names hash match, re-exports when the DB is there and the file is stale, reuses the file when the DB is missing, no section when both are missing. `glossary_pages.py` shows a "관련 KOSHA 기술지침" card (`id="kosha-guides"`): KO = title link (nofollow), code, year, excerpt ≤ `KOSHA_EXCERPT_MAX`, verified formulas, source note; EN = "KOSHA Guide <code>", year, formulas only (no Hangul). Licence (공공누리 type) unconfirmed → never full text |
| `calc_export.cjs` | runs the SPA's pure calculator modules (vm + vendored Babel, same file filter as `test_calculators.cjs`) once in KO and once in EN and writes `reports/calc.json`: per calculator key, group + group name, title, summary, inputs (label, unit, example default, choices, table columns), outputs, formula, notes, references, keywords, term keys, the deep link with the defaults (the app's own `calcHref`) and `formula_date` (the SPA's `CALC_DATES`, `frontend/public/chemip/calc_dates_data.jsx` — regenerate with `node frontend/scripts/gen_calc_dates.cjs` before building). A calculator whose title or summary is missing in a language is left out of it (`skipped_<lang>`) |
| `calc_pages.py` | static calculators: hub `/calc/` (grouped by `CALC_GROUPS`, name filter = `hub_filter.js`) and `/calc/<slug>/` (one reading sheet: title, group as a plain label, summary, "계산기 열기" primary button into `/?view=calc&calc=<key>&<defaults>` with its note beside it + one secondary button, then flat sections for inputs, results, formula (numbered), notes, references (closed by a "식 수정일 / Formula last changed YYYY-MM-DD" line, label `formula_date` in `calc_tools_labels.py`), related as text link rows: same group, tools that use it, glossary terms that have a page; hub: counts line, group link row, hairline lists), English under `/en/calc/`, WebApplication + BreadcrumbList JSON-LD |
| `tool_pages.py` | static tool pages `/tools/<slug>/` for `config.TOOL_VIEWS` (what it does, steps, data sources, limits, button to `/?view=<screen>`, related tools and calculators) and hub `/tools/`; stops the build if a key is not an `app.jsx` `APP_SCREENS` screen |
| `tools_data.py` | data: KO/EN copy of the 8 tool pages, each statement checked against the screen's code and labels (view file named per entry) |
| `calc_tools_labels.py` | page-shell strings of the calculator and tool pages and hubs (KO/EN); calculator texts, group and section names come from the SPA through the export |
| `catalog_kit.py` | shared shell of calculator/tool pages: head with ko/en pair, document with switch, page footer, link grid, WebApplication and CollectionPage JSON-LD (pure) |
| `sheet_kit.py` | reading-sheet pieces of the glossary and calculator pages (design standard v1): one sheet, flat sections (title + 1px line), text link rows, summary list, numbered mono formula block, text link with →/↗ (pure; styles `.gx-*` in `styles.py`) |
| `catalog_check.py` | validation of calculator/tool pages (run by `validate.py`): counts per type and language, files and ko/en partners, JSON-LD types, the SPA button, presence in a listed sitemap file |
| `indexnow.py` | after deploy: submits every sitemap URL to IndexNow (Bing, Naver, Yandex, Seznam); key file `/<INDEXNOW_KEY>.txt` is written by the build |
| `build.py` | generation steps: load → select → facts (process pool) → related → write → reports |
| `htmlscan.py` | one-pass HTML scanner shared by the validators |
| `validate.py` | offline checks over every page (substance, hub, glossary, calculator, tool): HTML structure, title/description length and duplicates, canonical, h1, links, JSON-LD (FAQPage: Questions with Answer text), sitemap, numbers; English pages via `en_check.py`, calculator/tool pages also via `catalog_check.py` |
| `live_check.py` | 20 sampled pages compared with the production API |
| `live_sitemap.py` | live `sitemap.xml` (Search Console) vs the static sitemap and pages: missing / extra / page problems; old `/chemip...` URLs are checked at their new URL (moved) |
| `screenshots.cjs` | Playwright full-page screenshots at 390 px and 1440 px (`NODE_PATH=G:\MSDS\frontend\node_modules`) |
| `run.py` | thin entry point that runs the steps and writes `reports/summary.json` |

Note: the selection module is named `selection.py`, not `select.py`. A local `select.py` would shadow the standard-library `select` module, which `subprocess` and `concurrent.futures` import.

## Page design (2026-11-29)

Light reference-tool look shared with the SPA landing page: paper background, white cards with 1px hairlines, 8px radius,
Pretendard (async from `/chemip/vendor/fonts/`, system sans until it loads) and a monospace face for CAS numbers, codes,
dates and counts. Colours come from the app's `/chemip/tokens.css` (`config.TOKENS_CSS`), linked after the site stylesheet;
`styles.FALLBACK` keeps the page readable if it fails to load. Substance pages: hero card, sticky table of contents
(horizontal anchor bar under 900 px), one card per section, quiet sources/disclaimer block. SPA assets under
`config.APP_ASSET_BASE` are not part of this output, so `validate.py` treats those links as external.

## Output layout (deploy as-is to the Pages root)

```
sitemap.xml  sitemaps/  robots.txt  google5299d3d91ba2dbe2.html  beaker-favicon.svg
cas/index.html                            hub (by law list and by initial)
cas/<CAS>.html                            substance pages, served at /cas/<CAS> (indexable tiers: config.INDEX_TIERS)
cas/list/<list-id>/index.html             per-list hubs (lists covering >= 3 indexable pages)
en/cas/<CAS>.html                         English pages (config.ENABLE_EN, on since 2026-11-03) for the indexable tier (EN_TIERS)
en/cas/index.html                         English hub (A–Z)
en/cas/list/<list-id>/index.html          English per-list hubs
glossary/index.html, cat/<cat>/index.html, <slug>.html   glossary (English: en/glossary/…)
calc/index.html, calc/<slug>/index.html   calculator hub + one page per calculator (English: en/calc/…)
tools/index.html, tools/<slug>/index.html tool hub + one page per tool screen (English: en/tools/…)
                                          no chemip/ folder: the SPA and its assets (/chemip/*.css, vendor/, data/) come from the Pages assemble job
<INDEXNOW_KEY>.txt                        IndexNow ownership file
                                          every ko/en pair carries hreflang ko/en/x-default and a visible language switch
_screenshots/                             review only, do not deploy
```

- `robots.txt` keeps the old rules (`Allow: /`, `Disallow: /api/`, sitemap line). `google5299d3d91ba2dbe2.html` (Search Console verification) is copied from `frontend/public/` and has to stay at the site root.
- The "전체 보기" link uses the SPA deep link that `app.jsx`/`product.jsx` actually read: `/?view=product&pv=chemical&chem=<KOSHA chem_id>`. `?cas=` alone only pre-fills the request board, so it is not used.
- Substance URLs have **no trailing slash** (`/cas/71-43-2`). Pages serves `x.html` at `/x` with 200 ("pretty URLs", measured on chemip-test) and answers `/x/` and `/x.html` with 308 to `/x`. No `_redirects` rule is needed for that. `deploy/cloudflare/verify/cases.mjs` checks it after a deploy.
- Hub and list pages are directories and keep the slash (`/cas/`, `/cas/list/<list>/`).
- Sitemap (2026-11-22): `sitemap.xml` is a sitemap index pointing at `sitemaps/core.xml` (app home, substance hubs, list pages), `sitemaps/cas-ko.xml`, `sitemaps/cas-en.xml` and `sitemaps/glossary.xml`, each index row with its own `lastmod`. Reason: Search Console read the single 7,901-URL file once (2026-11-04, 4,362 URLs) and never re-read it; 4,361 pages stayed "Discovered - currently not indexed". Split files let Google re-read only changed groups and Search Console report each group. Earlier: one file (2026-11-03 second build: 4,362 URLs = SPA ko/en, hubs, 48 list pages and 1,400 substance pages in Korean and English, glossary hub + 11 category pages + 719 term pages in Korean and English, ko/en pairs with `xhtml:link` alternates). The SPA glossary URLs `?view=glossary&term=` were dropped from the sitemap (`GLOSSARY_IN_SITEMAP = False`): they all carry the SPA canonical, so Google treats them as one page.
- Tier 1 went from 400 to 1,400 on 2026-11-03 (`TIER_SIZES`). Tier 2 was opened on 2026-11-06 (`INDEX_TIERS = ("tier1", "tier2")`): mid-popularity substances face less search competition than the famous tier-1 names, so every eligible substance is now indexable in both languages.
- Titles (one pattern): Korean `프로필렌 (Propylene, CAS 115-07-1) 규제·수출입·MSDS 조회 | ChemIP` (no KOSHA MSDS: `규제·수출입 조회`), English `Propylene (CAS 115-07-1) regulations, trade, MSDS | ChemIP`; shorter forms only to stay within 60 characters.
- Sitemap policy (2026-11-29). `sitemap.xml` lists exactly the groups in `config.SITEMAP_LISTED_GROUPS = ("core", "priority", "tools")`. `core` = SPA home, substance hubs and list pages. `priority` = the substance priority set, unchanged: `SITEMAP_PRIORITY_CAS` first, then seeds, then by selection score, `SITEMAP_PRIORITY_SIZE = 250` substances in ko + en. `tools` (new) = the calculator and tool pages and their hubs in ko + en (`sitemap.CATALOG_BASES`), all with ko/en/x-default alternates. They target high-intent queries ("ppm mg/m3 변환", "혼합물 인화점 계산", "GHS 경고표지 만들기") that had no landing page, because the SPA canonical is always `/`. `cas-ko`, `cas-en` and `glossary` are still written for IndexNow and later widening, but are not in the index. To widen it, add a group to `SITEMAP_LISTED_GROUPS` or raise `SITEMAP_PRIORITY_SIZE`.
- Calculator and tool pages (2026-11-29). Calculators come from `calc_export.cjs` (66 definitions → 66 KO + 66 EN pages today; none skipped), and tools from `tools_data.py` (8 screens). The site-header nav item "계산기·도구 / Calculators & tools" points to `/calc/`, which also lists the tools. Glossary term pages now link a term's calculator to its static page, not the SPA. Titles use `{title} 계산기 · 식과 근거 문헌 | ChemIP` and shorter forms only to fit 60 characters. The description is the calculator summary, cut at a sentence when longer than 155.
