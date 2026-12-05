"""IndexNow submission of every sitemap URL (Bing; Naver, Yandex and Seznam receive it through the shared protocol).

Run after the pages are deployed (the engines fetch /<key>.txt from the live site to verify ownership):
    python -I -B -X utf8 G:\\MSDS\\scripts\\seo_pages\\indexnow.py            # submit
    python -I -B -X utf8 G:\\MSDS\\scripts\\seo_pages\\indexnow.py --dry-run  # count only
"""
from __future__ import annotations

import argparse
import json
import os
import sys
import urllib.request
from urllib.parse import urlsplit

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))  # -I does not add the script dir

import config  # noqa: E402
import sitemap  # noqa: E402

def sitemap_urls(out_dir: str) -> list[str]:
    return sitemap.local_locs(out_dir)  # sitemap index + group files


def key_live() -> bool:
    url = f"{config.SITE}/{config.INDEXNOW_KEY}.txt"
    try:
        with urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": config.API_USER_AGENT}), timeout=30) as r:
            return r.status == 200 and r.read().decode().strip() == config.INDEXNOW_KEY
    except Exception:  # noqa: BLE001
        return False


def submit(urls: list[str]) -> list[int]:
    host = urlsplit(config.SITE).netloc
    codes = []
    for i in range(0, len(urls), config.INDEXNOW_BATCH):
        body = json.dumps({"host": host, "key": config.INDEXNOW_KEY,
                           "keyLocation": f"{config.SITE}/{config.INDEXNOW_KEY}.txt",
                           "urlList": urls[i:i + config.INDEXNOW_BATCH]}).encode()
        req = urllib.request.Request(config.INDEXNOW_ENDPOINT, data=body, method="POST",
                                     headers={"Content-Type": "application/json; charset=utf-8"})
        try:
            with urllib.request.urlopen(req, timeout=60) as r:
                codes.append(r.status)
        except urllib.error.HTTPError as e:
            codes.append(e.code)
    return codes


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--dry-run", action="store_true")
    args = ap.parse_args()
    urls = [u for u in sitemap_urls(config.OUT) if u.startswith(config.SITE)]
    live = key_live()
    print(json.dumps({"urls": len(urls), "key_file_live": live}))
    if args.dry_run:
        return
    if not live:
        raise SystemExit("key file not live yet: deploy first")
    # 200/202 = accepted. 2026-11-03: the very first POST answered 403 (key not yet verified); the retry a minute later got 200.
    print(json.dumps({"responses": submit(urls)}))


if __name__ == "__main__":
    main()
