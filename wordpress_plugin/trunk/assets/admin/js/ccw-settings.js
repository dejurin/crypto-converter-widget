/**
 * Local WordPress shortcode generator.
 * @version 3.4.1
 */
jQuery(function ($) {
  "use strict";

  const root = document.getElementById("ccw-admin-settings");
  if (!root) return;

  const { messages, widgetUrl, allowed_attr: allowed } = ccwData;
  const field = id => root.querySelector("#" + id);
  const form = field("widget-settings");
  const widget = root.querySelector("crypto-converter-widget");
  const base = field("base"), quote = field("quote");
  const theme = field("theme"), gradient = field("gradient");
  const color = field("background-color"), swatch = field("ccw-color-swatch");
  const degrees = field("deg"), decimal = field("decimal");
  const output = field("widget-shortcode"), html = field("widget-htmlcode");
  const button = field("ccw-copy"), status = field("ccw-copy-status");
  const assetFields = [base, quote];
  const pickerOptions = { width: "100%", dropdownParent: $(root) };
  const hexColor = /^#(?:[\da-f]{3}|[\da-f]{6})$/i;
  const gradients = new Map();

  function fullHex(value) {
    return value.length === 4 ? value.replace(/[\da-f]/gi, digit => digit + digit) : value;
  }

  for (const option of gradient.options) {
    if (!option.value) continue;
    const colors = option.dataset.colors.split(",");
    if (colors.length < 2 || !colors.every(c => hexColor.test(c))) {
      option.disabled = true;
      continue;
    }
    gradients.set(option.value, colors.map(fullHex));
  }

  function assetLabel(option, selected) {
    if (!option.id) return option.text;
    const asset = CCWEditorCatalog.lookup(option.id);
    const icon = asset ? asset.icon : ["BTC", "USD"].includes(option.id) && option.id;
    const code = option.id;
    const marker = $("<span>", {
      class: "ccw-asset-icon", "aria-hidden": "true",
      "data-initial": code.replace(/^CRYPTO-/, "").slice(0, 1),
    });
    if (icon) {
      const image = $("<img>", { alt: "", width: 24, height: 24, loading: selected ? "eager" : "lazy" });
      image.one("error", () => image.remove());
      image.attr("src", CCWEditorCatalog.iconUrl(icon));
      marker.append(image);
    }
    const text = selected ? code : option.text;
    return $("<span>", { class: "ccw-asset", title: asset?.label || option.text })
      .append(marker, $("<span>").text(text));
  }

  function labelPicker(select) {
    const labelId = "ccw-" + select.id + "-label";
    const input = $(select).next(".select2").find(".select2-selection");
    input.attr("aria-labelledby", labelId + " select2-" + select.id + "-container");
    if (select !== gradient) input.attr("aria-describedby", "ccw-asset-help");
    $(select).on("select2:open", () => {
      // Select2 4.0.13 carries Escape into the next paste if no new keydown occurs.
      const dropdown = $(select).data("select2").dropdown;
      if (dropdown) dropdown._keyUpPrevented = false;
      const search = root.querySelector(".select2-dropdown .select2-search__field");
      if (!search) return;
      search.setAttribute("aria-labelledby", labelId);
      if (select !== gradient) search.placeholder = messages.search;
    });
  }

  function initAssetPicker(select) {
    $(select).select2({
      ...pickerOptions,
      templateResult: option => assetLabel(option, false),
      templateSelection: option => assetLabel(option, true),
      language: {
        errorLoading: CCWEditorCatalog.errorMessage,
        noResults: () => messages.empty,
        searching: () => messages.searching,
        loadingMore: () => messages.more,
      },
      ajax: {
        // Select2 calls this transport on open, typing and paging. The list stays local.
        transport({ data }, success, failure) {
          let cancelled = false;
          CCWEditorCatalog.search(data.term, data.page).then(
            ({ rows, more }) => {
              if (cancelled) return;
              success({
                results: rows.map(row => ({ id: row.code, text: row.label })),
                pagination: { more },
              });
            },
            () => { if (!cancelled) failure(); }
          );
          return { abort() { cancelled = true; } };
        },
      },
    });
    labelPicker(select);
  }

  function gradientLabel(option) {
    const colors = gradients.get(option.id);
    if (!colors) return option.text;
    const swatch = $("<span>", { class: "ccw-gradient", "aria-hidden": "true" })
      .css("background", "linear-gradient(120deg," + colors.join(",") + ")");
    return $("<span>", { class: "ccw-asset" }).append(swatch, $("<span>").text(option.text));
  }

  function setGradient(name) {
    const colors = gradients.get(name);
    $(gradient).val(colors ? name : "").trigger("change.select2");
    degrees.disabled = !colors;
    if (colors) {
      theme.value = "auto";
      color.value = colors[0];
      swatch.value = colors[0];
    }
  }

  function setColor(value) {
    setGradient("");
    color.value = value;
    if (value) theme.value = "auto";
    if (!value || hexColor.test(value)) swatch.value = value ? fullHex(value) : "#ffffff";
  }

  function markInvalid(input, errorId, invalid) {
    field(errorId).hidden = !invalid;
    input.setAttribute("aria-invalid", String(invalid));
    return invalid;
  }

  function number(input) {
    return input.value.trim().replace(",", ".").replace(/^([+-]?)\./, (_, sign) => sign + "0.");
  }

  // Keep the draft in the input. Only validated values reach the widget and shortcode.
  function attributes() {
    const amount = number(field("amount"));
    const tax = number(field("tax"));
    const numeric = /^[+-]?\d+(?:\.\d*)?(?:e[+-]?\d{1,3})?$/i;
    const badAmount = markInvalid(field("amount"), "ccw-amount-error",
      !numeric.test(amount) || amount.length > 512 || !Number.isFinite(Number(amount)));
    const badTax = markInvalid(field("tax"), "ccw-tax-error",
      !numeric.test(tax) || !Number.isFinite(Number(tax)) || Number(tax) <= -100);
    const badColor = markInvalid(color, "ccw-color-error", !!color.value && !hexColor.test(color.value));
    if (badAmount || badTax || badColor) return null;

    const attrs = {};
    for (const select of assetFields) {
      const code = select.value;
      const asset = CCWEditorCatalog.lookup(code);
      if (!asset && code !== "BTC" && code !== "USD") return null;
      attrs[select.name] = code;
      if (asset?.embedId) attrs[select.name + "-id"] = asset.embedId;
    }
    Object.assign(attrs, { amount, tax, decimal: decimal.value, locale: field("locale").value, theme: theme.value });
    if (color.value) attrs["background-color"] = fullHex(color.value);
    const colors = gradients.get(gradient.value);
    if (colors) attrs.background = "linear-gradient(" + degrees.value + "deg," + colors.join(",") + ")";

    for (const input of form.querySelectorAll(".checkbox-options")) {
      if (input.name === "streaming") {
        if (!input.checked) attrs.streaming = "false";
      } else if (input.checked || input.name === "rounded" || input.name === "border") {
        attrs[input.name] = String(input.checked);
      }
    }
    if (Object.entries(attrs).some(([key,value]) => !allowed.includes(key) || /["'&<>\[\]\r\n]/.test(value))) return null;
    return attrs;
  }

  function render() {
    field("decimal-value").value = decimal.value;
    field("deg-value").value = degrees.value + "°";
    const attrs = attributes();
    button.disabled = !attrs;
    status.textContent = attrs ? "" : messages.invalid;
    if (!attrs) {
      output.value = "";
      html.textContent = "";
      return;
    }
    // Updating only changed attributes avoids restarting the preview on unrelated input.
    for (const key of allowed) {
      if (attrs[key] === undefined) {
        if (widget.hasAttribute(key)) widget.removeAttribute(key);
      } else if (widget.getAttribute(key) !== attrs[key]) {
        widget.setAttribute(key, attrs[key]);
      }
    }
    const args = Object.entries(attrs).map(([name, value]) => name + '="' + value + '"').join(" ");
    output.value = "[crypto-converter-widget " + args + "]";
    html.textContent = "<crypto-converter-widget " + args + "></crypto-converter-widget>\n" +
      '<script async src="' + widgetUrl + '"></script>';
  }

  function swap() {
    const options = assetFields.map(select => select.selectedOptions[0]);
    assetFields.forEach((select, index) => {
      const next = options[1 - index];
      if (![...select.options].some(option => option.value === next.value)) {
        select.add(new Option(next.text, next.value));
      }
      $(select).val(next.value).trigger("change.select2");
    });
    render();
  }

  assetFields.forEach(initAssetPicker);
  $(gradient).select2({ ...pickerOptions, templateResult: gradientLabel, templateSelection: gradientLabel });
  labelPicker(gradient);
  setGradient(gradient.value);
  form.addEventListener("submit", event => event.preventDefault());
  $(form).on("change", "select, input[type=checkbox]", function () {
    if (this === theme) setColor("");
    if (this === gradient) {
      if (gradient.value) setGradient(gradient.value);
      else setColor("");
    }
    render();
  });
  $(form).on("input", "input[type=text], input[type=range], input[type=color]", function () {
    if (this === color || this === swatch) setColor(this.value);
    render();
  });
  field("ccw-swap").addEventListener("click", swap);
  field("ccw-clear-color").addEventListener("click", () => { setColor(""); render(); });
  field("random-color").addEventListener("click", () => {
    setColor("#" + Math.floor(Math.random() * 0x1000000).toString(16).padStart(6, "0"));
    render();
  });
  field("random-gradient").addEventListener("click", () => {
    const choices = Array.from(gradients.keys()).filter(name => name !== gradient.value);
    if (choices.length) setGradient(choices[Math.floor(Math.random() * choices.length)]);
    render();
  });
  button.addEventListener("click", async () => {
    const value = output.value;
    if (!value) return;
    try {
      await navigator.clipboard.writeText(value);
      if (output.value === value) status.textContent = messages.copied;
    } catch {
      if (output.value !== value) return;
      output.focus();
      output.select();
      status.textContent = messages.manual;
    }
  });
  render();
});
