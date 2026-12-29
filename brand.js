// Daksh Learning brand assets (Brand guidelines, December 2026). Files live in /brand and are public.
// logo: the symbol, for small spaces. full: symbol and wordmark, colour version for white backgrounds.
// fullWhite and symbolWhite: for navy or blue backgrounds. Never retype the wordmark in a font.
window.BRAND = {
  name: 'Daksh Learning',
  logo: '/brand/symbol.svg',
  symbolWhite: '/brand/symbol-white.svg',
  full: '/brand/logo.svg',
  fullWhite: '/brand/logo-white.svg',
  title: '/brand/title.svg'
};
(function () {
  // Pages that do not list a favicon get the symbol.
  if (document.querySelector('link[rel~="icon"]')) return;
  var l = document.createElement('link'); l.rel = 'icon'; l.type = 'image/svg+xml'; l.href = '/brand/symbol.svg'; document.head.appendChild(l);
})();
