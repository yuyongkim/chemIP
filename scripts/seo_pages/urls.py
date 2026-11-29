"""URL paths of generated pages and their files under config.OUT. Defined once; templates and validators use these.

Calculator and tool pages are directories: /calc/<slug>/ , /tools/<slug>/ (slug = key with _ -> -, slug()).
Substance pages have no trailing slash: /cas/<CAS> (config.CAS_BASE; /chemip/cas/<CAS> before 2026-11-29, now a 301).
On Pages that URL is served (200, no redirect) from the file cas/<CAS>.html ("pretty URLs"); the slash form
/cas/<CAS>/ answers 308 to it. Hub and list pages are directories (trailing slash, index.html).
"""
from __future__ import annotations

import os
import posixpath

import config

PAGE_EXT = ".html"
INDEX = "index.html"


def cas_path(cas: str, lang: str = "ko") -> str:
    return f"{config.EN_CAS_BASE if lang == 'en' else config.CAS_BASE}{cas}"


def hub_path(lang: str = "ko") -> str:
    return config.EN_CAS_BASE if lang == "en" else config.CAS_BASE


def list_slug(list_id: str) -> str:
    return list_id.lower().replace("_", "-")


def list_path(list_id: str, lang: str = "ko") -> str:
    return f"{config.EN_LIST_BASE if lang == 'en' else config.LIST_BASE}{list_slug(list_id)}/"


def glossary_path(lang: str = "ko") -> str:
    return config.EN_GLOSSARY_BASE if lang == "en" else config.GLOSSARY_BASE


def slug(key: str) -> str:
    """URL segment of a calculator or tool key: ppm_mgm3 -> ppm-mgm3."""
    return key.replace("_", "-")


def calc_hub_path(lang: str = "ko") -> str:
    return config.EN_CALC_BASE if lang == "en" else config.CALC_BASE


def calc_path(key: str, lang: str = "ko") -> str:
    return f"{calc_hub_path(lang)}{slug(key)}/"


def tools_hub_path(lang: str = "ko") -> str:
    return config.EN_TOOLS_BASE if lang == "en" else config.TOOLS_BASE


def tool_path(view: str, lang: str = "ko") -> str:
    return f"{tools_hub_path(lang)}{slug(view)}/"


def home_path(lang: str = "ko") -> str:
    """Where the site-header brand points: the SPA home (Korean), the static English hub (English;
    config.APP_EN_ALTERNATE, because the SPA's server HTML is Korean)."""
    return config.APP_EN_ALTERNATE if lang == "en" else config.APP_PATH


def app_path(lang: str = "ko") -> str:
    """The SPA home in this language (English = ?lang=en, the SPA's own switch)."""
    return config.APP_PATH + config.APP_LANG_QUERY[lang]


def with_lang(href: str, lang: str) -> str:
    """Append the SPA language query to an SPA link (?view=… or ?q=…) for English pages."""
    if lang == "ko":
        return href
    q = config.APP_LANG_QUERY[lang].lstrip("?")
    return f"{href}{'&' if '?' in href else '?'}{q}"


def file_for(path: str) -> str:
    """'/cas/' -> OUT/cas/index.html ; '/cas/71-43-2' -> OUT/cas/71-43-2.html ;
    '/sitemap.xml' -> OUT/sitemap.xml (a last segment with an extension is a file as-is)."""
    rel = path.lstrip("/")
    if not rel or rel.endswith("/"):
        rel += INDEX
    elif "." not in posixpath.basename(rel):
        rel += PAGE_EXT
    return os.path.join(config.OUT, *rel.split("/"))


def path_for(file: str) -> str:
    """Inverse of file_for for generated pages: the URL path Pages serves the file at."""
    rel = os.path.relpath(file, config.OUT).replace(os.sep, "/")
    if rel == INDEX or rel.endswith("/" + INDEX):
        return "/" + rel[: -len(INDEX)]
    return "/" + (rel[: -len(PAGE_EXT)] if rel.endswith(PAGE_EXT) else rel)
