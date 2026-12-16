#!/usr/bin/env python3
"""Build the public asset counters from the versioned release catalog."""

from __future__ import annotations

import gzip
import json
import re
from datetime import datetime, timezone
from hashlib import sha256
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
VERSION = json.loads((ROOT / "package.json").read_bytes())["version"]
if not re.fullmatch(r"\d+\.\d+\.\d+", VERSION):
    raise ValueError("Invalid release version")
CATALOG = ROOT / "dist" / f"assets-{VERSION}.json"
OUTPUT = ROOT / "public/assets-stats.json"


def read_catalog() -> dict:
    data = json.loads(CATALOG.read_bytes())
    if data["format"] != "ccw-cl-1":
        raise ValueError("Expected a compact CoinLore catalog")
    if type(data["mainCount"]) is not int or not 0 < data["mainCount"] <= len(data["crypto"]):
        raise ValueError("Empty catalog or invalid mainCount")
    return data


def build_stats(data: dict) -> dict:
    raw = CATALOG.read_bytes()
    compact = json.dumps(data, ensure_ascii=False, separators=(",", ":")).encode()
    crypto = len(data["crypto"])
    blockchains = len(data["blockchains"])
    fiat = len(data["fiat"])
    metals = len(data["metals"])
    return {
        "version": VERSION,
        "total": crypto + fiat + metals,
        "crypto": crypto,
        "fiat": fiat,
        "commodities": metals,
        "tokens": crypto - blockchains,
        "blockchains": blockchains,
        "rawSize": len(raw),
        "minifiedSize": len(compact),
        "gzipSize": len(gzip.compress(compact, compresslevel=9, mtime=0)),
        "sha256": sha256(raw).hexdigest(),
    }


if __name__ == "__main__":
    stats = build_stats(read_catalog())
    current = json.loads(OUTPUT.read_bytes()) if OUTPUT.exists() else {}
    if stats != {k: v for k, v in current.items() if k != "updatedAt"}:
        stats["updatedAt"] = datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
        OUTPUT.write_text(json.dumps(stats, separators=(",", ":")) + "\n", encoding="utf-8")
    print(f"{VERSION}: {stats['total']} assets in {OUTPUT}")
