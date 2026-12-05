/* assets/js/littera-i18n.js */
(function () {
  'use strict';
  var SUPPORTED = ['ru','en','de','fr','es','it','pt','nl','pl','cs','ro','hu','bg','el','tr','zh','ja','ko','ar','hr'];
  var DEFAULT_LANG = 'ru';
  var PARAM = 'lang';

  function getLangFromUrl() {
    try {
      var p = new URLSearchParams(window.location.search).get(PARAM);
      return p && SUPPORTED.indexOf(p) !== -1 ? p : null;
    } catch (e) { return null; }
  }

  var DICT = {
    ru: {
      'lang.label': 'Язык',
      'nav.main': 'Главная', 'nav.catalog': 'Каталог',
      'nav.about': 'О компании', 'nav.advantages': 'Преимущества', 'nav.reviews': 'Отзывы', 'nav.requisites': 'Реквизиты', 'nav.contacts': 'Контакты',
      'cta.leaveRequest': 'Оставить заявку', 'cta.writeMax': 'Написать нам в MAX', 'cta.writeWhatsapp': 'Написать нам в WhatsApp', 'cta.writeTelegram': 'Написать нам в Telegram', 'cta.writeViber': 'Написать нам в Viber', 'cta.writeWechat': 'Написать нам в WeChat', 'cta.writeEmail': 'Отправить письмо нам на почту',
      'hero.title': 'Бюро переводов Литтера', 'hero.subtitle': 'Переводы с/на любые языки мира',
      'hero.text': 'Более 23 лет предлагаем услуги качественных переводов с/на языки всех народов мира с возможностью нотариального заверения',
      'about.title': 'О компании', 'about.lead': 'Бюро переводов Литтера работает на рынке языковых услуг более 23 лет',
      'about.text': 'Напишите нам и мы подробно проконсультируем вас не только по переводу, но и по требованиям заверения и легализации ваших документов',
      'adv.title': '3 причины выбрать нас', 'adv.1.title': 'Оперативно', 'adv.1.text': 'Переводы в течение нескольких часов',
      'adv.2.title': 'Ответим даже во сне', 'adv.2.text': 'Вы можете связаться с нами в любое время',
      'adv.3.title': 'Просто', 'adv.3.text': 'Отправьте нам фото документа на почту или в любой из мессенджеров, этого достаточно для перевода',
      'services.title': 'Список услуг',
      'services.detail.title': 'Подробнее об услугах бюро переводов', 'services.detail.text': 'Условия, состав услуги и ориентиры по стоимости — на отдельных страницах.',
      'service.link.docs': 'Перевод документов →', 'service.link.passport': 'Перевод паспорта →', 'service.link.certificates': 'Перевод свидетельств →', 'service.link.notary': 'Нотариальное заверение →', 'service.link.transcription': 'Расшифровка аудио- и видеоматериалов →',
      'form.title': 'Задайте свой вопрос здесь', 'form.name': 'Имя', 'form.phone': 'Телефон', 'form.email': 'Почта', 'form.message': 'Сообщение', 'form.attach': 'Прикрепить документы (до 5 файлов)', 'form.submit': 'Отправить',
      'form.success': 'Форма успешно отправлена!', 'form.error': 'Во время отправки произошла ошибка.',
      'contacts.title': 'Контакты', 'contacts.text': 'Работаем для вас с 09:00 до 23:00 каждый день, но отвечаем и в нерабочее время. Пишите! (вверху справа на вкладке Контакты, либо внизу страницы, вы можете выбрать нужный мессенджер и написать нам через него прямо с сайта)',
      'requisites.title': 'Реквизиты', 'requisites.companyName': 'Бюро переводов Литтера',
      'requisites.legalAddress': 'Юридический адрес организации', 'requisites.inn': 'ИНН', 'requisites.ogrn': 'ОГРН', 'requisites.kpp': 'КПП', 'requisites.account': 'Расчетный счет', 'requisites.bank': 'Банк', 'requisites.bankAddress': 'Юридический адрес банка', 'requisites.corrAccount': 'Корр.счет банка', 'requisites.bankInn': 'ИНН банка', 'requisites.bik': 'БИК банка',
      'pay.products': 'Товары', 'pay.productName': 'Перевод с/на иностранный язык', 'pay.buyer': 'О покупателе', 'pay.pay': 'Заплатить',
      'privacy.title': 'Политика конфиденциальности Бюро переводов Литтера', 'privacy.button': 'Политика конфиденциальности', 'privacy.text': 'Я даю согласие Бюро переводов Литтера (далее — Компания)...',
      'pay.button': 'Оплатить услуги картой прямо на сайте',
      'cookies.text': 'Мы используем cookies для улучшения работы сайта. Подробнее — в Политике. Продолжая пользоваться сайтом, вы даёте согласие на использование файлов cookies.', 'cookies.more': 'Подробнее',
      'service.passport.title': 'Перевод разворота паспорта с фото на основные европейские языки',
      'service.passport.desc': 'Нотариальное заверение перевода в Иркутске 1000 рублей, в Москве 1300 рублей. Удостоверительная надпись и печать бюро перевода на языке перевода бесплатно.',
      'service.page.title': 'Одна отчетная страница перевода (1800 знаков с пробелами) на основные европейские языки',
      'service.page.desc': 'Нотариальное заверение перевода в Иркутске 1000 рублей, в Москве 1300 рублей. Удостоверительная надпись и печать бюро перевода на языке перевода бесплатно.',
      'service.standard.title': 'Перевод стандартных документов (свидетельство о рождении, заключении брака, разводе, смерти, перемене имени) на основные европейские языки',
      'service.standard.desc': 'Нотариальное заверение перевода в Иркутске 1000 рублей, в Москве 1300 рублей. Удостоверительная надпись и печать бюро перевода на языке перевода бесплатно.'
    },
    en: {
      'lang.label': 'Language',
      'nav.main': 'Home', 'nav.catalog': 'Catalog',
      'nav.about': 'About us', 'nav.advantages': 'Advantages', 'nav.reviews': 'Reviews', 'nav.requisites': 'Company details', 'nav.contacts': 'Contacts',
      'cta.leaveRequest': 'Send a request', 'cta.writeMax': 'Write to us on MAX', 'cta.writeWhatsapp': 'Write to us on WhatsApp', 'cta.writeTelegram': 'Write to us on Telegram', 'cta.writeViber': 'Write to us on Viber', 'cta.writeWechat': 'Write to us on WeChat', 'cta.writeEmail': 'Send us an email',
      'hero.title': 'Littera Translation Bureau', 'hero.subtitle': 'Translation from/to any language',
      'hero.text': 'For over 23 years we have been providing high-quality translation from/to languages of all nations with notarization available',
      'about.title': 'About us', 'about.lead': 'Littera Translation Bureau has been on the language services market for over 23 years',
      'about.text': 'Write to us and we will advise you in detail not only on translation, but also on the requirements for certification and legalization of your documents',
      'adv.title': '3 reasons to choose us', 'adv.1.title': 'Fast', 'adv.1.text': 'Translations within a few hours',
      'adv.2.title': 'We answer even in our sleep', 'adv.2.text': 'You can contact us at any time',
      'adv.3.title': 'Simple', 'adv.3.text': 'Send us a photo of the document by email or any messenger — that is enough for translation',
      'services.title': 'Services',
      'services.detail.title': 'More about translation bureau services', 'services.detail.text': 'Terms, scope of service and price guidelines — on separate pages.',
      'service.link.docs': 'Document translation →', 'service.link.passport': 'Passport translation →', 'service.link.certificates': 'Certificate translation →', 'service.link.notary': 'Notarization →', 'service.link.transcription': 'Audio and video transcription →',
      'form.title': 'Ask your question here', 'form.name': 'Name', 'form.phone': 'Phone', 'form.email': 'Email', 'form.message': 'Message', 'form.attach': 'Attach documents (up to 5 files)', 'form.submit': 'Send',
      'form.success': 'Your request has been sent successfully!', 'form.error': 'Failed to send the request.',
      'contacts.title': 'Contacts', 'contacts.text': 'We work for you from 09:00 to 23:00 every day, but we also answer outside working hours. Write to us!',
      'requisites.title': 'Company details', 'requisites.companyName': 'Littera Translation Bureau',
      'requisites.legalAddress': 'Legal address', 'requisites.inn': 'INN', 'requisites.ogrn': 'OGRN', 'requisites.kpp': 'KPP', 'requisites.account': 'Settlement account', 'requisites.bank': 'Bank', 'requisites.bankAddress': 'Bank legal address', 'requisites.corrAccount': 'Bank correspondent account', 'requisites.bankInn': 'Bank INN', 'requisites.bik': 'BIK',
      'pay.products': 'Products', 'pay.productName': 'Translation from/to a foreign language', 'pay.buyer': 'About the buyer', 'pay.pay': 'Pay',
      'privacy.title': 'Littera Translation Bureau Privacy Policy', 'privacy.button': 'Privacy Policy', 'privacy.text': 'I consent to the processing of all my personal data by Littera Translation Bureau...',
      'pay.button': 'Pay for services by card on the website',
      'cookies.text': 'We use cookies to improve the website. Learn more in the Policy. By continuing to use the site, you consent to the use of cookies.', 'cookies.more': 'Learn more',
      'service.passport.title': 'Translation of passport spread with photo into major European languages',
      'service.passport.desc': 'Notarization of translation in Irkutsk 1000 RUB, in Moscow 1300 RUB. Certification inscription and translation bureau seal in the target language are free.',
      'service.page.title': 'One translation page (1800 characters with spaces) into major European languages',
      'service.page.desc': 'Notarization of translation in Irkutsk 1000 RUB, in Moscow 1300 RUB. Certification inscription and translation bureau seal in the target language are free.',
      'service.standard.title': 'Translation of standard documents (birth certificate, marriage, divorce, death, name change) into major European languages',
      'service.standard.desc': 'Notarization of translation in Irkutsk 1000 RUB, in Moscow 1300 RUB. Certification inscription and translation bureau seal in the target language are free.'
    }
  };

  function t(key, lang) {
    var chain = [lang, 'en', 'ru'];
    for (var i = 0; i < chain.length; i++) {
      var l = chain[i];
      if (DICT[l] && DICT[l][key] != null) return DICT[l][key];
    }
    return null;
  }

  function translateNode(root, lang) {
    var keyed = root.querySelectorAll('[data-i18n]');
    for (var i = 0; i < keyed.length; i++) {
      var el = keyed[i];
      var val = t(el.getAttribute('data-i18n'), lang);
      if (val != null) el.textContent = val;
    }
    var placeholders = root.querySelectorAll('[data-i18n-placeholder]');
    for (var j = 0; j < placeholders.length; j++) {
      var pEl = placeholders[j];
      var pVal = t(pEl.getAttribute('data-i18n-placeholder'), lang);
      if (pVal != null) pEl.setAttribute('placeholder', pVal);
    }
  }

  function init() {
    var lang = getLangFromUrl() || DEFAULT_LANG;
    if (lang === 'ru' || lang === 'en') {
      translateNode(document.body, lang);
    }
    var langInput = document.querySelector('input[name="lang"]');
    if (langInput) langInput.value = lang;
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();