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

    /* mark active nav link — and the group tab it sits under */
    var here = location.pathname.split('/').pop() || 'index.html';
    var links = document.querySelectorAll('.mainnav a');
    for (var j = 0; j < links.length; j++) {
      if (links[j].getAttribute('href') !== here) continue;
      links[j].setAttribute('aria-current', 'page');
      var group = links[j].closest ? links[j].closest('.navgroup') : null;
      if (group) group.classList.add('is-current');
    }

    initNavGroups();
    initLightbox();
  });

  /* ---- nav groups ----
     The two course tabs are buttons with a submenu. CSS already opens the
     submenu on hover and focus-within; this handles tap and click, where
     neither fires — and closes the menu again on Escape or an outside click. */
  function initNavGroups() {
    var btns = [].slice.call(document.querySelectorAll('.navgroup-btn'));
    if (!btns.length) return;

    function closeAll(except) {
      for (var i = 0; i < btns.length; i++) {
        if (btns[i] !== except) btns[i].setAttribute('aria-expanded', 'false');
      }
    }

    for (var i = 0; i < btns.length; i++) {
      btns[i].addEventListener('click', function (e) {
        e.stopPropagation();
        var open = this.getAttribute('aria-expanded') === 'true';
        closeAll(this);
        this.setAttribute('aria-expanded', open ? 'false' : 'true');
      });
    }

    document.addEventListener('click', function () { closeAll(null); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' || e.key === 'Esc') closeAll(null);
    });
  }

  /* ---- gallery lightbox ----
     Thumbnails are cropped by .gallery-grid img; clicking one shows the whole
     image over the page. The figcaption is cloned in so the EN/KO pairing —
     and the data-lang rules that hide one of them — still apply. */
  function initLightbox() {
    var thumbs = [].slice.call(document.querySelectorAll('.gallery-grid img'));
    if (!thumbs.length) return;

    var box = null, boxImg, boxCap, idx = 0, lastFocus = null;

    function build() {
      box = document.createElement('div');
      box.className = 'lightbox';
      box.hidden = true;
      box.setAttribute('role', 'dialog');
      box.setAttribute('aria-modal', 'true');
      box.innerHTML =
        '<button type="button" class="lb-btn lb-close" aria-label="Close">×</button>' +
        (thumbs.length > 1
          ? '<button type="button" class="lb-btn lb-prev" aria-label="Previous">‹</button>' +
            '<button type="button" class="lb-btn lb-next" aria-label="Next">›</button>'
          : '') +
        '<figure><img alt=""><figcaption></figcaption></figure>';
      boxImg = box.querySelector('img');
      boxCap = box.querySelector('figcaption');
      box.querySelector('.lb-close').addEventListener('click', close);
      var prev = box.querySelector('.lb-prev');
      var next = box.querySelector('.lb-next');
      if (prev) prev.addEventListener('click', function () { show(idx - 1); });
      if (next) next.addEventListener('click', function () { show(idx + 1); });
      /* clicking the backdrop (but not the image or caption) closes */
      box.addEventListener('click', function (e) {
        if (e.target === box || e.target.tagName === 'FIGURE') close();
      });
      document.body.appendChild(box);
    }

    function show(i) {
      idx = (i + thumbs.length) % thumbs.length;
      var thumb = thumbs[idx];
      boxImg.src = thumb.currentSrc || thumb.src;
      boxImg.alt = thumb.alt || '';
      var fig = thumb.parentNode;
      var cap = fig && fig.querySelector ? fig.querySelector('figcaption') : null;
      boxCap.innerHTML = cap ? cap.innerHTML : '';
    }

    function open(i) {
      if (!box) build();
      lastFocus = document.activeElement;
      show(i);
      box.hidden = false;
      document.body.classList.add('lb-open');
      box.querySelector('.lb-close').focus();
    }

    function close() {
      if (!box || box.hidden) return;
      box.hidden = true;
      boxImg.removeAttribute('src');
      document.body.classList.remove('lb-open');
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    }

    for (var i = 0; i < thumbs.length; i++) {
      (function (n) {
        var img = thumbs[n];
        img.setAttribute('role', 'button');
        img.setAttribute('tabindex', '0');
        img.addEventListener('click', function () { open(n); });
        img.addEventListener('keydown', function (e) {
          if (e.key === 'Enter' || e.key === ' ' || e.key === 'Spacebar') {
            e.preventDefault();
            open(n);
          }
        });
      })(i);
    }

    document.addEventListener('keydown', function (e) {
      if (!box || box.hidden) return;
      if (e.key === 'Escape' || e.key === 'Esc') close();
      else if (e.key === 'ArrowLeft') show(idx - 1);
      else if (e.key === 'ArrowRight') show(idx + 1);
    });
  }

  /* apply stored prefs before paint to avoid a flash */
  var pre = readStore('tc-lang');
  if (pre === 'ko' || pre === 'en') root.setAttribute('data-lang', pre);
  var preT = readStore('tc-theme');
  if (preT === 'light' || preT === 'dark') root.setAttribute('data-theme', preT);
})();
