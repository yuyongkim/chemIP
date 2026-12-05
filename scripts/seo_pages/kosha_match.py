"""Glossary term -> KOSHA Guide matching rules (pure; kosha_guides_export.py does the reading and writing).

A term is looked for under its names. Primary names: Korean and English term (a parenthetical is split off as its own
name when it is Latin or has >= 3 Hangul letters; a trailing symbol such as "전양정 H" is dropped) and the abbreviation.
Aliases count less, and an alias that is another entry's primary name ("위험물" under 알코올류) is not used.
A name only counts where it stands as a word of its own:
- Korean: nothing Hangul right before it ("산화에틸렌" is not "에틸렌"), and after it the end, a non-Hangul character,
  a particle followed by a break ("인화점의 ", "HAZOP에 관한"), or, for names of >= 3 Hangul letters, a head noun of a
  compound written together ("분진폭발방지"). "에틸렌글리콜", "에틸렌이민", "화염방지기" (for 화염) do not match.
- Latin: no letter or digit on either side; abbreviations (all capitals) are matched case-sensitively.
"""
from __future__ import annotations

import re

HANGUL = re.compile(r"[가-힣]")
_PAREN = re.compile(r"\s*[(（]([^()（）]*)[)）]\s*")
# trailing symbol of a term name: "전양정 H", "최소 단 수 Nmin", "누셀트 수 Nu", "팽창 계수 Y"
# (not a Roman numeral: "위험등급 I" is not "위험등급")
_TRAIL_SYMBOL = re.compile(r"^(.*[가-힣].*?)\s+(?![IVX]+$)[A-Za-zΑ-Ωα-ω][A-Za-z0-9Α-Ωα-ω,]{0,4}$")
# a particle may follow a name if the particle itself ends the word (or a fixed phrase follows: "에 관한" written "에관한")
_PARTICLES = "에서|에게|으로|에|의|및|과|와|을|를|은|는|이|가|로|등|도"
_PARTICLE_TAIL = "관한|대한|따른|의한|관하|대하|따라|위한"
# head nouns that may follow a name inside a compound written together ("분진폭발방지", "인화점측정")
_HEADS = ("방지|예방|관리|설치|설비|장치|평가|측정|분석|작업|안전|기준|시험|계산|산정|기법|사고|대책|시설|방법|조치|검사|"
          "운전|설계|선정|시스템|지침|산출|결정|확인|적용|운용|보호|발생|위험성|대응|감시|점검|교육|계획|절차|요령|"
          "실시|작성|해석|추정|제어|억제|차단|구조|성능|효과|특성|종류|등급|구분|범위|한계|농도|노출|보건|건강")
_KO_STRICT = rf"(?=$|[^가-힣]|(?:{_PARTICLES})(?:$|[^가-힣]|{_PARTICLE_TAIL}))"
_KO_RIGHT = rf"(?=$|[^가-힣]|(?:{_PARTICLES})(?:$|[^가-힣]|{_PARTICLE_TAIL})|(?:{_HEADS}))"
_SPACE = re.compile(r"\s+")
_TITLE_SUBJECT_END = re.compile(r"(?:에|을|를)\s*(?:관한|대한|따른|위한)")
_TITLE_TAIL = re.compile(r"\s*\S*(지침|규정|가이드|기준)(\([^)]*\))?\s*$")
_PARENS_IN_TITLE = re.compile(r"\([^)]*\)")


def _clean(name: str) -> str:
    return _SPACE.sub(" ", (name or "").replace("·", " ").strip(" -,;:"))


def hangul_len(name: str) -> int:
    return len(HANGUL.findall(name))


def _split(raw: str) -> list[str]:
    """One written name -> the names it holds: outer text, usable parentheticals, without a trailing symbol."""
    inner = [p for p in _PAREN.findall(raw) if not HANGUL.search(p) or hangul_len(p) >= 3]
    out = []
    for part in [_PAREN.sub(" ", raw), *inner]:
        part = _clean(part)
        m = _TRAIL_SYMBOL.match(part)
        out += [part, _clean(m.group(1))] if m else [part]
    return [p for p in out if p]


def primary_names(entry: dict) -> list[str]:
    raw = [(entry.get(lang) or {}).get("term") or "" for lang in ("ko", "en")] + [entry.get("abbr") or ""]
    return _dedupe([p for r in raw for p in _split(r)])


def names(entry: dict, taken: dict[str, set] | None = None) -> list[tuple[str, bool]]:
    """(name, is_primary) for every name of a term, primary names first. taken: lower-cased primary name -> entry keys
    (primary_index); an alias that is another entry's primary name is left out."""
    prim = primary_names(entry)
    aliases = [p for lang in ("ko", "en") for a in ((entry.get(lang) or {}).get("alias") or []) if isinstance(a, str)
               for p in _split(a)]
    if taken is not None:
        aliases = [a for a in aliases if not (taken.get(a.lower(), set()) - {entry["key"]})]
    low = {p.lower() for p in prim}
    return [(p, True) for p in prim] + [(a, False) for a in _dedupe(aliases) if a.lower() not in low]


def primary_index(entries: list[dict]) -> dict[str, set]:
    idx: dict[str, set] = {}
    for e in entries:
        for p in primary_names(e):
            idx.setdefault(p.lower(), set()).add(e["key"])
    return idx


def _dedupe(xs: list[str]) -> list[str]:
    seen, out = set(), []
    for x in xs:
        if x.lower() not in seen:
            seen.add(x.lower())
            out.append(x)
    return out


def is_abbr(name: str) -> bool:
    return bool(re.fullmatch(r"[A-Z][A-Za-z0-9\-/]{1,9}", name)) and sum(c.isupper() for c in name) >= 2 \
        and " " not in name


def usable(name: str, generic: frozenset, min_hangul: int, min_latin: int) -> bool:
    """Long and specific enough to look for. Mixed names count by their Hangul part."""
    if name in generic or name.lower() in generic:
        return False
    if HANGUL.search(name):
        return hangul_len(name) >= min_hangul
    if is_abbr(name):
        return sum(c.isalpha() for c in name) >= 3
    letters = re.sub(r"[^A-Za-z]", "", name)
    return len(letters) >= min_latin and " " in name.strip()  # single English words are too loose in Korean text


def pattern(name: str) -> re.Pattern:
    """Word-boundary regex for one name (spaces in the name match any or no space: "운전 분석" ~ "운전분석")."""
    body = r"\s*".join(re.escape(w) for w in name.split(" "))
    if HANGUL.search(name):
        left = r"(?<![가-힣])" if HANGUL.match(name[0]) else r"(?<![A-Za-z0-9])"
        right = ((_KO_RIGHT if hangul_len(name) >= 3 else _KO_STRICT) if HANGUL.match(name[-1])
                 else r"(?![A-Za-z0-9])")
        return re.compile(left + body + right)
    flags = 0 if is_abbr(name) else re.I
    return re.compile(r"(?<![A-Za-z0-9])" + body + r"(?![A-Za-z0-9])", flags)


def title_for(name: str, title: str) -> str:
    """The part of a title a name is matched in: Korean names not inside parentheses ("탄화수소(끓는점 36~216℃)" is
    not about 끓는점); Latin names anywhere ("방호계층분석(LOPA)")."""
    return _PARENS_IN_TITLE.sub(" ", title) if HANGUL.search(name) else title


def title_core(title: str) -> str:
    """Subject of a guide title: the text before the last "…에 관한/대한/따른, …을 위한", else the title without its
    "…지침/규정" tail word."""
    ends = list(_TITLE_SUBJECT_END.finditer(title))
    core = title[:ends[-1].start()] if ends else _TITLE_TAIL.sub("", title)
    return core.strip() or title


def _squash(s: str) -> str:
    return re.sub(r"[\s,·ㆍ()\-]", "", s)


def coverage(name: str, title: str) -> float:
    """How much of the guide's subject the name is (1.0 = the guide is about exactly this). A name found only outside
    the subject ("은에 대한 작업환경측정,분석 기술지침" for 작업환경측정) counts half its share of the whole title."""
    t = title_for(name, title)
    core = title_core(t)
    n = len(_squash(name))
    if pattern(name).search(core):
        return min(1.0, n / max(1, len(_squash(core))))
    return min(1.0, n / max(1, len(_squash(t)))) / 2


_TOC_OR_FOOTER = re.compile(r"[.·…‥ㆍ]{3,}|-\s*\d+\s*-|[<>]|KOSHA\s*GUIDE|관련\s*법규|참고\s*문헌|\bEd\b|\d{4}\.\s*-", re.I)
# a passage that defines the name ("“가교원리”라 함은", "…이란", "…을 말한다") is the most useful excerpt
_DEFINES = re.compile(r"라\s*함은|이란|란\s|말한다|정의")


def collapse(text: str) -> str:
    return _SPACE.sub(" ", text or "").strip()


def _window(text: str, m: re.Match, max_len: int) -> str:
    """The passage around one match, cut at spaces, with ellipses; '' if it holds dot leaders, page footers, the guide
    header or a reference list."""
    lo = max(0, m.start() - max_len // 3)
    hi = min(len(text), lo + max_len - 2)
    frag = text[lo:hi]
    if _TOC_OR_FOOTER.search(frag):
        return ""
    a, b = 0, len(frag)
    if lo > 0:
        sp = frag.find(" ", 0, max(0, m.start() - lo))
        a = sp + 1 if sp >= 0 else 0
    if hi < len(text):
        sp = frag.rfind(" ", m.end() - lo)
        b = sp if sp > 0 else b
    return ("…" if lo + a > 0 else "") + frag[a:b].strip() + ("…" if lo + b < len(text) else "")


def excerpt(text: str, pat: re.Pattern, max_len: int, min_hangul: int = 12, scan: int = 60) -> str:
    """A short readable passage around a match (text: whitespace already collapsed), at most max_len characters
    including the ellipses. Among the first `scan` matches a defining passage wins, else the first readable one."""
    first = ""
    for i, m in enumerate(pat.finditer(text)):
        if i >= scan:
            break
        out = _window(text, m, max_len)
        if not out or len(out) > max_len or hangul_len(out) < min_hangul:
            continue
        if _DEFINES.search(text[m.end(): m.end() + 40]):
            return out
        first = first or out
    return first
