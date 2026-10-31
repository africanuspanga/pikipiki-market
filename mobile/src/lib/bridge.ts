// Runs only on our HTTPS storefront. No credentials are sent over this bridge.
export const storefrontBridge = `
(function () {
  if (window.__pikiNative) return true;
  window.__pikiNative = true;
  function send(message) { window.ReactNativeWebView.postMessage(JSON.stringify(message)); }
  function locationChanged() { send({ type: 'location', url: location.href }); }
  var style = document.createElement('style');
  style.textContent = 'nav[aria-label="Main"],nav[aria-label="Urambazaji mkuu"]{display:none!important} a.fixed:has(img[src="/whatsapp.png"]){bottom:16px!important} footer{padding-bottom:0!important}';
  (document.head || document.documentElement).appendChild(style);
  ['pushState', 'replaceState'].forEach(function (key) {
    var original = history[key];
    history[key] = function () { var result = original.apply(this, arguments); locationChanged(); return result; };
  });
  window.addEventListener('popstate', locationChanged);
  window.addEventListener('hashchange', locationChanged);
  function download(anchor) {
    var url = anchor.href;
    if (url.indexOf('blob:') !== 0 || !anchor.download) return false;
    fetch(url).then(function (response) { return response.blob(); }).then(function (blob) {
      if (blob.size > 10 * 1024 * 1024) throw new Error('Export is too large');
      var reader = new FileReader();
      reader.onload = function () { send({ type: 'download', name: anchor.download, mime: blob.type, base64: reader.result.split(',')[1] }); };
      reader.readAsDataURL(blob);
    }).catch(function () { send({ type: 'downloadError' }); });
    return true;
  }
  var originalClick = HTMLAnchorElement.prototype.click;
  HTMLAnchorElement.prototype.click = function () {
    if (download(this)) return;
    return originalClick.apply(this, arguments);
  };
  document.addEventListener('click', function (event) {
    var anchor = event.target.closest && event.target.closest('a');
    if (!anchor) return;
    if (download(anchor)) { event.preventDefault(); return; }
    try {
      if (new URL(anchor.href).origin !== location.origin) {
        event.preventDefault(); send({ type: 'external', url: anchor.href });
      }
    } catch (_) {}
  }, true);
  locationChanged();
  return true;
})(); true;
`;
