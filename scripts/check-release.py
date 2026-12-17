"""Validate the standalone release without fetching market data."""

import json
import re
from datetime import datetime

from assets_stats import OUTPUT, ROOT, VERSION, build_stats, read_catalog
from list import CDN, WEBP, crypto_icons, pages


def require(condition, message):
    if not condition:
        raise ValueError(message)


def check_catalog(data):
    keys, ids = set(), set()
    for row in data["crypto"]:
        require(isinstance(row, list) and len(row) in (3, 4), f"Invalid row: {row!r}")
        coin_id, key, *_ = row
        require(type(coin_id) is int and coin_id > 0 and coin_id not in ids,
                f"Invalid or duplicate CoinLore ID: {coin_id}")
        require(all(isinstance(v, str) and v.strip() for v in row[1:]), f"Invalid row: {coin_id}")
        require(key not in keys and key == key.strip().upper(), f"Invalid or duplicate key: {key}")
        keys.add(key)
        ids.add(coin_id)

    chains = data["blockchains"]
    require(len(set(chains)) == len(chains) and set(chains) <= ids, "Invalid blockchain IDs")
    money = data["fiat"] + data["metals"]
    require("USD" in data["fiat"] and "XAU" in data["metals"], "Missing USD or gold")
    require(all(re.fullmatch("[A-Z]{3}", code) for code in money), "Invalid currency code")
    require(len(set(money)) == len(money) and keys.isdisjoint(money), "Currency key collision")
    aliases = data["aliases"]
    require(set(aliases).isdisjoint(keys | set(money)), "Alias shadows a public key")
    require(set(aliases.values()) <= keys, "Alias target missing from catalog")
    require(set(data["searchNames"]) <= keys, "Unknown search key")
    require({key: coin_id for coin_id, key, *_ in data["crypto"] if key in ("BTC", "ETH", "DOGE")}
            == {"BTC": 90, "ETH": 80, "DOGE": 2}, "Popular asset identity changed")

    icons = set(data["icons"])
    overrides = data["iconOverrides"]
    require(len(icons) == len(data["icons"]) and icons.isdisjoint(overrides), "Duplicate icon key")
    require("BTC" in icons and (icons | set(overrides)) <= keys, "Unknown or missing icon key")
    artwork = crypto_icons(data)
    aliases = {name for name in artwork.values() if name.startswith("crypto/")}
    require(len(aliases) == 11091 and len(artwork) == 12185, "Review changed icon coverage")
    names = set(artwork.values()) | {"assets/" + key for key in money}
    # Check actual filename case even on case-insensitive filesystems.
    files = {p.relative_to(WEBP).as_posix() for p in WEBP.rglob("*.webp")}
    require(len(files) == len(names) == 12351, "Unexpected WebP inventory")
    for icon in sorted(names):
        filename = f"{icon}.webp"
        require(filename in files, f"Missing icon: {filename}")
        with (WEBP / filename).open("rb") as file:
            header = file.read(12)
            require(header[:4] == b"RIFF" and header[8:] == b"WEBP", f"Invalid WebP: {filename}")
    return len(names)


def main():
    dist = ROOT / "dist"
    script = (dist / f"{VERSION}.min.js").read_bytes()
    require(script == (dist / "latest.min.js").read_bytes(), "latest.min.js does not match")
    for marker in (VERSION.encode(), CDN.encode(), b"loadEditorCatalog", b"api.coinlore.net"):
        require(marker in script, f"Missing widget marker: {marker!r}")
    client = (dist / f"catalog-live.{VERSION}.js").read_bytes()
    for marker in (b"CCWMarketCatalog", b"decodeCatalog", b"embedAttributes"):
        require(marker in client, f"Missing catalog client export: {marker!r}")

    data = read_catalog()
    icons = check_catalog(data)
    stats = json.loads(OUTPUT.read_bytes())
    expected = build_stats(data)
    # Compressor implementations differ between Python builds.
    for key, value in expected.items():
        if key != "gzipSize":
            require(stats.get(key) == value, f"Stale asset counter: {key}")
    require(0 < stats["gzipSize"] <= stats["rawSize"], "Invalid gzip size")
    datetime.strptime(stats["updatedAt"], "%Y-%m-%dT%H:%M:%SZ")
    expected_pages = dict(pages(data))
    existing_pages = {ROOT / "list.md", *(ROOT / "list").glob("list*.md")}
    require(existing_pages == set(expected_pages), "Missing or obsolete list pages")
    for path, text in expected_pages.items():
        require(path.read_text(encoding="utf-8") == text, f"Stale list page: {path.name}")
    print(f"{VERSION}: verified script, alias, client, {stats['total']} assets, "
          f"{icons} WebP icons and {len(expected_pages)} pages")


if __name__ == "__main__":
    main()
