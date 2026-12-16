#!/usr/bin/env python3
"""Render the public cryptocurrency list in release order, without a live feed."""

from __future__ import annotations

import html
import math
from urllib.parse import quote

from assets_stats import ROOT, VERSION, read_catalog

PAGE_SIZE = 1000


def cell(value: str) -> str:
    text = html.escape(value, quote=False)
    for char in "\\|`*_[]":
        text = text.replace(char, "\\" + char)
    return " ".join(text.splitlines())


def pages(data: dict):
    rows = data["crypto"]
    icons = {key: key for key in data["icons"]}
    icons.update(data["iconOverrides"])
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
            link = f"[PNG]({prefix}assets/{quote(icon, safe='')}.png)" if icon else ""
            lines.append(f"| {cell(key)} | {cell(name)} | {coin_id} | {link} |")
        lines.extend(["", " · ".join(nav), ""])
        yield path, "\n".join(lines)


if __name__ == "__main__":
    catalog = read_catalog()
    for path, content in pages(catalog):
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_text(content, encoding="utf-8")
    print(f"{VERSION}: {len(catalog['crypto'])} cryptocurrencies, starting at {ROOT / 'list.md'}")
