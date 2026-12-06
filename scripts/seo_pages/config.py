"""Every path, URL, threshold, weight and switch of the SEO page generator, defined once.

Other modules import from here. Nothing else hard-codes a path, tier size, URL or score weight.
"""
from __future__ import annotations

import hashlib
import json
import os
import re
from urllib.parse import quote

# ---- source (read-only) ----
PROJECT = r"G:\MSDS"
TERM_DB = os.path.join(PROJECT, "data", "terminology.db")
# country names: the SPA's single source (parsed read-only, never imported as code)
INTL_REGIONS_JSX = os.path.join(PROJECT, "frontend", "public", "chemip", "intl_regions.jsx")
# site menu of the header and footer (2026-12-06, design standard 4.8): the SPA's single source, JSON block parsed by nav_data.py
NAV_DATA_JSX = os.path.join(PROJECT, "frontend", "public", "chemip", "nav_data.jsx")
# counting rules shared with the app's substance-header tally (2026-12-06): JSON block parsed below (REG_COUNT_RULES)
REG_COUNTS_JSX = os.path.join(PROJECT, "frontend", "public", "chemip", "reg_counts.jsx")
# live SEO seed list (Next route /chemip/cas/[cas] + live sitemap). Parsed at build time (seeds.py), never copied.
SEED_TS = os.path.join(PROJECT, "frontend", "lib", "chemip-seed.ts")
# search-console verification file that must ship at the site root on Pages
GOOGLE_VERIFY_FILE = os.path.join(PROJECT, "frontend", "public", "google5299d3d91ba2dbe2.html")
# site-root favicon the pages link to (/beaker-favicon.svg); copied so links resolve inside the output
FAVICON_FILE = os.path.join(PROJECT, "frontend", "public", "beaker-favicon.svg")

# drawn structures (2026-12-05, structure search build; see structure.py). Missing files = no structure section.
STRUCT_JSON = os.path.join(PROJECT, "data", "struct_cache", "structures.json")
STRUCT_INDEX = r"E:\dev-cache\chemip-static\out\v1\g\struct_index.json"

# related accident cases (2026-12-06, incidents.py): the Chem_Eng incident DB (CSB, eMARS, KOSHA, NICS, EPA RMP), opened
# with mode=ro and never written. Missing file = no incident section.
INCIDENTS_DB = r"C:\Users\USER\Desktop\Chem_Eng\Chem_Eng\data\incidents.db"
INCIDENT_TEXT_LINK_SOURCES = ("csb", "kosha")  # sources whose substance links may come from text matching (no reported substances)
INCIDENTS_PER_PAGE = 5            # cases shown per substance page (per language)
INCIDENT_SUMMARY_MAX = 300        # summary cut at a sentence/word boundary, "…" appended
INCIDENT_CAUSE_MAX = 140          # one cause line, cut the same way
INCIDENT_CAUSES = 3               # cause lines per case
# order of preference: written accounts first, then one-line summaries, then structured records; newest first inside
INCIDENT_SOURCE_RANK = {"csb": 0, "emars": 0, "kosha": 0, "nics": 1, "rmp": 2}
# cause rows used, best first: (kind, category). Long report sentences and narratives are left out.
INCIDENT_CAUSE_KINDS = (("report_section", "root cause"), ("report_section", "contributing cause"),
                        ("classified", "plant/equipment"), ("classified", "organisational"), ("classified", "human"),
                        ("classified", "external"), ("classified", "reported"), ("classified", "contributing factor"))
INCIDENT_CAUSE_SKIP = frozenset({"other"})        # classified values that say nothing
INCIDENT_PLACE_SOURCES = ("csb",)                 # location shown only where it is a place (others hold street addresses)
INCIDENT_URL_SHARED_MAX = 10      # a URL shared by more incidents is a listing page, not the record: title not linked
INCIDENT_LICENCE_URL = {"emars": "https://creativecommons.org/licenses/by/4.0/"}

# ---- output (never under G:\MSDS) ----
OUT_BASE = r"E:\dev-cache\chemip-seo"
OUT = os.path.join(OUT_BASE, "out")              # publish root (maps to the Pages site root)
REPORTS = os.path.join(OUT_BASE, "reports")      # selection / validation reports, never published
SHOTS = os.path.join(OUT, "_screenshots")        # Playwright screenshots (exclude from deploy)

# ---- site ----
SITE = "https://chemip.org"
# 2026-11-29: ChemIP moved to the site root. These two values are the only place the URL layout is set; every page URL,
# link, sitemap entry and output path below is built from them. (Before: APP_PATH "/chemip", PAGE_PREFIX "/chemip".)
APP_PATH = "/"                                   # SPA entry = canonical; views are queries (/?view=product…, /?lang=en)
PAGE_PREFIX = ""                                 # prefix of every static SEO page URL and output folder ("" = site root)
# SPA static assets stay under /chemip/ (css, vendor, data); nothing here builds asset URLs from PAGE_PREFIX.
CAS_BASE = PAGE_PREFIX + "/cas/"                 # page /cas/<CAS> (no slash) = file cas/<CAS>.html
LIST_BASE = CAS_BASE + "list/"                   # /cas/list/<list_id>/index.html
EN_PREFIX = PAGE_PREFIX + "/en/"                 # every English static page lives under this path (en_check.py)
EN_CAS_BASE = EN_PREFIX + "cas/"                 # English pages /en/cas/<CAS> and hub /en/cas/
EN_LIST_BASE = EN_CAS_BASE + "list/"             # English per-list pages
GLOSSARY_BASE = PAGE_PREFIX + "/glossary/"       # hub /glossary/, term /glossary/<slug>, category /glossary/cat/<cat>/
EN_GLOSSARY_BASE = EN_PREFIX + "glossary/"
CALC_BASE = PAGE_PREFIX + "/calc/"               # hub /calc/, calculator page /calc/<slug>/ (2026-11-29, calc_pages.py)
EN_CALC_BASE = EN_PREFIX + "calc/"
TOOLS_BASE = PAGE_PREFIX + "/tools/"             # hub /tools/, tool page /tools/<slug>/ (tool_pages.py)
EN_TOOLS_BASE = EN_PREFIX + "tools/"
STRUCT_DIR = "struct"                            # drawn structures /struct/<CAS>.svg (structure.py, 2026-12-05)
STRUCT_BASE = PAGE_PREFIX + "/" + STRUCT_DIR + "/"
# top-level folders of OUT that the build owns and rewrites (derived: calc, cas, en, glossary, tools at the root)
OUT_PAGE_DIRS = tuple(sorted({b.strip("/").split("/")[0] for b in (CAS_BASE, EN_PREFIX, GLOSSARY_BASE, CALC_BASE, TOOLS_BASE)}))
# page prefix used before 2026-11-29. The build deletes its old output folder; live_sitemap.py counts live URLs under it
# as moved (the Worker answers them with 301 to the new URL), not as missing.
LEGACY_PAGE_PREFIX = "/chemip"
LEGACY_APP_PATH = "/chemip"
OUT_LEGACY_DIRS = tuple(d for d in (LEGACY_PAGE_PREFIX.strip("/"),) if d and d not in OUT_PAGE_DIRS)
SITE_NAME = "ChemIP"

# SPA deep link that actually opens a substance (app.jsx readDeepLink + product.jsx ?chem=).
# ?cas= alone is only read by the request board, so it is NOT used here.
def app_link(chem_id: str) -> str:
    return f"{APP_PATH}?view=product&pv=chemical&chem={chem_id}"


# Substances without a KOSHA chem_id (some live seeds) open the SPA search for their CAS instead (?q= -> product view).
def app_search_link(cas: str) -> str:
    return f"{APP_PATH}?q={cas}"


# SPA unified search (?view=search&q=, usearch_link.jsx usearchHref). The site-header search form submits to this view.
USEARCH_VIEW = "search"


def app_usearch_link(q: str = "") -> str:
    return f"{APP_PATH}?view={USEARCH_VIEW}" + (f"&q={q}" if q else "")


# SPA question assistant (?view=assistant&q=, assistant_core.jsx assistantHref) — "ask more" link under a glossary FAQ.
ASSISTANT_VIEW = "assistant"


def app_assistant_link(q: str = "") -> str:
    return f"{APP_PATH}?view={ASSISTANT_VIEW}" + (f"&q={quote(q)}" if q else "")


# SPA GHS label maker for a KOSHA substance (?view=ghslabel&chem=<chem_id>, app.jsx APP_SCREENS) — secondary page button
def app_ghslabel_link(chem_id: str) -> str:
    return f"{APP_PATH}?view=ghslabel&chem={chem_id}"


# SPA structure search seeded with this structure (?view=struct&smiles=, struct_core.jsx structViewHref; mode similar)
def app_struct_link(smiles: str) -> str:
    return f"{APP_PATH}?view=struct&smiles={quote(smiles, safe='')}"


# SPA screen ?view=<key> (app.jsx APP_SCREENS): the CTA of a tool page
def app_view_link(view: str) -> str:
    return f"{APP_PATH}?view={view}"


# SPA calculator deep link: calc_export.cjs builds the query with the app's own calcHref (calc_link.jsx), "?view=calc&…"
def app_calc_link(query: str) -> str:
    return APP_PATH + query


# ---- SPA static assets the pages reuse (2026-11-29 redesign). Served by the Pages assemble job, not by this output, so
# validate.py treats links under APP_ASSET_BASE as external. ----
APP_ASSET_BASE = "/chemip/"
# the pages' own stylesheet (styles.py → out/<SITE_CSS_DIR>/site.<hash>.css, linked by every page; cached long by
# deploy/cloudflare/site_rules.mjs because the hash changes with the content)
SITE_CSS_DIR = "seo-assets"
TOKENS_CSS_FILE = os.path.join(PROJECT, "frontend", "public", "chemip", "tokens.css")


def _file_version(path: str) -> str:
    """First 10 hex digits of the file's SHA-256 ("" if missing): a cache-busting ?v= that changes with the content."""
    try:
        with open(path, "rb") as fh:
            return hashlib.sha256(fh.read()).hexdigest()[:10]
    except OSError:
        return ""


# 2026-12-06: versioned, because Pages caches /chemip/* long and the pages must pick up token changes (header/footer redesign)
TOKENS_CSS_VERSION = _file_version(TOKENS_CSS_FILE)
TOKENS_CSS = APP_ASSET_BASE + "tokens.css" + (f"?v={TOKENS_CSS_VERSION}" if TOKENS_CSS_VERSION else "")  # the app's design tokens
FONT_CSS = APP_ASSET_BASE + "vendor/fonts/pretendard-gov/pretendardvariable-gov-dynamic-subset.css"  # loaded async
GHS_PICTOGRAM = APP_ASSET_BASE + "assets/ghs/{code}.svg"  # GHS01…GHS09 pictograms shipped with the app

# ---- external links of the site footer (same values as the SPA footer, landing_labels.jsx / landing_paper_labels.jsx) ----
REPO_URL = "https://github.com/yuyongkim/chemIP"
PAPER_DOI = "10.1021/acs.chas.6c00064"
PAPER_URL = "https://doi.org/" + PAPER_DOI


# ---- selection (quality bar against scaled-content abuse) ----
# A page is eligible only if it has a KOSHA MSDS (section 2 present) AND at least one of:
QUALITY_BAR = {"kr_lists_min": 3, "permits_min": 1, "foreign_lists_min": 2}
# Tier sizes are totals. Live seeds (SEED_TIER) fill their tier first, regardless of the quality bar; the rest of each
# tier is the next best eligible substances by score. tier1 = 216 seeds + top scorers (see README).
# 2026-11-03: tier1 400 -> 1,400 (first step of opening tier 2 in stages; next step +500~1,000 after 2–4 weeks of
# Search Console coverage data).
TIER_SIZES = {"tier1": 1400, "tier2": 3000}
SEED_TIER = "tier1"                              # every live seed URL stays indexable
# Seeds whose seed-list name names a different or ambiguous substance; their page uses the generated (KOSHA/NCIS) name.
# 68424-85-1 is benzalkonium chloride, not benzyl chloride (100-44-7); 1308-04-9 is cobalt(III) oxide, not cobalt
# (7440-48-4); 16065-83-1 is the Cr(III) ion, and "크롬" is already 7440-47-3. Fix chemip-seed.ts, then drop them here.
SEED_NAME_USE_GENERATED = frozenset()  # 2026-10-28: 잘못된 시드 이름 3건을 chemip-seed.ts 에서 바로잡음
TIER_MIN_SCORE = {"tier1": 0.0, "tier2": 0.0}    # optional score floor per tier (see reports/selection.json score_floors)
SCORE_FLOORS_REPORTED = (2.5, 4, 6, 8, 10, 15, 20)
GENERATE_TIERS = ("tier1", "tier2")              # tiers that get a page file
INDEX_TIERS = ("tier1", "tier2")                 # tiers that are indexable + in sitemap; others get noindex,follow
# tier2 opened 2026-11-06: mid-popularity substances face less search competition than the famous tier-1 names
# score = sum(weight * component); documented in README
SCORE_WEIGHTS = {
    "kr_lists": 1.0,          # Korean statutory list memberships (kr_lists/*.json)
    "ncis_reg": 1.0,          # NCIS hazard categories excluding pure inventory categories
    "permits": 2.0,           # permits / notifications triggered
    "foreign_lists": 1.0,     # foreign regulatory lists (intl_lists/, inventories excluded)
    "foreign_juris": 0.5,     # distinct foreign jurisdictions among those lists
    "controlled": 3.0,        # CWC / Australia Group / drug precursor lists
    "h_statements": 0.25,     # KOSHA MSDS H-statements (hazard depth)
}
# threshold grid reported so the owner can pick a different bar
THRESHOLD_GRID = {
    "kr_lists_min": (1, 2, 3, 5, 8),
    "permits_min": (1, 2, 3),
    "foreign_lists_min": (1, 2, 3, 5),
}

# Counting rules, defined once in the app's frontend/public/chemip/reg_counts.jsx (strict JSON between the
# REG-COUNT-JSON markers, parsed read-only) so the app's substance-header tally and these pages count the same way.
def _reg_count_rules() -> dict:
    with open(REG_COUNTS_JSX, encoding="utf-8") as fh:
        m = re.search(r"/\*REG-COUNT-JSON-BEGIN\*/(.*?)/\*REG-COUNT-JSON-END\*/", fh.read(), re.S)
    if not m:
        raise SystemExit(f"config: no REG-COUNT-JSON block in {REG_COUNTS_JSX}")
    return json.loads(m.group(1))


REG_COUNT_RULES = _reg_count_rules()
# Inventory-style lists say "this substance exists in commerce", not "this substance is regulated".
# They are shown on the page but never counted toward the quality bar or score.
INVENTORY_LIST_IDS = frozenset(REG_COUNT_RULES["inventory_list_ids"])
INVENTORY_NCIS_CATEGORIES = frozenset(REG_COUNT_RULES["inventory_ncis_categories"])
_KR_SKIP = REG_COUNT_RULES["kr_list_skip"]


# kr_lists files that are not statutory lists (summaries / unverified bundles)
def is_real_kr_list(list_id: str) -> bool:
    return bool(list_id) and _KR_SKIP["contains"] not in list_id.lower() and not list_id.startswith(_KR_SKIP["prefix"])


# ---- SPA language alternates + glossary section of the sitemap (added 2026-10-31) ----
# The SPA (APP_PATH) renders English with ?lang=en (frontend/public/chemip/lang.jsx) for visitors' links. hreflang -> query
# appended to APP_PATH (used by the SPA glossary-term section below, off).
APP_LANG_QUERY = {"ko": "", "en": "?lang=en"}
APP_X_DEFAULT = "ko"
# 2026-11-19: the server HTML of the SPA with ?lang=en is Korean (lang="ko", Korean title, canonical = APP_PATH), so ?lang=en
# is not in the sitemap and is not the English alternate. The English alternate of the SPA home is the static English hub
# (same value as the hreflang="en" link in frontend/public/chemip/index.html; app_meta.jsx keeps canonical = APP_PATH).
APP_EN_ALTERNATE = EN_CAS_BASE
# URLs taken out of the sitemap on purpose: live_sitemap.py counts them as retired, not missing.
SITEMAP_RETIRED = {APP_PATH + APP_LANG_QUERY["en"], LEGACY_APP_PATH + APP_LANG_QUERY["en"]}
# Glossary term pages /?view=glossary&term=<key> (glossary_terms.py reads the keys from the SPA data files).
CHEMIP_UI = os.path.join(PROJECT, "frontend", "public", "chemip")
GLOSSARY_VIEW = "glossary"
# 2026-11-03: the SPA term URLs all carry the SPA canonical (one page to Google), so the sitemap lists the static glossary
# pages below instead. Set True only if the SPA ever serves its own canonical per term.
GLOSSARY_IN_SITEMAP = False
# Language auto-switch (2026-12-06): cookie / storage names, home country and trace URL live in one place,
# frontend/public/chemip/geo_lang_core.jsx (GEO_LANG), inlined by layout.geo_lang_script.
SITEMAP_DIR = "sitemaps"  # sitemap.xml = index of <OUT>/sitemaps/<group>.xml (sitemap.py GROUPS, 2026-11-22)
# 2026-11-22 priority sitemap: Google left 4,361 URLs "Discovered - currently not indexed" (new domain, no links). Only
# these groups are listed in sitemap.xml; the other group files are still written (IndexNow, later expansion) and every
# page stays index,follow and linked from the hubs. Widen by adding "cas-ko"/"cas-en"/"glossary" or raising the size.
# 2026-11-29: + "tools" (calculator and tool pages, ko+en, high-intent queries such as "ppm mg/m3 변환").
# 2026-12-03: + "glossary" (ko+en term pages, 1,466): GSC impressions come from "psm 뜻", "sif 뜻" style queries.
SITEMAP_LISTED_GROUPS = ("core", "priority", "tools", "glossary")
SITEMAP_PRIORITY_SIZE = 250  # substances (ko + en pages each): curated + seeds first, then by selection score
SITEMAP_PRIORITY_CAS = (     # widely searched workplace chemicals, always in the priority group when they have a page
    "108-88-3", "67-56-1", "7647-01-0", "7664-93-9", "67-64-1", "71-43-2", "1330-20-7", "50-00-0", "7664-41-7",
    "1310-73-2", "64-17-5", "67-63-0", "110-54-3", "75-09-2", "7722-84-1", "7697-37-2", "100-42-5", "141-78-6",
    "78-93-3", "115-07-1", "7782-50-5", "74-82-8", "7783-06-4", "75-21-8", "106-99-0", "74-85-1", "107-13-1",
    "79-01-6", "127-18-4",
)

# ---- static glossary pages (glossary_pages.py; data exported from the SPA by glossary_export.cjs) ----
GLOSSARY_EXPORT_JS = os.path.join(os.path.dirname(os.path.abspath(__file__)), "glossary_export.cjs")
GLOSSARY_EXPORT_JSON = os.path.join(REPORTS, "glossary.json")
# GLOSSARY_BASE / EN_GLOSSARY_BASE: see "site" above (built from PAGE_PREFIX)
GLOSSARY_TERM_MIN_DEF = 60   # a term gets its own page only if its Korean definition has at least this many characters;
                             # shorter terms appear on their category page only (no thin pages)
GLOSSARY_SAME_CAT_LINKS = 8  # "같은 분류의 다른 용어" links on a term page
# 2026-12-05 hub redesign: "자주 찾는 용어" chips at the top of /glossary/ (term keys; keys without a page are skipped).
# Picked from Search Console queries ("psm 뜻", "sif 뜻") and the landing page's glossary picks.
GLOSSARY_HUB_PICKS = ("psm", "hazop", "lopa", "sif", "sil", "bleve", "flash_point", "lfl", "designated_quantity",
                      "twa", "stel", "ld50", "msds", "ghs", "reach", "ppm")
GLOSSARY_HUB_CAT_SAMPLE = 4  # sample terms on each category tile of the hub
GLOSSARY_TERM_CALCS = 2      # calculators whose formulas are shown on a term page (its own calculator first)
# 2026-12-06 "실무 활용" / "자주 묻는 질문" cards on term pages (glossary_guide.py; notes from the SPA's glossary_guide_*.jsx).
GLOSSARY_FAQ_LD_MIN = 2      # FAQPage JSON-LD only when the term has at least this many FAQ items in that language
# 2026-12-06 "관련 KOSHA 기술지침" on term pages (kosha_match.py rules, kosha_guides_export.py writes, kosha_guides.py loads).
# Source = the EPC project's KOSHA Guide full-text DB and API index, read-only (mode=ro); never written. Licence (공공누리
# type) unconfirmed: pages show code, title, year, the KOSHA link and at most a short excerpt, never full text.
KOSHA_GUIDE_DB = r"C:\Users\USER\Desktop\EPC engineering\datasets\kosha_guide\extracted\kosha_guide_fulltext.sqlite3"
KOSHA_GUIDE_INDEX = r"C:\Users\USER\Desktop\EPC engineering\datasets\kosha_guide\guides.json"  # data.go.kr API rows
KOSHA_GUIDES_JSON = os.path.join(REPORTS, "kosha_guides.json")  # matches; reused when the DB is missing
GLOSSARY_KOSHA_GUIDES = 3        # guides per term page (title matches first, newer first)
KOSHA_PORTAL_URL = "https://portal.kosha.or.kr/"  # one link under the guide list (per-guide file links were dead, 2026-12-06)
KOSHA_EXCERPT_MAX = 200          # characters of the matched passage (ellipses included); Korean pages only
KOSHA_FORMULAS = 2               # verified formulas per term page (glyph_match only, title-matched guides only)
KOSHA_FORMULA_MAX = 60           # a formula longer than this as plain text is left out
KOSHA_MIN_HANGUL = 2             # a Korean name needs this many Hangul letters to be matched in titles
KOSHA_FTS_MIN_HANGUL = 3         # ... and this many to be looked for in guide text
KOSHA_MIN_LATIN = 8              # letters of a multi-word English name to be looked for (abbreviations: 3+ capitals)
KOSHA_TITLE_BROAD = 6            # a name in more titles than this is broad: only titles mostly about it count
KOSHA_TITLE_BROAD_COVERAGE = 0.5 # ... share of the title subject the name must be
KOSHA_FTS_MIN_HITS = 6           # mentions in one guide's text to count it (text matches are the weaker signal)
KOSHA_FTS_STRONG_HITS = 20       # one guide alone counts with this many mentions; otherwise >= KOSHA_FTS_MIN_GUIDES guides
KOSHA_FTS_MIN_GUIDES = 2
KOSHA_FTS_MAX_DF = 150           # a name found in more guides than this is a common word: no text matching
KOSHA_ALIAS_WEIGHT = 0.75        # an alias title match counts this share of its coverage; alias text matches need 2x hits
KOSHA_GENERIC_NAMES = frozenset({  # names never matched (common words in guide titles and text)
    "안전", "보건", "관리", "작업", "위험", "설비", "공정", "화재", "폭발", "가스", "압력", "온도", "농도", "노출",
    "독성", "건강", "기준", "시험", "측정", "분석", "평가", "설계", "검사", "점검", "사고", "장치", "시설", "물질",
    "화학물질", "근로자", "사업장", "유해", "위험성", "증기", "액체", "고체", "기체", "용기", "배관", "밸브", "펌프",
    "탱크", "반응", "공기", "전기", "방호", "누출", "급성", "만성", "환기",
    # homonyms seen in the 2026-12-06 review (the guide uses the word in another sense: 오프셋 printing, 상승시간
    # diving ascent, 활동도 health index, 재현성 spirometry, 레이저 press guards, 허용기준 EMC limits, …)
    "위험도", "활동도", "오프셋", "상승시간", "정착시간", "재현성", "저장소", "안전거리", "안전관리자", "정기점검",
    "대기압", "위험등급", "레이저", "허용기준",
    "system", "process", "safety", "hazard", "pressure", "temperature"})
KOSHA_GUIDE_URL_HOSTS = ("portal.kosha.or.kr", "www.kosha.or.kr", "kosha.or.kr")  # only public KOSHA links are shown

# ---- static calculator and tool pages (2026-11-29; calc_pages.py, tool_pages.py) ----
# Calculator data is exported from the SPA's own definitions (calc_registry.jsx) by calc_export.cjs; tool copy is tools_data.py.
CALC_EXPORT_JS = os.path.join(os.path.dirname(os.path.abspath(__file__)), "calc_export.cjs")
CALC_EXPORT_JSON = os.path.join(REPORTS, "calc.json")
CALC_SAME_GROUP_LINKS = 8    # "같은 묶음의 계산기" links on a calculator page
CALC_TERM_LINKS = 12         # glossary-term links on a calculator page (terms that have a static glossary page)
# The SPA screens that get a tool page, in hub order (each must be registered in app.jsx APP_SCREENS; tools_data.py copy)
TOOL_VIEWS = ("ghslabel", "mixghs", "compat", "hazop", "applicability", "prtr", "law", "feed")
APP_JSX = os.path.join(CHEMIP_UI, "app.jsx")     # read to confirm each TOOL_VIEWS key is a registered screen
# schema.org values of the calculator/tool JSON-LD (WebApplication; the app is free, runs in the browser)
APP_LD = {"applicationCategory": "UtilitiesApplication", "operatingSystem": "Any (web browser)",
          "browserRequirements": "Requires JavaScript", "price": "0", "priceCurrency": "KRW"}

# ---- page content limits ----
RELATED_COUNT = 5
LIST_PAGE_MIN = 3            # a per-list hub page is generated only if it would list >= this many pages
TITLE_MAX = 60
DESC_MAX = 155
ALT_NAMES_MAX = 6

# ---- English pages /en/cas/<CAS> (2026-11-03: on; indexable tiers only, hreflang ko/en) ----
ENABLE_EN = True                                 # EN_PREFIX: see "site" above
EN_TIERS = INDEX_TIERS                           # tiers that also get an English page (noindex tiers stay Korean only)
# English values: own dictionary + the SPA's single sources (read-only)
EN_TERMS = os.path.join(os.path.dirname(os.path.abspath(__file__)), "en_terms.json")
REG_LIST_NAMES_EN_JSX = os.path.join(PROJECT, "frontend", "public", "chemip", "reg_list_names_en.jsx")
GHS_PHRASES_JSON = os.path.join(PROJECT, "frontend", "public", "chemip", "assets", "ghs", "phrases.json")

# ---- IndexNow (Bing, Naver, Yandex, Seznam share submissions) ----
# The key is public by design: it is served at /<key>.txt so the engines can check the site owns the submission.
INDEXNOW_KEY = "7d721d016de6ad5f83632e0d21d37b8c"
INDEXNOW_ENDPOINT = "https://api.indexnow.org/indexnow"
INDEXNOW_BATCH = 10000       # protocol limit per POST

# ---- live API (validation only; production backend, be gentle) ----
API = "http://127.0.0.1:7011/api"
API_GAP_SECONDS = 0.55       # <= 2 req/s
API_TIMEOUT = 90
API_USER_AGENT = "chemip-seo-verify-bot/1"   # "bot" => not counted as usage
LIVE_SAMPLE = 20
# public sitemap currently served by Next (read-only fetch; compared with the static sitemap in live_sitemap.py)
LIVE_SITEMAP_URL = SITE + "/sitemap.xml"
SAMPLE_SEED = 20261027

# ---- screenshots ----
NODE_PATH = os.path.join(PROJECT, "frontend", "node_modules")
SHOT_WIDTHS = (390, 1440)
SHOT_COUNT = 3
