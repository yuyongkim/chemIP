"""KOTRA (data.go.kr) answer parsing — backend/api/kotra_parsing.extract_items.

Regression (2026-12-05 /qa): an empty answer arrives as itemList: {"item": []}; the wrapper dict's length (1) was taken as
the total before unwrapping, so /api/regulations/kotra/reach said total 1 with no items.
"""
from backend.api.kotra_parsing import extract_items


def wrap(body, code="00"):
    return {"response": {"header": {"resultCode": code}, "body": body}}


def test_empty_item_list_wrapper_counts_zero():
    assert extract_items(wrap({"totalCnt": 0, "pageNo": 1, "numOfRows": 8, "itemList": {"item": []}})) == ([], 0)


def test_items_counted_after_unwrapping_when_total_missing():
    items, total = extract_items(wrap({"totalCnt": 0, "pageNo": 1, "numOfRows": 8,
                                       "itemList": {"item": [{"newsTitl": "a"}, {"newsTitl": "b"}]}}))
    assert [i["newsTitl"] for i in items] == ["a", "b"] and total == 2


def test_single_item_dict_and_reported_total():
    items, total = extract_items(wrap({"totalCnt": "28", "itemList": {"item": {"newsTitl": "a"}}}))
    assert len(items) == 1 and total == 28


def test_error_result_code_means_no_items():
    assert extract_items(wrap({"totalCnt": 5, "itemList": {"item": [{"newsTitl": "a"}]}}, code="30")) == ([], 0)
