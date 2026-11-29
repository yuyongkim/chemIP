"""One pass over the KOSHA MSDS list (list calls only). Writes list_sweep_<date>.json in config.WORK.
Resumable within the same day; stops on resultCode 22 or after MAX_FAILS failures in a row."""
import datetime as dt
import glob
import json
import logging
import os
import re
import time

import config
import store

log = logging.getLogger("kosha_refresh")
ITEM = re.compile(r"<item>(.*?)</item>", re.S)
FIELD = re.compile(r"<(\w+)>([^<]*)</\1>")


def latest_sweep() -> str | None:
    files = sorted(glob.glob(os.path.join(config.WORK, "list_sweep_*.json")))
    return files[-1] if files else None


def sweep_age_days(path: str | None) -> float:
    if not path:
        return float("inf")
    day = re.search(r"(\d{4}-\d\d-\d\d)", os.path.basename(path)).group(1)
    return (dt.date.today() - dt.date.fromisoformat(day)).days


def is_complete(state: dict) -> bool:
    return bool(state.get("total")) and len(state["pages"]) * config.SWEEP_ROWS >= state["total"]


def run(adapter) -> str | None:
    """Returns the sweep file path when complete, else None."""
    out = os.path.join(config.WORK, f"list_sweep_{dt.date.today().isoformat()}.json")
    state = json.load(open(out, encoding="utf-8")) if os.path.exists(out) else {"total": None, "pages": {}}
    con = store.connect()
    page, fails = 1, 0
    while not is_complete(state):
        if str(page) in state["pages"]:
            page += 1
            continue
        day = dt.date.today().isoformat()
        if store.calls_today(con, day) >= config.DAILY_CAP:
            log.warning("sweep: daily cap reached")
            return None
        r = adapter.search_msds(config.SWEEP_KEYWORD, page_no=page, num_of_rows=config.SWEEP_ROWS, search_condition=1)
        store.count_call(con, day)
        con.commit()
        d = r.get("data", "") if r.get("status") == "success" else ""
        tc = re.findall(r"<totalCount>(\d+)<", d)
        if not tc:
            msg = r.get("message") or d[:160]
            if "resultCode 22" in msg or "LIMITED_NUMBER" in msg:
                log.warning("sweep: daily quota (code 22); stop")
                return None
            fails += 1
            log.warning("sweep page %s failed (%s): %s", page, fails, msg[:160])
            if fails >= config.MAX_FAILS:
                return None
            time.sleep(config.SWEEP_DELAY * 2 ** fails)
            continue
        fails = 0
        state["total"] = int(tc[0])
        state["pages"][str(page)] = [dict(FIELD.findall(x)) for x in ITEM.findall(d)]
        json.dump(state, open(out, "w", encoding="utf-8"), ensure_ascii=False)
        page += 1
        time.sleep(config.SWEEP_DELAY)
    n = sum(len(v) for v in state["pages"].values())
    log.info("sweep complete: %s pages, %s items, total %s", len(state["pages"]), n, state["total"])
    return out
