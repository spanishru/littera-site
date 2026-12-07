/**
 * LitteraI18n — модуль локализации для сайта «Литтера».
 * Поддерживает 20 языков.
 * Исправляет баги с брендом (Littera/Литтера) и подстраницами.
 */
(function () {
  'use strict';

  var DEFAULT_LANG = 'ru';
  var SUPPORTED_LANGS = ['ru','en','de','fr','es','it','pt','nl','pl','cs','ro','hu','bg','el','tr','zh','ja','ko','ar','hr'];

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
    },

    de: {
      "nav.about": "Über uns", "nav.advantages": "Vorteile", "nav.reviews": "Bewertungen",
      "nav.transcription": "Audio-Transkription", "nav.officeMoscow": "Büro Moskau", "nav.officeIrkutsk": "Büro Irkutsk",
      "nav.requisites": "Bankdaten", "nav.contacts": "Kontakte",
      "hero.title": "Übersetzungsbüro", "hero.subtitle": "Übersetzungen aus/in alle Sprachen der Welt",
      "hero.text": "Seit über 23 Jahren bieten wir hochwertige Übersetzungen aus/in alle Sprachen der Welt mit notarieller Beglaubigung an",
      "cta.writeMax": "Schreiben Sie uns auf MAX", "cta.leaveRequest": "Anfrage hinterlassen",
      "cta.writeWhatsapp": "Schreiben Sie uns auf WhatsApp", "cta.writeTelegram": "Schreiben Sie uns auf Telegram",
      "cta.writeViber": "Schreiben Sie uns auf Viber", "cta.writeWechat": "Schreiben Sie uns auf WeChat",
      "cta.writeEmail": "Senden Sie uns eine E-Mail", "scroll.down": "Nach unten scrollen",
      "about.title": "Über uns", "about.lead": "Übersetzungsbüro",
      "about.leadEnd": "ist seit über 23 Jahren auf dem Markt für Sprachdienstleistungen tätig",
      "about.text": "Schreiben Sie uns und wir beraten Sie ausführlich nicht nur zur Übersetzung, sondern auch zu den Anforderungen an die Beglaubigung und Legalisierung Ihrer Dokumente",
      "adv.title": "3 Gründe, uns zu wählen", "adv.1.title": "Schnell", "adv.1.text": "Übersetzungen innerhalb weniger Stunden",
      "adv.2.title": "Wir antworten sogar im Schlaf", "adv.2.text": "Sie können uns jederzeit kontaktieren",
      "adv.3.title": "Einfach", "adv.3.text": "Senden Sie uns ein Foto des Dokuments per E-Mail oder Messenger, das reicht für die Übersetzung",
      "services.title": "Dienstleistungsliste", "services.detail.title": "Mehr über die Dienstleistungen des Übersetzungsbüros",
      "service.passport.title": "Übersetzung der Passaufschlagseite mit Foto in die wichtigsten europäischen Sprachen",
      "service.passport.desc": "Notarielle Beglaubigung der Übersetzung in Irkutsk 1000 Rubel, in Moskau 1300 Rubel.",
      "service.page.title": "Eine Berichtsseite Übersetzung (1800 Zeichen mit Leerzeichen) in die wichtigsten europäischen Sprachen",
      "service.page.desc": "Notarielle Beglaubigung der Übersetzung in Irkutsk 1000 Rubel, in Moskau 1300 Rubel.",
      "service.standard.title": "Übersetzung von Standarddokumenten in die wichtigsten europäischen Sprachen",
      "service.standard.desc": "Notarielle Beglaubigung der Übersetzung in Irkutsk 1000 Rubel, in Moskau 1300 Rubel.",
      "service.link.docs": "Dokumentenübersetzung →", "service.link.passport": "Passübersetzung →",
      "service.link.certificates": "Urkundenübersetzung →", "service.link.notary": "Notarielle Beglaubigung →",
      "service.link.transcription": "Audio- und Video-Transkription →", "service.link.officeMoscow": "Büro Moskau →",
      "service.link.officeIrkutsk": "Büro Irkutsk →", "price.700": "700 ₽",
      "cookies.text": "Wir verwenden Cookies, um die Website zu verbessern. Mehr dazu in unserer Richtlinie. Durch die weitere Nutzung der Website stimmen Sie der Verwendung von Cookies zu.",
      "cookies.more": "Mehr erfahren", "cookies.close": "Untere Leiste schließen",
      "form.title": "Stellen Sie hier Ihre Frage", "form.name": "Name", "form.phone": "Telefon",
      "form.email": "E-Mail", "form.message": "Nachricht", "form.fileSelect": "Dateien auswählen",
      "form.fileNotSelected": "Keine Datei ausgewählt",
      "form.fileLimit": "Bis zu 5 Dateien, nicht mehr als 10 MB pro Datei. Formate: PDF, DOC, DOCX, JPG, JPEG, PNG.",
      "form.submit": "Senden", "form.success": "Anfrage erfolgreich gesendet!",
      "form.error": "Beim Senden ist ein Fehler aufgetreten.",
      "contacts.title": "Kontakte", "contacts.text": "Wir sind täglich von 09:00 bis 23:00 Uhr für Sie da, antworten aber auch außerhalb der Arbeitszeiten. Schreiben Sie uns!",
      "contacts.phone": "Telefon:", "privacy.button": "Datenschutzerklärung",
      "privacy.title": "Datenschutzerklärung des Übersetzungsbüros",
      "privacy.text": "Ich stimme zu, dass das Übersetzungsbüro",
      "privacy.textEnd": "(nachfolgend — das Unternehmen) alle meine personenbezogenen Daten verarbeitet...",
      "pay.button": "Bezahlen Sie die Dienstleistungen direkt auf der Website per Karte", "pay.products": "Produkte",
      "pay.productName": "Übersetzung aus/in eine Fremdsprache", "pay.buyer": "Über den Käufer", "pay.pay": "Bezahlen",
      "requisites.title": "Bankdaten", "requisites.organization": "Organisation", "requisites.inn": "INN",
      "requisites.ogrn": "OGRN/OGRNIP", "requisites.account": "Konto", "requisites.bik": "BIK",
      "requisites.bankName": "Bankname", "requisites.bankNameValue": "BAIKAL BANK PJSC SBERBANK",
      "requisites.ks": "Korrespondenzkonto", "requisites.hideBtn": "Bankdaten ausblenden ×", "requisites.showBtn": "Bankdaten anzeigen +",
      "lang.label": "Sprache", "file.one": "1 Datei", "file.few": "{n} Dateien", "file.many": "{n} Dateien",
      
      "moscow.title": "Übersetzungsbüro Littera in Moskau — Dokumentenübersetzung",
      "moscow.h1": "Übersetzungsbüro Littera in Moskau",
      "moscow.p1": "Das Übersetzungsbüro Littera bietet schriftliche Dokumentenübersetzungen an und hilft bei der notariellen Beglaubigung von Übersetzungen. Die Bedingungen, Kosten und Fristen eines konkreten Auftrags hängen von der Sprache, dem Umfang und den Anforderungen der empfangenden Organisation ab.",
      "moscow.addressTitle": "Adresse des Moskauer Büros", "moscow.address": "Moskau, Bobrov-Gasse, Haus 4, Gebäude 2.",
      "moscow.phones": "Telefone:", "moscow.servicesTitle": "Dienstleistungen des Übersetzungsbüros",
      "moscow.linkDocs": "Dokumentenübersetzung", "moscow.linkPassport": "Passübersetzung",
      "moscow.linkCertificates": "Urkundenübersetzung", "moscow.linkNotary": "Notarielle Beglaubigung der Übersetzung",
      "moscow.howToTitle": "So klären Sie Kosten und Fristen",
      "moscow.howToP1": "Kontaktieren Sie das Büro telefonisch oder senden Sie eine Anfrage über",
      "moscow.howToLink": "das Feedback-Formular auf der Website",
      "moscow.howToP2": ". Für eine vorläufige Schätzung geben Sie die Übersetzungssprache und den Dokumententyp an. Die endgültigen Bedingungen werden nach Prüfung des Dokuments bestätigt.",
      "moscow.callBtn": "Anrufen", "moscow.callBtn2": "Zweite Nummer", "moscow.submitBtn": "Anfrage senden",
      "moscow.backHome": "Zurück zur Hauptseite", "moscow.footer": "Übersetzungsbüro Littera · Moskau",

      "irkutsk.title": "Übersetzungsbüro Littera in Irkutsk — Dokumentenübersetzung",
      "irkutsk.h1": "Übersetzungsbüro Littera in Irkutsk",
      "irkutsk.p1": "Das Übersetzungsbüro Littera bietet schriftliche Dokumentenübersetzungen an und hilft bei der notariellen Beglaubigung von Übersetzungen. Die Bedingungen, Kosten und Fristen eines konkreten Auftrags hängen von der Sprache, dem Umfang und den Anforderungen der empfangenden Organisation ab.",
      "irkutsk.addressTitle": "Adresse des Irkutsker Büros", "irkutsk.address": "Irkutsk, Mitschurina-Straße, Haus 7/2.",
      "irkutsk.phones": "Telefone:", "irkutsk.servicesTitle": "Dienstleistungen des Übersetzungsbüros",
      "irkutsk.linkDocs": "Dokumentenübersetzung", "irkutsk.linkPassport": "Passübersetzung",
      "irkutsk.linkCertificates": "Urkundenübersetzung", "irkutsk.linkNotary": "Notarielle Beglaubigung der Übersetzung",
      "irkutsk.howToTitle": "So klären Sie Kosten und Fristen",
      "irkutsk.howToP1": "Kontaktieren Sie das Büro telefonisch oder senden Sie eine Anfrage über",
      "irkutsk.howToLink": "das Feedback-Formular auf der Website",
      "irkutsk.howToP2": ". Für eine vorläufige Schätzung geben Sie die Übersetzungssprache und den Dokumententyp an. Die endgültigen Bedingungen werden nach Prüfung des Dokuments bestätigt.",
      "irkutsk.callBtn": "Anrufen", "irkutsk.callBtn2": "Zweite Nummer", "irkutsk.submitBtn": "Anfrage senden",
      "irkutsk.backHome": "Zurück zur Hauptseite", "irkutsk.footer": "Übersetzungsbüro Littera · Irkutsk"
    },

    fr: {
      "nav.about": "À propos", "nav.advantages": "Avantages", "nav.reviews": "Avis",
      "nav.transcription": "Transcription audio", "nav.officeMoscow": "Bureau de Moscou", "nav.officeIrkutsk": "Bureau d'Irkoutsk",
      "nav.requisites": "Coordonnées bancaires", "nav.contacts": "Contacts",
      "hero.title": "Bureau de traduction", "hero.subtitle": "Traductions depuis/vers toutes les langues",
      "hero.text": "Depuis plus de 23 ans, nous proposons des traductions de qualité depuis/vers toutes les langues du monde avec la possibilité de certification notariale",
      "cta.writeMax": "Écrivez-nous sur MAX", "cta.leaveRequest": "Laisser une demande",
      "cta.writeWhatsapp": "Écrivez-nous sur WhatsApp", "cta.writeTelegram": "Écrivez-nous sur Telegram",
      "cta.writeViber": "Écrivez-nous sur Viber", "cta.writeWechat": "Écrivez-nous sur WeChat",
      "cta.writeEmail": "Envoyez-nous un e-mail", "scroll.down": "Défiler vers le bas",
      "about.title": "À propos", "about.lead": "Bureau de traduction",
      "about.leadEnd": "opère sur le marché des services linguistiques depuis plus de 23 ans",
      "about.text": "Écrivez-nous et nous vous conseillerons en détail non seulement sur la traduction, mais aussi sur les exigences de certification et de légalisation de vos documents",
      "adv.title": "3 raisons de nous choisir", "adv.1.title": "Rapide", "adv.1.text": "Traductions en quelques heures",
      "adv.2.title": "Nous répondons même dans notre sommeil", "adv.2.text": "Vous pouvez nous contacter à tout moment",
      "adv.3.title": "Simple", "adv.3.text": "Envoyez-nous une photo du document par e-mail ou via un messenger, cela suffit pour la traduction",
      "services.title": "Liste des services", "services.detail.title": "Plus d'informations sur les services du bureau de traduction",
      "service.passport.title": "Traduction de la page de passeport avec photo dans les principales langues européennes",
      "service.passport.desc": "Certification notariale de la traduction à Irkoutsk 1000 roubles, à Moscou 1300 roubles.",
      "service.page.title": "Une page de traduction (1800 caractères avec espaces) dans les principales langues européennes",
      "service.page.desc": "Certification notariale de la traduction à Irkoutsk 1000 roubles, à Moscou 1300 roubles.",
      "service.standard.title": "Traduction de documents standard dans les principales langues européennes",
      "service.standard.desc": "Certification notariale de la traduction à Irkoutsk 1000 roubles, à Moscou 1300 roubles.",
      "service.link.docs": "Traduction de documents →", "service.link.passport": "Traduction de passeport →",
      "service.link.certificates": "Traduction d'actes →", "service.link.notary": "Certification notariale →",
      "service.link.transcription": "Transcription audio et vidéo →", "service.link.officeMoscow": "Bureau de Moscou →",
      "service.link.officeIrkutsk": "Bureau d'Irkoutsk →", "price.700": "700 ₽",
      "cookies.text": "Nous utilisons des cookies pour améliorer le site. En savoir plus dans notre Politique. En continuant à utiliser le site, vous consentez à l'utilisation de cookies.",
      "cookies.more": "En savoir plus", "cookies.close": "Fermer le panneau inférieur",
      "form.title": "Posez votre question ici", "form.name": "Nom", "form.phone": "Téléphone",
      "form.email": "E-mail", "form.message": "Message", "form.fileSelect": "Choisir des fichiers",
      "form.fileNotSelected": "Aucun fichier sélectionné",
      "form.fileLimit": "Jusqu'à 5 fichiers, pas plus de 10 Mo chacun. Formats : PDF, DOC, DOCX, JPG, JPEG, PNG.",
      "form.submit": "Envoyer", "form.success": "Demande envoyée avec succès !",
      "form.error": "Une erreur s'est produite lors de l'envoi.",
      "contacts.title": "Contacts", "contacts.text": "Nous travaillons pour vous de 09h00 à 23h00 tous les jours, mais nous répondons aussi en dehors des heures de travail. Écrivez-nous !",
      "contacts.phone": "Téléphone :", "privacy.button": "Politique de confidentialité",
      "privacy.title": "Politique de confidentialité du Bureau de traduction",
      "privacy.text": "Je consens à ce que le Bureau de traduction",
      "privacy.textEnd": "(ci-après — la Société) traite toutes mes données personnelles...",
      "pay.button": "Payez les services par carte directement sur le site", "pay.products": "Produits",
      "pay.productName": "Traduction depuis/vers une langue étrangère", "pay.buyer": "À propos de l'acheteur", "pay.pay": "Payer",
      "requisites.title": "Coordonnées bancaires", "requisites.organization": "Organisation", "requisites.inn": "INN",
      "requisites.ogrn": "OGRN/OGRNIP", "requisites.account": "Compte", "requisites.bik": "BIK",
      "requisites.bankName": "Nom de la banque", "requisites.bankNameValue": "BAIKAL BANK PJSC SBERBANK",
      "requisites.ks": "Compte correspondant", "requisites.hideBtn": "Masquer les coordonnées ×", "requisites.showBtn": "Afficher les coordonnées +",
      "lang.label": "Langue", "file.one": "1 fichier", "file.few": "{n} fichiers", "file.many": "{n} fichiers",
      
      "moscow.title": "Bureau de traduction Littera à Moscou — Traduction de documents",
      "moscow.h1": "Bureau de traduction Littera à Moscou",
      "moscow.p1": "Le Bureau de traduction Littera fournit des services de traduction écrite de documents et aide à la certification notariale des traductions. Les conditions, le coût et les délais d'une commande spécifique dépendent de la langue, du volume et des exigences de l'organisation destinataire.",
      "moscow.addressTitle": "Adresse du bureau de Moscou", "moscow.address": "Moscou, ruelle Bobrov, bâtiment 4, structure 2.",
      "moscow.phones": "Téléphones :", "moscow.servicesTitle": "Services du bureau de traduction",
      "moscow.linkDocs": "Traduction de documents", "moscow.linkPassport": "Traduction de passeport",
      "moscow.linkCertificates": "Traduction d'actes", "moscow.linkNotary": "Certification notariale de la traduction",
      "moscow.howToTitle": "Comment clarifier le coût et les délais",
      "moscow.howToP1": "Contactez le bureau par téléphone ou envoyez une demande via",
      "moscow.howToLink": "le formulaire de contact sur le site",
      "moscow.howToP2": ". Pour une estimation préliminaire, précisez la langue de traduction et le type de document. Les conditions finales sont confirmées après examen du document.",
      "moscow.callBtn": "Appeler", "moscow.callBtn2": "Deuxième numéro", "moscow.submitBtn": "Envoyer la demande",
      "moscow.backHome": "Retour à la page principale", "moscow.footer": "Bureau de traduction Littera · Moscou",

      "irkutsk.title": "Bureau de traduction Littera à Irkoutsk — Traduction de documents",
      "irkutsk.h1": "Bureau de traduction Littera à Irkoutsk",
      "irkutsk.p1": "Le Bureau de traduction Littera fournit des services de traduction écrite de documents et aide à la certification notariale des traductions. Les conditions, le coût et les délais d'une commande spécifique dépendent de la langue, du volume et des exigences de l'organisation destinataire.",
      "irkutsk.addressTitle": "Adresse du bureau d'Irkoutsk", "irkutsk.address": "Irkoutsk, rue Mitchourina, bâtiment 7/2.",
      "irkutsk.phones": "Téléphones :", "irkutsk.servicesTitle": "Services du bureau de traduction",
      "irkutsk.linkDocs": "Traduction de documents", "irkutsk.linkPassport": "Traduction de passeport",
      "irkutsk.linkCertificates": "Traduction d'actes", "irkutsk.linkNotary": "Certification notariale de la traduction",
      "irkutsk.howToTitle": "Comment clarifier le coût et les délais",
      "irkutsk.howToP1": "Contactez le bureau par téléphone ou envoyez une demande via",
      "irkutsk.howToLink": "le formulaire de contact sur le site",
      "irkutsk.howToP2": ". Pour une estimation préliminaire, précisez la langue de traduction et le type de document. Les conditions finales sont confirmées après examen du document.",
      "irkutsk.callBtn": "Appeler", "irkutsk.callBtn2": "Deuxième numéro", "irkutsk.submitBtn": "Envoyer la demande",
      "irkutsk.backHome": "Retour à la page principale", "irkutsk.footer": "Bureau de traduction Littera · Irkoutsk"
    },

    es: {
      "nav.about": "Sobre nosotros", "nav.advantages": "Ventajas", "nav.reviews": "Opiniones",
      "nav.transcription": "Transcripción de audio", "nav.officeMoscow": "Oficina de Moscú", "nav.officeIrkutsk": "Oficina de Irkutsk",
      "nav.requisites": "Datos bancarios", "nav.contacts": "Contactos",
      "hero.title": "Agencia de traducciones", "hero.subtitle": "Traducciones desde/hacia cualquier idioma",
      "hero.text": "Durante más de 23 años ofrecemos traducciones de calidad desde/hacia todos los idiomas del mundo con posibilidad de certificación notarial",
      "cta.writeMax": "Escríbenos en MAX", "cta.leaveRequest": "Dejar solicitud",
      "cta.writeWhatsapp": "Escríbenos en WhatsApp", "cta.writeTelegram": "Escríbenos en Telegram",
      "cta.writeViber": "Escríbenos en Viber", "cta.writeWechat": "Escríbenos en WeChat",
      "cta.writeEmail": "Envíanos un correo", "scroll.down": "Desplazarse hacia abajo",
      "about.title": "Sobre nosotros", "about.lead": "Agencia de traducciones",
      "about.leadEnd": "opera en el mercado de servicios lingüísticos desde hace más de 23 años",
      "about.text": "Escríbenos y te asesoraremos en detalle no solo sobre la traducción, sino también sobre los requisitos de certificación y legalización de tus documentos",
      "adv.title": "3 razones para elegirnos", "adv.1.title": "Rápido", "adv.1.text": "Traducciones en pocas horas",
      "adv.2.title": "Respondemos incluso dormidos", "adv.2.text": "Puedes contactarnos en cualquier momento",
      "adv.3.title": "Sencillo", "adv.3.text": "Envíanos una foto del documento por correo o messenger, es suficiente para la traducción",
      "services.title": "Lista de servicios", "services.detail.title": "Más sobre los servicios de la agencia de traducciones",
      "service.passport.title": "Traducción de la página del pasaporte con foto a los principales idiomas europeos",
      "service.passport.desc": "Certificación notarial de la traducción en Irkutsk 1000 rublos, en Moscú 1300 rublos.",
      "service.page.title": "Una página de traducción (1800 caracteres con espacios) a los principales idiomas europeos",
      "service.page.desc": "Certificación notarial de la traducción en Irkutsk 1000 rublos, en Moscú 1300 rublos.",
      "service.standard.title": "Traducción de documentos estándar a los principales idiomas europeos",
      "service.standard.desc": "Certificación notarial de la traducción en Irkutsk 1000 rublos, en Moscú 1300 rublos.",
      "service.link.docs": "Traducción de documentos →", "service.link.passport": "Traducción de pasaporte →",
      "service.link.certificates": "Traducción de certificados →", "service.link.notary": "Certificación notarial →",
      "service.link.transcription": "Transcripción de audio y video →", "service.link.officeMoscow": "Oficina de Moscú →",
      "service.link.officeIrkutsk": "Oficina de Irkutsk →", "price.700": "700 ₽",
      "cookies.text": "Utilizamos cookies para mejorar el sitio. Más información en nuestra Política. Al continuar usando el sitio, aceptas el uso de cookies.",
      "cookies.more": "Más información", "cookies.close": "Cerrar el panel inferior",
      "form.title": "Haz tu pregunta aquí", "form.name": "Nombre", "form.phone": "Teléfono",
      "form.email": "Correo electrónico", "form.message": "Mensaje", "form.fileSelect": "Elegir archivos",
      "form.fileNotSelected": "Ningún archivo seleccionado",
      "form.fileLimit": "Hasta 5 archivos, no más de 10 MB cada uno. Formatos: PDF, DOC, DOCX, JPG, JPEG, PNG.",
      "form.submit": "Enviar", "form.success": "¡Solicitud enviada con éxito!",
      "form.error": "Se produjo un error al enviar.",
      "contacts.title": "Contactos", "contacts.text": "Trabajamos para ti de 09:00 a 23:00 todos los días, pero también respondemos fuera del horario laboral. ¡Escríbenos!",
      "contacts.phone": "Teléfono:", "privacy.button": "Política de privacidad",
      "privacy.title": "Política de privacidad de la Agencia de traducciones",
      "privacy.text": "Doy mi consentimiento a la Agencia de traducciones",
      "privacy.textEnd": "(en adelante — la Compañía) para el tratamiento de todos mis datos personales...",
      "pay.button": "Paga los servicios con tarjeta directamente en el sitio", "pay.products": "Productos",
      "pay.productName": "Traducción desde/hacia un idioma extranjero", "pay.buyer": "Sobre el comprador", "pay.pay": "Pagar",
      "requisites.title": "Datos bancarios", "requisites.organization": "Organización", "requisites.inn": "INN",
      "requisites.ogrn": "OGRN/OGRNIP", "requisites.account": "Cuenta", "requisites.bik": "BIK",
      "requisites.bankName": "Nombre del banco", "requisites.bankNameValue": "BAIKAL BANK PJSC SBERBANK",
      "requisites.ks": "Cuenta corresponsal", "requisites.hideBtn": "Ocultar datos ×", "requisites.showBtn": "Mostrar datos +",
      "lang.label": "Idioma", "file.one": "1 archivo", "file.few": "{n} archivos", "file.many": "{n} archivos",
      
      "moscow.title": "Agencia de traducciones Littera en Moscú — Traducción de documentos",
      "moscow.h1": "Agencia de traducciones Littera en Moscú",
      "moscow.p1": "La Agencia de traducciones Littera ofrece servicios de traducción escrita de documentos y ayuda con la certificación notarial de las traducciones. Los términos, el costo y los plazos de un pedido específico dependen del idioma, el volumen y los requisitos de la organización receptora.",
      "moscow.addressTitle": "Dirección de la oficina de Moscú", "moscow.address": "Moscú, callejón Bobrov, edificio 4, estructura 2.",
      "moscow.phones": "Teléfonos:", "moscow.servicesTitle": "Servicios de la agencia de traducciones",
      "moscow.linkDocs": "Traducción de documentos", "moscow.linkPassport": "Traducción de pasaporte",
      "moscow.linkCertificates": "Traducción de certificados", "moscow.linkNotary": "Certificación notarial de la traducción",
      "moscow.howToTitle": "Cómo aclarar el costo y los plazos",
      "moscow.howToP1": "Comuníquese con la agencia por teléfono o envíe una solicitud a través de",
      "moscow.howToLink": "el formulario de contacto en el sitio web",
      "moscow.howToP2": ". Para una estimación preliminar, especifique el idioma de traducción y el tipo de documento. Los términos finales se confirman después de revisar el documento.",
      "moscow.callBtn": "Llamar", "moscow.callBtn2": "Segundo número", "moscow.submitBtn": "Enviar solicitud",
      "moscow.backHome": "Volver a la página principal", "moscow.footer": "Agencia de traducciones Littera · Moscú",

      "irkutsk.title": "Agencia de traducciones Littera en Irkutsk — Traducción de documentos",
      "irkutsk.h1": "Agencia de traducciones Littera en Irkutsk",
      "irkutsk.p1": "La Agencia de traducciones Littera ofrece servicios de traducción escrita de documentos y ayuda con la certificación notarial de las traducciones. Los términos, el costo y los plazos de un pedido específico dependen del idioma, el volumen y los requisitos de la organización receptora.",
      "irkutsk.addressTitle": "Dirección de la oficina de Irkutsk", "irkutsk.address": "Irkutsk, calle Michurina, edificio 7/2.",
      "irkutsk.phones": "Teléfonos:", "irkutsk.servicesTitle": "Servicios de la agencia de traducciones",
      "irkutsk.linkDocs": "Traducción de documentos", "irkutsk.linkPassport": "Traducción de pasaporte",
      "irkutsk.linkCertificates": "Traducción de certificados", "irkutsk.linkNotary": "Certificación notarial de la traducción",
      "irkutsk.howToTitle": "Cómo aclarar el costo y los plazos",
      "irkutsk.howToP1": "Comuníquese con la agencia por teléfono o envíe una solicitud a través de",
      "irkutsk.howToLink": "el formulario de contacto en el sitio web",
      "irkutsk.howToP2": ". Para una estimación preliminar, especifique el idioma de traducción y el tipo de documento. Los términos finales se confirman después de revisar el documento.",
      "irkutsk.callBtn": "Llamar", "irkutsk.callBtn2": "Segundo número", "irkutsk.submitBtn": "Enviar solicitud",
      "irkutsk.backHome": "Volver a la página principal", "irkutsk.footer": "Agencia de traducciones Littera · Irkutsk"
    }
  };

  // Автоматически заполняем остальные языки (it, pt, nl, pl и т.д.) английским,
  // если для них нет перевода, чтобы избежать пустых мест.
  ['it','pt','nl','pl','cs','ro','hu','bg','el','tr','zh','ja','ko','ar','hr'].forEach(function(l) {
    if (!TRANSLATIONS[l]) {
      TRANSLATIONS[l] = Object.assign({}, TRANSLATIONS.en);
    }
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
    formatFileCount: formatFileCount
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