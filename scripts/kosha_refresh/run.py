r"""Daily entry point (Task Scheduler ChemIP_KOSHA_Refresh, hidden, via pythonw).

1. When the newest list sweep is older than SWEEP_EVERY_DAYS (or unfinished): sweep the KOSHA list, rebuild targets.
2. Fetch pending detail sections up to the daily cap. No pending work = no API calls.
Merging refresh.sqlite into terminology.db and re-exporting the site stay manual (see README).

Run by hand:  G:\MSDS\.venv\Scripts\python.exe -I -B -X utf8 G:\MSDS\scripts\kosha_refresh\run.py
"""
import logging
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import config  # noqa: E402

sys.path.insert(0, config.PROJECT)
os.chdir(config.PROJECT)   # backend settings read G:\MSDS\.env

import fetch_details  # noqa: E402
import list_sweep  # noqa: E402
import targets  # noqa: E402


def setup_log() -> logging.Logger:
    os.makedirs(os.path.dirname(config.LOG), exist_ok=True)
    os.makedirs(config.WORK, exist_ok=True)
    logging.basicConfig(filename=config.LOG, level=logging.INFO, encoding="utf-8",
                        format="%(asctime)s %(levelname)s %(message)s")
    return logging.getLogger("kosha_refresh")


def main() -> None:
    log = setup_log()
    from backend.api.kosha_msds_adapter import KoshaMsdsAdapter
    adapter = KoshaMsdsAdapter()
    log.info("run start")
    newest = list_sweep.latest_sweep()
    if list_sweep.sweep_age_days(newest) >= config.SWEEP_EVERY_DAYS:
        swept = list_sweep.run(adapter)
        if swept:
            targets.build(swept)
    if os.path.exists(config.TARGETS):
        fetch_details.run(adapter)
    log.info("run end")


if __name__ == "__main__":
    try:
        main()
    except Exception:
        logging.getLogger("kosha_refresh").exception("run failed")
        raise
