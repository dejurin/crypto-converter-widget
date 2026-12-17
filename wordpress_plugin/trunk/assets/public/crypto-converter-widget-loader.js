// The settings page and Gutenberg preview can use different documents.
(function () {
    'use strict';

    var loader = document.currentScript;
    if (!loader || !loader.src || window.CCWLoadWidget) {
        return;
    }

    var url = new URL(loader.src, document.baseURI);
    var bundle = new URL('3.4.2.min.js', url);
    bundle.search = url.search;

    function loadWidget(doc) {
        if (!doc.defaultView || doc.defaultView.customElements.get('crypto-converter-widget') ||
            doc.getElementById('ccw-preview-script')) {
            return;
        }

        var script = doc.createElement('script');
        script.src = bundle.href;
        script.async = true;
        script.id = 'ccw-preview-script';
        if (loader.nonce) {
            script.nonce = loader.nonce;
        }
        script.onerror = function () {
            script.remove();
        };
        doc.head.appendChild(script);
    }

    window.CCWLoadWidget = loadWidget;

    function loadSettingsPreview() {
        if (document.querySelector('crypto-converter-widget')) {
            loadWidget(document);
        }
    }

    if (document.readyState === 'complete') {
        loadSettingsPreview();
    } else {
        window.addEventListener('load', loadSettingsPreview, { once: true });
    }
}());
