"""Checks of the calculator and tool pages (calc_pages.py, tool_pages.py), run by validate.py on top of its generic checks
(structure, title/description, canonical, h1, JSON-LD, internal links; en_check.py: no Hangul on English pages, ko/en pairs).

Here: page counts per type and language, every built page has a file and its ko/en partner, JSON-LD types
(WebApplication + BreadcrumbList on calculator/tool pages, CollectionPage + BreadcrumbList on hubs), the button into the SPA
(?view=calc&calc=<key> / ?view=<screen>), and that every page is in a sitemap file listed in sitemap.xml."""
from __future__ import annotations

import json
import os

import config
import urls

KINDS = {  # kind -> (ko base, en base)
    "calc": (config.CALC_BASE, config.EN_CALC_BASE),
    "tool": (config.TOOLS_BASE, config.EN_TOOLS_BASE),
}
PAGE_LD = {"WebApplication", "BreadcrumbList"}
HUB_LD = {"CollectionPage", "BreadcrumbList"}


def _kind(path: str) -> tuple[str, str, bool] | None:
    """(kind, lang, is_hub) of a calculator/tool path, else None. Pure."""
    for kind, (ko, en) in KINDS.items():
        for lang, base in (("en", en), ("ko", ko)):
            if path.startswith(base):
                return kind, lang, path == base
    return None


def _partner(path: str, kind: str, lang: str) -> str:
    ko, en = KINDS[kind]
    return ko + path[len(en):] if lang == "en" else en + path[len(ko):]


def _ld_types(scan) -> set[str]:
    out = set()
    for blob in scan.ld:
        try:
            out.add(json.loads(blob).get("@type", ""))
        except ValueError:
            pass
    return out


def _cta_ok(path: str, kind: str, lang: str, is_hub: bool, hrefs: list[str]) -> bool:
    ko, en = KINDS[kind]
    slug = path[len(en if lang == "en" else ko):].strip("/")
    if is_hub:
        want = config.app_view_link("calc") if kind == "calc" else urls.calc_hub_path(lang)
    elif kind == "calc":
        want = config.app_calc_link(f"?view=calc&calc={slug.replace('-', '_')}")
    else:
        want = config.app_view_link(slug.replace("-", "_"))
    return any(h == want or h.startswith(want + "&") for h in hrefs)


def run(gen: dict, scans: dict, listed_paths: set[str]) -> dict:
    built = list(gen.get("calc_paths", [])) + list(gen.get("tool_paths", []))
    counts: dict[str, int] = {}
    missing_file, no_partner, bad_ld, bad_cta, not_listed = [], [], [], [], []
    for path in built:
        k = _kind(path)
        if k is None:
            missing_file.append(path)
            continue
        kind, lang, is_hub = k
        key = f"{kind}{'_hub' if is_hub else ''}_pages_{lang}"
        counts[key] = counts.get(key, 0) + 1
        s = scans.get(path)
        if s is None or not os.path.isfile(urls.file_for(path)):
            missing_file.append(path)
            continue
        partner = _partner(path, kind, lang)
        if s.hreflang and partner not in scans:
            no_partner.append(path)
        if not (HUB_LD if is_hub else PAGE_LD) <= _ld_types(s):
            bad_ld.append(path)
        if not _cta_ok(path, kind, lang, is_hub, s.hrefs):
            bad_cta.append(path)
        if path not in listed_paths:
            not_listed.append(path)
    on_disk = sorted(p for p in scans if _kind(p) and p not in set(built))
    return {
        "catalog_pages": len(built), **{f"catalog_{k}": v for k, v in sorted(counts.items())},
        "catalog_missing_files": len(missing_file), "catalog_unpaired": len(no_partner),
        "catalog_jsonld_type_problems": len(bad_ld), "catalog_cta_problems": len(bad_cta),
        "catalog_not_in_listed_sitemap": len(not_listed), "catalog_stray_pages": len(on_disk),
        "catalog_problem_examples": (missing_file + no_partner + bad_ld + bad_cta + not_listed + on_disk)[:10],
    }
