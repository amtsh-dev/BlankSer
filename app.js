(function () {
  'use strict';

  var THEMES = [
    { id: 'chrome', name: 'Chrome-like' },
    { id: 'firefox', name: 'Firefox-like' },
    { id: 'edge', name: 'Edge-like' },
    { id: 'safari', name: 'Safari-like' },
    { id: 'arc', name: 'Arc-like' },
    { id: 'brave', name: 'Brave-like' },
    { id: 'zen', name: 'Zen-like' },
    { id: 'midnight', name: 'Midnight' },
  ];

  var KEY = 'blankser-theme';
  var MANUAL_KEY = 'blankser-theme-manual';
  var root = document.documentElement;
  var cards = Array.prototype.slice.call(document.querySelectorAll('.theme-card'));
  var label = document.getElementById('theme-name');
  var caption = document.querySelector('.mock-caption');
  var systemDark = window.matchMedia('(prefers-color-scheme: dark)');

  function storedTheme() {
    try {
      return window.localStorage.getItem(KEY);
    } catch (_) {
      return null;
    }
  }

  function validTheme(id) {
    return THEMES.some(function (t) { return t.id === id; });
  }

  function autoTheme() {
    return systemDark.matches ? 'midnight' : 'chrome';
  }

  function applyTheme(id, remember) {
    if (!validTheme(id)) id = 'chrome';
    root.setAttribute('data-theme', id);
    var entry = THEMES.filter(function (t) { return t.id === id; })[0];

    cards.forEach(function (card) {
      var active = card.getAttribute('data-theme') === id;
      card.classList.toggle('active', active);
      card.setAttribute('aria-checked', active ? 'true' : 'false');
    });

    if (label) label.textContent = entry.name;
    if (caption) {
      caption.innerHTML = 'Previewing <strong id="theme-name">' + entry.name + '</strong> mode <span class="hint">&middot; press <kbd>T</kbd> to cycle</span>';
    }

    if (remember) {
      try {
        window.localStorage.setItem(KEY, id);
        window.localStorage.setItem(MANUAL_KEY, '1');
      } catch (_) {}
    }
  }

  cards.forEach(function (card) {
    card.addEventListener('click', function () {
      applyTheme(card.getAttribute('data-theme'), true);
    });
  });

  document.addEventListener('keydown', function (event) {
    if (event.key.toLowerCase() !== 't' || event.ctrlKey || event.metaKey || event.altKey) return;
    var tag = (event.target && event.target.tagName || '').toLowerCase();
    if (tag === 'input' || tag === 'textarea' || tag === 'select') return;
    var current = root.getAttribute('data-theme');
    var index = THEMES.map(function (t) { return t.id; }).indexOf(current);
    applyTheme(THEMES[(index + 1) % THEMES.length].id, true);
  });

  // Follow the OS only until the visitor picks a mode explicitly.
  var change = function (event) {
    var manual = false;
    try { manual = window.localStorage.getItem(MANUAL_KEY) === '1'; } catch (_) {}
    if (!manual) applyTheme(event.matches ? 'midnight' : 'chrome', false);
  };
  if (systemDark.addEventListener) systemDark.addEventListener('change', change);
  else if (systemDark.addListener) systemDark.addListener(change);

  // Site config: download buttons + optional repo link.
  var config = window.BS_SITE || {};
  if (config.downloadUrl) {
    Array.prototype.forEach.call(document.querySelectorAll('a[download]:not(#apk-btn)'), function (a) {
      a.setAttribute('href', config.downloadUrl);
    });
  }
  if (config.apkUrl) {
    Array.prototype.forEach.call(document.querySelectorAll('#apk-btn'), function (a) {
      a.setAttribute('href', config.apkUrl);
    });
  }
  var gh = document.getElementById('github-link');
  if (gh) {
    if (config.repo) gh.setAttribute('href', config.repo);
    else gh.parentNode.removeChild(gh);
  }

  // Copy the SHA256 when clicked (Windows installer and APK hashes).
  Array.prototype.forEach.call(document.querySelectorAll('.hash'), function (hash) {
    hash.style.cursor = 'pointer';
    hash.title = 'Click to copy SHA256';
    hash.addEventListener('click', function () {
      var text = hash.textContent.trim();
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () {
          hash.textContent = 'Copied to clipboard!';
          setTimeout(function () { hash.textContent = text; }, 1400);
        });
      }
    });
  });

  applyTheme(storedTheme() || autoTheme(), false);
})();
