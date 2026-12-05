"""English-page checks: every visible word, the title, meta tags and structured data of /en/** (config.EN_PREFIX) are English,
and every ko/en pair links to each other (hreflang both ways + the visible language switch).

Allowed Hangul on an English page (and nowhere else):
- the Korean name under the English h1 (<span class="en"> inside <h1>), a deliberate bilingual cue;
- the language switch label 한국어 (<p class="langsw">);
- JSON-LD about.alternateName (alternate names of the substance, including its Korean names).
href values are URLs, not text (law.go.kr links carry Korean statute names) and are not checked.
"""
from __future__ import annotations

import json
import os
import re
from html.parser import HTMLParser

import calc_tools_labels
import config
import glossary_labels
import labels
import localize
import tools_data
import urls

_ALLOWED_BLOCK = re.compile(r'<h1>(.*?)<span class="en">.*?</span></h1>|<p class="langsw">.*?</p>', re.S)


class _Text(HTMLParser):
    """Visible text plus title / meta content; skips <style> and JSON-LD (checked separately)."""

    def __init__(self) -> None:
        super().__init__(convert_charrefs=True)
        self.parts: list[str] = []
        self._skip = 0

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag in ("style", "script"):
            self._skip += 1
        if tag == "meta" and a.get("content") and (a.get("name") or a.get("property")):
            self.parts.append(a["content"])

    def handle_endtag(self, tag):
        if tag in ("style", "script") and self._skip:
            self._skip -= 1

    def handle_data(self, data):
        if not self._skip:
            self.parts.append(data)


def _visible(html_text: str) -> str:
    stripped = _ALLOWED_BLOCK.sub(lambda m: f"<h1>{m.group(1)}</h1>" if m.group(1) is not None else "", html_text)
    p = _Text()
    p.feed(stripped)
    return " ".join(p.parts)


def _ld_hangul(ld_blobs: list[str]) -> list[str]:
    bad = []
    for blob in ld_blobs:
        obj = json.loads(blob)
        about = obj.get("about")
        if isinstance(about, dict):
            about = {k: v for k, v in about.items() if k != "alternateName"}
            obj = {**obj, "about": about}
        text = json.dumps(obj, ensure_ascii=False)
        if localize.has_hangul(text):
            bad += _hangul_snippets(text, 1)
    return bad


def _hangul_snippets(text: str, n: int = 3) -> list[str]:
    out = []
    for m in localize.HANGUL.finditer(text):
        out.append(text[max(0, m.start() - 30): m.end() + 30].replace("\n", " "))
        if len(out) >= n:
            break
    return out


def label_problems() -> list[str]:
    return [k for k, v in labels.EN.items()
            if isinstance(v, str) and k not in labels.EN_HANGUL_ALLOWED and localize.has_hangul(v)] + [
        f"glossary:{k}" for k, v in glossary_labels.EN.items()
        if isinstance(v, str) and k not in glossary_labels.EN_HANGUL_ALLOWED and localize.has_hangul(v)] + [
        f"calc_tools:{k}" for k, v in calc_tools_labels.EN.items()
        if isinstance(v, str) and k not in calc_tools_labels.EN_HANGUL_ALLOWED and localize.has_hangul(v)] + [
        f"tools_data:{view}" for view, t in tools_data.TOOLS.items()
        if localize.has_hangul(json.dumps([t["en"], t.get("second", {}).get("en", "")], ensure_ascii=False))]


def run(files: list[str], scans: dict) -> dict:
    """files: every html file; scans: path -> htmlscan.Scan. Returns counts and examples."""
    en_paths = [p for p in scans if p.startswith(config.EN_PREFIX)]
    hangul_pages, examples, lang_bad, pair_bad, switch_bad = 0, [], 0, [], 0
    for path in en_paths:
        s = scans[path]
        with open(urls.file_for(path), encoding="utf-8") as fh:
            text = fh.read()
        if s.lang != "en":
            lang_bad += 1
        hits = _hangul_snippets(_visible(text)) + _ld_hangul(s.ld)
        if hits:
            hangul_pages += 1
            if len(examples) < 15:
                examples.append((path, hits[:3]))
        ko = s.hreflang.get("ko", "").replace(config.SITE, "")
        en_self = s.hreflang.get("en", "").replace(config.SITE, "")
        back = scans.get(ko)
        if not ko or en_self != path or back is None or back.hreflang.get("en", "").replace(config.SITE, "") != path:
            pair_bad.append(path)
        if ko and ko not in s.hrefs:
            switch_bad += 1
    ko_with_en = [p for p, s in scans.items() if not p.startswith(config.EN_PREFIX) and s.hreflang.get("en")]
    ko_switch_bad = sum(1 for p in ko_with_en
                        if scans[p].hreflang["en"].replace(config.SITE, "") not in scans[p].hrefs)
    return {"en_pages": len(en_paths), "en_pages_with_hangul": hangul_pages, "en_hangul_examples": examples,
            "en_lang_attr_problems": lang_bad, "en_pair_problems": len(pair_bad), "en_pair_examples": pair_bad[:10],
            "en_switch_missing": switch_bad, "ko_pages_with_en": len(ko_with_en), "ko_switch_missing": ko_switch_bad,
            "en_label_hangul": label_problems()}


def _self_test() -> None:
    assert not localize.has_hangul(localize.basis("화학물질관리법 제11조의2, 같은 법 시행규칙 제5조의2제1항제1호"))
    assert os.path.isfile(config.EN_TERMS)


if __name__ == "__main__":
    _self_test()
