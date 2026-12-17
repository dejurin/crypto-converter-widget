=== Crypto Converter ⚡ Widget ===
Contributors: falselight
Tags: bitcoin, converter, coin, cryptocurrency, widget
Donate link: https://currencyrate.today/
Tested up to: 7.2
Requires at least: 6.3
Requires PHP: 7.0
Stable tag: 3.4.2
License: GPLv2 or later
License URI: https://www.gnu.org/licenses/gpl-2.0.html

Add a live crypto converter to your site. 14,000+ assets. Gutenberg block or shortcode. No API key required.

== Description ==

Crypto Converter Widget is a free, lightweight WordPress plugin that lets visitors convert between cryptocurrencies, fiat currencies and precious metals without leaving your site.

Add a Gutenberg block to a post or page, or paste a shortcode into a sidebar or template that supports shortcodes. Choose a pair like BTC/USD and customize the design to match your site. No coding or API key required.

= Features =

* ⚡ **Live rates.** Visitors can follow price changes on supported markets without refreshing the page.
* 🔎 **Local search.** Find assets by name, symbol or ID. The built-in catalog includes 14,814 cryptocurrencies, 162 fiat currencies and 4 precious metals.
* 🎨 **Custom design.** Choose a light, dark or automatic theme. Set a background color or gradient and adjust the border, shadow and rounded corners.
* 🧮 **Flexible calculations.** Set a starting amount, include a fee or tax, and choose a number format with up to eight decimal places.
* 📊 **Optional statistics.** Show the 24-hour price change and trading volume when available. Stats are off by default.
* ⌨️ **Uninterrupted typing.** The displayed rate and statistics pause while a visitor edits an amount and refresh when they leave the field.

= Where do the rates come from? =

Base crypto prices reflect recent trades on multiple cryptocurrency exchanges. Prices are converted to US dollars for comparison. The calculation takes into account trading volume, liquidity and how closely prices agree across exchanges. Unusual prices and markets with very little trading may be excluded. [Read the pricing methodology](https://www.coinlore.com/methodology).

On supported markets, fresh prices from live trades take priority. If updates stop, the widget switches back to the most recent base price, provided it is still current.

CurrencyRate.Today supplies exchange rates for fiat currencies and precious metals.

[Try the converter](https://co-w.io/) | [Example site](https://bitcoin-pulse.pages.dev/) | [Project on GitHub](https://github.com/dejurin/crypto-converter-widget)

[youtube https://www.youtube.com/watch?v=84HLvReF5VY]

== Installation ==

1. In WordPress, go to Plugins → Add New Plugin and search for Crypto Converter Widget.
2. Install and activate the plugin.
3. Insert the block in the editor or generate a shortcode under Settings → ⚡ Crypto Converter.

== Usage ==

= Block editor =

Insert the Crypto Converter ⚡ Widget block. Select it and open the block settings. Display starts with Bitcoin (BTC) and US dollars (USD). Search or scroll in From and To to choose a different pair. The amount, fee, formatting and appearance settings apply to this block.

= Shortcode =

Paste `[crypto-converter-widget base="BTC" quote="USD" amount="1"]` into a Shortcode block or another area that supports shortcodes.

To convert ether to euros with up to four decimal places, use `[crypto-converter-widget base="ETH" quote="EUR" decimal="4"]`.

= Choosing an asset =

The generator adds `base-id` or `quote-id` only when the selected asset needs one. Keep these attributes when copying a shortcode. For example, `MNT` means the Mongolian tugrik and `CRYPTO-MNT` means Mantle.

== Frequently Asked Questions ==

= Can I keep my existing shortcodes and blocks? =

Yes. The update does not rewrite saved posts. Open older posts in the editor and check any asset flagged for review. If a saved name cannot be identified, choose the correct asset before saving. Back up your site before upgrading, especially if you plan to return to a previous plugin version after editing blocks.

= Does every asset have a price and statistics? =

No. The catalog lists assets you can select. A current quote depends on recent market data. Thinly traded assets may have no usable price. The widget leaves out unavailable statistics.

= Does every page load the full catalog? =

The plugin includes the widget script, asset catalog and editor icons. The widget loads icons from jsDelivr on public pages and in previews. Only the currency selectors in the settings and block inspector use local icons. Common pairs such as BTC/USD can start without loading the full catalog. Opening an asset picker loads it on demand. Some older codes without an ID may also need a local lookup.

= Can I disable streaming? =

Turn off live updates or use `[crypto-converter-widget base="BTC" quote="USD" streaming="false"]`. The widget continues to refresh rates over HTTPS.

= How do decimal places work? =

Choose a maximum from 0 to 8. The result does not add trailing zeros. The widget preserves what visitors type while they edit the amount.

= What data does the widget send? =

When you view the converter on a page or preview it in the editor or settings, your browser requests market data. The services receive your IP address and standard connection details. Requests for crypto prices include asset IDs or trading symbols. When a widget is displayed, including in a preview, jsDelivr receives the requested icon filename, IP address and standard connection details. The currency selectors in the settings and block inspector use local icons. Asset searches and conversions run locally. The widget does not send your search terms, amounts, fees or post content to these services.

* Crypto prices and statistics — [Terms](https://www.coinlore.com/terms-of-use) · [Privacy](https://www.coinlore.com/privacy-policy)
* Live market updates — [Terms](https://www.kraken.com/legal) · [Privacy](https://www.kraken.com/legal/privacy)
* Fiat and precious metal rates — [Terms](https://moneyconvert.net/company/terms/) · [Privacy](https://moneyconvert.net/company/privacy-policy/)
* Widget icons and previews — [Terms](https://www.jsdelivr.com/terms/acceptable-use-policy) · [Privacy](https://www.jsdelivr.com/terms/privacy-policy)

= Where can I get support? =

Visit the [WordPress support forum](https://wordpress.org/support/plugin/crypto-converter-widget/).

== Screenshots ==
1. Convert Bitcoin to US dollars directly on a WordPress page.
2. Check the 24-hour price change and trading volume for Ethereum.
3. Search more than 14,000 assets by name or symbol.
4. Find Crypto Converter Widget in the Gutenberg block inserter.
5. Choose a currency pair, set the amount and adjust decimal places in the block editor.
6. Preview a Dogecoin converter and copy its shortcode.
7. Match your site with a light or dark theme.
8. See the price of gold in US dollars on desktop and mobile.

== Upgrade Notice ==

= 3.4.2 =
Widget previews now use the same jsDelivr icons as public pages. Currency selectors in the settings and block inspector keep their local icons. Requires WordPress 6.3 and PHP 7.0 or later.

= 3.4.1 =
Restores CDN icons for public widgets. The shortcode generator and block editor keep using local icons. Requires WordPress 6.3 and PHP 7.0 or later.

= 3.4.0 =
Requires WordPress 6.3 and PHP 7.0 or later. Check older widgets for assets that need a replacement. Keep asset IDs when copying shortcodes.

= 3.3.6 =
Adds live Kraken prices and automatic retries. Existing shortcodes and blocks continue to work.

= 3.3.5 =
Refreshes the crypto catalog and changes the price provider. Check saved custom symbols in the asset picker after upgrading.

= 3.3.4 =
Improves compatibility with the WordPress 7.1 block editor and synchronizes the bundled widget to release 3.3.4.

= 3.3.2 =
Updated the bundled widget to 3.3.2 and switched admin/block suggestions to a compact runtime asset manifest.

= 3.2.2 =
Updated widget assets, Gutenberg block compatibility, attribution styling, metadata, and documentation for the refreshed converter release.

= 3.0.3 =
🚀 Please update the widget as soon as possible to make it work properly;

== Changelog ==

= 3.4.2 =
* Use the same CDN icons in the widget on public pages and in the shortcode generator and Gutenberg previews.
* Keep currency selection controls local.
* Keep the minimum requirements at WordPress 6.3 and PHP 7.0.

= 3.4.1 =
* Restore public widget icons from jsDelivr. Use asset IDs for additional icons, including assets with matching tickers.
* Keep editor previews and pickers local. Load individual WebP icons on demand.
* Keep the minimum requirements at WordPress 6.3 and PHP 7.0.

= 3.4.0 =
* Raise the minimum requirements to WordPress 6.3 and PHP 7.0.
* Restore aggregated base prices and use fresh live prices for supported markets. Reject stale quotes.
* Bundle the engine, icons and a searchable catalog of 14,980 assets. Distinguish assets that share a symbol.
* Update the shortcode generator and block editor with icons, scrolling results and automatic IDs when needed.
* Restore currency pairs and decimal settings in 1.x and 2.x shortcodes, including sidebar widgets.
* Preserve amounts and settings when reopening early Gutenberg blocks. Flag unresolved legacy names.
* Preserve typed amounts and cursor position during rate updates. Support up to eight decimal places without padding.
* Refresh the bundled translations and document market data connections.

= 3.3.6 =
* Update the bundled widget to 3.3.6 with shared Kraken live prices for supported markets.
* Retry temporary failures in the background and show a refresh control inside the amount field when needed.
* Keep the last price movement visible in green or red and pulse the activity indicator when the displayed price changes.

= 3.3.5 =
* Use live prices and a shared asset catalog for the block, settings and front end.
* Load the bundled asset catalog separately and reuse it across selectors.
* Preserve currency codes and distinguish same-symbol crypto projects.
* Reject expired quotes and use initials for unverified logos.

= 3.3.4 =
* Fixed compatibility with the WordPress 7.1 block editor.
* Improved widget initialization reliability in the editor while preserving asynchronous loading on public pages.
* Synchronized the bundled widget and CDN version with release 3.3.4.

= 3.3.2 =
* Updated the bundled public widget JavaScript to public widget release 3.3.2
* Added local `assets_runtime_V3.json`, `assets_catalog_V3.json` for lightweight WordPress admin and block currency suggestions
* Updated plugin version metadata, asset versions, and generated standalone HTML CDN snippet to 3.3.2

= 3.2.5 =
* Updated the bundled public widget JavaScript to public widget release 3.2.5
* Updated plugin version metadata, asset versions, and generated HTML CDN snippet to 3.2.5
= 3.2.2 =
* Updated the main public widget JavaScript bundle and WordPress metadata to version 3.2.2
* Updated asset copy to ≈14k crypto symbols plus fiat and commodity entries
* Refined the Source attribution into a compact product-style signature
* Updated Gutenberg block registration and editor markup for WordPress 7.0 compatibility
* Fixed Gutenberg block selection and inspector console warnings
* Added compatibility fallbacks for older WordPress installs reported by Plugin Check
* Refreshed readme description, usage, screenshots, FAQ, installation notes, and upgrade notice
= 3.1.2 =
* Security: added capability checks on AJAX handlers
* Compatibility: declared support for WordPress 7.0
* Compatibility: fixed PHP 7.x const visibility
* Added uninstall.php for clean plugin data removal
* Fixed i18n escaping functions for translatable strings
* Fixed admin settings version output escaping
* Removed debug console.log calls from JS assets
* Fixed duplicate PHPDoc comments
* Updated support links to WordPress.org forum
= 3.1.1 =
* Minor fixed
= 3.1.0 =
* Major fixed
* Fixed compatibility JS (thank you @homu9).
= 3.0.7 =
* Minor fixed
* Windows scroll fixed (thank you @toludavid1)
= 3.0.6 =
* Minor fixed  
= 3.0.5 =
* Minor fixed  
= 3.0.4 =
* Minor fixed  
= 3.0.3 =
* Implement four‑layer API provider architecture  
* Redesign user interface  
* Revamp core engine  
* Improve performance and stability  
* Enhance flexibility with configurable options  
* Introduce advanced feature set  
* Resolve major bugs  
= 2.2.2 =
* ✅ Plugin Check: 🎉 No errors found.
* Update POT file
* Minor fixed
= 2.2.1 =
* Fixed some WP Error
= 2.2.0 =
* Fixed notice
* Minor fixed
= 2.1.4 =
* Minor fixed
= 2.1.3 =
* Minor fixed
= 2.1.2 =
* Minor fixed
= 2.1.1 =
* Minor fixed
* languages fixed
= 2.1.0 =
* Minor fixed
* Gutenberg fixed
= 2.0.1 =
* Minor fixed
= 2.0.0 =
* Gutenberg block supported
* Update languages
* Minor fixed
= 1.9.3 =
* Add async strategy load script
* Minor fixed
= 1.9.0 =
* Security fixed
* Minor fixed
= 1.8.4 =
* Minor fixed
= 1.8.3 =
* Security fixed: https://www.cve.org/CVERecord?id=CVE-2023-49150
* Minor fixed
= 1.8.2 =
* Security fixed: https://www.cve.org/CVERecord?id=CVE-2023-49150
= 1.8.1 =
* Minor fixed
= 1.8.0 =
* Minor fixed
* Corrected languages
= 1.7.0 =
* Changing the version of the main script
* Minor fixed
= 1.6.1 =
* Important fixed
* Minor fixed
= 1.5.2 =
* Add languages
= 1.5.1 =
* Minor fixed
= 1.5.0 =
* Stable release

== 🍩 Donations ==
ℹ️ Official website: [CO-W.io](https://co-w.io/) | [Github](https://github.com/dejurin/crypto-converter-widget)
❓ Feel free, write if you will have any questions: [Support](https://wordpress.org/support/plugin/crypto-converter-widget/)
💰 You might also like: [Cryptocurrency Price Widget](https://wordpress.org/plugins/cryptocurrency-price-widget/)
💹 Source: [CurrencyRate.Today](https://currencyrate.today/)
