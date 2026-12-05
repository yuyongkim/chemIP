"""근거 조문(EPC 질의 서비스) 연동: 나라 → 색인 표 · 여러 색인 합치기 · find_provisions (네트워크 없이 가짜 응답)."""
import re
from pathlib import Path

import pytest

from backend.integrations import epc_regulation_text as ert
from backend.integrations.epc_provision_merge import ecfr_url, is_match, merge_hits, normalize_hit
from backend.integrations.epc_sources import EPC_SOURCES, REQUEST_TOP_K, SEARCH_VERSION, TOTAL_CAP, Source, codes_for

CHEMIP = Path(__file__).resolve().parents[1] / "frontend" / "public" / "chemip"
LAYERS = {"statute", "kosha", "ecfr", "technical", "permit"}


def _hit(ref, snippet="", lexical_rank=1, title="", url=None):
    return {"reference_code": ref, "instrument_title": title, "snippet": snippet, "lexical_rank": lexical_rank,
            "dense_rank": 1, "source_url": url, "authoritative": True, "language": "en", "amended_on": None}


# ---- mapping table ----

def test_kr_and_us_search_statute_plus_kosha_ecfr_and_layers():
    assert codes_for("KR") == ["kor", "kr", "deep_kor", "permit_kor"]
    assert codes_for("us") == ["usa", "us", "deep_usa", "permit_usa"]
    assert codes_for("XX") == []


def test_every_country_starts_with_unfiltered_statute_and_codes_are_valid():
    for cc, sources in EPC_SOURCES.items():
        assert sources[0].layer == "statute" and not sources[0].needs_match, cc
        codes = [s.code for s in sources]
        assert len(codes) == len(set(codes)), cc
        for s in sources:
            assert re.fullmatch(r"[a-z][a-z0-9_]{1,15}", s.code), s   # EPC codes.ts isSafeCliCode
            assert s.layer in LAYERS and s.cap >= 1
            assert s.needs_match or s is sources[0], s
    assert max(s.cap for ss in EPC_SOURCES.values() for s in ss) <= REQUEST_TOP_K


def test_countries_are_chemip_jurisdictions_and_frontend_mirror_matches():
    regions = (CHEMIP / "intl_regions.jsx").read_text(encoding="utf-8")
    chemip = set(re.findall(r"^\s+([A-Z]{2,4}): \{ ko:", regions, re.M))
    assert set(EPC_SOURCES) <= chemip
    panel = (CHEMIP / "product_provisions.jsx").read_text(encoding="utf-8")
    mirror = re.search(r"const EPC_JURISDICTIONS = \[([^\]]*)\]", panel).group(1)
    assert re.findall(r'"([A-Z]{2})"', mirror) == list(EPC_SOURCES)


@pytest.mark.parametrize("labels", ["product_labels.jsx", "product_labels_en.jsx"])
def test_every_layer_has_a_screen_label(labels):
    text = (CHEMIP / labels).read_text(encoding="utf-8")
    line = re.search(r"layers: \{([^}]*)\}", text).group(1)
    assert set(re.findall(r"(\w+):", line)) == LAYERS


# ---- merge ----

def test_is_match_lexical_rank_or_term_in_text():
    terms = ["toluene", "108-88-3"]
    assert is_match(_hit("a", lexical_rank=7), terms)
    assert is_match({"reference_code": "a"}, terms)                     # lexical mode: no rank key
    assert is_match(_hit("a", "Toluene | 108-88-3", lexical_rank=None), terms)
    assert not is_match(_hit("a", "Building Act art 4", lexical_rank=None), terms)


def test_ecfr_url_from_reference():
    assert ecfr_url("40 CFR 302.4 [table]") == "https://www.ecfr.gov/current/title-40/section-302.4"
    assert ecfr_url("29 CFR 1910.1000(a)") == "https://www.ecfr.gov/current/title-29/section-1910.1000"
    assert ecfr_url("40 CFR Part 355") == "https://www.ecfr.gov/current/title-40/part-355"
    assert ecfr_url("A-30-2018") == ""


def test_normalize_hit_kosha_internal_id_and_ecfr_link():
    kosha = normalize_hit(Source("kr", "kosha", 3, True), _hit("KOSHA01_000008000136000", title="제136조 지정"))
    assert (kosha["reference"], kosha["instrument"], kosha["source"], kosha["layer"]) == ("제136조 지정", "", "kr", "kosha")
    ecfr = normalize_hit(Source("us", "ecfr", 3, True), _hit("40 CFR 302.4 [table]", "Benzene | 71-43-2"))
    assert ecfr["source_url"].endswith("section-302.4")
    kept = normalize_hit(Source("usa", "statute", 4, False), _hit("42 U.S.C. 7412", url="https://x"))
    assert kept["source_url"] == "https://x" and kept["snippet"] == ""


def test_merge_statute_first_caps_filters_and_dedupes():
    sources = (Source("kor", "statute", 2, False), Source("kr", "kosha", 2, True), Source("permit_kor", "permit", 2, True))
    results = {
        # service order; the dense-only statute hit stays (statute is unfiltered) but after the matched one
        "kor": [_hit("art 49", "inspection", lexical_rank=None), _hit("annex 1", "Benzene 71-43-2"),
                _hit("art 50", "x", lexical_rank=None)],
        "kr": [_hit("E-H-4", "benzene limit"), _hit("art 49", "same reference as statute"),
               _hit("A-30", "unrelated", lexical_rank=None), _hit("A-31", "benzene again"), _hit("A-32", "third")],
        "permit_kor": [_hit("Building Act 4", "unrelated", lexical_rank=None)],
    }
    hits = merge_hits(sources, results, "Benzene 71-43-2", TOTAL_CAP)
    assert [(h["source"], h["reference"]) for h in hits] == [
        ("kor", "annex 1"), ("kor", "art 49"), ("kr", "E-H-4"), ("kr", "A-31")]


def test_merge_total_cap_and_duplicate_excerpts():
    sources = (Source("a", "statute", 4, False), Source("b", "technical", 4, True))
    results = {"a": [_hit(f"a{i}", f"text {i}") for i in range(4)],
               "b": [_hit("b0", "text 0"), _hit("b1", "other")]}
    hits = merge_hits(sources, results, "x", 5)
    assert [h["reference"] for h in hits] == ["a0", "a1", "a2", "a3", "b1"]   # b0 repeats a0's excerpt
    assert len(merge_hits(sources, results, "x", 2)) == 2


# ---- find_provisions (fake service) ----

class _FakeResp:
    def __init__(self, body):
        self._body = body

    def raise_for_status(self):
        pass

    def json(self):
        return self._body


class _FakeSession:
    def __init__(self, results=None, error=None):
        self.results, self.error, self.calls = results or {}, error, []

    def post(self, url, json, timeout):
        self.calls.append((url, json, timeout))
        if self.error:
            raise self.error
        return _FakeResp({"results": {c: self.results.get(c, []) for c in json["jurisdictions"]}})


@pytest.fixture
def fake(monkeypatch):
    def install(**kw):
        session = _FakeSession(**kw)
        monkeypatch.setattr(ert, "get_http_session", lambda **_: session)
        ert._search.cache_clear()
        return session
    yield install
    ert._search.cache_clear()


def test_find_provisions_one_request_for_all_indexes(fake):
    session = fake(results={"usa": [_hit("42 U.S.C. 7412", "Benzene", url="https://u")],
                            "us": [_hit("40 CFR 302.4 [table]", "Benzene | 71-43-2")],
                            "permit_usa": [_hit("49 CFR 193", "LNG", lexical_rank=None)]})
    body = ert.find_provisions("US", "71-43-2", "Benzene")
    assert len(session.calls) == 1
    _, sent, timeout = session.calls[0]
    assert sent == {"query": "Benzene 71-43-2", "jurisdictions": codes_for("US"), "top_k": REQUEST_TOP_K, "mode": "hybrid"}
    assert timeout <= 45
    assert body["available"] and body["jurisdiction"] == "usa" and body["indexes"] == codes_for("US")
    assert [(h["layer"], h["reference"]) for h in body["hits"]] == [("statute", "42 U.S.C. 7412"), ("ecfr", "40 CFR 302.4 [table]")]
    assert ert.is_current_answer("US", body)
    assert not ert.is_current_answer("US", {"jurisdiction": "usa", "hits": []})          # pv/ answer from the old mapping
    assert not ert.is_current_answer("KR", body)
    assert body["search_version"] == SEARCH_VERSION


def test_find_provisions_unknown_country_and_service_down(fake):
    session = fake(error=TimeoutError("slow"))
    assert ert.find_provisions("INTL", "71-43-2")["reason"] == "no_epc_index"
    assert session.calls == []
    down = ert.find_provisions("KR", "71-43-2", "Benzene")
    assert down == {"country": "KR", "available": False, "reason": "service_unavailable", "hits": []}
