/**
 * @version 3.4.0
 * @since 2.0.0
 */
(function (blocks, editor, element, components) {
  "use strict";

  const { i18n, gradients, locales, cold, iconUrl } = blockData;
  const tag = "crypto-converter-widget";
  const blockName = "crypto-converter-widget/widget-block";
  function mountPreview(node) {
    if (node) window.CCWLoadWidget(node.ownerDocument);
  }
  const legacyKey = side => side === "base" ? "legacyBase" : "legacyQuote";
  const known = new Set(cold.codes.split(" "));
  const noIcon = new Set(cold.missing.split(" "));
  const aliases = new Map(Object.entries(cold.aliases));
  const icons = new Map(Object.entries(cold.icons));
  const el = element.createElement;
  const { InspectorControls, useBlockProps } = editor;
  const { Button, ColorPicker, ComboboxControl, ExternalLink, PanelBody, RangeControl,
    SelectControl, TextareaControl, TextControl, ToggleControl } = components;
  const sizes = { __next40pxDefaultSize: true, __nextHasNoMarginBottom: true };
  const initialGradients = gradients.map(({ name }) => ({ value: name, label: name }));
  const initialLocales = [
    { value: "auto", label: i18n.auto },
    ...Object.entries(locales).map(([value, label]) => ({ value, label })),
  ];

  function AssetIcon({ code, icon, loading = "eager" }) {
    const [failed, setFailed] = element.useState(null);
    const letter = Array.from(code.replace(/^CRYPTO-/, ""))[0] || "?";
    return el("span", { className: "ccw-block-icon", "aria-hidden": true },
      icon && failed !== icon
        ? el("img", { src: iconUrl + encodeURIComponent(icon) + ".webp", alt: "",
            width: 20, height: 20, loading, onError: () => setFailed(icon) })
        : letter);
  }

  function AssetField({ side, attributes, setAttributes }) {
    const saved = attributes[legacyKey(side)];
    const code = saved ?? attributes[side];
    const canonical = aliases.get(code) || code;
    const [options, setOptions] = element.useState([]);
    const [error, setError] = element.useState(false);
    const [dismissed, setDismissed] = element.useState(false);
    const search = element.useRef(null);
    const field = element.useRef(null);
    element.useEffect(() => () => { search.current = null; }, []);
    const row = CCWEditorCatalog.lookup(canonical);
    const id = attributes[side + "Id"];
    const unresolved = saved !== undefined || (!known.has(canonical) && !id && !row)
      || (row && row.embedId && row.embedId !== id);
    const icon = !unresolved && (row ? row.icon :
      known.has(canonical) && !noIcon.has(canonical) && (icons.get(canonical) || canonical));

    function loadPage(input, page) {
      const request = { input, page, more: false };
      search.current = request;
      CCWEditorCatalog.search(input, page).then(({ rows, more }) => {
        if (request !== search.current) return;
        request.more = more;
        setError(false);
        // ComboboxControl sorts prefixes before other matches across *all* pages.
        // Use the same prefix for every result and render the actual name below.
        const items = rows.map(asset => {
          const label = input ? input + " " + asset.code : asset.code;
          return { value: asset.code, label, asset };
        });
        // Keep option references stable so keyboard focus survives appending a page.
        setOptions(previous => page === 1 ? items : previous.concat(items));
      }, () => {
        if (request !== search.current) return;
        if (page === 1) setOptions([]);
        setError(true);
      });
    }

    function onFilterValueChange(input) {
      setDismissed(false);
      const list = field.current?.querySelector('[role="listbox"]');
      if (list) list.scrollTop = 0;
      loadPage(input || "", 1);
    }

    function nextPage() {
      const current = search.current;
      if (current?.more) loadPage(current.input, current.page + 1);
    }

    function onScrollCapture({ target }) {
      if (target.getAttribute("role") === "listbox" &&
          target.scrollHeight - target.scrollTop <= target.clientHeight * 2) nextPage();
    }

    function onKeyDownCapture({ key, currentTarget }) {
      // Escape closes the list without blurring or clearing the native search.
      if (key === "Escape") setDismissed(true);
      if (key === "ArrowDown" || key === "ArrowUp") setDismissed(false);
      // Fast key repeats can reach the last option before the next scroll event.
      if (key === "ArrowDown" &&
          currentTarget.querySelector('[aria-selected="true"]:nth-last-child(-n+6)')) nextPage();
    }

    function resetResults() {
      search.current = null;
      setOptions([]);
    }

    function select(value) {
      const asset = CCWEditorCatalog.lookup(value);
      if (!asset || !options.some(item => item.value === value)) return;
      // Selection keeps input focus. A second click reopens without a focus event.
      loadPage("", 1);
      setAttributes({ [side]: asset.code, [side + "Id"]: asset.embedId, [legacyKey(side)]: undefined });
    }

    const current = { value: code, label: code, disabled: true };
    const choices = dismissed ? [current] :
      options.some(item => item.value === code) ? options : [...options, current];
    const warning = error ? CCWEditorCatalog.errorMessage() : unresolved && i18n.unresolved;
    return el("div", { className: "ccw-block-asset", "data-side": side },
      el("div", { className: "ccw-block-field", ref: field, onScrollCapture, onKeyDownCapture,
        onClickCapture: () => setDismissed(false), onBlur: resetResults },
        el(ComboboxControl, {
          ...sizes, value: code, options: choices, allowReset: false,
          label: el("span", { className: "ccw-block-field-label" },
            side === "base" ? i18n.from : i18n.to, el(AssetIcon, { code, icon })),
          onChange: select, onFilterValueChange,
          __experimentalRenderItem: ({ item }) => el("span", { className: "ccw-block-result" },
            el(AssetIcon, { code: item.value, icon: item.asset ? item.asset.icon : icon, loading: "lazy" }),
            el("span", null, item.asset ? item.asset.label : item.label)),
        })),
      warning && el("p", { role: "status" }, warning));
  }

  const staticV3 = ({
    base = "",
    quote = "",
    baseId,
    quoteId,
    amount = "",
    tax = "",
    symbol = false,
    shadow = false,
    decimal = 2,
    rounded = true,
    stat = false,
    border = true,
    theme = "auto",
    locale = "auto",
    backgroundColor = "",
    gradient = "",
    deg = 120,
    background = "",
  }) => {
    const result = {
      theme,
      locale,
      rounded: rounded ? "true" : "false",
      border: border ? "true" : "false",
    };

    if (base) result.base = base;
    if (quote) result.quote = quote;
    if (base && baseId) result["base-id"] = baseId;
    if (quote && quoteId) result["quote-id"] = quoteId;
    if (amount) result.amount = amount;
    if (tax) result.tax = tax;

    if (symbol) result.symbol = "true";
    if (shadow) result.shadow = "true";
    if (stat) result.stat = "true";

    if (typeof decimal === "number") {
      result.decimal = decimal;
    }

    if (backgroundColor) {
      result["background-color"] = backgroundColor;
    }

    if (gradient) {
      result.background = `linear-gradient(${deg}deg,${background})`;
    }

    return result;
  };

  const source = "currencyrate.today";

  const renderAttribution = (modifier = "", label = i18n.source) =>
    el(
      "div",
      {
        className: ["ccw-attribution", modifier].filter(Boolean).join(" "),
      },
      el(
        "span",
        {
          className: "ccw-attribution__label",
        },
        label
      ),
      " ",
      el(
        "a",
        {
          className: "ccw-attribution__link",
          href: `https://${source}/`,
          target: "_blank",
          rel: "noopener noreferrer",
        },
        "CurrencyRate"
      )
    );

  const renderLegacyAttribution = () =>
    el(
      "div",
      {},
      "",
      el(
        "a",
        {
          href: `https://${source}/`,
          target: "_blank",
          rel: "noopener noreferrer",
        },
        "CurrencyRate"
      )
    );

  // Frozen static save formats. New blocks contain only the WordPress comment.
  function schema(defaults) {
    return Object.fromEntries(Object.entries(defaults).map(([key, value]) =>
      [key, { type: typeof value, default: value }]));
  }

  const v3 = {
    ...schema({
      deg: 120, theme: "auto", locale: "auto", backgroundColor: "#1e40af",
      background: "#8E2DE2,#4A00E0", decimal: 2, symbol: true, shadow: true,
      rounded: true, border: true, stat: false, amount: "1", tax: "0",
      base: "BTC", quote: "USD", gradient: "Amin", mode: false,
    }),
    baseId: { type: "string" }, quoteId: { type: "string" },
  };
  const v20 = {
    ...schema({
      fontFamily: "", backgroundColor: "#1e40af", borderRadius: "0.5rem",
      decimalPlaces: 2, symbol: true, live: true,
    }),
    // The controls could save a string amount or a boolean toggle in 2.0.
    amount: { type: ["number", "string"], default: 1 },
    shadow: { type: ["string", "boolean"], default: "" },
  };
  const v2 = {
    ...v20,
    ...schema({
      fontFamily: "inherit", shadow: true, amount: "1",
      crypto: "bitcoin", fiat: "united-states-dollar",
    }),
  };

  function migrateV2(a) {
    const next = {
      amount: String(a.amount), shadow: Boolean(a.shadow), symbol: a.symbol, streaming: a.live,
      backgroundColor: a.backgroundColor, gradient: "", background: "",
      rounded: parseFloat(a.borderRadius) > 0, decimal: a.decimalPlaces,
    };
    if (a.className) next.className = a.className;
    if (a.fontFamily && a.fontFamily !== "inherit") next.legacyFont = a.fontFamily;
    if (a.borderRadius !== "0.5rem") next.legacyRadius = a.borderRadius;
    for (const [side, slug] of [["base", a.crypto], ["quote", a.fiat]]) {
      const pair = blockData.legacy[slug];
      if (Array.isArray(pair)) {
        next[side] = pair[0];
        if (pair[1]) next[side + "Id"] = pair[1];
      } else {
        next[side] = "";
        next[legacyKey(side)] = slug;
      }
    }
    return next;
  }

  function staticV2(a, flag = "true") {
    const attrs = {
      fiat: a.fiat, crypto: a.crypto, amount: a.amount,
      symbol: a.symbol && flag, live: a.live && flag, shadow: a.shadow && flag,
      "font-family": a.fontFamily, "background-color": a.backgroundColor,
      "decimal-places": a.decimalPlaces, "border-radius": a.borderRadius,
    };
    return Object.fromEntries(Object.entries(attrs).filter(([, value]) => value));
  }

  // An author without unfiltered_html may have a wrapper and attribution only.
  // Accept exactly the old wrapper in this case, never an arbitrary HTML body.
  function historical(attrs, serialize, modernCredit = false) {
    const filtered = !serialize;
    const attributes = { ...attrs };
    if (modernCredit) {
      attributes.savedLabel = { type: "string", source: "text", selector: ".ccw-attribution__label" };
    }
    if (filtered && !modernCredit) {
      // The tag is gone, so retain both 2.0 and later comment types.
      attributes.amount = { type: ["string", "number"] };
      attributes.shadow = { type: ["boolean", "string"] };
      for (const key of Object.keys(v2)) {
        if (!attributes[key]) attributes[key] = { type: v2[key].type };
      }
    }
    return {
      attributes,
      save({ attributes: a }) {
        return el("div", useBlockProps.save(),
          filtered ? null : el(tag, serialize(a)),
          modernCredit ? renderAttribution("", a.savedLabel) : renderLegacyAttribution()
        );
      },
      migrate({ savedLabel, ...a }) {
        // Gutenberg uses the migration result directly without adding new defaults.
        const firstFormat = attrs === v20 || typeof a.amount === "number" || typeof a.shadow === "string";
        const legacyKeys = Object.keys(v2).some(k => !v3[k] && a[k] !== undefined);
        if (attrs !== v3 || (filtered && (firstFormat || legacyKeys))) {
          // KSES-filtered blocks can have undefined keys. Apply the original defaults.
          if (firstFormat && a.shadow === undefined) a.shadow = false;
          for (const [key, field] of Object.entries(v2)) {
            if (a[key] === undefined) a[key] = field.default;
          }
          a = migrateV2(a);
        }
        return blocks.getBlockAttributes(blockName, "", a);
      },
    };
  }

  function numeric(input) {
    const value = input.trim().replace(",", ".").replace(/^([+-]?)\./, (_, sign) => sign + "0.");
    const valid = /^[+-]?\d+(?:\.\d*)?(?:e[+-]?\d{1,3})?$/i;
    return value.length <= 512 && valid.test(value) && Number.isFinite(Number(value)) ? value : null;
  }

  const safeColor = /^#(?:[a-f0-9]{3}|[a-f0-9]{6})$/i;
  const inRange = (n, max) => Number.isInteger(n) && n >= 0 && n <= max;
  function widgetAttrs(a) {
    // The 3.x static block omitted empty fields, which used the widget defaults.
    const amount = a.amount === "" ? "1" : numeric(a.amount);
    const tax = a.tax === "" ? "0" : numeric(a.tax);
    if (amount === null || tax === null || Number(tax) <= -100 ||
        !inRange(a.decimal, 8) || !["auto", "light", "dark"].includes(a.theme) ||
        !/^[a-z0-9-]{1,32}$/i.test(a.locale) ||
        (a.backgroundColor && !safeColor.test(a.backgroundColor))) return null;
    const attrs = { amount, tax, decimal: a.decimal, theme: a.theme, locale: a.locale,
      rounded: String(a.rounded), border: String(a.border) };
    for (const side of ["base", "quote"]) {
      if (a[legacyKey(side)] !== undefined || !/^[\p{L}\p{N}_.-]{1,32}$/u.test(a[side])) return null;
      attrs[side] = a[side];
      const id = a[side + "Id"];
      if (id !== undefined) {
        if (!/^[1-9]\d{0,8}$/.test(id)) return null;
        attrs[side + "-id"] = id;
      }
    }
    for (const key of ["shadow", "symbol", "stat"]) {
      if (a[key]) attrs[key] = "true";
    }
    if (!a.streaming) attrs.streaming = "false";
    if (a.backgroundColor) attrs["background-color"] = a.backgroundColor;
    if (a.gradient && a.background) {
      const colors = a.background.split(",");
      if (!inRange(a.deg, 360) || colors.length < 2 || !colors.every(c => safeColor.test(c))) return null;
      attrs.background = "linear-gradient(" + a.deg + "deg," + a.background + ")";
    }
    return attrs;
  }

  function exportCode(attrs, html) {
    if (!attrs) return "";
    const pairs = Object.entries(attrs).map(([key, value]) => key + '="' + value + '"').join(" ");
    return html ? "<" + tag + " " + pairs + "></" + tag + ">" : "[" + tag + " " + pairs + "]";
  }

  blocks.registerBlockType(blockName, {
    apiVersion: 3,
    title: i18n["title"] || "Crypto Converter Widget",
    description: i18n["description"] || "Crypto Converter Widget",
    icon: el(
      "svg",
      { width: 28, height: 28, viewBox: "0 0 14 14" },
      el("path", {
        fill: "none",
        stroke: "currentColor",
        strokeLinecap: "round",
        strokeLinejoin: "round",
        d: "M7.79 6.45h0A2.23 2.23 0 0 0 7.83 2H4.39a.81.81 0 0 0-.81.81v8.09a.81.81 0 0 0 .81.81h3.4a2.63 2.63 0 0 0 0-5.26ZM5.13 2V.5M7.63 2V.5m-2.5 13V12m2.5 1.5V12m.2-5.55H3.58",
      })
    ),
    category: "widgets",
    keywords: [
      i18n["converter"] || "Converter",
      i18n["crypto"] || "Crypto",
      i18n["widget"] || "Widget",
      "convert",
      "converter",
      "widget",
      "simple",
      "crypto",
      "Crypto Converter Widget",
    ],
    edit({ attributes: a, setAttributes }) {
      const wrapper = useBlockProps();
      const attrs = widgetAttrs(a);
      const invalidAsset = a.legacyBase !== undefined || a.legacyQuote !== undefined || !a.base || !a.quote;
      const warning = invalidAsset ? i18n.unresolved : i18n.invalid;
      const change = key => value => setAttributes({ [key]: value });
      const toggle = (key, label) => el(ToggleControl, {
        label, checked: a[key], onChange: change(key), __nextHasNoMarginBottom: true,
      });
      const text = (key, label) => el(TextControl, {
        ...sizes, label, value: a[key], onChange: change(key),
        placeholder: key === "amount" ? "1" : "0",
      });
      const range = (key, label, max) => el(RangeControl, {
        ...sizes, label, value: a[key], min: 0, max, step: 1, onChange: change(key),
      });
      const field = side => el(AssetField, { side, attributes: a, setAttributes });
      const clear = { gradient: "", background: "", backgroundColor: "" };

      function selectGradient(name) {
        const gradient = gradients.find(g => g.name === name);
        if (!gradient) {
          setAttributes(clear);
          return;
        }
        setAttributes({ theme: "auto", gradient: name, backgroundColor: gradient.hex[0].trim(),
          background: gradient.hex.map(c => c.trim()).join(",") });
      }

      return el(element.Fragment, null,
        el(InspectorControls, null,
          el(PanelBody, { title: i18n.display, initialOpen: true, className: "ccw-block-panel" },
            field("base"), field("quote"),
            text("amount", i18n.amount), text("tax", i18n.tax),
            range("decimal", i18n.decimalPlaces, 8),
            el(SelectControl, { ...sizes, label: i18n.locale, value: a.locale,
              options: initialLocales, onChange: change("locale") }),
            toggle("symbol", i18n.symbol), toggle("stat", i18n.stat), toggle("streaming", i18n.streaming)),
          el(PanelBody, { title: i18n.container, initialOpen: false, className: "ccw-block-panel" },
            toggle("shadow", i18n.shadow), toggle("rounded", i18n.rounded), toggle("border", i18n.border)),
          el(PanelBody, { title: i18n.style, initialOpen: false, className: "ccw-block-panel" },
            el(SelectControl, { ...sizes, label: i18n.theme, value: a.theme,
              options: ["auto", "light", "dark"].map(value => ({ value, label: i18n[value] })),
              onChange: theme => setAttributes(theme === "auto" ? { theme } : { ...clear, theme }) }),
            el(ComboboxControl, { ...sizes, label: i18n.gradient, value: a.gradient,
              options: initialGradients, onChange: selectGradient }),
            range("deg", i18n.degrees, 360),
            el(Button, { variant: "secondary", onClick: () => setAttributes(clear) }, i18n.clearColors),
            el(ColorPicker, { color: a.backgroundColor || undefined, enableAlpha: false,
              onChange: color => setAttributes({ ...clear, theme: "auto", backgroundColor: color }) })),
          el(PanelBody, { title: i18n.about, initialOpen: true, className: "ccw-block-panel" },
            el(ExternalLink, { href: "https://wordpress.org/plugins/crypto-converter-widget/" }, i18n.title),
            el(ExternalLink, { href: "https://wordpress.org/support/plugin/crypto-converter-widget/reviews/#new-post" }, i18n.ratePlugin),
            el(ExternalLink, { href: "https://co-w.io/" }, i18n.demoPlugin),
            el(TextareaControl, { ...sizes, label: a.mode ? "HTML" : i18n.shortcode,
              value: exportCode(attrs, a.mode), readOnly: true, onFocus: e => e.target.select() }),
            toggle("mode", "HTML"))),
        el("div", wrapper, attrs ?
          el("div", { style: { pointerEvents: "none" } },
            el(tag, { ...attrs, ref: mountPreview }), renderAttribution("ccw-attribution--editor"))
          : el("p", { role: "status" }, warning)));
    },
    save: () => null,
    deprecated: [
      historical(v3, staticV3, true), historical(v3, staticV3),
      historical(v2, staticV2),
      // 2.1.0–2.1.2 serialized boolean flags instead of strings.
      historical(v2, a => staticV2(a, true)),
      historical(v20, staticV2),
      historical(v3, null, true), historical(v3, null),
    ],
  });
})(window.wp.blocks, window.wp.blockEditor, window.wp.element, window.wp.components);
