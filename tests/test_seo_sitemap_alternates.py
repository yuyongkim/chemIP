"""SEO sitemap (scripts/seo_pages/sitemap.py, glossary_terms.py): SPA ko/en hreflang pairs and the glossary section.

scripts/seo_pages has its own `config` module (so does scripts/static_export), so the modules are imported with a clean
sys.modules view and the previous entries are put back afterwards.
"""
import importlib
import os
import sys
import xml.etree.ElementTree as ET

import pytest

SEO = os.path.join(os.path.dirname(__file__), "..", "scripts", "seo_pages")
NAMES = ("config", "labels", "styles", "layout_header", "layout_footer", "layout", "sitemap", "glossary_terms",
         "htmlscan", "urls", "live_sitemap")


@pytest.fixture()
def seo():
    saved = {n: sys.modules.pop(n) for n in NAMES if n in sys.modules}
    sys.path.insert(0, SEO)
    try:
        mods = {n: importlib.import_module(n) for n in NAMES}
        yield mods
    finally:
        sys.path.remove(SEO)
        for n in NAMES:
            sys.modules.pop(n, None)
        sys.modules.update(saved)


NS = {"s": "http://www.sitemaps.org/schemas/sitemap/0.9", "x": "http://www.w3.org/1999/xhtml"}


def _parse(xml):
    root = ET.fromstring(xml.encode("utf-8"))
    out = {}
    for u in root.findall("s:url", NS):
        loc = u.findtext("s:loc", namespaces=NS)
        out[loc] = {l.get("hreflang"): l.get("href") for l in u.findall("x:link", NS)}
    return out


def test_spa_home_pair_without_glossary(seo):
    # 2026-11-22: ?lang=en is not in the sitemap (its server HTML is Korean); the English alternate of the SPA home is the
    # static English hub. 2026-11-29: the SPA lives at the site root and the static pages drop the /chemip prefix.
    cfg = seo["config"]
    entries = seo["sitemap"].spa_entries(terms=[])
    urls = _parse(seo["sitemap"].sitemap_xml(entries + [("/cas/71-43-2", "2026-10-25")]))
    site = cfg.SITE
    assert cfg.APP_PATH == "/" and cfg.EN_CAS_BASE == "/en/cas/" and cfg.APP_EN_ALTERNATE == cfg.EN_CAS_BASE
    assert set(urls) == {f"{site}/", f"{site}/cas/71-43-2"}
    assert urls[f"{site}/"] == {"ko": f"{site}/", "en": f"{site}/en/cas/", "x-default": f"{site}/"}
    assert urls[f"{site}/cas/71-43-2"] == {}  # Korean-only SEO pages get no alternates
    assert not any(u.startswith(f"{site}/chemip") for u in urls) and f"{site}/?lang=en" not in urls


def test_glossary_section_and_escaping(seo):
    xml = seo["sitemap"].sitemap_xml(seo["sitemap"].spa_entries(terms=["psm", "flash_point"]))
    assert "&amp;term=psm" in xml and "&term=" not in xml.replace("&amp;", "")
    urls = _parse(xml)
    site = seo["config"].SITE
    hub_en = f"{site}/?view=glossary&lang=en"
    assert hub_en in urls and urls[hub_en]["ko"] == f"{site}/?view=glossary"
    term = f"{site}/?view=glossary&term=flash_point"
    assert urls[term] == {"ko": term, "en": term + "&lang=en", "x-default": term}
    assert len(urls) == 1 + 2 * 3  # home (ko only; en alternate = static hub) + (hub + 2 terms) x ko/en
    assert not any(u.startswith(f"{site}/chemip") for u in urls)


def test_without_alternates_keeps_plain_urlset(seo):
    xml = seo["sitemap"].sitemap_xml([("/cas/", "")])
    assert "xmlns:xhtml" not in xml and f"<loc>{seo['config'].SITE}/cas/</loc>" in xml


def test_page_paths_have_no_legacy_prefix(seo):
    cfg = seo["config"]
    bases = (cfg.CAS_BASE, cfg.LIST_BASE, cfg.EN_PREFIX, cfg.EN_CAS_BASE, cfg.EN_LIST_BASE, cfg.GLOSSARY_BASE,
             cfg.EN_GLOSSARY_BASE)
    assert bases == ("/cas/", "/cas/list/", "/en/", "/en/cas/", "/en/cas/list/", "/glossary/", "/en/glossary/")
    # 2026-11-29: + calculator and tool pages (/calc/, /tools/; English under /en/)
    assert cfg.OUT_PAGE_DIRS == ("calc", "cas", "en", "glossary", "tools") and cfg.OUT_LEGACY_DIRS == ("chemip",)
    assert cfg.app_link("001234") == "/?view=product&pv=chemical&chem=001234"
    assert cfg.app_search_link("71-43-2") == "/?q=71-43-2"
    g = seo["sitemap"].group_of
    assert g("/") == "core" and g("/cas/") == "core" and g("/cas/list/x/") == "core"
    assert g("/cas/71-43-2") == "cas-ko" and g("/en/cas/71-43-2") == "cas-en" and g("/en/glossary/psm") == "glossary"
    assert g("/calc/") == g("/en/calc/ppm-mgm3/") == g("/tools/ghslabel/") == g("/en/tools/") == "tools"
    assert "tools" in cfg.SITEMAP_LISTED_GROUPS


def test_live_urls_under_old_prefix_map_to_new_urls(seo):
    m, site = seo["live_sitemap"].moved_url, seo["config"].SITE
    assert m(f"{site}/chemip") == f"{site}/" and m(f"{site}/chemip?lang=en") == f"{site}/?lang=en"
    assert m(f"{site}/chemip/cas/71-43-2") == f"{site}/cas/71-43-2"
    assert m(f"{site}/chemip/en/glossary/psm") == f"{site}/en/glossary/psm"
    assert m(f"{site}/cas/71-43-2") == f"{site}/cas/71-43-2"  # current URLs unchanged


def test_glossary_parsers(seo):
    g = seo["glossary_terms"]
    text = 'const GLOSSARY_X_KO = {\n  // c\n  psm: {\n    term: "a",\n    see: { x: 1 },\n  },\n  fire_ball: { term: "b" },\n};\nconst Y = {\n  no: {},\n};\n'
    assert g.object_keys(text, "GLOSSARY_X_KO") == ["psm", "fire_ball"]
    assert g.object_keys(text, "MISSING") == []
    assert g.abbr_key("K-REACH") == "k_reach" and g.abbr_key("KOSHA") == "kosha"
    reg = 'const GLOSSARY_CATS = [\n  { k: "psm", ko: GLOSSARY_PSM_KO, en: GLOSSARY_PSM_EN },\n  { k: "fire", ko: GLOSSARY_FIRE_KO, en: X },\n];'
    assert g.registry_cats(reg) == [("psm", "GLOSSARY_PSM_KO"), ("fire", "GLOSSARY_FIRE_KO")]
    assert g.view_registered('  { k: "glossary", Component: GlossaryView },', "glossary")
    assert not g.view_registered('  { k: "calc", Component: CalcView },', "glossary")
    assert g.glossary_query("psm", "en") == "?view=glossary&term=psm&lang=en" and g.glossary_query() == "?view=glossary"


def test_glossary_keys_from_real_files_are_unique_and_url_safe(seo):
    keys = seo["glossary_terms"].term_keys()  # [] until app.jsx registers the glossary screen
    assert len(keys) == len(set(keys))
    assert all(k and k.replace("_", "").isalnum() and k == k.lower() for k in keys)
