"""English versions of the Korean-only values on a substance page (for /en/cas/<CAS>).

Sources (read-only, defined once):
- en_terms.json (this folder): laws, notices, permits, rules, agencies, NCIS categories, GHS classes, signal words.
- frontend/public/chemip/reg_list_names_en.jsx: English names of the Korean and foreign lists (the SPA's own map).
- frontend/public/chemip/assets/ghs/phrases.json: English GHS H-statements.

to_en(facts) returns a translated copy; a value with no English stays Korean and is reported by validate.py
(no Hangul is allowed on English pages), so a gap is never silent.
"""
from __future__ import annotations

import copy
import functools
import json
import re

import config

HANGUL = re.compile(r"[가-힣]")
_LIST_NAME_RE = re.compile(r'^\s*([A-Z][A-Z0-9_]*):\s*"((?:[^"\\]|\\.)*)"', re.M)
_ITEM_LETTERS = dict(zip("가나다라마바사아자차카타파하", "abcdefghijklmn"))


@functools.lru_cache(maxsize=1)
def terms() -> dict:
    with open(config.EN_TERMS, encoding="utf-8") as fh:
        return json.load(fh)


@functools.lru_cache(maxsize=1)
def list_names() -> dict[str, str]:
    """list_id -> English name, parsed from the SPA's REG_LIST_ENGLISH_NAMES (never imported as code)."""
    with open(config.REG_LIST_NAMES_EN_JSX, encoding="utf-8") as fh:
        text = fh.read()
    return {k: json.loads(f'"{v}"') for k, v in _LIST_NAME_RE.findall(text)}


@functools.lru_cache(maxsize=1)
def h_phrases() -> dict[str, str]:
    with open(config.GHS_PHRASES_JSON, encoding="utf-8") as fh:
        return json.load(fh)["en"]


@functools.lru_cache(maxsize=1)
def _names_longest_first() -> list[tuple[str, str]]:
    t = terms()
    pairs = {**t["laws"], **t["notices"]}
    return sorted(pairs.items(), key=lambda kv: -len(kv[0]))


def has_hangul(text: str) -> bool:
    return bool(HANGUL.search(text or ""))


def law(name: str) -> str:
    return terms()["laws"].get(name, name)


def basis(text: str) -> str:
    """Korean legal citation -> English, e.g. '화학물질관리법 제11조의2, 같은 법 시행규칙 제5조의2제1항제1호'
    -> 'Chemicals Control Act Art. 11-2, Enforcement Rule of the same Act Art. 5-2(1) subpara. 1'. Pure."""
    s = text or ""
    for ko, en in _names_longest_first():
        s = s.replace(ko, en)
    for ko, en in terms()["basis_phrases"]:
        s = s.replace(ko, en)
    s = re.sub(r"(^|[\s,;(/])법(?=\s?제)", r"\1Act ", s)
    s = re.sub(r"(\d)\.([가-하])(?![가-힣])", lambda m: f"{m.group(1)}({_ITEM_LETTERS[m.group(2)]})", s)
    s = re.sub(r"제(\d+)조(?:의(\d+))?", lambda m: f"Art. {m.group(1)}" + (f"-{m.group(2)}" if m.group(2) else ""), s)
    s = re.sub(r"제(\d+)항", r"(\1)", s)
    s = re.sub(r"제(\d+)호(?:의(\d+))?", lambda m: f" subpara. {m.group(1)}" + (f"-{m.group(2)}" if m.group(2) else ""), s)
    s = re.sub(r"([가-하])목", lambda m: f"({_ITEM_LETTERS[m.group(1)]})", s)
    s = re.sub(r"별표\s?(\d+)(?:의(\d+))?", lambda m: f"Annex {m.group(1)}" + (f"-{m.group(2)}" if m.group(2) else ""), s)
    s = s.replace("별표", "Annex").replace("「", "“").replace("」", "”")
    s = s.replace("·", ", ").replace("ㆍ", ", ").replace("~", "–")
    s = re.sub(r"–\s*subpara\.\s*", "–", s)            # '제2호~제5호' -> 'subpara. 2–5'
    s = re.sub(r"\s+\(", " (", s)
    s = re.sub(r"(\w)\(([^0-9a-z)])", r"\1 (\2", s)   # 'Act(MFDS' -> 'Act (MFDS', keeps 'Art. 9(1)' and '2(c)'
    s = re.sub(r"\s{2,}", " ", s).replace(" ,", ",").strip()
    return s


def hazard_class(text: str) -> str:
    """'급성 독성(경구) : 구분3' -> 'Acute toxicity (oral): Category 3'. Pure."""
    t = terms()
    name, _, cat = (text or "").partition(" : ")
    name_en = t["hazard_classes"].get(name.strip(), name.strip())
    for ko, en in sorted(t["hazard_categories"].items(), key=lambda kv: -len(kv[0])):
        cat = cat.replace(ko, en)
    cat = re.sub(r"(\S)\(", r"\1 (", cat).strip()
    return f"{name_en}: {cat}" if cat else name_en


def h_statement(code: str, text: str) -> str:
    ph = h_phrases()
    if code in ph:
        return ph[code]
    parts = code.split("+")
    if all(p in ph for p in parts):
        return " + ".join(ph[p] for p in parts)
    return text


def _list_title(list_id: str, title: str) -> str:
    return list_names().get(list_id, title)


def to_en(f: dict) -> dict:
    """A translated deep copy of one page's facts (facts.build output). Pure."""
    t = terms()
    e = copy.deepcopy(f)
    e["ncis_categories"] = [t["ncis_categories"].get(x, x) for x in f["ncis_categories"]]
    e["ncis_inventory"] = [t["ncis_categories"].get(x, x) for x in f["ncis_inventory"]]
    for g in e["kr_groups"]:
        g["law"] = law(g["law"])
        for x in g["lists"]:
            x["title"] = _list_title(x["list_id"], x["title"])
            x["legal_basis"] = basis(x.get("legal_basis", ""))
    for p in e["permits"]:
        p["name"] = t["permit_names"].get(p["permit_id"], p["name"])
        p["kind"] = t["permit_kinds"].get(p["kind"], p["kind"])
        p["law"] = law(p["law"])
        p["authority"] = t["authorities"].get(p["authority"], p["authority"])
        p["legal_basis"] = basis(p["legal_basis"])
    for o in e["obligations"] + e["obligations_generic"]:
        o["obligation"] = t["rule_obligations"].get(o["rule_id"], o["obligation"])
        o["legal_basis"] = basis(o["legal_basis"])
        o["agency"] = t["agencies"].get(o["agency"], o["agency"])
    for x in e["controlled"]:
        x["title"] = _list_title(x["list_id"], x["title"])
        if isinstance(x.get("kr_obligation"), str) and x["kr_obligation"]:
            x["kr_obligation"] = t["controlled_obligations"].get(x["list_id"], x["kr_obligation"])
    for g in e["intl_groups"]:
        for x in g["lists"]:
            x["title"] = _list_title(x["list_id"], x["title"])
    hz = e["hazards"]
    hz["signal_word"] = t["signal_words"].get(hz["signal_word"], hz["signal_word"])
    hz["h_statements"] = [{**h, "text": h_statement(h["code"], h["text"])} for h in hz["h_statements"]]
    hz["classes"] = [hazard_class(c) for c in hz["classes"]]
    return e
