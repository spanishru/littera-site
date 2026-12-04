/* assets/js/littera-i18n.js
 * Единый модуль локализации Бюро переводов «Литтера».
 * 20 языков, подключается на всех 7 страницах.
 * Стратегия: сначала data-i18n ключи, затем fallback по нормализованному тексту.
 */
(function () {
  'use strict';

  var SUPPORTED = ['ru','en','de','fr','es','it','pt','nl','pl','cs','ro','hu','bg','el','tr','zh','ja','ko','ar','hr'];
  var DEFAULT_LANG = 'ru';
  var STORAGE_KEY = 'littera_lang';
  var PARAM = 'lang';

  /* ---------- Утилиты ---------- */
  function norm(s) {
    return (s || '').replace(/\s+/g, ' ').trim().toLowerCase();
  }

  function getLangFromUrl() {
    try {
      var p = new URLSearchParams(window.location.search).get(PARAM);
      return p && SUPPORTED.indexOf(p) !== -1 ? p : null;
    } catch (e) { return null; }
  }

  function getLangFromStorage() {
    try { return localStorage.getItem(STORAGE_KEY); } catch (e) { return null; }
  }

  function saveLang(lang) {
    try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) {}
  }

  function detectLang() {
    var urlLang = getLangFromUrl();
    if (urlLang) return urlLang;
    var stored = getLangFromStorage();
    if (stored && SUPPORTED.indexOf(stored) !== -1) return stored;
    var nav = (navigator.language || '').slice(0, 2).toLowerCase();
    return SUPPORTED.indexOf(nav) !== -1 ? nav : DEFAULT_LANG;
  }

  function applyLangToLinks(lang) {
    if (lang === DEFAULT_LANG) return;
    var links = document.querySelectorAll('a[href]');
    for (var i = 0; i < links.length; i++) {
      var a = links[i];
      var href = a.getAttribute('href');
      if (!href || href.charAt(0) === '#' || /^(mailto:|tel:|javascript:|https?:\/\/)/i.test(href)) continue;
      try {
        var u = new URL(href, window.location.origin);
        if (u.origin !== window.location.origin) continue;
        u.searchParams.set(PARAM, lang);
        a.setAttribute('href', u.pathname + '?' + u.searchParams.toString() + (u.hash || ''));
      } catch (e) { /* ignore */ }
    }
  }

  /* ---------- Словарь ----------
   * В реальном проекте вынесите в отдельные файлы lang/ru.json и т.д.
   * Здесь — минимальный скелет: ключи + тексты RU/EN, остальные языки
   * добавляются по аналогии. Fallback: en -> ru.
   */
  var DICT = {
    ru: {
      'nav.about': 'О компании',
      'nav.advantages': 'Преимущества',
      'nav.reviews': 'Отзывы',
      'nav.transcription': 'Расшифровка аудио- и видеоматериалов',
      'nav.requisites': 'Реквизиты',
      'nav.contacts': 'Контакты',
      'cta.leaveRequest': 'Оставить заявку',
      'cta.writeMax': 'Написать нам в MAX',
      'cta.writeWhatsapp': 'Написать нам в WhatsApp',
      'cta.writeTelegram': 'Написать нам в Telegram',
      'cta.writeViber': 'Написать нам в Viber',
      'cta.writeWechat': 'Написать нам в WeChat',
      'cta.writeEmail': 'Отправить письмо нам на почту',
      'hero.title': 'Бюро переводов Литтера. Переводы с/на любые языки мира',
      'hero.subtitle': 'Более 23 лет предлагаем услуги качественных переводов с/на языки всех народов мира с возможностью нотариального заверения',
      'about.title': 'О компании',
      'about.lead': 'Бюро переводов Литтера работает на рынке языковых услуг более 23 лет',
      'about.text': 'Напишите нам и мы подробно проконсультируем вас не только по переводу, но и по требованиям заверения и легализации ваших документов',
      'adv.title': '3 причины выбрать нас',
      'adv.1.title': 'Оперативно',
      'adv.1.text': 'Переводы в течение нескольких часов',
      'adv.2.title': 'Ответим даже во сне',
      'adv.2.text': 'Вы можете связаться с нами в любое время',
      'adv.3.title': 'Просто',
      'adv.3.text': 'Отправьте нам фото документа на почту или в любой из мессенджеров, этого достаточно для перевода',
      'services.title': 'Список услуг',
      'services.detail.title': 'Подробнее об услугах бюро переводов',
      'services.detail.text': 'Условия, состав услуги и ориентиры по стоимости — на отдельных страницах.',
      'form.title': 'Задайте свой вопрос здесь',
      'form.attach': 'Прикрепить документы или фотографии (до 5 файлов)',
      'form.name': 'Имя',
      'form.phone': 'Телефон',
      'form.submit': 'Отправить',
      'form.success': 'Заявка успешно отправлена! Мы свяжемся с вами.',
      'form.error': 'Не удалось отправить заявку. Проверьте данные и попробуйте ещё раз.',
      'contacts.title': 'Контакты',
      'contacts.hours': 'Работаем для вас с 09:00 до 23:00 каждый день, но отвечаем и в нерабочее время. Пишите!',
      'privacy.title': 'Политика конфиденциальности Бюро переводов Литтера',
      'privacy.button': 'Политика конфиденциальности',
      'pay.button': 'Оплатить услуги картой прямо на сайте',
      'cookies.text': 'Мы используем cookies для улучшения работы сайта. Подробнее — в Политике. Продолжая пользоваться сайтом, вы даёте согласие на использование файлов cookies.',
      'cookies.more': 'Подробнее'
    },
    en: {
      'nav.about': 'About us',
      'nav.advantages': 'Advantages',
      'nav.reviews': 'Reviews',
      'nav.transcription': 'Audio and video transcription',
      'nav.requisites': 'Company details',
      'nav.contacts': 'Contacts',
      'cta.leaveRequest': 'Send a request',
      'cta.writeMax': 'Write to us on MAX',
      'cta.writeWhatsapp': 'Write to us on WhatsApp',
      'cta.writeTelegram': 'Write to us on Telegram',
      'cta.writeViber': 'Write to us on Viber',
      'cta.writeWechat': 'Write to us on WeChat',
      'cta.writeEmail': 'Send us an email',
      'hero.title': 'Littera Translation Bureau. Translation from/to any language',
      'hero.subtitle': 'For over 23 years we have been providing high-quality translation from/to languages of all nations with notarization available',
      'about.title': 'About us',
      'about.lead': 'Littera Translation Bureau has been on the language services market for over 23 years',
      'about.text': 'Write to us and we will advise you in detail not only on translation, but also on the requirements for certification and legalization of your documents',
      'adv.title': '3 reasons to choose us',
      'adv.1.title': 'Fast',
      'adv.1.text': 'Translations within a few hours',
      'adv.2.title': 'We answer even in our sleep',
      'adv.2.text': 'You can contact us at any time',
      'adv.3.title': 'Simple',
      'adv.3.text': 'Send us a photo of the document by email or any messenger — that is enough for translation',
      'services.title': 'Services',
      'services.detail.title': 'More about translation bureau services',
      'services.detail.text': 'Terms, scope of service and price guidelines — on separate pages.',
      'form.title': 'Ask your question here',
      'form.attach': 'Attach documents or photos (up to 5 files)',
      'form.name': 'Name',
      'form.phone': 'Phone',
      'form.submit': 'Send',
      'form.success': 'Your request has been sent successfully! We will contact you.',
      'form.error': 'Failed to send the request. Please check the data and try again.',
      'contacts.title': 'Contacts',
      'contacts.hours': 'We work for you from 09:00 to 23:00 every day, but we also answer outside working hours. Write to us!',
      'privacy.title': 'Littera Translation Bureau Privacy Policy',
      'privacy.button': 'Privacy Policy',
      'pay.button': 'Pay for services by card on the website',
      'cookies.text': 'We use cookies to improve the website. Learn more in the Policy. By continuing to use the site, you consent to the use of cookies.',
      'cookies.more': 'Learn more'
    }
    /* ... de, fr, es, it, pt, nl, pl, cs, ro, hu, bg, el, tr, zh, ja, ko, ar, hr
       добавляются по той же схеме. Для 10 проблемных языков (pt, nl, ro,
       hu, el, sv, da, no, fi, hr) словарь должен быть заполнен ПОЛНОСТЬЮ,
       иначе останется английский fallback. */
  };

  /* Fallback-цепочка: точный язык -> en -> ru */
  function t(key, lang) {
    var chain = [lang, 'en', 'ru'];
    for (var i = 0; i < chain.length; i++) {
      var l = chain[i];
      if (DICT[l] && DICT[l][key] != null) return DICT[l][key];
    }
    return null;
  }

  /* ---------- Применение перевода к DOM ---------- */
  function translateNode(root, lang) {
    // 1) По data-i18n
    var keyed = root.querySelectorAll('[data-i18n]');
    for (var i = 0; i < keyed.length; i++) {
      var el = keyed[i];
      var key = el.getAttribute('data-i18n');
      var val = t(key, lang);
      if (val != null) {
        if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') el.placeholder = val;
        else el.textContent = val;
      }
    }
    // 2) По нормализованному тексту (поиск по русскому/английскому оригиналу)
    var originals = collectOriginalTexts();
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null, false);
    var nodes = [];
    var n;
    while ((n = walker.nextNode())) {
      if (n.parentElement && /^(SCRIPT|STYLE|NOSCRIPT)$/.test(n.parentElement.tagName)) continue;
      var key2 = norm(n.nodeValue);
      if (originals[key2]) {
        var newVal = t(originals[key2], lang);
        if (newVal != null) n.nodeValue = newVal;
      }
    }
  }

  /* Кэш «оригинальный текст -> ключ». Собирается один раз при загрузке
     на русской версии (или на любой, если ru-словарь полный). */
  var _originals = null;
  function collectOriginalTexts() {
    if (_originals) return _originals;
    _originals = {};
    var ru = DICT.ru || {};
    for (var k in ru) if (Object.prototype.hasOwnProperty.call(ru, k)) {
      _originals[norm(ru[k])] = k;
    }
    var en = DICT.en || {};
    for (var k2 in en) if (Object.prototype.hasOwnProperty.call(en, k2)) {
      _originals[norm(en[k2])] = k2;
    }
    return _originals;
  }

  /* ---------- Публичный API ---------- */
  function setLang(lang) {
    if (SUPPORTED.indexOf(lang) === -1) lang = DEFAULT_LANG;
    saveLang(lang);
    try {
      var u = new URL(window.location.href);
      if (lang === DEFAULT_LANG) u.searchParams.delete(PARAM);
      else u.searchParams.set(PARAM, lang);
      window.history.replaceState({}, '', u.toString());
    } catch (e) {}
    document.documentElement.setAttribute('lang', lang);
    translateNode(document.body, lang);
    applyLangToLinks(lang);
    document.dispatchEvent(new CustomEvent('littera:langchange', { detail: { lang: lang } }));
  }

  function init() {
    var lang = detectLang();
    document.documentElement.setAttribute('lang', lang);
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', function () { setLang(lang); });
    } else {
      setLang(lang);
    }
  }

  window.LitteraI18n = {
    supported: SUPPORTED.slice(),
    getLang: detectLang,
    setLang: setLang,
    t: t,
    init: init
  };

  init();
})();