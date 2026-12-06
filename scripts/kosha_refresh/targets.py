"""Which KOSHA ids need a detail fetch: listed ids we never stored, and ids KOSHA revised after our copy.
Our copy's date = seen.last_date (refresh.sqlite) if we refreshed it, else P0604 in terminology.db section 16."""
import datetime as dt
import json
import logging
import re
import sqlite3

import config
import store

log = logging.getLogger("kosha_refresh")
P0604 = re.compile(r"<itemDetail>([^<]*)</itemDetail><lev>\d</lev><msdsItemCode>P0604<")
DATE = re.compile(r"^\d{4}-\d\d-\d\d$")


def listed(sweep_path: str) -> dict[str, str]:
    state = json.load(open(sweep_path, encoding="utf-8"))
    return {x["chemId"]: (x.get("lastDate") or "").strip() for v in state["pages"].values() for x in v if x.get("chemId")}


def build(sweep_path: str) -> dict:
    last = listed(sweep_path)
    term = sqlite3.connect(f"file:{config.TERMINOLOGY_DB}?mode=ro", uri=True)
    ours: dict[str, str] = {}
    for cid, xml in term.execute("SELECT chem_id, xml_data FROM msds_details WHERE section_no=16"):
        if cid in last:
            m = P0604.search(xml or "")
            ours[cid] = m.group(1).strip() if m else ""
    have = {r[0] for r in term.execute("SELECT DISTINCT chem_id FROM msds_details")}
    seen = dict(store.connect().execute("SELECT chem_id, last_date FROM seen"))
    new, updated = [], []
    for cid, kdate in last.items():
        mine = seen.get(cid) or ours.get(cid, "")
        if cid not in have and cid not in seen:
            new.append(cid)
        elif DATE.match(kdate) and DATE.match(mine) and kdate > mine:
            updated.append(cid)
    t = {"sweep": sweep_path, "built_at": dt.datetime.now().isoformat(timespec="seconds"),
         "new": sorted(new), "updated": sorted(updated),
         "last_date": {c: last[c] for c in new + updated}}
    json.dump(t, open(config.TARGETS, "w", encoding="utf-8"))
    log.info("targets: %s new, %s updated", len(new), len(updated))
    return t
