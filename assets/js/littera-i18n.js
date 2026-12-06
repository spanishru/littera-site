/* Littera site-wide language helper.
   Add <script defer src="/assets/js/littera-i18n.js"></script> to every page
   (main page and all service subpages). */
(function () {
  'use strict';

  function getLang() {
    var params = new URLSearchParams(window.location.search);
    var lang = params.get('lang');
    if (!lang) {
      try { lang = localStorage.getItem('littera_lang'); } catch (e) {}
    }
    return lang || 'ru';
  }

  var lang = getLang();
  document.documentElement.setAttribute('lang', lang);

  try {
    if (lang) localStorage.setItem('littera_lang', lang);
  } catch (e) {}

  // Carry the selected language across every same-site navigation link.
  function updateInternalLinks(root) {
    (root || document).querySelectorAll('a[href]').forEach(function (a) {
      var href = a.getAttribute('href');
      if (!href || href.charAt(0) === '#' ||
          /^(mailto:|tel:|javascript:|https?:|data:|viber:|weixin:)/i.test(href)) return;
      try {
        var target = new URL(href, window.location.origin);
        if (target.origin !== window.location.origin) return;
        if (lang === 'ru') target.searchParams.delete('lang');
        else target.searchParams.set('lang', lang);
        a.setAttribute('href', target.pathname + target.search + target.hash);
      } catch (e) {}
    });
  }

  // Translate visible text nodes without replacing element contents,
  // so links, icons, emphasis and other nested markup remain intact.
  var cache = Object.create(null);
  var inFlight = Object.create(null);

  function translateTextNode(node) {
    if (!node || !node.nodeValue || node.__litteraTranslated) return;
    var original = node.nodeValue;
    var trimmed = original.trim();
    if (trimmed.length < 2) return;

    var parent = node.parentElement;
    if (!parent || /^(SCRIPT|STYLE|NOSCRIPT|IFRAME|SVG|TEMPLATE)$/i.test(parent.tagName)) return;
    if (parent.closest('[data-no-translate], script, style, noscript, iframe, svg, template')) return;

    var protectedText = trimmed.replace(/Литтера/g, 'LITTERA_BRAND')
      .replace(/₽/g, 'RUB_SYMBOL');
    var key = lang + '|' + protectedText;

    function apply(translated) {
      if (!translated || !node.parentNode) return;
      var leading = original.match(/^\s*/)[0];
      var trailing = original.match(/\s*$/)[0];
      node.nodeValue = leading + translated + trailing;
      node.__litteraTranslated = true;
    }

    if (cache[key]) { apply(cache[key]); return; }
    if (inFlight[key]) {
      inFlight[key].then(apply);
      return;
    }

    var endpoint = 'https://translate.googleapis.com/translate_a/single?client=gtx&sl=ru&tl=' +
      encodeURIComponent(lang) + '&dt=t&q=' + encodeURIComponent(protectedText);

    inFlight[key] = fetch(endpoint)
      .then(function (response) {
        if (!response.ok) throw new Error('Translation service unavailable');
        return response.json();
      })
      .then(function (data) {
        var result = data && data[0]
          ? data[0].map(function (part) { return part && part[0] ? part[0] : ''; }).join('')
          : '';
        result = result.replace(/LITTERA_BRAND/g, lang === 'en' ? 'Littera' : 'Литтера')
          .replace(/RUB_SYMBOL/g, '₽');
        cache[key] = result;
        return result;
      })
      .catch(function () { return ''; })
      .finally(function () { delete inFlight[key]; });

    inFlight[key].then(apply);
  }

  function translateAttributes(root) {
    (root || document).querySelectorAll('[placeholder], [aria-label], [title]').forEach(function (el) {
      ['placeholder', 'aria-label', 'title'].forEach(function (attr) {
        var original = el.getAttribute(attr);
        if (!original || original.length < 2 || el.getAttribute('data-littera-' + attr)) return;
        el.setAttribute('data-littera-' + attr, 'pending');
        var protectedText = original.replace(/Литтера/g, 'LITTERA_BRAND')
          .replace(/₽/g, 'RUB_SYMBOL');
        var endpoint = 'https://translate.googleapis.com/translate_a/single?client=gtx&sl=ru&tl=' +
          encodeURIComponent(lang) + '&dt=t&q=' + encodeURIComponent(protectedText);
        fetch(endpoint).then(function (r) { return r.json(); }).then(function (data) {
          var translated = data && data[0]
            ? data[0].map(function (part) { return part && part[0] ? part[0] : ''; }).join('')
            : '';
          if (translated) {
            translated = translated.replace(/LITTERA_BRAND/g, lang === 'en' ? 'Littera' : 'Литтера')
              .replace(/RUB_SYMBOL/g, '₽');
            el.setAttribute(attr, translated);
          }
          el.setAttribute('data-littera-' + attr, 'done');
        }).catch(function () { el.removeAttribute('data-littera-' + attr); });
      });
    });
  }

  function translateRoot(root) {
    if (lang === 'ru') return;
    var walker = document.createTreeWalker(root || document.body, NodeFilter.SHOW_TEXT);
    var nodes = [];
    var node;
    while ((node = walker.nextNode())) nodes.push(node);
    nodes.forEach(translateTextNode);
    translateAttributes(root || document);
    updateInternalLinks(root || document);
  }

  function init() {
    var langField = document.querySelector('[data-i18n-lang]');
    if (langField) langField.value = lang;
    updateInternalLinks(document);
    translateRoot(document.body);

    // Also translate dynamically inserted content, e.g. widgets and popup text.
    if (lang !== 'ru' && window.MutationObserver) {
      var observer = new MutationObserver(function (records) {
        records.forEach(function (record) {
          record.addedNodes.forEach(function (added) {
            if (added.nodeType === Node.TEXT_NODE) translateTextNode(added);
            else if (added.nodeType === Node.ELEMENT_NODE) translateRoot(added);
          });
        });
      });
      observer.observe(document.body, { childList: true, subtree: true });
    }
  }

  // The main page language selector saves the choice and reloads the same page.
  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('.littera-lang-dropdown a[data-lang]').forEach(function (link) {
      link.addEventListener('click', function (event) {
        event.preventDefault();
        var chosen = this.getAttribute('data-lang') || 'ru';
        try { localStorage.setItem('littera_lang', chosen); } catch (e) {}
        var next = new URL(window.location.href);
        if (chosen === 'ru') next.searchParams.delete('lang');
        else next.searchParams.set('lang', chosen);
        window.location.href = next.toString();
      });
    });
    init();
  });
})();
