"""Generation steps: load -> select -> facts (process pool) -> related -> write pages, hubs, sitemap, robots, reports."""
from __future__ import annotations

import csv
import datetime as dt
import json
import os
import shutil
from concurrent.futures import ProcessPoolExecutor

import calc_pages
import config
import glossary_pages
import hub
import incidents
import kosha_guides  # 2026-12-06 KOSHA guides on glossary term pages
import styles
import layout
import localize
import names
import nav_data
import related
import render
import seeds
import sitemap
import sources
import structure
import tool_pages
import urls

WORKERS = max(1, min(8, (os.cpu_count() or 4) - 2))
CHUNK = 60

_W: dict = {}  # per-worker state


def _worker_init(kosha, ncis, section2, jur, display):
    import facts  # noqa: F401  (imports backend once per worker)
    _W.update(kosha=kosha, ncis=ncis, section2=section2, jur=jur, display=display, ctl=facts._controlled_meta())


def _worker(cas_list):
    import facts
    out = []
    for cas in cas_list:
        k = _W["kosha"][cas]
        out.append(facts.build(cas, k, _W["ncis"].get(cas, {}), _W["section2"].get(k["chem_id"]), _W["jur"], _W["ctl"],
                               _W["display"][cas]))
    return out


def write(path: str, text: str) -> None:
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, "w", encoding="utf-8", newline="\n") as fh:
        fh.write(text)


def write_json(name: str, obj) -> str:
    os.makedirs(config.REPORTS, exist_ok=True)
    path = os.path.join(config.REPORTS, name)
    with open(path, "w", encoding="utf-8") as fh:
        json.dump(obj, fh, ensure_ascii=False, indent=1, default=sorted)
    return path


def load_sources() -> dict:
    """substances = KOSHA rows + rows for live seeds that have no KOSHA record (no MSDS, regulation facts only)."""
    kosha = sources.kosha_substances()
    seed = seeds.load()
    return {"kosha": kosha, "seed": seed, "substances": {**seeds.extra_rows(seed, kosha), **kosha},
            "ncis": sources.ncis_substances(), "intl_codes": sources.intl_regulatory_codes(),
            "section2": sources.msds_section2({v["chem_id"] for v in kosha.values()}),
            "jur": sources.jurisdiction_names()}


def compute_facts(cas_list: list[str], src: dict, log) -> dict[str, dict]:
    need = set(cas_list)
    kosha = {c: src["substances"][c] for c in need}
    ncis = {c: src["ncis"][c] for c in need if c in src["ncis"]}
    s2 = {kosha[c]["chem_id"]: src["section2"].get(kosha[c]["chem_id"]) for c in need}
    display = names.with_seed_names(names.display_names(kosha, ncis, cas_list), src["seed"],
                                    config.SEED_NAME_USE_GENERATED)
    display = names.with_common_english(display, localize.terms()["name_en"])
    chunks = [cas_list[i:i + CHUNK] for i in range(0, len(cas_list), CHUNK)]
    out: dict[str, dict] = {}
    with ProcessPoolExecutor(WORKERS, initializer=_worker_init, initargs=(kosha, ncis, s2, src["jur"], display)) as ex:
        for i, batch in enumerate(ex.map(_worker, chunks), 1):
            for f in batch:
                out[f["cas"]] = f
            if i % 10 == 0 or i == len(chunks):
                log(f"facts {len(out)}/{len(cas_list)}")
    return out


def _clean_output() -> None:
    """Removes what the build owns (page folders, sitemaps, robots.txt) and the pre-2026-11-29 page folder; never
    _screenshots or files this build does not write."""
    for sub in (*config.OUT_PAGE_DIRS, *config.OUT_LEGACY_DIRS, config.STRUCT_DIR, "sitemap.xml", config.SITEMAP_DIR, "robots.txt", config.SITE_CSS_DIR):
        p = os.path.join(config.OUT, sub)
        if os.path.isdir(p):
            shutil.rmtree(p)
        elif os.path.isfile(p):
            os.remove(p)


def generate(sel: dict, src: dict, log) -> dict:
    nav_data.nav_check()  # header/footer menu (app nav_data.jsx): every view an app screen, every static path a built hub
    tiers = sel["tiers"]
    gen = sorted(c for c, t in tiers.items() if t in config.GENERATE_TIERS)
    indexable = {c for c in gen if tiers[c] in config.INDEX_TIERS}
    log(f"computing facts for {len(gen)} pages ({len(indexable)} indexable) with {WORKERS} workers")
    facts = compute_facts(gen, src, log)
    updated = dt.date.today().isoformat()

    # per-list hub pages: only lists covering enough indexable pages
    from backend_ro import tc_lists
    meta = hub.list_meta(tc_lists.load_kr_law_lists())
    idx_facts = [facts[c] for c in sorted(indexable)]
    members = hub.members_by_list(idx_facts)
    list_pages = {lid for lid, m in members.items() if lid in meta and len(m) >= config.LIST_PAGE_MIN}

    page_lists = {c: {x["list_id"] for g in facts[c]["kr_groups"] for x in g["lists"]} for c in gen}
    rel = related.build(page_lists, indexable)

    _clean_output()
    structs = structure.load()
    for c in gen:  # drawings: one SVG file per generated substance that has one (pages link it, never inline)
        if c in structs:
            facts[c]["structure"] = {k: structs[c][k] for k in ("smiles", "inchikey")}
            write(structure.svg_file(c), structs[c]["svg"])
    log(f"structures {sum(1 for c in gen if c in structs)}/{len(gen)} pages")
    en_set = {c for c in gen if tiers[c] in config.EN_TIERS} if config.ENABLE_EN else set()
    cases = incidents.load(set(gen))  # related accident cases, per language (render shows only the page language's)
    for c, v in cases.items():
        facts[c]["incidents"] = v
    log(f"incidents {sum(1 for v in cases.values() if 'ko' in v)}/{len(gen)} pages, "
        f"en {sum(1 for c, v in cases.items() if 'en' in v and c in en_set)}/{len(en_set)}")
    for c in gen:
        f = facts[c]
        rel_facts = [facts[r] for r in rel.get(c, [])]
        for lang in ("ko", "en") if c in en_set else ("ko",):
            html = render.page(f, lang=lang, indexable=c in indexable, related=rel_facts, list_pages=list_pages,
                               updated=updated, has_en=c in en_set)
            write(urls.file_for(urls.cas_path(c, lang)), html)
    hub_langs = ("ko", "en") if config.ENABLE_EN else ("ko",)
    has_en = config.ENABLE_EN
    list_lastmod = {}
    for lang in hub_langs:
        write(urls.file_for(urls.hub_path(lang)), hub.hub_page(idx_facts, meta, members, list_pages, updated, lang, has_en))
        for lid in sorted(list_pages):
            write(urls.file_for(urls.list_path(lid, lang)), hub.list_page(meta[lid], members[lid], updated, lang, has_en))
            list_lastmod[lid] = max((f["lastmod"] for f in members[lid] if f["lastmod"]), default="")

    # sitemap: SPA ko/en + glossary terms (its own canonical, hreflang pairs), hubs, list pages, indexable substance
    # pages; every page that exists in both languages carries its ko/en/x-default alternates
    def pair(ko_path: str, en_path: str, lastmod: str, both: bool) -> list[tuple]:
        if not both:
            return [(ko_path, lastmod)]
        alts = layout.alternates(ko_path, en_path)
        return [(ko_path, lastmod, alts), (en_path, lastmod, alts)]

    # static glossary pages (data exported from the SPA's own glossary modules)
    gl_data = glossary_pages.load(glossary_pages.export())
    # static calculator and tool pages (calculator data exported from the SPA's own definitions, tool copy tools_data.py)
    calc_json, calc_report = calc_pages.export()
    calc_data = calc_pages.load(calc_json)
    calc_keys = calc_pages.calc_keys(calc_data)
    names_by_lang = calc_pages.calc_names(calc_data)
    tl_pages, tl_sitemap, tl_stats = tool_pages.build(names_by_lang, calc_data["total"], updated)
    cl_pages, cl_sitemap, cl_stats = calc_pages.build(calc_data, gl_data, tool_pages.by_calc(calc_keys),
                                                      {lang: tool_pages.hub_links(lang) for lang in ("ko", "en")}, updated)
    for p, html in cl_pages + tl_pages:
        write(urls.file_for(p), html)
    log(f"calculators {calc_report} -> {len(cl_pages)} pages; tools {tl_stats}")
    gl_kosha = kosha_guides.load(gl_data["entries"], log=log)  # 2026-12-06 KOSHA guides per term (kosha_guides.py)
    gl_pages, gl_sitemap = glossary_pages.build(gl_data, updated, calc_keys, calc_data, gl_kosha)
    for p, html in gl_pages:
        write(urls.file_for(p), html)
    log(f"glossary {glossary_pages.counts(gl_data)} -> {len(gl_pages)} pages")

    all_dates = [facts[c]["lastmod"] for c in indexable if facts[c]["lastmod"]]
    entries = pair(urls.hub_path("ko"), urls.hub_path("en"), max(all_dates, default=""), has_en)
    for lid in sorted(list_pages):
        entries += pair(urls.list_path(lid, "ko"), urls.list_path(lid, "en"), list_lastmod[lid], has_en)
    for c in sorted(indexable):
        entries += pair(urls.cas_path(c, "ko"), urls.cas_path(c, "en"), facts[c]["lastmod"], c in en_set)
    # SPA home ko/en with hreflang, static pages, glossary pages, calculator and tool pages
    entries = sitemap.spa_entries() + entries + gl_sitemap + cl_sitemap + tl_sitemap
    prio = priority_paths(sel, indexable, en_set)
    sitemap_groups = sitemap.write_all(entries, config.OUT, updated, write, prio)
    write(os.path.join(config.OUT, "robots.txt"), sitemap.robots_txt())
    write(os.path.join(config.OUT, config.SITE_CSS_DIR, styles.FILE), styles.CSS)  # one stylesheet for every page
    for f in (config.GOOGLE_VERIFY_FILE, config.FAVICON_FILE):
        shutil.copy2(f, os.path.join(config.OUT, os.path.basename(f)))
    write(os.path.join(config.OUT, f"{config.INDEXNOW_KEY}.txt"), config.INDEXNOW_KEY)  # IndexNow ownership file

    _write_reports(sel, facts, indexable)
    return {"facts": facts, "indexable": indexable, "generated": gen, "list_pages": list_pages,
            "sitemap_urls": len(entries), "sitemap_groups": sitemap_groups, "related": rel, "en_pages": en_set, "glossary_pages": len(gl_pages),
            "calc_pages": cl_stats, "tool_pages": tl_stats, "calc_paths": [p for p, _ in cl_pages], "tool_paths": [p for p, _ in tl_pages]}


def priority_substances(rows: list[dict], indexable: set[str]) -> list[str]:
    """config.SITEMAP_PRIORITY_CAS, then seeds, then the rest by selection score, all indexable, up to
    config.SITEMAP_PRIORITY_SIZE. Pure."""
    ranked = sorted((r for r in rows if r["cas"] in indexable), key=lambda r: (not r.get("seed"), -r["score"], r["cas"]))
    out = [c for c in config.SITEMAP_PRIORITY_CAS if c in indexable]
    for r in ranked:
        if len(out) >= config.SITEMAP_PRIORITY_SIZE:
            break
        if r["cas"] not in out:
            out.append(r["cas"])
    return out


def priority_paths(sel: dict, indexable: set[str], en_set: set[str]) -> frozenset:
    cas = priority_substances(sel["rows"], indexable)
    return frozenset([urls.cas_path(c, "ko") for c in cas] + [urls.cas_path(c, "en") for c in cas if c in en_set])


def _write_reports(sel: dict, facts: dict, indexable: set[str]) -> None:
    write_json("selection.json", sel["report"])
    os.makedirs(config.REPORTS, exist_ok=True)
    cols = ["cas", "chem_id", "seed", "tier", "score", "kr_lists", "ncis_reg", "permits", "foreign_lists", "foreign_juris",
            "controlled", "h_statements", "inventories"]
    with open(os.path.join(config.REPORTS, "selection.csv"), "w", encoding="utf-8-sig", newline="") as fh:
        w = csv.writer(fh)
        w.writerow(cols + ["name_ko"])
        for r in sorted(sel["rows"], key=lambda r: (-r["score"], r["cas"])):
            if r["tier"] != "none":
                w.writerow([r[c] for c in cols] + [facts.get(r["cas"], {}).get("name_ko", "")])
    with open(os.path.join(config.REPORTS, "facts.jsonl"), "w", encoding="utf-8") as fh:
        for c in sorted(facts):
            fh.write(json.dumps({**facts[c], "indexable": c in indexable}, ensure_ascii=False) + "\n")
