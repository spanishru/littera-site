
/* Littera i18n engine — offline, no external translation API, no page reload.
   Add this file to every page:
   <script defer src="/assets/js/littera-i18n.js"></script>
   Translation strings are stored in the local dictionary below.
*/
(function () {
  'use strict';

  var LANGS = [
    'ru', 'en', 'de', 'fr', 'es', 'it', 'pt', 'nl', 'pl', 'cs',
    'ro', 'hu', 'bg', 'el', 'tr', 'zh', 'ja', 'ko', 'ar', 'hr'
  ];

  var STORAGE_KEY = 'littera_lang';
  var PARAM_KEY = 'lang';

  /* Локальный словарь переводов.
     Недостающие записи пока остаются на русском.
     Внешние переводчики и API не используются. */

  var DICT = {
    en: {
      'hero.title': 'Translation Bureau Littera',
      'hero.subtitle': 'Translations to and from languages around the world',
      'hero.text': 'For over 23 years, we have provided high-quality translations to and from languages around the world, including notarized translations.',

      'cta.writeMax': 'Contact us on MAX',
      'cta.leaveRequest': 'Submit a request',

      'nav.about': 'About us',
      'nav.advantages': 'Advantages',
      'nav.reviews': 'Reviews',
      'nav.transcription': 'Audio transcription',
      'nav.requisites': 'Company details',
      'nav.contacts': 'Contacts',

      'lang.label': 'Language',

      'about.title': 'About us',
      'about.lead': 'Littera Translation Bureau has been operating in the language services market',
      'about.text': 'Contact us for detailed advice on translation, notarization and document legalization requirements.',

      'adv.title': '3 reasons to choose us',
      'adv.1.title': 'Fast service',
      'adv.1.text': 'Translations within a few hours',
      'adv.2.title': 'Available around the clock',
      'adv.2.text': 'You can contact us at any time',
      'adv.3.title': 'Simple',
      'adv.3.text': 'Send us a photo of your document by email or messenger. That is enough to get started.',

      'services.title': 'Our services',
      'services.detail.title': 'More about Littera translation services',

      'service.passport.title': 'Translation of a passport page with photo into major European languages',
      'service.passport.desc': 'Notarization of a translation: RUB 1,000 in Irkutsk and RUB 1,300 in Moscow.',

      'service.page.title': 'One translation page (1,800 characters including spaces) into major European languages',
      'service.page.desc': 'Notarization of a translation: RUB 1,000 in Irkutsk and RUB 1,300 in Moscow.',

      'service.standard.title': 'Translation of standard documents into major European languages',
      'service.standard.desc': 'Notarization of a translation: RUB 1,000 in Irkutsk and RUB 1,300 in Moscow.',

      'price.700': 'RUB 700',

      'service.link.docs': 'Document translation →',
      'service.link.passport': 'Passport translation →',
      'service.link.certificates': 'Certificate translation →',
      'service.link.notary': 'Notarization →',
      'service.link.transcription': 'Audio and video transcription →',

      'cookies.text': 'We use cookies to improve the website. For details, see our Privacy Policy. By continuing to use this website, you agree to the use of cookies.',
      'cookies.more': 'Learn more',

      'form.title': 'Send us your question',
      'form.name': 'Name',
      'form.phone': 'Phone',
      'form.email': 'Email',
      'form.message': 'Message',
      'form.fileSelect': 'Choose files',
      'form.fileNotSelected': 'No file selected',
      'form.fileLimit': 'Up to 5 files, no more than 10 MB each. Formats: PDF, DOC, DOCX, JPG, JPEG, PNG.',
      'form.submit': 'Send',
      'form.success': 'Your request has been sent successfully!',
      'form.error': 'An error occurred while sending the form.',

      'contacts.title': 'Contacts',
      'contacts.text': 'We are available every day from 09:00 to 23:00 and also respond outside business hours. Contact us!',

      'cta.writeWhatsapp': 'Contact us on WhatsApp',
      'cta.writeTelegram': 'Contact us on Telegram',
      'cta.writeEmail': 'Email us',
      'cta.writeViber': 'Contact us on Viber',
      'cta.writeWechat': 'Contact us on WeChat',

      'privacy.button': 'Privacy Policy',
      'pay.button': 'Pay for services by card on the website',

      'requisites.hideBtn': 'Show company details +',
      'requisites.title': 'Company details',
      'requisites.organization': 'Organization',
      'requisites.account': 'Account',
      'requisites.bankName': 'Bank name',
      'requisites.companyName': 'Littera Translation Bureau',

      'pay.products': 'Items',
      'pay.productName': 'Translation to/from a foreign language',
      'pay.buyer': 'Customer details',
      'pay.pay': 'Pay',

      'privacy.title': 'Privacy Policy of Littera Translation Bureau',
      'privacy.text': 'I consent to the processing of my personal data by Littera Translation Bureau.'
    }
  };

  function validLang(value) {
    return LANGS.indexOf(value) !== -1 ? value : 'ru';
  }

  function readLang() {
    var fromUrl = new URLSearchParams(window.location.search).get(PARAM_KEY);

    if (fromUrl) {
      return validLang(fromUrl);
    }

    try {
      var stored = localStorage.getItem(STORAGE_KEY);

      if (stored) {
        return validLang(stored);
      }
    } catch (e) {}

    return 'ru';
  }

  var currentLang = readLang();

  var originalText = new WeakMap();
  var originalAttrs = new WeakMap();

  function brandSafe(value) {
    return String(value || '')
      .replace(/Бюро\s+переводов\s+Литтера/gi, 'Littera Translation Bureau')
      .replace(/Литтера/gi, 'Littera');
  }

  function getValue(key) {
    if (currentLang === 'ru') {
      return null;
    }

    return DICT[currentLang] && DICT[currentLang][key] || null;
  }

  function saveOriginalText(el) {
    if (!originalText.has(el)) {
      originalText.set(el, el.textContent);
    }
  }

  function applyKeyedText(root) {
    var nodes = root.querySelectorAll
      ? root.querySelectorAll('[data-i18n]')
      : [];

    nodes.forEach(function (el) {
      var key = el.getAttribute('data-i18n');

      saveOriginalText(el);

      var translated = getValue(key);

      if (currentLang === 'ru') {
        el.textContent = originalText.get(el);
      } else if (translated) {
        el.textContent = translated;
      } else {
        el.textContent = brandSafe(originalText.get(el));
      }
    });
  }

  function applyAttributes(root) {
    var attrs = [
      'placeholder',
      'aria-label',
      'title',
      'alt'
    ];

    var nodes = root.querySelectorAll
      ? root.querySelectorAll(
          '[data-i18n-placeholder], ' +
          '[data-i18n-title], ' +
          '[data-i18n-aria-label], ' +
          '[data-i18n-alt]'
        )
      : [];

    nodes.forEach(function (el) {
      attrs.forEach(function (attr) {
        var key = el.getAttribute('data-i18n-' + attr);

        if (!key) {
          return;
        }

        var store = originalAttrs.get(el) || {};

        if (!(attr in store)) {
          store[attr] = el.getAttribute(attr) || '';
        }

        originalAttrs.set(el, store);

        var translated = getValue(key);

        if (currentLang === 'ru') {
          el.setAttribute(attr, store[attr]);
        } else if (translated) {
          el.setAttribute(attr, translated);
        }
      });
    });
  }

  function carryLanguage(root) {
    (root || document).querySelectorAll('a[href]').forEach(function (a) {
      var href = a.getAttribute('href');

      if (
        !href ||
        href.charAt(0) === '#' ||
        /^(mailto:|tel:|javascript:|https?:|data:|viber:|weixin:)/i.test(href)
      ) {
        return;
      }

      try {
        var u = new URL(href, window.location.href);

        if (u.origin !== window.location.origin) {
          return;
        }

        if (currentLang === 'ru') {
          u.searchParams.delete(PARAM_KEY);
        } else {
          u.searchParams.set(PARAM_KEY, currentLang);
        }

        a.setAttribute(
          'href',
          u.pathname + u.search + u.hash
        );
      } catch (e) {}
    });
  }

  function render(root) {
    var scope = root || document;

    applyKeyedText(scope);
    applyAttributes(scope);
    carryLanguage(scope);

    document.documentElement.setAttribute('lang', currentLang);

    var field = document.querySelector('[data-i18n-lang]');

    if (field) {
      field.value = currentLang;
    }

    document.querySelectorAll(
      '.littera-lang-dropdown a[data-lang]'
    ).forEach(function (a) {
      a.setAttribute(
        'aria-current',
        a.getAttribute('data-lang') === currentLang
          ? 'true'
          : 'false'
      );
    });
  }

  function chooseLanguage(next) {
    currentLang = validLang(next);

    try {
      localStorage.setItem(STORAGE_KEY, currentLang);
    } catch (e) {}

    var url = new URL(window.location.href);

    if (currentLang === 'ru') {
      url.searchParams.delete(PARAM_KEY);
    } else {
      url.searchParams.set(PARAM_KEY, currentLang);
    }

    window.history.replaceState(
      {},
      '',
      url.pathname + url.search + url.hash
    );

    render(document);

    document.dispatchEvent(
      new CustomEvent('littera:languagechange', {
        detail: {
          lang: currentLang
        }
      })
    );
  }

  function init() {
    render(document);

    document.addEventListener('click', function (event) {
      var link = event.target.closest(
        '.littera-lang-dropdown a[data-lang]'
      );

      if (!link) {
        return;
      }

      event.preventDefault();

      chooseLanguage(
        link.getAttribute('data-lang')
      );
    });

    if (window.MutationObserver && document.body) {
      var observer = new MutationObserver(function (records) {
        records.forEach(function (record) {
          record.addedNodes.forEach(function (node) {
            if (node.nodeType === 1) {
              render(node);
            }
          });
        });
      });

      observer.observe(document.body, {
        childList: true,
        subtree: true
      });
    }
  }

  window.LitteraI18n = {
    getLanguage: function () {
      return currentLang;
    },

    setLanguage: chooseLanguage,

    refresh: function () {
      render(document);
    },

    languages: LANGS.slice()
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
