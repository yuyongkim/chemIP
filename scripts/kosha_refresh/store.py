"""refresh.sqlite: fetched sections, KOSHA lastDate per finished id, calls per day."""
import sqlite3

import config


def connect() -> sqlite3.Connection:
    con = sqlite3.connect(config.REFRESH_DB, timeout=30)
    con.execute("CREATE TABLE IF NOT EXISTS detail (chem_id TEXT, section INTEGER, kind TEXT, xml TEXT, fetched_at TEXT,"
                " PRIMARY KEY (chem_id, section))")
    con.execute("CREATE TABLE IF NOT EXISTS calls (day TEXT PRIMARY KEY, n INTEGER)")
    con.execute("CREATE TABLE IF NOT EXISTS seen (chem_id TEXT PRIMARY KEY, last_date TEXT)")
    return con


def calls_today(con, day: str) -> int:
    row = con.execute("SELECT n FROM calls WHERE day=?", (day,)).fetchone()
    return row[0] if row else 0


def count_call(con, day: str) -> None:
    con.execute("INSERT INTO calls(day, n) VALUES(?, 1) ON CONFLICT(day) DO UPDATE SET n = n + 1", (day,))
