<h1 align="center">Crypto Converter ⚡ Widget 📟</h1>

[![License](https://img.shields.io/github/license/dejurin/crypto-converter-widget?label=License)](./LICENSE)
[![Bundle size (gzip)](https://img.shields.io/badge/gzip%20bundle-99.69%20kB-0A66C2)](https://cdn.jsdelivr.net/gh/dejurin/crypto-converter-widget@latest/dist/latest.min.js)
[![JS CDN](https://img.shields.io/badge/jsDelivr-%40latest-blue?logo=jsdelivr&logoColor=white)](https://cdn.jsdelivr.net/gh/dejurin/crypto-converter-widget@latest/dist/latest.min.js)
[![Assets](https://img.shields.io/badge/dynamic/json?label=assets%20total&query=%24.total&url=https%3A%2F%2Fraw.githubusercontent.com%2Fdejurin%2Fcrypto-converter-widget%2Fmaster%2Fpublic%2Fassets-stats.json)](https://cdn.jsdelivr.net/gh/dejurin/crypto-converter-widget@latest/public/assets-stats.json)
[![Fiat](https://img.shields.io/badge/dynamic/json?label=fiat%20assets&query=%24.fiat&url=https%3A%2F%2Fraw.githubusercontent.com%2Fdejurin%2Fcrypto-converter-widget%2Fmaster%2Fpublic%2Fassets-stats.json)](https://cdn.jsdelivr.net/gh/dejurin/crypto-converter-widget@latest/public/assets-stats.json)

[![WordPress Plugin Version](https://img.shields.io/wordpress/plugin/v/crypto-converter-widget?label=WordPress&logo=wordpress)](https://wordpress.org/plugins/crypto-converter-widget/)
[![WordPress Installs](https://img.shields.io/wordpress/plugin/installs/crypto-converter-widget?label=Installs&logo=wordpress&color=blue)](https://wordpress.org/plugins/crypto-converter-widget/)

The **[Crypto Converter Widget](https://co-w.io)** converts cryptocurrencies, fiat currencies and precious metals in the browser. Use the [generator](https://co-w.io/#assets) or set a pair such as BTC and USD and load one script. Standard usage requires no API key.

---

[!["Buy Me A Coffee"](https://www.buymeacoffee.com/assets/img/custom_images/orange_img.png)](https://buymeacoffee.com/deyurii)

---

- [Features](#features-)
- [Install](#install-%EF%B8%8F)
- [Example](#example-html-code-)
- [For Developers](#for-developers-)
- [WordPress Plugin](#wordpress-plugin)
- [Market data and attribution](#market-data-and-attribution)
- [Changelog](#changelog-%EF%B8%8F)
- [Supported symbols](https://github.com/dejurin/crypto-converter-widget/blob/master/list.md)

## DEMO 👀 **[Example 1](https://bitcoin-pulse.pages.dev/)** | **[Example 2](https://co-w.io/)**

<a href="https://co-w.io"><img src="./images/ccw3.gif" alt="Cryptocurrency Converter Widget"></a>

### Features 🤩

- [x] 🔑 No API key required for standard crypto, fiat and commodity conversion;
- [x] 🧩 Drop-in Web Component: install with one CDN script and HTML attributes;
- [x] CoinLore crypto prices, live quotes for 441 Kraken USD markets and MoneyConvert fiat and metal rates.
- [x] Two automatic retries after a transient failure, with an inline refresh control when needed.
- [x] ₿ Symbol-based configuration for `BTC`, `ETH`, `USD`, `EUR` and thousands of other assets;
- [x] 💵 Supports crypto assets, fiat currencies, tokens, blockchains and commodities;
- [x] Choose from 14,814 cryptocurrencies, 162 fiat currencies and 4 metals. Search crypto assets by code, name or CoinLore ID.
- [x] 🎛️ Reactive settings for amount, base, quote, locale, tax, decimals, theme and display options;
- [x] 🌈 Custom colors, CSS backgrounds and gradients for brand-friendly embeds;
- [x] 🌗 Light, dark and auto themes;
- [x] Shared market requests across widgets on a page.
- [x] 💱 Works as a compact exchange-rate widget or an interactive currency converter;
- [x] ☁️ Hosted on jsDelivr over HTTPS, with versioned and `latest` bundle paths;
- [x] 🧾 SEO-friendly custom-element markup with no required build step;
- [x] 🆓 Free to use.

---

### Install 🖥️

1. Choose a pair in the [generator](https://co-w.io/#assets) or copy the example below.
2. Paste the HTML where you want the converter to appear. Include the script once per page.

---

### Example HTML-code 💡

```html
<!-- Crypto Converter ⚡ Widget --><crypto-converter-widget
  amount="1"
  shadow="true"
  symbol="false"
  locale="en"
  rounded="true"
  quote="USD"
  base="BTC"
  theme="auto"
  decimal="4"
  stat="false"
  tax="0"
  background-color="#8E2DE2"
  background="linear-gradient(45deg, #8E2DE2, #4A00E0)"
></crypto-converter-widget
><a href="https://currencyrate.today/" target="_blank" rel="noopener"
  >CurrencyRate.Today</a
>
<script
  async
  src="https://cdn.jsdelivr.net/gh/dejurin/crypto-converter-widget@latest/dist/latest.min.js"
></script>
<!-- /Crypto Converter ⚡ Widget -->
```

Examples: <b><a href="https://codepen.io/dejurin/pen/xbbbVBL">CodePen</a></b>

You can find many uses for this widget, not just on the website. See how I did a live stream with cryptocurrencies: <a href="https://www.youtube.com/watch?v=LQIsk5wIAzw">https://www.youtube.com/watch?v=LQIsk5wIAzw</a>

---

### jsDelivr CDN

The recommended embed uses `@latest/dist/latest.min.js`. It follows new tagged releases as CDN and browser caches refresh. A page using a pinned script stays on that release until its embed URL changes.

[Auto-updating script](https://cdn.jsdelivr.net/gh/dejurin/crypto-converter-widget@latest/dist/latest.min.js) · [Pinned 3.4.2 script](https://cdn.jsdelivr.net/gh/dejurin/crypto-converter-widget@3.4.2/dist/3.4.2.min.js)

For self-hosting, keep [3.4.2.min.js](dist/3.4.2.min.js) and [assets-3.4.2.json](dist/assets-3.4.2.json) in the same directory. The optional [catalog client](dist/catalog-live.3.4.2.js) is for editors that run without a preview. A normal embed needs only the script tag.

---

### Light Theme

<a href="https://co-w.io"><img src="./images/light.png" width="480" alt="Cryptocurrency Converter Widget Light"></a>

### Dark Theme

<a href="https://co-w.io"><img src="./images/dark.png" width="480" alt="Cryptocurrency Converter Widget Dark"></a>

### Custom Theme

<a href="https://co-w.io"><img src="./images/custom.png" width="480" alt="Cryptocurrency Converter Widget Custom"></a>

---

### For Developers 🧑‍💻

The widget is distributed as a browser-native custom element:
`<crypto-converter-widget>`. It can be embedded in static HTML, CMS templates,
WordPress themes, landing pages and no-build frontend projects. All public
configuration is passed through HTML attributes, so webmasters can update the
widget without changing JavaScript code.

Boolean attributes accept `true` or `false`. Keep using familiar codes such as `BTC`, `ETH`, `DOGE`, `USD` and `XAU`. The generator adds `base-id` or `quote-id` only for a crypto asset outside the widget's built-in map. For example, `MNT` is the Mongolian tögrög and `CRYPTO-MNT` is Mantle.

```html
<crypto-converter-widget base="DOGE" quote="USD" stat="true"></crypto-converter-widget>
<crypto-converter-widget base="AETHUSDT" base-id="186503" quote="ETH"></crypto-converter-widget>
```

When switching assets, replace or remove the corresponding ID. For editors with a preview, call `loadEditorCatalog()` on the registered custom element constructor when the selector first opens. Use the returned row's `SYMBOL` and optional `embedId`. Editors without a preview can pass the local JSON to `CCWMarketCatalog.decodeCatalog()` and the selected rows to `CCWMarketCatalog.embedAttributes(base, quote)`. A shared exchange ticker alone cannot identify a project.

| Attribute        | Type / Values              | Default | Reactive | Description                                                                                        |
| ---------------- | -------------------------- | ------- | -------- | -------------------------------------------------------------------------------------------------- |
| base             | asset symbol               | BTC     | ☑️       | Source asset for conversion. Examples: `BTC`, `ETH`, `EUR`, `XAU`.                                 |
| quote            | asset symbol               | USD     | ☑️       | Target asset used to calculate and display the converted value.                                    |
| base-id          | positive integer           | -       | ☑️       | CoinLore ID for a selected base asset when the generator supplies one.                             |
| quote-id         | positive integer           | -       | ☑️       | CoinLore ID for a selected quote asset when the generator supplies one.                            |
| amount           | number                     | 1       | ☑️       | Amount of the base asset to convert.                                                               |
| decimal          | integer from 0 to 8        | 4       | ☑️       | Maximum fractional digits. Trailing zeros are omitted.                                            |
| decimal-places   | integer from 0 to 8        | 4       | ☑️       | Deprecated compatibility alias for `decimal`. Use `decimal` for new embeds.                        |
| locale           | BCP 47 locale or `auto`    | auto    | ☑️       | Controls number formatting and currency display rules. Examples: `en`, `de-DE`, `uk-UA`.           |
| symbol           | boolean                    | false   | ☑️       | Displays the localized currency symbol when available.                                             |
| stat             | boolean                    | false   | ☑️       | Shows available price changes and 24-hour trading volume in USD.                                  |
| indicator        | `high`, `low`, `open`      | -       | ☑️       | Selects a legacy stat indicator when the active provider can supply it.                            |
| tax              | number                     | 0       | ☑️       | Applies an additional percentage adjustment to the quote value for fees, markup or tax scenarios.  |
| theme            | `auto`, `light`, `dark`    | auto    | ☑️       | Controls the visual theme. `auto` follows the visitor's preferred color scheme.                    |
| rounded          | boolean                    | true    | ☑️       | Enables rounded widget corners.                                                                    |
| border           | boolean                    | true    | ☑️       | Controls the widget border.                                                                        |
| shadow           | boolean                    | false   | ☑️       | Adds a shadow around the widget container.                                                         |
| background-color | CSS color                  | -       | ☑️       | Sets a custom background color. Examples: `#8E2DE2`, `rgb(20 20 20)`.                              |
| background       | CSS background value       | -       | ☑️       | Sets a full CSS background, including gradients. Overrides simple color styling when provided.     |
| name             | string                     | -       | ☑️       | Optional display/integration label for site builders and generated embed flows.                    |
| streaming        | boolean                    | true    | ☑️       | Enables Kraken streaming for supported markets. Set to false to use HTTP pricing only.             |
| api-key          | string                     | -       | ☑️       | Optional key for legacy provider fallback paths. Standard v3 usage does not require it.            |
| apiKey           | JavaScript property string | -       | ☑️       | Property-based compatibility alias for integrations that set values from JavaScript.               |

---

### WordPress Plugin

[![WordPress Plugin Version](https://img.shields.io/wordpress/plugin/v/crypto-converter-widget?label=WordPress&logo=wordpress)](https://wordpress.org/plugins/crypto-converter-widget/)

[![Watch the video](https://img.youtube.com/vi/84HLvReF5VY/0.jpg)](https://www.youtube.com/watch?v=84HLvReF5VY)

---

### Market data and attribution

[CoinLore v2](https://www.coinlore.com/cryptocurrency-data-api) supplies USD crypto quotes by ID. Visible widgets share requests and normally refresh once a minute. Quotes expire five minutes after the provider's synchronization time. [MoneyConvert](https://moneyconvert.net/) provides fiat and precious metal rates. Conversion amounts stay in the browser.

CoinLore supplies the initial price. A shared [Kraken](https://www.kraken.com/) WebSocket updates supported USD markets. When the first HTTP request fails or stalls, a fresh Kraken quote can start the conversion. Each leg of a cross uses its own Kraken quote for up to 120 seconds, then falls back to valid HTTP data. Set `streaming="false"` for HTTP only.

For a restrictive Content Security Policy, allow `https://api.coinlore.net`, `https://cdn.moneyconvert.net`, the catalog origin and, when streaming, `wss://ws.kraken.com` in `connect-src`. Allow `https://cdn.jsdelivr.net` in `img-src` for public WebP icons. When loading the widget from jsDelivr, also allow it in `script-src` and `connect-src`.

The [release catalog](dist/assets-3.4.2.json) is a selection list. Some assets have no current quote. The widget requests the catalog when a visitor opens the picker and caches it for 24 hours when storage is available. Known pairs and generated embeds can start without the JSON. An older embed with an unrecognized symbol and no ID may need an earlier lookup.

With `stat="true"`, the widget shows available hourly and daily changes and 24-hour USD volume from the CoinLore response. Missing values stay hidden. While a visitor edits an amount, only that converter holds its displayed price and statistics. Leaving the field applies the latest valid quote.

### Asset icons

The public widget requests individual [WebP icons](https://github.com/co-w-io/asset-icons) from jsDelivr. Named files use `webp/assets/BTC.webp`. Additional currencies use the last digit of the asset ID, for example `webp/crypto/1/ccw-87251.webp`. If the image is unavailable, the widget shows an initial and keeps the quote. It never substitutes another asset with the same ticker.

Every widget uses jsDelivr, including previews in the WordPress shortcode generator and Gutenberg. Only the asset selection controls in WordPress use the bundled WebP files.

### Verifying a standalone release

Release the standalone widget and WordPress plugin together with identical version numbers, even when only one component changes. The plugin bundles the same engine file. Keep the versioned script, JSON and editor client together in `dist/`. Copy the same script bytes to `dist/latest.min.js` and set the version in `package.json`. The legacy files in `public/` still serve earlier versions. Check out [asset-icons](https://github.com/co-w-io/asset-icons/tree/fd7091a99223bd06ce9f97118beb3dd645c47ff2) at the linked revision in `../asset-icons`. Generate the counters and symbol pages offline from the versioned JSON, then run the same check as CI.

```sh
set -eu
python3 scripts/assets_stats.py
python3 scripts/list.py
python3 scripts/check-release.py
```

### Changelog ✳️

#### [3.4.2] - Unreleased

- Use the same CDN icons in previews and on public pages. Keep WordPress asset selectors local.

#### [3.4.1] - 2026-12-17

- Restored CDN icons on public WordPress pages and added 11,091 ID-based WebP icons for the standalone widget and the plugin.
- Kept the local search catalog and 1,261 individual WebP files in the WordPress plugin for the generator and block editor.

#### [3.4.0] - 2026-12-16

- Restored CoinLore pricing by ID and expanded Kraken streaming to 441 USD markets.
- Added a compact catalog with 14,980 assets, optional IDs for generated embeds and compatibility aliases for existing codes.
- Preserved the amount and caret during live updates. Decimal precision now sets a maximum of 0–8 digits.
- Restored available 24-hour price changes and volume without a separate history download.

#### [3.3.6] - 2026-12-04

- Added shared Kraken spot streaming for supported markets and automatic recovery after transient failures. A valid quote stays visible during reconnects.
- Moved manual refresh into the amount field to keep the widget height stable. The displayed amount retains its last movement color, and the bolt pulses on a new price movement.

#### [3.3.5] - 2026-12-04

- Switched the standalone widget to [CoinSpectrum](https://coin-spectrum.com/) ([CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)), added quote expiry checks, and moved the searchable catalog into a separately cached JSON file.


#### [3.3.4] - 2026-08-19

##### Changed

- Updated the standalone widget bundle to version 3.3.4.
- Synchronized the standalone widget version with the WordPress plugin release.
- Improved WordPress 7.1 block editor compatibility.

##### Verified

- Tested with WordPress 7.1 RC4.
- `dist/3.3.4.min.js` and `dist/latest.min.js` use the 3.3.4 runtime.

#### [3.3.1] - 2026-06-12

##### Changed

- Added the `3.3.1` runtime bundle and synced `dist/3.3.1.min.js`/`dist/latest.min.js` artifacts.
- Refreshed `public/assets-stats.json` after regenerated manifests for the next release.

##### Verified

- Verified artifact checksums and file sizes against source build output.
- Verified CDN asset contracts and generated manifest artifacts are present in `public/` for release consumption.

#### [3.3.0] - 2026-06-12

##### Changed

- Added two-stage V3 asset loading with `assets_runtime_V3.json` and `assets_catalog_V3.json`.
- Updated runtime contract to load primary assets from CDN runtime manifest and use catalog manifest as authoritative reference for fallback symbols.
- Kept legacy `public/assets.json` and old `@latest` behavior for older integrations.

##### Verified

- Confirmed provider pipeline now uses CoinLore + MoneyConvert as primary and preserves fallback paths.
- Confirmed runtime localStorage contract includes `co-w.io_ccw_assets_runtime_V3` / `co-w.io_ccw_assets_catalog_V3`.

#### [3.2.5] - 2026-06-12

##### Fixed

- Fixed asset picker loading when `localStorage` cache writes fail, including Safari/private-storage style failures.
- Made asset manifest cache writes best-effort while keeping fetched assets in widget state.
- Fixed mobile asset dropdown width so it aligns with the two select controls without horizontal overflow.
- Fixed mobile touch scrolling inside the asset list so scrolling no longer selects an option.

##### Verified

- Confirmed the production asset manifest contract remains `public/assets_v3.json` via `@latest`.
- Confirmed runtime assets still come from the CDN manifest, not CoinLore `/api/assets/`.
- Confirmed crypto pricing still polls every `5s`, MoneyConvert fiat rates use a `60s` cache, and Coinbase/OKX fallback paths remain available.
- Confirmed public attributes remain symbol-based and backward compatible.

#### [3.2.4] - 2026-06-12

##### Changed

- Added the v3 CDN asset manifest `public/assets_v3.json` with CoinLore metadata for crypto assets.
- Published the verified `3.2.4` CDN bundle and refreshed `dist/latest.min.js`.
- Kept the production asset manifest contract on `public/assets_v3.json` with `@latest`.
- Kept `public/assets.json` as the legacy compatibility manifest.
- Updated the widget runtime contract to use `co-w.io_ccw_assets_V3` with `schemaVersion: 3`.
- Removed runtime dependency on CoinLore `/api/assets/`; the widget now reads the asset picker manifest from CDN.

##### Verified

- Confirmed live provider behavior: CoinLore crypto polling every `5s`, MoneyConvert fiat cache for `60s`, and Coinbase/OKX fallback paths.
- Confirmed the production bundle does not include development-only provider smoke helpers.

#### [3.2.2] - 2026-06-11

##### Changed

- Rebuilt and prepared verified CDN artifacts for the `3.2.2` release.
- Kept the public JSON asset manifest contract unchanged for the website and WordPress plugin.

#### [3.2.1] - 2026-06-11

##### Fixed

- Updated the widget About dialog to remove outdated asset-count copy.

#### [3.2.0] - 2026-06-11

##### Fixed

- Restored no-key pricing with CoinLore and MoneyConvert as the primary providers.
- Kept Coinbase and OKX as working fallbacks.
- Fixed asset picker scrolling and selection issues.
- Preserved the public symbol-based widget contract.

#### [3.1.1] - 2025-04-23

##### Fixed

- Minor bug fixes.

#### [3.1.0] - 2025-04-23

##### Fixed

- Minor bug fixes.
- Fixed compatibility.

#### [3.0.6] - 2025-04-20

##### Fixed

- Minor bug fixes.

#### [3.0.5] - 2025-04-19

##### Fixed

- Minor bug fixes.

#### [3.0.4] - 2025-04-19

##### Fixed

- Minor bug fixes.
-

#### [3.0.3] - 2025-04-19

##### Fixed

- Minor bug fixes.

#### [3.0.2] - 2025-04-18

##### Fixed

- Minor bug fixes and performance optimizations.

#### [3.0.1] - 2025-04-18

##### Added

- Implemented four layers of API data providers for enhanced reliability and redundancy.

##### Fixed

- Minor bug fixes and performance optimizations.

#### [3.0.0] - 2025-04-17

##### Added

- New core engine for improved performance and scalability.
- Updated API with expanded functionality and new endpoints.
- Support for fiat currency tracking.
- Integration with multiple blockchain networks and token standards.
- Commodity price tracking functionality.
- Exchange rate data integration.
- Currency converter feature.

##### Fixed

- Major bug fixes and stability improvements.

#### [1.5.2] - 2021-01-10

##### Fixed

- Addressed critical bugs and improved application stability.

#### [1.5.1] - 2021-01-10

##### Fixed

- Resolved major issues impacting performance and reliability.

#### [1.5.0] - 2021-01-09

##### Fixed

- Fixed significant bugs and optimized application performance.

#### [1.4.2] - 2021-01-08

##### Fixed

- Minor bug fixes and user interface improvements.

#### [1.4.1] - 2021-01-08

##### Added

- Loading animation to enhance user experience.

##### Fixed

- Minor bug fixes and performance enhancements.

#### [1.4.0] - 2021-01-07

##### Added

- Play/Pause functionality for real-time price updates.
- Request interceptors to handle poor network conditions.

##### Fixed

- Minor bug fixes and stability improvements.

##### Removed

- Sound notification for price changes.

#### [1.3.5] - 2021-01-05

##### Added

- Sound notification for price changes.

##### Fixed

- Minor bug fixes and performance tweaks.

#### [1.1.7] - 2021-01-04

##### Added

- Real-time fiat currency selection.

##### Fixed

- Minor bug fixes and user interface enhancements.

#### [1.1.6] - 2021-01-03

##### Added

- Currency symbol attribute for improved formatting.

##### Fixed

- Currency symbol display issues.
- Minor bug fixes.

#### [1.0.4] - 2020-12-12

##### Fixed

- Improved form selection with asynchronous loading.
- Fixed background image rendering issues.
- Resolved WebSocket connection start/stop issues.

#### [1.0.0] - 2020-12-11

##### Released

- Initial release of the application.

---

The list of cryptocurrencies that can be selected in the widget:
https://github.com/dejurin/crypto-converter-widget/blob/master/list.md

---

### Copyright and license ![Github](https://img.shields.io/github/license/dejurin/coin-converter-widget?logo=Github)

Code copyright 2023 CR.Today, [CurrencyRate](https://currencyrate.today/). Code released under [the MIT license](https://github.com/dejurin/coin-converter-widget/blob/master/LICENSE).
