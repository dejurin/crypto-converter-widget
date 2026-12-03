"""Validate the standalone CDN bundle, its catalog, and its icon references."""
import collections
import json
from pathlib import Path

root = Path(__file__).resolve().parents[1]
version = json.loads((root / "package.json").read_text())["version"]
catalog = root / "dist" / f"assets-{version}.json"
assets = json.loads(catalog.read_bytes())
stats = json.loads((root / "public/assets-stats.json").read_bytes())
assert len(assets) == len({a["SYMBOL"] for a in assets}) == stats["total"]
counts = collections.Counter(a["ASSET_TYPE"] for a in assets)
assert counts["BLOCKCHAIN"] + counts["TOKEN"] == stats["crypto"]
assert counts["FIAT"] == stats["fiat"] and counts["COMMODITY"] == stats["commodities"]
for row in assets:
    if "ICON" in row:
        icon = row["ICON"]
        assert icon == Path(icon).name
        with (root / "assets" / f"{icon}.png").open("rb") as file:
            assert file.read(8) == b"\x89PNG\r\n\x1a\n", icon
script = (root / "dist" / f"{version}.min.js").read_bytes()
assert script == (root / "dist/latest.min.js").read_bytes()
assert (root / "dist" / f"catalog-live.{version}.js").stat().st_size > 0
assert "BTC" in {a["SYMBOL"] for a in assets if a.get("ICON") == "BTC"}
print(f"{version}: verified the widget, its alias, {len(assets)} assets and all catalog PNGs")
