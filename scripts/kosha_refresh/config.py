r"""Every path and pacing value of the KOSHA MSDS refresh (defined once)."""
import os

PROJECT = r"G:\MSDS"
WORK = r"E:\dev-cache\kosha_refresh"                 # sweep files, targets, refresh.sqlite (not published)
TERMINOLOGY_DB = os.path.join(PROJECT, "data", "terminology.db")   # read-only here
REFRESH_DB = os.path.join(WORK, "refresh.sqlite")
TARGETS = os.path.join(WORK, "targets.json")
LOG = os.path.join(PROJECT, "logs", "kosha_refresh.log")

SWEEP_KEYWORD = "-"            # searchCnd=1 (CAS) with "-" = every list entry that has a CAS
SWEEP_ROWS = 100
SWEEP_DELAY = 1.5              # seconds between list calls
SWEEP_EVERY_DAYS = 30          # a new list sweep when the newest one is older than this

DETAIL_DELAY = 0.5             # seconds between detail calls; doubles on failure up to DETAIL_MAX_DELAY
DETAIL_MAX_DELAY = 8.0
DAILY_CAP = 10000              # detail + list calls per calendar day (data.go.kr quota is per day)
MAX_FAILS = 5                  # failures in a row before stopping
SECTIONS = range(1, 17)
