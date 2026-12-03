/**
 * @version 3.3.5
 * @since 2.0.0
 */
(function (blocks, editor, element, components) {
  const { locale: lang, i18n, gradients, assetsUrl, locales } = blockData;

  const initialGradients = gradients.map((i) => ({
    value: i.name,
    label: i.name,
  }));
  const initialLocales = [
    { value: "auto", label: "Auto" },
    ...Object.entries(locales).map(([k, v]) => ({ value: k, label: v })),
  ];
  const fallbackAssetOptions = [
    { value: "BTC", label: "BTC" },
    { value: "USD", label: "USD" },
  ];
  let assetOptionsCache = null;
  let assetOptionsAt = 0;
  let assetOptionsRequest = null;

  const normalizeAssetOptions = (manifest) => {
    if (!Array.isArray(manifest)) return [];
    return manifest.map(({ SYMBOL, NAME }) => ({
      value: SYMBOL,
      label: NAME ? SYMBOL + " · " + NAME : SYMBOL,
    }));

  };

  const loadAssetOptions = () => {
    if (!assetsUrl || typeof fetch !== "function") {
      return Promise.resolve(fallbackAssetOptions);
    }
    if (assetOptionsCache && Date.now()-assetOptionsAt < 60000) {
      return Promise.resolve(assetOptionsCache);
    }
    if (assetOptionsRequest) {
      return assetOptionsRequest;
    }

    assetOptionsRequest = fetch(assetsUrl, { credentials: "same-origin" })
      .then((response) => {
        if (!response.ok) {
          throw new Error("Asset manifest request failed.");
        }
        return response.json();
      })
      .then(manifest => CCWMarketCatalog.loadCatalog(manifest).catch(() => manifest))
      .then((manifest) => {
        assetOptionsAt = Date.now();
        const options = normalizeAssetOptions(manifest);
        assetOptionsCache = options.length ? options : fallbackAssetOptions;
        return options.length ? options : fallbackAssetOptions;
      })
      .catch(() => fallbackAssetOptions)
      .finally(() => {
        assetOptionsRequest = null;
      });

    return assetOptionsRequest;
  };

  const formatTag = ({ tag, content, ...attrs }, mode = "shortcode") => {
    // build attributes string
    const attrsStr = Object.entries(attrs)
      .map(([key, val]) => ` ${key}="${val}"`)
      .join("");

    return mode === "html"
      ? // HTML format with closing tag
        `<${tag}${attrsStr}>${content || ""}</${tag}>`
      : // default: WordPress shortcode
        `[${tag}${attrsStr}]`;
  };

  const buildWidgetAttributes = ({
    base = "",
    quote = "",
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

    // simple string props
    if (base) result.base = base;
    if (quote) result.quote = quote;
    if (amount) result.amount = amount;
    if (tax) result.tax = tax;

    // boolean props (only when true)
    if (symbol) result.symbol = "true";
    if (shadow) result.shadow = "true";
    if (stat) result.stat = "true";

    // numeric prop (allow 0)
    if (typeof decimal === "number") {
      result.decimal = decimal;
    }

    // custom colors
    if (backgroundColor) {
      result["background-color"] = backgroundColor;
    }

    // gradient background
    if (gradient) {
      result.background = `linear-gradient(${deg}deg,${background})`;
    }

    return result;
  };

  var el = element.createElement;
  var InspectorControls = editor.InspectorControls;
  var ComboboxControl = components.ComboboxControl;
  var TextareaControl = components.TextareaControl;
  var Button = components.Button;
  var PanelBody = components.PanelBody;
  var ColorPicker = components.ColorPicker;
  var TextControl = components.TextControl;
  var ExternalLink = components.ExternalLink;
  var RangeControl = components.RangeControl;
  var SelectControl = components.SelectControl;
  var ToggleControl = components.ToggleControl;
  var Divider = components.__experimentalDivider;
  var useBlockProps = editor.useBlockProps;
  var Fragment = element.Fragment;
  var source = "currencyrate.today";

  const renderAttribution = (modifier = "") =>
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
        i18n["source"] || "Source:"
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

  blocks.registerBlockType("crypto-converter-widget/widget-block", {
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
    attributes: {
      deg: {
        type: "number",
        default: 120,
      },
      theme: {
        type: "string",
        default: "auto",
      },
      locale: {
        type: "string",
        default: "auto",
      },
      backgroundColor: {
        type: "string",
        default: "#1e40af",
      },
      background: {
        type: "string",
        default: "#8E2DE2,#4A00E0",
      },
      decimal: {
        type: "number",
        default: 2,
      },
      symbol: {
        type: "boolean",
        default: true,
      },
      shadow: {
        type: "boolean",
        default: true,
      },
      rounded: {
        type: "boolean",
        default: true,
      },
      border: {
        type: "boolean",
        default: true,
      },
      stat: {
        type: "boolean",
        default: false,
      },
      amount: {
        type: "string",
        default: "1",
      },
      tax: {
        type: "string",
        default: "0",
      },
      base: {
        type: "string",
        default: "BTC",
      },
      quote: {
        type: "string",
        default: "USD",
      },
      gradient: {
        type: "string",
        default: "Amin",
      },
      mode: {
        type: "boolean",
        default: false,
      },
    },
    edit: function (props) {
      function onChangeBackgroundColor(newValue) {
        props.setAttributes({ backgroundColor: newValue.hex });
        props.setAttributes({ background: "" });
      }

      function onChangeRounded(newValue) {
        props.setAttributes({ rounded: newValue });
      }

      function onChangeBorder(newValue) {
        props.setAttributes({ border: newValue });
      }

      function onChangeStat(newValue) {
        props.setAttributes({ stat: newValue });
      }

      function onChangeSymbol(newValue) {
        props.setAttributes({ symbol: newValue });
      }

      function onChangeshadow(newValue) {
        props.setAttributes({ shadow: newValue });
      }

      function onChangeAmount(newValue) {
        props.setAttributes({ amount: newValue });
      }

      function onChangeTax(newValue) {
        props.setAttributes({ tax: newValue });
      }

      function onChangeLocale(newValue) {
        props.setAttributes({ locale: newValue });
      }

      function onChangeTheme(newValue) {
        if (newValue !== "auto") {
          onChangeBackgroundColor({ hex: "" });
          props.setAttributes({ gradient: "" });
          props.setAttributes({ background: "" });
        }
        props.setAttributes({ theme: newValue });
      }

      function onChangeDecimal(newValue) {
        props.setAttributes({ decimal: newValue });
      }

      function onChangeBase(newValue) {
        props.setAttributes({ base: newValue });
      }

      function onChangeQuote(newValue) {
        props.setAttributes({ quote: newValue });
      }

      function onChangeGradient(newValue) {
        const gradient = gradients.find((g) => g.name === newValue);
        props.setAttributes({ gradient: newValue });
        props.setAttributes({ backgroundColor: gradient.hex[0].trim() || "" });
        props.setAttributes({ background: gradient.hex.join(",").trim() });
      }

      function onChangedeg(newValue) {
        props.setAttributes({ deg: newValue });
      }

      const [assetOptions, setAssetOptions] =
        wp.element.useState(fallbackAssetOptions);
      const [baseOptions, setBaseOptions] =
        wp.element.useState(fallbackAssetOptions);
      const [quoteOptions, setQuoteOptions] =
        wp.element.useState(fallbackAssetOptions);
      const [gradientOptions, setGradientOptions] =
        wp.element.useState(initialGradients);
      wp.element.useEffect(() => {
        let isMounted = true;
        loadAssetOptions().then((options) => {
          if (!isMounted) {
            return;
          }

          setAssetOptions(options);
          setBaseOptions(options);
          setQuoteOptions(options);
        });

        return () => {
          isMounted = false;
        };
      }, []);
      const blockProps = useBlockProps({
        style: { ...props.style },
      });

      return el(
        Fragment,
        {},
        el(
          InspectorControls,
          { key: "inspector-controls" },
          el(
            PanelBody,
            {
              key: "container-panel",
              title: "🖼️ " + (i18n["container"] || "Container"),
              initialOpen: false,
            },
            [
              el(Divider, { key: "container-divider-top", style: { margin: "1rem 0" } }),
              el(ToggleControl, {
                key: "container-shadow",
                label: i18n["shadow"] || "Shadow",
                checked: props.attributes.shadow,
                onChange: onChangeshadow,
                __nextHasNoMarginBottom: true,
              }),
              el(ToggleControl, {
                key: "container-rounded",
                label: i18n["rounded"] || "Rounded",
                checked: props.attributes.rounded,
                onChange: onChangeRounded,
                __nextHasNoMarginBottom: true,
              }),
              el(ToggleControl, {
                key: "container-border",
                label: i18n["border"] || "Border",
                checked: props.attributes.border,
                onChange: onChangeBorder,
                __nextHasNoMarginBottom: true,
              }),
              el(ToggleControl, {
                key: "container-stat",
                label: i18n["stat"] || "Stat",
                checked: props.attributes.stat,
                onChange: onChangeStat,
                __nextHasNoMarginBottom: true,
              }),
            ]
          ),
          el(
            PanelBody,
            {
              key: "style-panel",
              title: "💅 " + (i18n["style"] || "Style"),
              initialOpen: false,
            },
            [
              el(SelectControl, {
                key: "style-theme",
                label: i18n["theme"] || "Theme",
                value: props.attributes.theme,
                options: [
                  { value: "auto", label: i18n["auto"] || "Auto" },
                  { value: "light", label: i18n["light"] || "Light" },
                  { value: "dark", label: i18n["dark"] || "Dark" },
                ],
                onChange: onChangeTheme,
                __next40pxDefaultSize: true,
                __nextHasNoMarginBottom: true,
              }),
              el(Divider, { key: "style-divider-gradient", style: { margin: "1rem 0" } }),
              el(ComboboxControl, {
                key: "style-gradient",
                label: i18n["gradient"] || "Gradient",
                value: props.attributes.gradient,
                options: gradientOptions,
                onChange: onChangeGradient,
                onFilterValueChange: (inputValue) => {
                  const q = inputValue.trim().toLowerCase();
                  setGradientOptions(
                    initialGradients.filter((o) =>
                      o.label.toLowerCase().includes(q)
                    )
                  );
                },
                __next40pxDefaultSize: true,
                __nextHasNoMarginBottom: true,
              }),
              el(Divider, { key: "style-divider-degrees", style: { margin: "1rem 0" } }),
              el(RangeControl, {
                key: "style-degrees",
                label: i18n["degrees"] || "Degrees",
                value: props.attributes.deg,
                min: 0,
                max: 360,
                step: 1,
                onChange: onChangedeg,
                __next40pxDefaultSize: true,
                __nextHasNoMarginBottom: true,
              }),
              el(Divider, { key: "style-divider-clear", style: { margin: "1rem 0" } }),
              el(
                Button,
                {
                  key: "style-clear-colors",
                  variant: "secondary",
                  onClick: () => {
                    onChangeBackgroundColor({ hex: "" });
                    props.setAttributes({ gradient: "" });
                    props.setAttributes({ background: "" });
                  },
                },
                i18n["clearColors"] || "Clear Colors"
              ),
              el(Divider, { key: "style-divider-color", style: { margin: "1rem 0" } }),
              el(ColorPicker, {
                key: "style-color",
                label: i18n["color"] || "Color",
                color: props.attributes.backgroundColor,
                onChangeComplete: onChangeBackgroundColor,
                disableAlpha: true,
              }),
            ]
          ),
          el(
            PanelBody,
            { key: "display-panel", title: "🖥️ " + (i18n["display"] || "Display"), initialOpen: false },
            [
              el(SelectControl, {
                key: "display-locale",
                label: i18n["locale"] || "Locale",
                value: props.attributes.locale,
                options: initialLocales,
                onChange: onChangeLocale,
                __next40pxDefaultSize: true,
                __nextHasNoMarginBottom: true,
              }),
              el(ToggleControl, {
                key: "display-symbol",
                label: i18n["symbol"] || "Symbol ($)",
                checked: props.attributes.symbol,
                onChange: onChangeSymbol,
                __nextHasNoMarginBottom: true,
              }),
              el(Divider, { key: "display-divider-base", style: { margin: "1rem 0" } }),
              el(ComboboxControl, {
                key: "display-base",
                label: i18n["base"] || "Base",
                value: props.attributes.base,
                options: baseOptions,
                onChange: onChangeBase,
                onFilterValueChange: (inputValue) => {
                  const q = inputValue.trim().toLowerCase();
                  setBaseOptions(
                    assetOptions.filter((o) =>
                      o.label.toLowerCase().includes(q)
                    )
                  );
                },
                __next40pxDefaultSize: true,
                __nextHasNoMarginBottom: true,
              }),
              el(Divider, { key: "display-divider-quote", style: { margin: "1rem 0" } }),
              el(ComboboxControl, {
                key: "display-quote",
                label: i18n["quote"] || "Quote",
                value: props.attributes.quote,
                options: quoteOptions,
                onChange: onChangeQuote,
                onFilterValueChange: (inputValue) => {
                  const q = inputValue.trim().toLowerCase();
                  setQuoteOptions(
                    assetOptions.filter((o) =>
                      o.label.toLowerCase().includes(q)
                    )
                  );
                },
                __next40pxDefaultSize: true,
                __nextHasNoMarginBottom: true,
              }),
              el(Divider, { key: "display-divider-amount", style: { margin: "1rem 0" } }),
              el(TextControl, {
                key: "display-amount",
                label: i18n["amount"] || "Amount",
                value: props.attributes.amount,
                onChange: onChangeAmount,
                __next40pxDefaultSize: true,
                __nextHasNoMarginBottom: true,
              }),
              el(Divider, { key: "display-divider-decimal", style: { margin: "1rem 0" } }),
              el(RangeControl, {
                key: "display-decimal",
                label: i18n["decimal"] || "Decimal Places",
                value: props.attributes.decimal,
                onChange: onChangeDecimal,
                min: 0,
                max: 7,
                step: 1,
                __nextHasNoMarginBottom: true,
                __next40pxDefaultSize: true,
              }),
              el(Divider, { key: "display-divider-tax", style: { margin: "1rem 0" } }),
              el(TextControl, {
                key: "display-tax",
                label: i18n["tax"] || "Tax/Fee",
                value: props.attributes.tax,
                onChange: onChangeTax,
                __next40pxDefaultSize: true,
                __nextHasNoMarginBottom: true,
              }),
            ]
          ),
          el(
            PanelBody,
            { key: "about-panel", title: "ℹ️ " + (i18n["about"] || "About"), initialOpen: true },
            [
              el(
                ExternalLink,
                {
                  key: "about-plugin",
                  href: "https://wordpress.org/plugins/crypto-converter-widget/",
                  target: "_blank",
                  style: { textDecoration: "none" },
                },
                "📟 Crypto Converter ⚡ Widget"
              ),
              el(Divider, { key: "about-divider-rating", style: { margin: "1rem 0" } }),
              el(
                ExternalLink,
                {
                  key: "about-rating",
                  href: "https://wordpress.org/support/plugin/crypto-converter-widget/reviews/#new-post",
                  target: "_blank",
                  style: { textDecoration: "none" },
                },
                i18n["ratePlugin"] || "❤️ Rate Plugin ★★★★★"
              ),
              el(Divider, { key: "about-divider-demo", style: { margin: "1rem 0" } }),
              el(
                ExternalLink,
                {
                  key: "about-demo",
                  href: "https://co-w.io/",
                  target: "_blank",
                  style: { textDecoration: "none" },
                },
                i18n["demoPlugin"] || "DEMO 👀"
              ),
              el(Divider, { key: "about-divider-code", style: { margin: "1rem 0" } }),
              el(TextareaControl, {
                key: "about-code",
                label: props.attributes.mode ? "HTML" : "Shortcode",
                value: formatTag(
                  {
                    tag: "crypto-converter-widget",
                    ...buildWidgetAttributes(props.attributes),
                  },
                  props.attributes.mode ? "html" : "shortcode"
                ),
                __next40pxDefaultSize: true,
                __nextHasNoMarginBottom: true,
              }),
              el(ToggleControl, {
                key: "about-code-mode",
                label: "HTML",
                checked: props.attributes.mode,
                onChange: (value) => {
                  props.setAttributes({ mode: value });
                },
                __nextHasNoMarginBottom: true,
              }),
            ]
          )
        ),
        el(
          "div",
          {
            key: "block-preview",
            ...blockProps,
          },
          el(
            "div",
            {
              key: "block-preview-inner",
              style: { pointerEvents: "none" },
            },
            el("crypto-converter-widget", buildWidgetAttributes(props.attributes)),
            renderAttribution("ccw-attribution--editor")
          )
        )
      );
    },
    save: function (props) {
      return el(
        "div",
        useBlockProps.save({ style: { ...props.style } }),
        el("crypto-converter-widget", buildWidgetAttributes(props.attributes)),
        renderAttribution()
      );
    },
    deprecated: [
      {
        attributes: {
          deg: {
            type: "number",
            default: 120,
          },
          theme: {
            type: "string",
            default: "auto",
          },
          locale: {
            type: "string",
            default: "auto",
          },
          backgroundColor: {
            type: "string",
            default: "#1e40af",
          },
          background: {
            type: "string",
            default: "#8E2DE2,#4A00E0",
          },
          decimal: {
            type: "number",
            default: 2,
          },
          symbol: {
            type: "boolean",
            default: true,
          },
          shadow: {
            type: "boolean",
            default: true,
          },
          rounded: {
            type: "boolean",
            default: true,
          },
          border: {
            type: "boolean",
            default: true,
          },
          stat: {
            type: "boolean",
            default: false,
          },
          amount: {
            type: "string",
            default: "1",
          },
          tax: {
            type: "string",
            default: "0",
          },
          base: {
            type: "string",
            default: "BTC",
          },
          quote: {
            type: "string",
            default: "USD",
          },
          gradient: {
            type: "string",
            default: "Amin",
          },
          mode: {
            type: "boolean",
            default: false,
          },
        },
        save: function (props) {
          return el(
            "div",
            useBlockProps.save({ style: { ...props.style } }),
            el("crypto-converter-widget", buildWidgetAttributes(props.attributes)),
            renderLegacyAttribution()
          );
        },
      },
    ],
  });
})(
  window.wp.blocks,
  window.wp.blockEditor,
  window.wp.element,
  window.wp.components
);
