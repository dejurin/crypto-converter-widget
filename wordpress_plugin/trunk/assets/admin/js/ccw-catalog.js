// Shared by the settings page and block inspector. Only the local widget reads JSON.
window.CCWEditorCatalog = (function () {
  "use strict";

  const pageSize = 30;
  const tagName = "crypto-converter-widget";
  let request;
  let index;

  function iconUrl(icon) {
    return ccwCatalogConfig.iconBase + encodeURIComponent(icon) + ".webp";
  }

  function errorMessage() {
    const widget = customElements.get(tagName);
    return widget && typeof widget.loadEditorCatalog !== "function"
      ? ccwCatalogConfig.outdated : ccwCatalogConfig.unavailable;
  }

  async function read() {
    let timer;
    try {
      // The inspector may be outside the preview iframe or editing an invalid block.
      window.CCWLoadWidget(document);
      await Promise.race([
        customElements.whenDefined(tagName),
        new Promise((_, reject) => {
          timer = setTimeout(() => reject(new Error("Widget load timeout")), 10000);
        }),
      ]);
      const widget = customElements.get(tagName);
      if (typeof widget.loadEditorCatalog !== "function") {
        throw new Error("Incompatible widget. Refresh the page.");
      }
      const rows = await widget.loadEditorCatalog();
      if (!Array.isArray(rows) || !rows.length) {
        throw new Error("Empty asset catalog");
      }

      // The engine validates the release and supplies embedId only when needed.
      const assets = new Map();
      for (const row of rows) {
        const { SYMBOL: code, NAME: name, ID: id, MARKET_SYMBOL: ticker, SEARCH: aliases } = row;
        if (!code || assets.has(code) ||
            (row.embedId !== undefined && row.embedId !== String(id))) {
          throw new Error("Invalid catalog identity");
        }
        const label = name ? code + " · " + name : code;
        const keys = [code, ticker, name, id, ...(aliases || "").split(/\s+/)]
          .filter(Boolean).map(s => String(s).toLowerCase());
        // ID-based artwork exists only on the CDN. Picker controls use bundled names.
        const icon = row.ICON?.startsWith("ccw-") ? undefined : row.ICON;
        assets.set(code, { code, label, keys, icon, embedId: row.embedId });
      }
      index = assets;
      return assets;
    } finally {
      clearTimeout(timer);
    }
  }

  async function search(query, page = 1) {
    if (!request) {
      request = read().catch(error => {
        request = undefined;
        throw error;
      });
    }
    const assets = await request;
    const term = (query || "").trim().toLowerCase();
    const exact = [], prefix = [], other = [];
    const end = page * pageSize;
    for (const asset of assets.values()) {
      if (!term) {
        exact.push(asset);
        if (exact.length > end) break;
      } else if (asset.keys.includes(term)) {
        // Rank exact names and codes together, as on the website (Dogecoin vs DOGECOIN).
        exact.push(asset);
      } else if (asset.keys.some(key => key.startsWith(term))) {
        prefix.push(asset);
      } else if (asset.keys.some(key => key.includes(term))) {
        other.push(asset);
      }
    }
    const matches = exact.concat(prefix, other);
    return { rows: matches.slice(end - pageSize, end), more: matches.length > end };
  }

  return { search, iconUrl, lookup: code => index && index.get(code), errorMessage };
})();
