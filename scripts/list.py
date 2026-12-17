#!/usr/bin/env python3
"""Render the public cryptocurrency list in release order, without a live feed."""

from __future__ import annotations

import html
import math
from urllib.parse import quote

from assets_stats import ROOT, VERSION, read_catalog

PAGE_SIZE = 1000
WEBP = ROOT.parent / "asset-icons/webp"
CDN = "https://cdn.jsdelivr.net/gh/co-w-io/asset-icons@main/webp/"


def cell(value: str) -> str:
    text = html.escape(value, quote=False)
    for char in "\\|`*_[]":
        text = text.replace(char, "\\" + char)
    return " ".join(text.splitlines())


def crypto_icons(data: dict) -> dict:
    icons = {key: "assets/" + key for key in data["icons"]}
    icons.update({key: "assets/" + name for key, name in data["iconOverrides"].items()})
    # The legacy GOATS image is transparent. The widget shows an initial.
    icons.pop("GOATS", None)
    if not WEBP.is_dir():
        raise FileNotFoundError("Check out co-w-io/asset-icons next to this repository")
    files = {p.relative_to(WEBP).as_posix() for p in WEBP.glob("crypto/*/*.webp")}
    for coin_id, key, *_ in data["crypto"]:
        path = f"crypto/{coin_id % 10}/ccw-{coin_id}"
        if path + ".webp" in files:
            icons.setdefault(key, path)
    return icons


def pages(data: dict):
    rows = data["crypto"]
    icons = crypto_icons(data)
    count = math.ceil(len(rows) / PAGE_SIZE)
    for page in range(1, count + 1):
        prefix = "./" if page == 1 else "../"
        path = ROOT / ("list.md" if page == 1 else f"list/list{page}.md")
        nav = []
        for number in range(1, count + 1):
            target = "list.md" if number == 1 else f"list/list{number}.md"
            nav.append(f"**{number}**" if number == page else f"[{number}]({prefix}{target})")
        start = (page - 1) * PAGE_SIZE
        end = min(start + PAGE_SIZE, len(rows))
        lines = [
            f"# Cryptocurrencies in {VERSION}",
            "",
            f"Entries {start + 1:,}–{end:,} of {len(rows):,} in the "
            f"[release catalog]({prefix}dist/assets-{VERSION}.json).",
            "",
            "Use the widget code in the embed. The [generator](https://co-w.io/#assets) "
            "adds a CoinLore ID when required. Some assets have no active market.",
            "",
            " · ".join(nav),
            "",
            "| Widget code | Name | CoinLore ID | Icon |",
            "| --- | --- | ---: | --- |",
        ]
        for coin_id, key, name, *_ in rows[start:end]:
            icon = icons.get(key)
            link = f"[WebP]({CDN}{quote(icon)}.webp)" if icon else ""
            lines.append(f"| {cell(key)} | {cell(name)} | {coin_id} | {link} |")
        lines.extend(["", " · ".join(nav), ""])
        yield path, "\n".join(lines)


if __name__ == "__main__":
    catalog = read_catalog()
    for path, content in pages(catalog):
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_text(content, encoding="utf-8")
    print(f"{VERSION}: {len(catalog['crypto'])} cryptocurrencies, starting at {ROOT / 'list.md'}")
