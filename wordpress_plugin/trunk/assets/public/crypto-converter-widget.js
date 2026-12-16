// Cached WordPress pages before 3.4 still refer to this unversioned filename.
(function () {
    'use strict';
    var script = document.currentScript;
    if (!script || !script.src || customElements.get('crypto-converter-widget')) return;
    var url = new URL('3.4.0.min.js', script.src);
    if (Array.from(document.scripts).some(function (s) {
        return s.src && s.src.split(/[?#]/, 1)[0] === url.href;
    })) return;
    var bundle = document.createElement('script');
    bundle.src = url.href;
    if (script.nonce) bundle.nonce = script.nonce;
    document.head.appendChild(bundle);
}());
