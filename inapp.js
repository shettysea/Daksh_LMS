/* Google blocks sign-in inside app browsers (WhatsApp, Instagram, Facebook, LinkedIn and others).
   When the page opens in one, show a box that helps the student move to Chrome or Safari.
   Usage: put <div id="inapp"></div> where the box should go, then load this file. */
(function () {
  var ua = navigator.userAgent || '';
  var android = /Android/i.test(ua), ios = /iPhone|iPad|iPod/i.test(ua);
  var inApp = /FBAN|FBAV|FB_IAB|Instagram|LinkedInApp|Snapchat|Line\/|MicroMessenger|WhatsApp/i.test(ua) || (android && /; wv\)/.test(ua));
  window.DL_INAPP = inApp;
  var box = document.getElementById('inapp');
  if (!inApp || !box) return;

  var url = location.href;
  var css = 'margin:0 0 18px;padding:14px;border:2px solid #f0b84a;border-radius:12px;background:#03032f;text-align:left;font-size:.92rem;line-height:1.45;color:#f1f2ff';
  var btn = 'display:flex;align-items:center;justify-content:center;width:100%;min-height:46px;margin-top:10px;border:3px solid #000;border-radius:10px;background:#f0b84a;color:#04045e;font:inherit;font-weight:800;text-decoration:none;cursor:pointer';
  box.setAttribute('style', css);
  box.setAttribute('role', 'alert');

  var h = document.createElement('strong'); h.textContent = 'Open this page in Chrome or Safari';
  h.style.display = 'block'; h.style.color = '#f0b84a'; h.style.marginBottom = '4px';
  var p = document.createElement('div');
  p.textContent = ios
    ? 'Google sign-in does not work inside this app. Tap the ••• or share button, then choose Open in Safari (or Open in browser).'
    : 'Google sign-in does not work inside this app. Tap the button below, or use the ⋮ menu and choose Open in Chrome (or Open in browser).';
  box.appendChild(h); box.appendChild(p);

  if (android) {
    var a = document.createElement('a');
    a.href = 'intent://' + location.host + location.pathname + location.search + '#Intent;scheme=https;package=com.android.chrome;S.browser_fallback_url=' + encodeURIComponent(url) + ';end';
    a.textContent = 'Open in Chrome'; a.setAttribute('style', btn);
    box.appendChild(a);
  }
  var copy = document.createElement('button'); copy.type = 'button'; copy.textContent = 'Copy link';
  copy.setAttribute('style', btn + ';background:transparent;color:#f1f2ff;border-color:#2a2b8f');
  copy.addEventListener('click', function () {
    function done(ok) { copy.textContent = ok ? 'Link copied. Paste it in Chrome or Safari.' : url; }
    try { navigator.clipboard.writeText(url).then(function () { done(true); }, function () { done(false); }); } catch (e) { done(false); }
  });
  box.appendChild(copy);
})();
