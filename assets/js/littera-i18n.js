(function () {
  'use strict';

  var DEFAULT_LANG = 'ru';
  var SUPPORTED_LANGS = ['ru','en','de','sk','cs','pl','fr','es','it','zh','pt','nl','ro','hu','bg','el','tr','ja','ko','ar','sv','da','no','fi','hr'];

  var TRANSLATIONS = {
    ru: {
      "nav.about": "О компании", "nav.advantages": "Преимущества", "nav.reviews": "Отзывы",
      "nav.transcription": "Расшифровка аудио", "nav.officeMoscow": "Офис в Москве", "nav.officeIrkutsk": "Офис в Иркутске",
      "nav.requisites": "Реквизиты", "nav.contacts": "Контакты",
      "hero.title": "Бюро переводов", "hero.subtitle": "Переводы с/на любые языки мира",
      "hero.text": "Более 23 лет предлагаем услуги качественных переводов с/на языки всех народов мира с возможностью нотариального заверения",
      "cta.writeMax": "Написать нам в MAX", "cta.leaveRequest": "Оставить заявку",
      "cta.writeWhatsapp": "Написать нам в WhatsApp", "cta.writeTelegram": "Написать нам в Telegram",
      "cta.writeViber": "Написать нам в Viber", "cta.writeWechat": "Написать нам в WeChat",
      "cta.writeEmail": "Отправить письмо нам на почту", "scroll.down": "Прокрутить вниз",
      "about.title": "О компании", "about.lead": "Бюро переводов",
      "about.leadEnd": "работает на рынке языковых услуг более 23 лет",
      "about.text": "Напишите нам и мы подробно проконсультируем вас не только по переводу, но и по требованиям заверения и легализации ваших документов",
      "adv.title": "3 причины выбрать нас", "adv.1.title": "Оперативно", "adv.1.text": "Переводы в течение нескольких часов",
      "adv.2.title": "Ответим даже во сне", "adv.2.text": "Вы можете связаться с нами в любое время",
      "adv.3.title": "Просто", "adv.3.text": "Отправьте нам фото документа на почту или в любой из мессенджеров, этого достаточно для перевода",
      "services.title": "Список услуг", "services.detail.title": "Подробнее об услугах бюро переводов",
      "service.passport.title": "Перевод разворота паспорта с фото на основные европейские языки",
      "service.passport.desc": "Нотариальное заверение перевода в Иркутске 1000 рублей, в Москве 1300 рублей.",
      "service.page.title": "Одна отчетная страница перевода (1800 знаков с пробелами) на основные европейские языки",
      "service.page.desc": "Нотариальное заверение перевода в Иркутске 1000 рублей, в Москве 1300 рублей.",
      "service.standard.title": "Перевод стандартных документов на основные европейские языки",
      "service.standard.desc": "Нотариальное заверение перевода в Иркутске 1000 рублей, в Москве 1300 рублей.",
      "service.link.docs": "Перевод документов →", "service.link.passport": "Перевод паспорта →",
      "service.link.certificates": "Перевод свидетельств →", "service.link.notary": "Нотариальное заверение →",
      "service.link.transcription": "Расшифровка аудио и видео →", "service.link.officeMoscow": "Офис в Москве →",
      "service.link.officeIrkutsk": "Офис в Иркутске →", "price.700": "700 ₽",
      "cookies.text": "Мы используем cookies для улучшения работы сайта. Подробнее — в Политике. Продолжая пользоваться сайтом, вы даёте согласие на использование файлов cookies.",
      "cookies.more": "Подробнее", "cookies.close": "Закрыть нижнюю панель",
      "form.title": "Задайте свой вопрос здесь", "form.name": "Имя", "form.phone": "Телефон",
      "form.email": "Email", "form.message": "Сообщение", "form.fileSelect": "Выбрать файлы",
      "form.fileNotSelected": "Файл не выбран",
      "form.fileLimit": "До 5 файлов, не более 10 МБ каждый. Форматы: PDF, DOC, DOCX, JPG, JPEG, PNG.",
      "form.submit": "Отправить", "form.success": "Заявка успешно отправлена!",
      "form.error": "Во время отправки произошла ошибка.",
      "contacts.title": "Контакты", "contacts.text": "Работаем для вас с 09:00 до 23:00 каждый день, но отвечаем и в нерабочее время. Пишите!",
      "contacts.phone": "Телефон:", "privacy.button": "Политика конфиденциальности",
      "privacy.title": "Политика конфиденциальности Бюро переводов",
      "privacy.text": "Я даю согласие Бюро переводов",
      "privacy.textEnd": "(далее — Компания) на обработку всех моих персональных данных...",
      "pay.button": "Оплатить услуги картой прямо на сайте", "pay.products": "Товары",
      "pay.productName": "Перевод с/на иностранный язык", "pay.buyer": "О покупателе", "pay.pay": "Заплатить",
      "requisites.title": "Реквизиты", "requisites.organization": "Организация", "requisites.inn": "ИНН",
      "requisites.ogrn": "ОГРН/ОГРНИП", "requisites.account": "Счёт", "requisites.bik": "БИК",
      "requisites.bankName": "Наименование Банка", "requisites.bankNameValue": "БАЙКАЛЬСКИЙ БАНК ПАО СБЕРБАНК",
      "requisites.ks": "К/С", "requisites.hideBtn": "Скрыть реквизиты ×", "requisites.showBtn": "Показать реквизиты +",
      "lang.label": "Язык", "file.one": "1 файл", "file.few": "{n} файла", "file.many": "{n} файлов",
      
      "moscow.title": "Бюро переводов «Литтера» в Москве — перевод документов",
      "moscow.h1": "Бюро переводов «Литтера» в Москве",
      "moscow.p1": "Бюро переводов «Литтера» оказывает услуги письменного перевода документов и помогает с нотариальным заверением переводов. Условия, стоимость и сроки выполнения конкретного заказа зависят от языка, объёма и требований принимающей организации.",
      "moscow.addressTitle": "Адрес московского офиса", "moscow.address": "Москва, Бобров переулок, дом 4, строение 2.",
      "moscow.phones": "Телефоны:", "moscow.servicesTitle": "Услуги бюро переводов",
      "moscow.linkDocs": "Перевод документов", "moscow.linkPassport": "Перевод паспорта",
      "moscow.linkCertificates": "Перевод свидетельств", "moscow.linkNotary": "Нотариальное заверение перевода",
      "moscow.howToTitle": "Как уточнить стоимость и сроки",
      "moscow.howToP1": "Свяжитесь с бюро по телефону или отправьте запрос через",
      "moscow.howToLink": "форму обратной связи на сайте",
      "moscow.howToP2": ". Для предварительной оценки сообщите язык перевода и тип документа. Окончательные условия подтверждаются после ознакомления с документом.",
      "moscow.callBtn": "Позвонить", "moscow.callBtn2": "Второй номер", "moscow.submitBtn": "Отправить заявку",
      "moscow.backHome": "Вернуться на главную страницу", "moscow.footer": "Бюро переводов «Литтера» · Москва",
      
      "irkutsk.title": "Бюро переводов «Литтера» в Иркутске — перевод документов",
      "irkutsk.h1": "Бюро переводов «Литтера» в Иркутске",
      "irkutsk.p1": "Бюро переводов «Литтера» оказывает услуги письменного перевода документов и помогает с нотариальным заверением переводов. Условия, стоимость и сроки выполнения конкретного заказа зависят от языка, объёма и требований принимающей организации.",
      "irkutsk.addressTitle": "Адрес иркутского офиса", "irkutsk.address": "Иркутск, улица Мичурина, дом 7/2.",
      "irkutsk.phones": "Телефоны:", "irkutsk.servicesTitle": "Услуги бюро переводов",
      "irkutsk.linkDocs": "Перевод документов", "irkutsk.linkPassport": "Перевод паспорта",
      "irkutsk.linkCertificates": "Перевод свидетельств", "irkutsk.linkNotary": "Нотариальное заверение перевода",
      "irkutsk.howToTitle": "Как уточнить стоимость и сроки",
      "irkutsk.howToP1": "Свяжитесь с бюро по телефону или отправьте запрос через",
      "irkutsk.howToLink": "форму обратной связи на сайте",
      "irkutsk.howToP2": ". Для предварительной оценки сообщите язык перевода и тип документа. Окончательные условия подтверждаются после ознакомления с документом.",
      "irkutsk.callBtn": "Позвонить", "irkutsk.callBtn2": "Второй номер", "irkutsk.submitBtn": "Отправить заявку",
      "irkutsk.backHome": "Вернуться на главную страницу", "irkutsk.footer": "Бюро переводов «Литтера» · Иркутск"
    },

    en: {
      "nav.about": "About Us", "nav.advantages": "Advantages", "nav.reviews": "Reviews",
      "nav.transcription": "Audio Transcription", "nav.officeMoscow": "Moscow Office", "nav.officeIrkutsk": "Irkutsk Office",
      "nav.requisites": "Requisites", "nav.contacts": "Contacts",
      "hero.title": "Translation Bureau", "hero.subtitle": "Translations to/from any language",
      "hero.text": "For over 23 years we have been providing high-quality translations to/from all languages of the world with the possibility of notarization",
      "cta.writeMax": "Write to us on MAX", "cta.leaveRequest": "Leave a request",
      "cta.writeWhatsapp": "Write to us on WhatsApp", "cta.writeTelegram": "Write to us on Telegram",
      "cta.writeViber": "Write to us on Viber", "cta.writeWechat": "Write to us on WeChat",
      "cta.writeEmail": "Send us an email", "scroll.down": "Scroll down",
      "about.title": "About Us", "about.lead": "Translation Bureau",
      "about.leadEnd": "has been operating in the language services market for over 23 years",
      "about.text": "Write to us and we will advise you in detail not only on translation, but also on the requirements for certification and legalization of your documents",
      "adv.title": "3 reasons to choose us", "adv.1.title": "Fast", "adv.1.text": "Translations within a few hours",
      "adv.2.title": "We answer even in our sleep", "adv.2.text": "You can contact us at any time",
      "adv.3.title": "Simple", "adv.3.text": "Send us a photo of the document by email or in any messenger, this is enough for translation",
      "services.title": "List of services", "services.detail.title": "More about the services of the translation bureau",
      "service.passport.title": "Translation of passport spread with photo into major European languages",
      "service.passport.desc": "Notarization of translation in Irkutsk 1000 rubles, in Moscow 1300 rubles.",
      "service.page.title": "One reporting page of translation (1800 characters with spaces) into major European languages",
      "service.page.desc": "Notarization of translation in Irkutsk 1000 rubles, in Moscow 1300 rubles.",
      "service.standard.title": "Translation of standard documents into major European languages",
      "service.standard.desc": "Notarization of translation in Irkutsk 1000 rubles, in Moscow 1300 rubles.",
      "service.link.docs": "Document translation →", "service.link.passport": "Passport translation →",
      "service.link.certificates": "Certificate translation →", "service.link.notary": "Notarization →",
      "service.link.transcription": "Audio and video transcription →", "service.link.officeMoscow": "Moscow Office →",
      "service.link.officeIrkutsk": "Irkutsk Office →", "price.700": "700 ₽",
      "cookies.text": "We use cookies to improve the website. Learn more in our Policy. By continuing to use the site, you consent to the use of cookies.",
      "cookies.more": "Learn more", "cookies.close": "Close the bottom panel",
      "form.title": "Ask your question here", "form.name": "Name", "form.phone": "Phone",
      "form.email": "Email", "form.message": "Message", "form.fileSelect": "Choose files",
      "form.fileNotSelected": "No file selected",
      "form.fileLimit": "Up to 5 files, no more than 10 MB each. Formats: PDF, DOC, DOCX, JPG, JPEG, PNG.",
      "form.submit": "Send", "form.success": "Request sent successfully!",
      "form.error": "An error occurred while sending.",
      "contacts.title": "Contacts", "contacts.text": "We work for you from 09:00 to 23:00 every day, but we also answer outside working hours. Write to us!",
      "contacts.phone": "Phone:", "privacy.button": "Privacy Policy",
      "privacy.title": "Privacy Policy of Translation Bureau",
      "privacy.text": "I consent to Translation Bureau",
      "privacy.textEnd": "(hereinafter — the Company) processing all my personal data...",
      "pay.button": "Pay for services by card directly on the website", "pay.products": "Products",
      "pay.productName": "Translation to/from a foreign language", "pay.buyer": "About the buyer", "pay.pay": "Pay",
      "requisites.title": "Requisites", "requisites.organization": "Organization", "requisites.inn": "INN",
      "requisites.ogrn": "OGRN/OGRNIP", "requisites.account": "Account", "requisites.bik": "BIK",
      "requisites.bankName": "Bank Name", "requisites.bankNameValue": "BAIKAL BANK PJSC SBERBANK",
      "requisites.ks": "Correspondent account", "requisites.hideBtn": "Hide requisites ×", "requisites.showBtn": "Show requisites +",
      "lang.label": "Language", "file.one": "1 file", "file.few": "{n} files", "file.many": "{n} files",
      
      "moscow.title": "Littera Translation Bureau in Moscow — Document Translation",
      "moscow.h1": "Littera Translation Bureau in Moscow",
      "moscow.p1": "Littera Translation Bureau provides written document translation services and assists with notarization of translations. The terms, cost and timing of a specific order depend on the language, volume and requirements of the receiving organization.",
      "moscow.addressTitle": "Moscow Office Address", "moscow.address": "Moscow, Bobrov Lane, Building 4, Structure 2.",
      "moscow.phones": "Phones:", "moscow.servicesTitle": "Translation Bureau Services",
      "moscow.linkDocs": "Document Translation", "moscow.linkPassport": "Passport Translation",
      "moscow.linkCertificates": "Certificate Translation", "moscow.linkNotary": "Notarization of Translation",
      "moscow.howToTitle": "How to clarify cost and timing",
      "moscow.howToP1": "Contact the bureau by phone or send a request via",
      "moscow.howToLink": "the feedback form on the website",
      "moscow.howToP2": ". For a preliminary estimate, specify the translation language and document type. Final terms are confirmed after reviewing the document.",
      "moscow.callBtn": "Call", "moscow.callBtn2": "Second number", "moscow.submitBtn": "Send Request",
      "moscow.backHome": "Back to main page", "moscow.footer": "Littera Translation Bureau · Moscow",

      "irkutsk.title": "Littera Translation Bureau in Irkutsk — Document Translation",
      "irkutsk.h1": "Littera Translation Bureau in Irkutsk",
      "irkutsk.p1": "Littera Translation Bureau provides written document translation services and assists with notarization of translations. The terms, cost and timing of a specific order depend on the language, volume and requirements of the receiving organization.",
      "irkutsk.addressTitle": "Irkutsk Office Address", "irkutsk.address": "Irkutsk, Michurina Street, Building 7/2.",
      "irkutsk.phones": "Phones:", "irkutsk.servicesTitle": "Translation Bureau Services",
      "irkutsk.linkDocs": "Document Translation", "irkutsk.linkPassport": "Passport Translation",
      "irkutsk.linkCertificates": "Certificate Translation", "irkutsk.linkNotary": "Notarization of Translation",
      "irkutsk.howToTitle": "How to clarify cost and timing",
      "irkutsk.howToP1": "Contact the bureau by phone or send a request via",
      "irkutsk.howToLink": "the feedback form on the website",
      "irkutsk.howToP2": ". For a preliminary estimate, specify the translation language and document type. Final terms are confirmed after reviewing the document.",
      "irkutsk.callBtn": "Call", "irkutsk.callBtn2": "Second number", "irkutsk.submitBtn": "Send Request",
      "irkutsk.backHome": "Back to main page", "irkutsk.footer": "Littera Translation Bureau · Irkutsk"
    }
  };
  Object.assign(TRANSLATIONS.en, {
    "cert.title": "Certificate Translation — Littera Translation Bureau",
    "cert.back": "← Back to home",
    "cert.h1": "Certificate Translation",
    "cert.p1": "Littera Translation Bureau translates birth, marriage, divorce, death and name-change certificates. Language, timing, price and formatting requirements are agreed individually.",
    "cert.howToTitle": "How to order",
    "cert.howToText": "Send a clear image or scan of the complete certificate, including the reverse side and any stamps. Specify the target language, country and organization where the document will be submitted, and whether notarization or an apostille is required.",
    "cert.priceTitle": "Cost",
    "cert.priceText": "The cost depends on the language, text volume, urgency and requirements of the receiving organization. Notarization and other additional services are calculated separately. We will confirm the final price and timing after reviewing the document.",
    "cert.contactTitle": "Clarify requirements and cost",
    "cert.contactText": "Contact us, attach an image of the certificate and specify the target language, country of submission and desired deadline. Agree on the final price, timing and delivery format before work begins.",
    "cert.btnMax": "Message us on MAX",
    "cert.btnEmail": "Email us",
    "cert.muted": "Before ordering, check the requirements of the institution receiving the translation: format, certification, apostille and document completeness.",
    "cert.otherServicesTitle": "Other translation services",
    "cert.linkDocs": "Document translation",
    "cert.linkPassport": "Passport translation",
    "cert.linkCertificates": "Certificate translation",
    "cert.linkNotary": "Notarization of translation",
    "cert.linkTranscription": "Audio and video transcription",
    "cert.otherServicesText": "Service terms, scope and indicative prices are provided on separate pages.",
    "cert.linkRequisites": "Company details",
    "cert.linkReviews": "Customer reviews"
  });

  Object.assign(TRANSLATIONS.en, {
    "docs.title": "Document Translation — Littera Translation Bureau",
    "docs.back": "← Back to home",
    "docs.h1": "Document Translation",
    "docs.p1": "Littera Translation Bureau provides translations of documents from foreign languages. The website lists translation into major European languages; for other languages, document volume, deadlines and formatting requirements, the price is agreed individually.",
    "docs.howToTitle": "How to order",
    "docs.howToText": "For an initial estimate, send a photo or scan of the document. A photograph is sufficient for a preliminary assessment. Also specify the target language and whether notarization or any other formalisation is required.",
    "docs.priceTitle": "Cost",
    "docs.priceText": "The website lists an indicative rate of RUB 700 per standard translation page (1,800 characters including spaces) into major European languages. The final price depends on the language, document, volume and additional requirements. Confirm the price before work begins.",
    "docs.contactTitle": "Confirm requirements and cost",
    "docs.contactText": "Contact us, attach an image of the document and specify the target language. Agree on the final price, turnaround time and delivery format before work begins.",
    "docs.btnMax": "Message us on MAX",
    "docs.btnEmail": "Email us",
    "docs.muted": "The information and prices are based on the website's main page at the time of preparation. Please confirm the current terms before ordering.",
    "docs.otherServicesTitle": "Other translation services",
    "docs.linkDocs": "Document translation",
    "docs.linkPassport": "Passport translation",
    "docs.linkCertificates": "Certificate translation",
    "docs.linkNotary": "Notarization of translation",
    "docs.linkTranscription": "Audio and video transcription",
    "docs.otherServicesText": "Service terms, scope and indicative prices are provided on separate pages.",
    "docs.linkRequisites": "Company details",
    "docs.linkReviews": "Customer reviews",

    "notary.title": "Notarization of Translation — Littera Translation Bureau",
    "notary.back": "← Back to home",
    "notary.h1": "Notarization of Translation",
    "notary.p1": "Littera Translation Bureau offers notarization of translations. Whether notarization is required and which form it must take depend on the requirements of the organisation receiving the document and the country where it will be used.",
    "notary.howToTitle": "How to order",
    "notary.howToText": "Before placing an order, tell us where the document will be submitted and what certification requirements you have been given. Notarization is not required in every case, so please check the requirements in advance to choose the appropriate service.",
    "notary.priceTitle": "Cost",
    "notary.priceText": "The website lists notarization rates of RUB 1,000 in Irkutsk and RUB 1,300 in Moscow. The certification statement and the translation bureau's stamp in the target language are listed as free of charge. Confirm the current price before payment.",
    "notary.contactTitle": "Confirm requirements and cost",
    "notary.contactText": "Contact us, attach an image of the document and specify the target language. Agree on the final price, turnaround time and delivery format before work begins.",
    "notary.btnMax": "Message us on MAX",
    "notary.btnEmail": "Email us",
    "notary.muted": "The information and prices are based on the website's main page at the time of preparation. Please confirm the current terms before ordering.",
    "notary.otherServicesTitle": "Other translation services",
    "notary.linkDocs": "Document translation",
    "notary.linkPassport": "Passport translation",
    "notary.linkCertificates": "Certificate translation",
    "notary.linkNotary": "Notarization of translation",
    "notary.linkTranscription": "Audio and video transcription",
    "notary.otherServicesText": "Service terms, scope and indicative prices are provided on separate pages.",
    "notary.linkRequisites": "Company details",
    "notary.linkReviews": "Customer reviews"
  });

  Object.assign(TRANSLATIONS.en, {
    "passport.title": "Passport Translation — Littera Translation Bureau",
    "passport.back": "← Back to home",
    "passport.h1": "Passport Translation",
    "passport.p1": "Littera Translation Bureau translates the passport page containing the photograph and personal details into major European languages. Before placing an order, we confirm the target language, the receiving organisation's requirements, turnaround time and document format.",
    "passport.howToTitle": "How to order",
    "passport.howToText": "For an initial estimate, send a clear photo or scan of the passport page showing the photograph and personal details. Make sure all fields, the photograph, numbers, notes and stamps are fully visible. Specify the target language and the country or organisation where the translation will be submitted.",
    "passport.priceTitle": "Cost",
    "passport.priceText": "The website lists an indicative price of RUB 700 for passport translation. The final cost depends on the language, formatting requirements and any additional services. Confirm the price and turnaround time after the document has been reviewed.",
    "passport.contactTitle": "Confirm requirements and cost",
    "passport.contactText": "Contact us, attach an image of the passport page and specify the target language, country of submission and desired deadline. Agree on the final price, turnaround time and delivery format before work begins.",
    "passport.btnMax": "Message us on MAX",
    "passport.btnEmail": "Email us",
    "passport.muted": "Before sending, make sure the photograph, personal details, numbers and notes are legible. Confirm translation and certification requirements with the organisation receiving the document.",
    "passport.otherServicesTitle": "Other translation services",
    "passport.linkDocs": "Document translation",
    "passport.linkPassport": "Passport translation",
    "passport.linkCertificates": "Certificate translation",
    "passport.linkNotary": "Notarization of translation",
    "passport.linkTranscription": "Audio and video transcription",
    "passport.otherServicesText": "Service terms, scope and indicative prices are provided on separate pages.",
    "passport.linkRequisites": "Company details",
    "passport.linkReviews": "Customer reviews"
  });

  ['fr','es','it','pt','nl','pl','cs','ro','hu','bg','el','tr','zh','ja','ko','ar','hr','de'].forEach(function(l) {
    if (!TRANSLATIONS[l]) TRANSLATIONS[l] = Object.assign({}, TRANSLATIONS.en);
  });

  var currentLang = DEFAULT_LANG;

  function getLang() {
    try {
      var params = new URLSearchParams(window.location.search);
      var urlLang = (params.get('lang') || '').toLowerCase();
      if (SUPPORTED_LANGS.indexOf(urlLang) !== -1) return urlLang;
    } catch (e) {}
    try {
      var saved = (localStorage.getItem('littera_lang') || '').toLowerCase();
      if (SUPPORTED_LANGS.indexOf(saved) !== -1) return saved;
    } catch (e) {}
    return DEFAULT_LANG;
  }

  function setLang(lang) {
    if (SUPPORTED_LANGS.indexOf(lang) === -1) return;
    currentLang = lang;
    try { localStorage.setItem('littera_lang', lang); } catch (e) {}
    try {
      var url = new URL(window.location);
      url.searchParams.set('lang', lang);
      window.history.replaceState({}, '', url);
    } catch (e) {}
    document.documentElement.lang = lang;
    applyTranslations();
  }

  function t(key) {
    if (!key) return '';
    var dict = TRANSLATIONS[currentLang] || TRANSLATIONS[DEFAULT_LANG];
    if (dict && dict[key] !== undefined) return dict[key];
    var ruDict = TRANSLATIONS[DEFAULT_LANG];
    return (ruDict && ruDict[key] !== undefined) ? ruDict[key] : '';
  }

  function applyTranslations() {
    var nodes = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      var key = el.getAttribute('data-i18n');
      var value = t(key);
      var extra = window.LitteraExtraDict || {};
      var extraLang = currentLang === 'zh' ? 'zh-CN' : currentLang;
      var extraDict = extra[extraLang] || {};
      var sourcePhrase = el.getAttribute('data-i18n-source');
      if (!sourcePhrase) { sourcePhrase = (el.textContent || '').trim(); el.setAttribute('data-i18n-source', sourcePhrase); }
      if (extraDict[sourcePhrase]) value = extraDict[sourcePhrase];
      else {
        /* Resolve keyed elements through their Russian source phrase as well; this prevents
           partial English fallback when a previous-version phrase dictionary is available. */
        var russianPhrase = (TRANSLATIONS.ru && TRANSLATIONS.ru[key]) || '';
        if (russianPhrase && extraDict[russianPhrase]) value = extraDict[russianPhrase];
      }
      if (value) {
        if (el.querySelector('[data-brand="littera"]')) {
          var textNode = el.firstChild;
          if (textNode && textNode.nodeType === 3) {
            textNode.nodeValue = value + ' ';
          }
        } else {
          el.textContent = value;
        }
      }
      el.classList.add('notranslate');
      el.setAttribute('translate', 'no');
    }

    var phraseNodes = document.querySelectorAll('[data-i18n-phrase]');
    var phraseDicts = window.LitteraExtraDict || {};
    var phraseLang = currentLang === 'zh' ? 'zh-CN' : currentLang;
    var phraseDict = phraseDicts[phraseLang] || {};
    for (var p = 0; p < phraseNodes.length; p++) {
      var phraseEl = phraseNodes[p];
      var originalPhrase = phraseEl.getAttribute('data-i18n-source') || phraseEl.textContent.trim();
      if (!phraseEl.hasAttribute('data-i18n-source')) phraseEl.setAttribute('data-i18n-source', originalPhrase);
      if (phraseDict[originalPhrase]) phraseEl.textContent = phraseDict[originalPhrase];
    }

    var phNodes = document.querySelectorAll('[data-i18n-placeholder]');
    for (var j = 0; j < phNodes.length; j++) {
      var phEl = phNodes[j];
      var phKey = phEl.getAttribute('data-i18n-placeholder');
      var phVal = t(phKey);
      if (phVal) phEl.setAttribute('placeholder', phVal);
    }

    var ariaNodes = document.querySelectorAll('[data-i18n-aria-label]');
    for (var k = 0; k < ariaNodes.length; k++) {
      var arEl = ariaNodes[k];
      var arKey = arEl.getAttribute('data-i18n-aria-label');
      var arVal = t(arKey);
      if (arVal) arEl.setAttribute('aria-label', arVal);
    }

    var valNodes = document.querySelectorAll('[data-i18n-value]');
    for (var m = 0; m < valNodes.length; m++) {
      var vEl = valNodes[m];
      var vKey = vEl.getAttribute('data-i18n-value');
      var vVal = t(vKey);
      if (vVal) vEl.setAttribute('value', vVal);
    }
  }

  function formatFileCount(n) {
    if (!n || n <= 0) return t('file.one');
    if (n % 10 === 1 && n % 100 !== 11) return t('file.one').replace('1', String(n));
    if (n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 10 || n % 100 >= 20)) return t('file.few').replace('{n}', String(n));
    return t('file.many').replace('{n}', String(n));
  }

  window.LitteraI18n = {
    t: t,
    refresh: function () { applyTranslations(); },
    getLang: function () { return currentLang; },
    setLang: setLang,
    supportedLangs: SUPPORTED_LANGS.slice(),
    formatFileCount: formatFileCount,
    lang: function () { return currentLang; }
  };

  function init() {
    currentLang = getLang();
    document.documentElement.lang = currentLang;

    var langLinks = document.querySelectorAll('.littera-lang-dropdown a[data-lang]');
    for (var i = 0; i < langLinks.length; i++) {
      if (langLinks[i].getAttribute('data-lang') === currentLang) {
        langLinks[i].setAttribute('aria-current', 'true');
      } else {
        langLinks[i].removeAttribute('aria-current');
      }
    }

    applyTranslations();

    if (document.querySelector('.littera-subpage-language')) {
      document.querySelectorAll('.littera-subpage-language .littera-lang-dropdown a').forEach(function(link) {
        link.addEventListener('click', function(e) {
          e.preventDefault();
          var lang = this.getAttribute('data-lang');
          window.LitteraI18n.setLang(lang);
        });
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();