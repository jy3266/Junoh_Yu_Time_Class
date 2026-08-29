/* Language + theme switching, persisted per viewer. */
(function () {
  var root = document.documentElement;

  function readStore(key) {
    try { return localStorage.getItem(key); } catch (e) { return null; }
  }
  function writeStore(key, val) {
    try { localStorage.setItem(key, val); } catch (e) { /* private mode */ }
  }

  /* ---- language ---- */
  function applyLang(lang) {
    root.setAttribute('data-lang', lang);
    root.setAttribute('lang', lang === 'ko' ? 'ko' : 'en');
    var btns = document.querySelectorAll('.langset button');
    for (var i = 0; i < btns.length; i++) {
      btns[i].setAttribute('aria-pressed', btns[i].dataset.lang === lang ? 'true' : 'false');
    }
    writeStore('tc-lang', lang);
  }

  /* ---- theme ---- */
  function applyTheme(theme) {
    if (theme === 'light' || theme === 'dark') {
      root.setAttribute('data-theme', theme);
    } else {
      root.removeAttribute('data-theme');
    }
    writeStore('tc-theme', theme);
  }

  function currentTheme() {
    var t = root.getAttribute('data-theme');
    if (t) return t;
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  document.addEventListener('DOMContentLoaded', function () {
    var saved = readStore('tc-lang');
    applyLang(saved === 'ko' || saved === 'en' ? saved : (navigator.language || '').indexOf('ko') === 0 ? 'ko' : 'en');

    var btns = document.querySelectorAll('.langset button');
    for (var i = 0; i < btns.length; i++) {
      btns[i].addEventListener('click', function () { applyLang(this.dataset.lang); });
    }

    var themeBtn = document.querySelector('.themetoggle');
    if (themeBtn) {
      themeBtn.addEventListener('click', function () {
        applyTheme(currentTheme() === 'dark' ? 'light' : 'dark');
      });
    }

    /* mark active nav link */
    var here = location.pathname.split('/').pop() || 'index.html';
    var links = document.querySelectorAll('.mainnav a');
    for (var j = 0; j < links.length; j++) {
      if (links[j].getAttribute('href') === here) links[j].setAttribute('aria-current', 'page');
    }
  });

  /* apply stored prefs before paint to avoid a flash */
  var pre = readStore('tc-lang');
  if (pre === 'ko' || pre === 'en') root.setAttribute('data-lang', pre);
  var preT = readStore('tc-theme');
  if (preT === 'light' || preT === 'dark') root.setAttribute('data-theme', preT);
})();
