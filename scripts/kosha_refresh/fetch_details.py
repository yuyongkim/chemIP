"""Fetch the 16 MSDS sections of every target id into refresh.sqlite (never into terminology.db).
Pacing: DETAIL_DELAY, doubled on failure (max DETAIL_MAX_DELAY), halved again after 50 clean calls.
Stops at DAILY_CAP calls per day, on resultCode 22, or after MAX_FAILS failures in a row. Resumable."""
import datetime as dt
import json
import logging
import time

import config
import store

log = logging.getLogger("kosha_refresh")


def mark_finished(con, t: dict) -> None:
    """ids with all 16 sections stored get their KOSHA lastDate in `seen` (so they are not targets again)."""
    dates = t.get("last_date", {})
    built = t.get("built_at", "")
    rows = con.execute("SELECT chem_id, COUNT(*) FROM detail WHERE fetched_at >= ? GROUP BY chem_id", (built,)).fetchall()
    for cid, n in rows:
        if n >= len(config.SECTIONS) and dates.get(cid):
            con.execute("INSERT OR REPLACE INTO seen VALUES (?, ?)", (cid, dates[cid]))
    con.commit()


def run(adapter) -> int:
    """Returns the number of calls still pending."""
    t = json.load(open(config.TARGETS, encoding="utf-8"))
    jobs = [(i, "new") for i in t["new"]] + [(i, "updated") for i in t["updated"]]
    con = store.connect()
    mark_finished(con, t)
    dates = t.get("last_date", {})
    seen = dict(con.execute("SELECT chem_id, last_date FROM seen"))
    # rows fetched before these targets were built are an older version: they do not count as done
    built = t.get("built_at", "")
    kinds = dict(jobs)
    done = {(c, s) for c, s, f in con.execute("SELECT chem_id, section, fetched_at FROM detail")
            if kinds.get(c) == "new" or f >= built}   # a "new" id has no older version to replace
    current = {i for i, d in seen.items() if d and d >= dates.get(i, "")}
    todo = [(i, k, s) for i, k in jobs if i not in current for s in config.SECTIONS if (i, s) not in done]
    log.info("fetch: %s ids, %s calls pending", len(jobs), len(todo))
    delay, fails, clean, n = config.DETAIL_DELAY, 0, 0, 0
    for chem_id, kind, sec in todo:
        day = dt.date.today().isoformat()
        if store.calls_today(con, day) >= config.DAILY_CAP:
            log.info("fetch: daily cap %s reached; continue tomorrow", config.DAILY_CAP)
            break
        r = adapter.get_msds_detail(chem_id, section_seq=sec)
        store.count_call(con, day)
        msg = r.get("message") or ""
        if r.get("status") == "success":
            con.execute("INSERT OR REPLACE INTO detail VALUES (?,?,?,?,?)",
                        (chem_id, sec, kind, r["data"], dt.datetime.now().isoformat(timespec="seconds")))
            con.commit()
            fails, clean, n = 0, clean + 1, n + 1
            if clean >= 50 and delay > config.DETAIL_DELAY:
                delay, clean = max(config.DETAIL_DELAY, delay / 2), 0
            if sec == config.SECTIONS[-1]:
                con.execute("INSERT OR REPLACE INTO seen VALUES (?, ?)", (chem_id, t["last_date"].get(chem_id, "")))
                con.commit()
        else:
            con.commit()
            if "resultCode 22" in msg or "LIMITED_NUMBER" in msg:
                log.warning("fetch: daily quota (code 22) at %s/%s; continue tomorrow", chem_id, sec)
                break
            fails, clean = fails + 1, 0
            delay = min(config.DETAIL_MAX_DELAY, delay * 2)
            log.warning("fetch fail %s at %s/%s: %s; delay %ss", fails, chem_id, sec, msg[:160], delay)
            if fails >= config.MAX_FAILS:
                log.warning("fetch: %s failures in a row; stop", config.MAX_FAILS)
                break
        time.sleep(delay)
    left = len(todo) - n
    log.info("fetch: stored %s this run, %s calls left", n, left)
    return left
