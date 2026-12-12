(function () {
  'use strict';

  var DEFAULT_LANG = 'ru';
  var SUPPORTED_LANGS = ['ru','en','de','sk','cs','pl','fr','es','it','zh','pt','nl','ro','hu','bg','el','tr','ja','ko','ar','sv','da','no','fi','hr'];
  var FORM_MESSAGES = {
    ru: {sending:"Отправка…", success:"Форма успешно отправлена!", error:"Не удалось отправить заявку. Проверьте данные и попробуйте ещё раз.", fileCount:"Выберите не более 5 файлов.", fileSize:"Размер каждого файла не должен превышать 10 МБ.", required:"Это поле обязательно для заполнения."},
    en: {sending:"Sending…", success:"Your request has been sent successfully!", error:"We could not send your request. Check the details and try again.", fileCount:"Please select no more than 5 files.", fileSize:"Each file must be no larger than 10 MB.", required:"This field is required."},
    de: {sending:"Wird gesendet…", success:"Ihre Anfrage wurde erfolgreich gesendet!", error:"Ihre Anfrage konnte nicht gesendet werden. Bitte prüfen Sie Ihre Angaben und versuchen Sie es erneut.", fileCount:"Bitte wählen Sie höchstens 5 Dateien aus.", fileSize:"Jede Datei darf höchstens 10 MB groß sein.", required:"Dieses Feld ist erforderlich."},
    sk: {sending:"Odosiela sa…", success:"Vaša žiadosť bola úspešne odoslaná!", error:"Žiadosť sa nepodarilo odoslať. Skontrolujte údaje a skúste to znova.", fileCount:"Vyberte najviac 5 súborov.", fileSize:"Každý súbor môže mať najviac 10 MB.", required:"Toto pole je povinné."},
    cs: {sending:"Odesílání…", success:"Vaše žádost byla úspěšně odeslána!", error:"Žádost se nepodařilo odeslat. Zkontrolujte údaje a zkuste to znovu.", fileCount:"Vyberte nejvýše 5 souborů.", fileSize:"Každý soubor může mít maximálně 10 MB.", required:"Toto pole je povinné."},
    pl: {sending:"Wysyłanie…", success:"Zgłoszenie zostało wysłane pomyślnie!", error:"Nie udało się wysłać zgłoszenia. Sprawdź dane i spróbuj ponownie.", fileCount:"Wybierz maksymalnie 5 plików.", fileSize:"Każdy plik może mieć maksymalnie 10 MB.", required:"To pole jest wymagane."},
    fr: {sending:"Envoi en cours…", success:"Votre demande a bien été envoyée !", error:"Impossible d’envoyer votre demande. Vérifiez les informations et réessayez.", fileCount:"Veuillez sélectionner 5 fichiers au maximum.", fileSize:"Chaque fichier ne doit pas dépasser 10 Mo.", required:"Ce champ est obligatoire."},
    es: {sending:"Enviando…", success:"¡La solicitud se ha enviado correctamente!", error:"No se pudo enviar la solicitud. Compruebe los datos e inténtelo de nuevo.", fileCount:"Seleccione un máximo de 5 archivos.", fileSize:"Cada archivo debe pesar como máximo 10 MB.", required:"Este campo es obligatorio."},
    it: {sending:"Invio in corso…", success:"La richiesta è stata inviata correttamente!", error:"Impossibile inviare la richiesta. Controlla i dati e riprova.", fileCount:"Seleziona al massimo 5 file.", fileSize:"Ogni file non deve superare 10 MB.", required:"Questo campo è obbligatorio."},
    zh: {sending:"正在发送…", success:"申请已成功提交！", error:"无法发送申请。请检查填写内容后重试。", fileCount:"最多只能选择 5 个文件。", fileSize:"每个文件不得超过 10 MB。", required:"此字段为必填项。"},
    pt: {sending:"A enviar…", success:"O seu pedido foi enviado com sucesso!", error:"Não foi possível enviar o pedido. Verifique os dados e tente novamente.", fileCount:"Selecione no máximo 5 ficheiros.", fileSize:"Cada ficheiro não pode exceder 10 MB.", required:"Este campo é obrigatório."},
    nl: {sending:"Bezig met verzenden…", success:"Uw aanvraag is succesvol verzonden!", error:"Uw aanvraag kon niet worden verzonden. Controleer de gegevens en probeer het opnieuw.", fileCount:"Selecteer maximaal 5 bestanden.", fileSize:"Elk bestand mag maximaal 10 MB groot zijn.", required:"Dit veld is verplicht."},
    ro: {sending:"Se trimite…", success:"Solicitarea a fost trimisă cu succes!", error:"Solicitarea nu a putut fi trimisă. Verificați datele și încercați din nou.", fileCount:"Selectați cel mult 5 fișiere.", fileSize:"Fiecare fișier poate avea maximum 10 MB.", required:"Acest câmp este obligatoriu."},
    hu: {sending:"Küldés…", success:"A kérelem sikeresen elküldve!", error:"A kérelmet nem sikerült elküldeni. Ellenőrizze az adatokat, majd próbálja újra.", fileCount:"Legfeljebb 5 fájlt válasszon ki.", fileSize:"Egy fájl mérete legfeljebb 10 MB lehet.", required:"A mező kitöltése kötelező."},
    bg: {sending:"Изпращане…", success:"Заявката е изпратена успешно!", error:"Заявката не беше изпратена. Проверете данните и опитайте отново.", fileCount:"Изберете не повече от 5 файла.", fileSize:"Всеки файл трябва да е до 10 MB.", required:"Това поле е задължително."},
    el: {sending:"Αποστολή…", success:"Το αίτημά σας στάλθηκε με επιτυχία!", error:"Δεν ήταν δυνατή η αποστολή του αιτήματος. Ελέγξτε τα στοιχεία και δοκιμάστε ξανά.", fileCount:"Επιλέξτε έως 5 αρχεία.", fileSize:"Κάθε αρχείο πρέπει να είναι έως 10 MB.", required:"Αυτό το πεδίο είναι υποχρεωτικό."},
    tr: {sending:"Gönderiliyor…", success:"Talebiniz başarıyla gönderildi!", error:"Talebiniz gönderilemedi. Bilgileri kontrol edip tekrar deneyin.", fileCount:"En fazla 5 dosya seçin.", fileSize:"Her dosya en fazla 10 MB olmalıdır.", required:"Bu alan zorunludur."},
    ja: {sending:"送信中…", success:"お問い合わせは正常に送信されました！", error:"送信できませんでした。入力内容を確認して、もう一度お試しください。", fileCount:"ファイルは最大5件まで選択できます。", fileSize:"各ファイルは10 MB以下にしてください。", required:"この項目は必須です。"},
    ko: {sending:"전송 중…", success:"문의가 성공적으로 전송되었습니다!", error:"문의 전송에 실패했습니다. 입력 내용을 확인한 후 다시 시도해 주세요.", fileCount:"파일은 최대 5개까지 선택할 수 있습니다.", fileSize:"각 파일은 10MB 이하여야 합니다.", required:"필수 입력 항목입니다."},
    ar: {sending:"جارٍ الإرسال…", success:"تم إرسال طلبك بنجاح!", error:"تعذر إرسال الطلب. يُرجى التحقق من البيانات والمحاولة مرة أخرى.", fileCount:"يرجى اختيار 5 ملفات كحد أقصى.", fileSize:"يجب ألا يتجاوز حجم كل ملف 10 ميغابايت.", required:"هذا الحقل مطلوب."},
    sv: {sending:"Skickar…", success:"Din förfrågan har skickats!", error:"Det gick inte att skicka din förfrågan. Kontrollera uppgifterna och försök igen.", fileCount:"Välj högst 5 filer.", fileSize:"Varje fil får vara högst 10 MB.", required:"Det här fältet är obligatoriskt."},
    da: {sending:"Sender…", success:"Din forespørgsel er sendt!", error:"Din forespørgsel kunne ikke sendes. Kontrollér oplysningerne, og prøv igen.", fileCount:"Vælg højst 5 filer.", fileSize:"Hver fil må højst være 10 MB.", required:"Dette felt er påkrævet."},
    no: {sending:"Sender…", success:"Forespørselen din er sendt!", error:"Forespørselen kunne ikke sendes. Kontroller opplysningene og prøv igjen.", fileCount:"Velg maksimalt 5 filer.", fileSize:"Hver fil kan være maksimalt 10 MB.", required:"Dette feltet er obligatorisk."},
    fi: {sending:"Lähetetään…", success:"Pyyntösi on lähetetty onnistuneesti!", error:"Pyyntöä ei voitu lähettää. Tarkista tiedot ja yritä uudelleen.", fileCount:"Valitse enintään 5 tiedostoa.", fileSize:"Yksittäisen tiedoston koko saa olla enintään 10 Mt.", required:"Tämä kenttä on pakollinen."},
    hr: {sending:"Slanje…", success:"Vaš je zahtjev uspješno poslan!", error:"Zahtjev nije bilo moguće poslati. Provjerite podatke i pokušajte ponovno.", fileCount:"Odaberite najviše 5 datoteka.", fileSize:"Svaka datoteka smije imati najviše 10 MB.", required:"Ovo je obavezno polje."},
  };

  var TRANSLATIONS = {
    ru: {
      "nav.about": "О компании", "nav.advantages": "Преимущества", "nav.reviews": "Отзывы",
      "nav.transcription": "Расшифровка аудио", "nav.officeMoscow": "Офис в Москве", "nav.officeIrkutsk": "Офис в Иркутске",
      "nav.requisites": "Реквизиты", "nav.contacts": "Контакты",
      "reviews.title": "Отзывы наших клиентов на Яндекс.Картах",
      "reviews.button": "Читать на Яндекс.Картах",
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
      "form.submit": "Отправить", "form.success": "Форма успешно отправлена!",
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
      "requisites.bankAddress": "Юридический адрес банка", "requisites.kpp": "КПП", "requisites.bankInn": "ИНН банка",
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

  /* Create language dictionaries before applying their service-page translations. */
  SUPPORTED_LANGS.forEach(function (lang) {
    if (lang === DEFAULT_LANG) return;
    if (!TRANSLATIONS[lang]) TRANSLATIONS[lang] = Object.assign({}, TRANSLATIONS.en);
  });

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



  /* Slovak translations for all four service subpages (88 keys). */
  Object.assign(TRANSLATIONS.sk, {
    "lang.label": "Jazyk",
    "docs.title": "Preklad dokumentov — Prekladateľská agentúra Littera",
    "docs.back": "← Späť na úvodnú stránku",
    "docs.h1": "Preklad dokumentov",
    "docs.p1": "Prekladateľská agentúra Littera prekladá dokumenty z rôznych jazykov. Ponúkame preklady do hlavných európskych jazykov. Pri iných jazykoch alebo osobitných požiadavkách na rozsah, termín či formátovanie stanovíme cenu individuálne.",
    "docs.howToTitle": "Ako si objednať preklad",
    "docs.howToText": "Na predbežné posúdenie nám pošlite fotografiu alebo sken dokumentu. Na orientačný odhad postačuje fotografia. Uveďte tiež cieľový jazyk a informujte nás, či je potrebné notárske overenie alebo iná forma legalizácie.",
    "docs.priceTitle": "Cenník",
    "docs.priceText": "Na stránke je uvedená orientačná cena 700 RUB za jednu štandardnú stranu prekladu (1 800 znakov vrátane medzier) do hlavných európskych jazykov. Konečná cena závisí od jazyka, dokumentu, rozsahu a ďalších požiadaviek. Pred začatím práce si cenu potvrďte.",
    "docs.contactTitle": "Overiť požiadavky a cenu",
    "docs.contactText": "Kontaktujte nás, priložte obrázok dokumentu a uveďte cieľový jazyk. Pred začatím práce si dohodnite konečnú cenu, termín a formát odovzdania.",
    "docs.btnMax": "Napísať nám cez MAX",
    "docs.btnEmail": "Napísať nám e-mail",
    "docs.muted": "Informácie a ceny vychádzajú z údajov na domovskej stránke v čase prípravy tejto stránky. Pred objednaním si overte aktuálne podmienky.",
    "docs.otherServicesTitle": "Ďalšie prekladateľské služby",
    "docs.linkDocs": "Preklad dokumentov",
    "docs.linkPassport": "Preklad pasu",
    "docs.linkCertificates": "Preklad matričných dokladov a osvedčení",
    "docs.linkNotary": "Notárske overenie prekladu",
    "docs.linkTranscription": "Prepis zvukových a videozáznamov",
    "docs.otherServicesText": "Podmienky, rozsah služieb a orientačné ceny sú uvedené na príslušných stránkach.",
    "docs.linkRequisites": "Právne údaje spoločnosti",
    "docs.linkReviews": "Recenzie klientov",
    "passport.title": "Preklad pasu — Prekladateľská agentúra Littera",
    "passport.back": "← Späť na úvodnú stránku",
    "passport.h1": "Preklad pasu",
    "passport.p1": "Prekladateľská agentúra Littera prekladá identifikačnú stranu pasu s fotografiou a osobnými údajmi do hlavných európskych jazykov. Pred objednaním dohodneme cieľový jazyk, požiadavky prijímajúcej inštitúcie, termín a formát dokumentu.",
    "passport.howToTitle": "Ako si objednať preklad",
    "passport.howToText": "Na predbežný odhad nám pošlite kvalitnú fotografiu alebo sken strany pasu s fotografiou a osobnými údajmi. Všetky polia, fotografia, čísla, poznámky a pečiatky musia byť úplne viditeľné. Uveďte cieľový jazyk a krajinu alebo inštitúciu, ktorej preklad predložíte.",
    "passport.priceTitle": "Cenník",
    "passport.priceText": "Na domovskej stránke je uvedená orientačná cena 700 RUB za preklad pasu. Konečná cena závisí od jazyka, požiadaviek na formátovanie a prípadných doplnkových služieb. Cenu a termín potvrdíme po prezretí dokumentu.",
    "passport.contactTitle": "Overiť požiadavky a cenu",
    "passport.contactText": "Kontaktujte nás, priložte obrázok strany pasu a uveďte cieľový jazyk, krajinu, v ktorej bude dokument predložený, a požadovaný termín. Pred začatím práce si dohodnite konečnú cenu, termín a formát odovzdania.",
    "passport.btnMax": "Napísať nám cez MAX",
    "passport.btnEmail": "Napísať nám e-mail",
    "passport.muted": "Pred odoslaním skontrolujte, či sú fotografia, osobné údaje, čísla a poznámky čitateľné. U prijímajúcej inštitúcie si overte požiadavky na preklad a overenie.",
    "passport.otherServicesTitle": "Ďalšie prekladateľské služby",
    "passport.linkDocs": "Preklad dokumentov",
    "passport.linkPassport": "Preklad pasu",
    "passport.linkCertificates": "Preklad matričných dokladov a osvedčení",
    "passport.linkNotary": "Notárske overenie prekladu",
    "passport.linkTranscription": "Prepis zvukových a videozáznamov",
    "passport.otherServicesText": "Podmienky, rozsah služieb a orientačné ceny sú uvedené na príslušných stránkach.",
    "passport.linkRequisites": "Právne údaje spoločnosti",
    "passport.linkReviews": "Recenzie klientov",
    "cert.title": "Preklad matričných dokladov a osvedčení — Agentúra Littera",
    "cert.back": "← Späť na úvodnú stránku",
    "cert.h1": "Preklad matričných dokladov a osvedčení",
    "cert.p1": "Prekladateľská agentúra Littera prekladá rodné, sobášne, rozvodové a úmrtné listy, ako aj potvrdenia o zmene mena. Cieľový jazyk, termín, cenu a požiadavky na formátovanie dohodneme individuálne.",
    "cert.howToTitle": "Ako si objednať preklad",
    "cert.howToText": "Na predbežný odhad nám pošlite kvalitnú fotografiu alebo úplný sken dokladu vrátane zadnej strany a všetkých poznámok. Uveďte cieľový jazyk, krajinu a prijímajúcu inštitúciu, ako aj to, či je potrebné notárske overenie alebo apostila.",
    "cert.priceTitle": "Cenník",
    "cert.priceText": "Cena závisí od jazyka, rozsahu textu, naliehavosti a požiadaviek prijímajúcej inštitúcie. Notárske overenie a ďalšie doplnkové služby sa účtujú osobitne. Konečnú cenu a termín potvrdíme po prezretí dokumentu.",
    "cert.contactTitle": "Overiť požiadavky a cenu",
    "cert.contactText": "Kontaktujte nás, priložte obrázok dokladu a uveďte cieľový jazyk, krajinu, v ktorej bude predložený, a požadovaný termín. Pred začatím práce si dohodnite konečnú cenu, termín a formát odovzdania.",
    "cert.btnMax": "Napísať nám cez MAX",
    "cert.btnEmail": "Napísať nám e-mail",
    "cert.muted": "Pred objednaním si u prijímajúcej inštitúcie overte požiadavky na formát, overenie, apostilu a úplnosť dokumentu.",
    "cert.otherServicesTitle": "Ďalšie prekladateľské služby",
    "cert.linkDocs": "Preklad dokumentov",
    "cert.linkPassport": "Preklad pasu",
    "cert.linkCertificates": "Preklad matričných dokladov a osvedčení",
    "cert.linkNotary": "Notárske overenie prekladu",
    "cert.linkTranscription": "Prepis zvukových a videozáznamov",
    "cert.otherServicesText": "Podmienky, rozsah služieb a orientačné ceny sú uvedené na príslušných stránkach.",
    "cert.linkRequisites": "Právne údaje spoločnosti",
    "cert.linkReviews": "Recenzie klientov",
    "notary.title": "Notárske overenie prekladov — Agentúra Littera",
    "notary.back": "← Späť na úvodnú stránku",
    "notary.h1": "Notárske overenie prekladov",
    "notary.p1": "Prekladateľská agentúra Littera ponúka notárske overenie prekladov. Potreba a forma takéhoto overenia závisia od požiadaviek prijímajúcej inštitúcie a krajiny, v ktorej sa dokument použije.",
    "notary.howToTitle": "Ako si objednať službu",
    "notary.howToText": "Pred objednaním nám oznámte, kde bude dokument predložený a aké požiadavky na overenie vám boli oznámené. Notárske overenie nie je potrebné vždy. Požiadavky si vopred overte, aby ste si vybrali vhodnú službu.",
    "notary.priceTitle": "Cenník",
    "notary.priceText": "Na stránke sú uvedené tieto orientačné ceny notárskeho overenia prekladu: 1 000 RUB v Irkutsku a 1 300 RUB v Moskve. Overovacia doložka a pečiatka prekladateľskej agentúry v cieľovom jazyku sú uvedené ako bezplatné. Pred platbou si overte aktuálnu cenu.",
    "notary.contactTitle": "Overiť požiadavky a cenu",
    "notary.contactText": "Kontaktujte nás, priložte obrázok dokumentu a uveďte cieľový jazyk. Pred začatím práce si dohodnite konečnú cenu, termín a formát odovzdania.",
    "notary.btnMax": "Napísať nám cez MAX",
    "notary.btnEmail": "Napísať nám e-mail",
    "notary.muted": "Informácie a ceny vychádzajú z údajov na domovskej stránke v čase prípravy tejto stránky. Pred objednaním si overte aktuálne podmienky.",
    "notary.otherServicesTitle": "Ďalšie prekladateľské služby",
    "notary.linkDocs": "Preklad dokumentov",
    "notary.linkPassport": "Preklad pasu",
    "notary.linkCertificates": "Preklad matričných dokladov a osvedčení",
    "notary.linkNotary": "Notárske overenie prekladu",
    "notary.linkTranscription": "Prepis zvukových a videozáznamov",
    "notary.otherServicesText": "Podmienky, rozsah služieb a orientačné ceny sú uvedené na príslušných stránkach.",
    "notary.linkRequisites": "Právne údaje spoločnosti",
    "notary.linkReviews": "Recenzie klientov"
  });

  /* Czech translations for all four service subpages (88 keys). */
  Object.assign(TRANSLATIONS.cs, {
    "lang.label": "Jazyk",
    "docs.title": "Překlady dokumentů — Překladatelská agentura Littera",
    "docs.back": "← Zpět na hlavní stránku",
    "docs.h1": "Překlady dokumentů",
    "docs.p1": "Překladatelská agentura Littera překládá dokumenty z různých jazyků. Nabízíme překlady do hlavních evropských jazyků. U ostatních jazyků nebo při zvláštních požadavcích na rozsah, termín či formátování stanovíme cenu individuálně.",
    "docs.howToTitle": "Jak objednat překlad",
    "docs.howToText": "Pro předběžné posouzení nám zašlete fotografii nebo sken dokumentu. Pro orientační odhad postačí fotografie. Uveďte také cílový jazyk a informujte nás, zda je potřeba notářské ověření nebo jiná forma legalizace.",
    "docs.priceTitle": "Ceník",
    "docs.priceText": "Na webu je uvedena orientační cena 700 RUB za jednu standardní stranu překladu (1 800 znaků včetně mezer) do hlavních evropských jazyků. Konečná cena závisí na jazyku, dokumentu, rozsahu a dalších požadavcích. Cenu si potvrďte před zahájením práce.",
    "docs.contactTitle": "Ověřit požadavky a cenu",
    "docs.contactText": "Kontaktujte nás, přiložte obrázek dokumentu a uveďte cílový jazyk. Před zahájením práce si dohodněte konečnou cenu, termín a formát předání.",
    "docs.btnMax": "Napište nám přes MAX",
    "docs.btnEmail": "Napište nám e-mail",
    "docs.muted": "Informace a ceny vycházejí z údajů na hlavní stránce v době přípravy této stránky. Před objednáním si ověřte aktuální podmínky.",
    "docs.otherServicesTitle": "Další překladatelské služby",
    "docs.linkDocs": "Překlady dokumentů",
    "docs.linkPassport": "Překlad pasu",
    "docs.linkCertificates": "Překlad matričních dokladů a osvědčení",
    "docs.linkNotary": "Notářské ověření překladu",
    "docs.linkTranscription": "Přepis zvukových a obrazových záznamů",
    "docs.otherServicesText": "Podmínky, rozsah služeb a orientační ceny jsou uvedeny na příslušných stránkách.",
    "docs.linkRequisites": "Identifikační údaje společnosti",
    "docs.linkReviews": "Recenze klientů",
    "passport.title": "Překlad pasu — Překladatelská agentura Littera",
    "passport.back": "← Zpět na hlavní stránku",
    "passport.h1": "Překlad pasu",
    "passport.p1": "Překladatelská agentura Littera překládá identifikační stránku pasu s fotografií a osobními údaji do hlavních evropských jazyků. Před objednáním se dohodneme na cílovém jazyku, požadavcích přijímající instituce, termínu a formátu dokumentu.",
    "passport.howToTitle": "Jak objednat překlad",
    "passport.howToText": "Pro předběžný odhad nám zašlete kvalitní fotografii nebo sken stránky pasu s fotografií a osobními údaji. Všechna pole, fotografie, čísla, poznámky a razítka musí být zcela viditelné. Uveďte cílový jazyk a zemi nebo instituci, které překlad předložíte.",
    "passport.priceTitle": "Ceník",
    "passport.priceText": "Na hlavní stránce je uvedena orientační cena 700 RUB za překlad pasu. Konečná cena závisí na jazyku, požadavcích na formátování a případných doplňkových službách. Cenu a termín potvrdíme po prohlédnutí dokumentu.",
    "passport.contactTitle": "Ověřit požadavky a cenu",
    "passport.contactText": "Kontaktujte nás, přiložte obrázek stránky pasu a uveďte cílový jazyk, zemi, ve které bude dokument předložen, a požadovaný termín. Před zahájením práce si dohodněte konečnou cenu, termín a formát předání.",
    "passport.btnMax": "Napište nám přes MAX",
    "passport.btnEmail": "Napište nám e-mail",
    "passport.muted": "Před odesláním zkontrolujte, zda jsou fotografie, osobní údaje, čísla a poznámky čitelné. U přijímající instituce si ověřte požadavky na překlad a ověření.",
    "passport.otherServicesTitle": "Další překladatelské služby",
    "passport.linkDocs": "Překlady dokumentů",
    "passport.linkPassport": "Překlad pasu",
    "passport.linkCertificates": "Překlad matričních dokladů a osvědčení",
    "passport.linkNotary": "Notářské ověření překladu",
    "passport.linkTranscription": "Přepis zvukových a obrazových záznamů",
    "passport.otherServicesText": "Podmínky, rozsah služeb a orientační ceny jsou uvedeny na příslušných stránkách.",
    "passport.linkRequisites": "Identifikační údaje společnosti",
    "passport.linkReviews": "Recenze klientů",
    "cert.title": "Překlad matričních dokladů a osvědčení — Agentura Littera",
    "cert.back": "← Zpět na hlavní stránku",
    "cert.h1": "Překlad matričních dokladů a osvědčení",
    "cert.p1": "Překladatelská agentura Littera překládá rodné, oddací, rozvodové a úmrtní listy i potvrzení o změně jména. Cílový jazyk, termín, cenu a požadavky na formátování dohodneme individuálně.",
    "cert.howToTitle": "Jak objednat překlad",
    "cert.howToText": "Pro předběžný odhad nám zašlete kvalitní fotografii nebo úplný sken dokladu včetně zadní strany a všech poznámek. Uveďte cílový jazyk, zemi a přijímající instituci a také to, zda je potřeba notářské ověření nebo apostila.",
    "cert.priceTitle": "Ceník",
    "cert.priceText": "Cena závisí na jazyku, rozsahu textu, naléhavosti a požadavcích přijímající instituce. Notářské ověření a další doplňkové služby se účtují samostatně. Konečnou cenu a termín potvrdíme po prohlédnutí dokumentu.",
    "cert.contactTitle": "Ověřit požadavky a cenu",
    "cert.contactText": "Kontaktujte nás, přiložte obrázek dokladu a uveďte cílový jazyk, zemi, ve které bude předložen, a požadovaný termín. Před zahájením práce si dohodněte konečnou cenu, termín a formát předání.",
    "cert.btnMax": "Napište nám přes MAX",
    "cert.btnEmail": "Napište nám e-mail",
    "cert.muted": "Před objednáním si u přijímající instituce ověřte požadavky na formát, ověření, apostilu a úplnost dokumentu.",
    "cert.otherServicesTitle": "Další překladatelské služby",
    "cert.linkDocs": "Překlady dokumentů",
    "cert.linkPassport": "Překlad pasu",
    "cert.linkCertificates": "Překlad matričních dokladů a osvědčení",
    "cert.linkNotary": "Notářské ověření překladu",
    "cert.linkTranscription": "Přepis zvukových a obrazových záznamů",
    "cert.otherServicesText": "Podmínky, rozsah služeb a orientační ceny jsou uvedeny na příslušných stránkách.",
    "cert.linkRequisites": "Identifikační údaje společnosti",
    "cert.linkReviews": "Recenze klientů",
    "notary.title": "Notářské ověření překladů — Agentura Littera",
    "notary.back": "← Zpět na hlavní stránku",
    "notary.h1": "Notářské ověření překladů",
    "notary.p1": "Překladatelská agentura Littera nabízí notářské ověření překladů. Potřeba a forma takového ověření závisí na požadavcích přijímající instituce a země, ve které bude dokument použit.",
    "notary.howToTitle": "Jak objednat službu",
    "notary.howToText": "Před objednáním nám sdělte, kde bude dokument předložen a jaké požadavky na ověření vám byly sděleny. Notářské ověření není vždy nutné. Požadavky si předem ověřte, abyste zvolili vhodnou službu.",
    "notary.priceTitle": "Ceník",
    "notary.priceText": "Na webu jsou uvedeny tyto orientační ceny notářského ověření překladu: 1 000 RUB v Irkutsku a 1 300 RUB v Moskvě. Ověřovací doložka a razítko překladatelské agentury v cílovém jazyce jsou uvedeny jako bezplatné. Před platbou si ověřte aktuální cenu.",
    "notary.contactTitle": "Ověřit požadavky a cenu",
    "notary.contactText": "Kontaktujte nás, přiložte obrázek dokumentu a uveďte cílový jazyk. Před zahájením práce si dohodněte konečnou cenu, termín a formát předání.",
    "notary.btnMax": "Napište nám přes MAX",
    "notary.btnEmail": "Napište nám e-mail",
    "notary.muted": "Informace a ceny vycházejí z údajů na hlavní stránce v době přípravy této stránky. Před objednáním si ověřte aktuální podmínky.",
    "notary.otherServicesTitle": "Další překladatelské služby",
    "notary.linkDocs": "Překlady dokumentů",
    "notary.linkPassport": "Překlad pasu",
    "notary.linkCertificates": "Překlad matričních dokladů a osvědčení",
    "notary.linkNotary": "Notářské ověření překladu",
    "notary.linkTranscription": "Přepis zvukových a obrazových záznamů",
    "notary.otherServicesText": "Podmínky, rozsah služeb a orientační ceny jsou uvedeny na příslušných stránkách.",
    "notary.linkRequisites": "Identifikační údaje společnosti",
    "notary.linkReviews": "Recenze klientů"
  });
  /* Polish translations for all four service subpages (88 keys). */
  Object.assign(TRANSLATIONS.pl, {
    "lang.label": "Język",
    "docs.title": "Tłumaczenie dokumentów — Biuro tłumaczeń Littera",
    "docs.back": "← Powrót na stronę główną",
    "docs.h1": "Tłumaczenie dokumentów",
    "docs.p1": "Biuro tłumaczeń Littera tłumaczy dokumenty z różnych języków. Oferujemy tłumaczenia na najważniejsze języki europejskie. W przypadku pozostałych języków lub szczególnych wymagań dotyczących zakresu, terminu czy formatowania cenę ustalamy indywidualnie.",
    "docs.howToTitle": "Jak zamówić tłumaczenie",
    "docs.howToText": "Aby uzyskać wstępną wycenę, prześlij nam zdjęcie lub skan dokumentu. Do orientacyjnej wyceny wystarczy zdjęcie. Podaj również język docelowy i poinformuj nas, czy wymagane jest poświadczenie notarialne lub inna forma legalizacji.",
    "docs.priceTitle": "Cennik",
    "docs.priceText": "Na stronie podano orientacyjną cenę 700 RUB za jedną standardową stronę tłumaczenia (1800 znaków ze spacjami) na najważniejsze języki europejskie. Ostateczna cena zależy od języka, rodzaju dokumentu, objętości i dodatkowych wymagań. Potwierdź cenę przed rozpoczęciem realizacji.",
    "docs.contactTitle": "Sprawdź wymagania i cenę",
    "docs.contactText": "Skontaktuj się z nami, załącz zdjęcie dokumentu i podaj język docelowy. Przed rozpoczęciem pracy uzgodnij ostateczną cenę, termin i format przekazania tłumaczenia.",
    "docs.btnMax": "Napisz do nas przez MAX",
    "docs.btnEmail": "Napisz do nas e-mail",
    "docs.muted": "Informacje i ceny pochodzą z danych na stronie głównej aktualnych w chwili przygotowania tej podstrony. Przed złożeniem zamówienia sprawdź aktualne warunki.",
    "docs.otherServicesTitle": "Pozostałe usługi tłumaczeniowe",
    "docs.linkDocs": "Tłumaczenie dokumentów",
    "docs.linkPassport": "Tłumaczenie paszportu",
    "docs.linkCertificates": "Tłumaczenie aktów stanu cywilnego i zaświadczeń",
    "docs.linkNotary": "Poświadczenie notarialne tłumaczenia",
    "docs.linkTranscription": "Transkrypcja nagrań audio i wideo",
    "docs.otherServicesText": "Warunki, zakres usług i orientacyjne ceny podano na odpowiednich podstronach.",
    "docs.linkRequisites": "Dane identyfikacyjne firmy",
    "docs.linkReviews": "Opinie klientów",
    "passport.title": "Tłumaczenie paszportu — Biuro tłumaczeń Littera",
    "passport.back": "← Powrót na stronę główną",
    "passport.h1": "Tłumaczenie paszportu",
    "passport.p1": "Biuro tłumaczeń Littera tłumaczy stronę paszportu ze zdjęciem i danymi osobowymi na najważniejsze języki europejskie. Przed złożeniem zamówienia uzgadniamy język docelowy, wymagania instytucji przyjmującej dokument, termin i format dokumentu.",
    "passport.howToTitle": "Jak zamówić tłumaczenie",
    "passport.howToText": "Aby uzyskać wstępną wycenę, prześlij nam wyraźne zdjęcie lub skan strony paszportu ze zdjęciem i danymi osobowymi. Wszystkie pola, zdjęcie, numery, adnotacje i pieczęcie muszą być w pełni widoczne. Podaj język docelowy oraz kraj lub instytucję, której przedstawisz tłumaczenie.",
    "passport.priceTitle": "Cennik",
    "passport.priceText": "Na stronie głównej podano orientacyjną cenę 700 RUB za tłumaczenie paszportu. Ostateczna cena zależy od języka, wymagań dotyczących formatowania i ewentualnych usług dodatkowych. Cenę i termin potwierdzimy po zapoznaniu się z dokumentem.",
    "passport.contactTitle": "Sprawdź wymagania i cenę",
    "passport.contactText": "Skontaktuj się z nami, załącz zdjęcie strony paszportu i podaj język docelowy, kraj, w którym dokument będzie przedstawiany, oraz wymagany termin. Przed rozpoczęciem pracy uzgodnij ostateczną cenę, termin i format przekazania tłumaczenia.",
    "passport.btnMax": "Napisz do nas przez MAX",
    "passport.btnEmail": "Napisz do nas e-mail",
    "passport.muted": "Przed wysłaniem sprawdź, czy zdjęcie, dane osobowe, numery i adnotacje są czytelne. U instytucji przyjmującej dokument potwierdź wymagania dotyczące tłumaczenia i poświadczenia.",
    "passport.otherServicesTitle": "Pozostałe usługi tłumaczeniowe",
    "passport.linkDocs": "Tłumaczenie dokumentów",
    "passport.linkPassport": "Tłumaczenie paszportu",
    "passport.linkCertificates": "Tłumaczenie aktów stanu cywilnego i zaświadczeń",
    "passport.linkNotary": "Poświadczenie notarialne tłumaczenia",
    "passport.linkTranscription": "Transkrypcja nagrań audio i wideo",
    "passport.otherServicesText": "Warunki, zakres usług i orientacyjne ceny podano na odpowiednich podstronach.",
    "passport.linkRequisites": "Dane identyfikacyjne firmy",
    "passport.linkReviews": "Opinie klientów",
    "cert.title": "Tłumaczenie aktów stanu cywilnego i zaświadczeń — Biuro Littera",
    "cert.back": "← Powrót na stronę główną",
    "cert.h1": "Tłumaczenie aktów stanu cywilnego i zaświadczeń",
    "cert.p1": "Biuro tłumaczeń Littera tłumaczy akty urodzenia, małżeństwa, rozwodu i zgonu, a także zaświadczenia o zmianie nazwiska. Język docelowy, termin, cenę i wymagania dotyczące formatowania ustalamy indywidualnie.",
    "cert.howToTitle": "Jak zamówić tłumaczenie",
    "cert.howToText": "Aby uzyskać wstępną wycenę, prześlij nam wyraźne zdjęcie lub kompletny skan dokumentu, w tym jego odwrotnej strony i wszystkich adnotacji. Podaj język docelowy, kraj i instytucję przyjmującą dokument, a także informację, czy wymagane jest poświadczenie notarialne lub apostille.",
    "cert.priceTitle": "Cennik",
    "cert.priceText": "Cena zależy od języka, objętości tekstu, pilności zlecenia i wymagań instytucji przyjmującej dokument. Poświadczenie notarialne i inne usługi dodatkowe są rozliczane osobno. Ostateczną cenę i termin potwierdzimy po zapoznaniu się z dokumentem.",
    "cert.contactTitle": "Sprawdź wymagania i cenę",
    "cert.contactText": "Skontaktuj się z nami, załącz zdjęcie dokumentu i podaj język docelowy, kraj, w którym dokument będzie przedstawiany, oraz wymagany termin. Przed rozpoczęciem pracy uzgodnij ostateczną cenę, termin i format przekazania tłumaczenia.",
    "cert.btnMax": "Napisz do nas przez MAX",
    "cert.btnEmail": "Napisz do nas e-mail",
    "cert.muted": "Przed złożeniem zamówienia sprawdź w instytucji przyjmującej dokument wymagania dotyczące formatu, poświadczenia, apostille i kompletności dokumentu.",
    "cert.otherServicesTitle": "Pozostałe usługi tłumaczeniowe",
    "cert.linkDocs": "Tłumaczenie dokumentów",
    "cert.linkPassport": "Tłumaczenie paszportu",
    "cert.linkCertificates": "Tłumaczenie aktów stanu cywilnego i zaświadczeń",
    "cert.linkNotary": "Poświadczenie notarialne tłumaczenia",
    "cert.linkTranscription": "Transkrypcja nagrań audio i wideo",
    "cert.otherServicesText": "Warunki, zakres usług i orientacyjne ceny podano na odpowiednich podstronach.",
    "cert.linkRequisites": "Dane identyfikacyjne firmy",
    "cert.linkReviews": "Opinie klientów",
    "notary.title": "Notarialne poświadczenie tłumaczeń — Biuro Littera",
    "notary.back": "← Powrót na stronę główną",
    "notary.h1": "Notarialne poświadczenie tłumaczeń",
    "notary.p1": "Biuro tłumaczeń Littera oferuje notarialne poświadczenie tłumaczeń. Potrzeba i forma takiego poświadczenia zależą od wymagań instytucji przyjmującej dokument oraz kraju, w którym dokument będzie używany.",
    "notary.howToTitle": "Jak zamówić usługę",
    "notary.howToText": "Przed złożeniem zamówienia poinformuj nas, gdzie dokument będzie przedstawiany i jakie wymagania dotyczące poświadczenia zostały określone. Poświadczenie notarialne nie zawsze jest konieczne. Sprawdź wymagania z wyprzedzeniem, aby wybrać odpowiednią usługę.",
    "notary.priceTitle": "Cennik",
    "notary.priceText": "Na stronie podano następujące orientacyjne ceny notarialnego poświadczenia tłumaczenia: 1000 RUB w Irkucku i 1300 RUB w Moskwie. Klauzula poświadczająca i pieczęć biura tłumaczeń w języku docelowym są wskazane jako bezpłatne. Przed dokonaniem płatności sprawdź aktualną cenę.",
    "notary.contactTitle": "Sprawdź wymagania i cenę",
    "notary.contactText": "Skontaktuj się z nami, załącz zdjęcie dokumentu i podaj język docelowy. Przed rozpoczęciem pracy uzgodnij ostateczną cenę, termin i format przekazania tłumaczenia.",
    "notary.btnMax": "Napisz do nas przez MAX",
    "notary.btnEmail": "Napisz do nas e-mail",
    "notary.muted": "Informacje i ceny pochodzą z danych na stronie głównej aktualnych w chwili przygotowania tej podstrony. Przed złożeniem zamówienia sprawdź aktualne warunki.",
    "notary.otherServicesTitle": "Pozostałe usługi tłumaczeniowe",
    "notary.linkDocs": "Tłumaczenie dokumentów",
    "notary.linkPassport": "Tłumaczenie paszportu",
    "notary.linkCertificates": "Tłumaczenie aktów stanu cywilnego i zaświadczeń",
    "notary.linkNotary": "Poświadczenie notarialne tłumaczenia",
    "notary.linkTranscription": "Transkrypcja nagrań audio i wideo",
    "notary.otherServicesText": "Warunki, zakres usług i orientacyjne ceny podano na odpowiednich podstronach.",
    "notary.linkRequisites": "Dane identyfikacyjne firmy",
    "notary.linkReviews": "Opinie klientów"
  });
  /* Dutch translations for all four service subpages (88 keys). */
  Object.assign(TRANSLATIONS.nl, {
    "lang.label": "Taal",
    "docs.title": "Documentvertalingen — Vertaalbureau Littera",
    "docs.back": "← Terug naar de homepage",
    "docs.h1": "Documentvertalingen",
    "docs.p1": "Vertaalbureau Littera vertaalt documenten uit verschillende talen. Wij bieden vertalingen naar de belangrijkste Europese talen. Voor andere talen of bijzondere eisen aan omvang, levertijd of opmaak stellen wij de prijs individueel vast.",
    "docs.howToTitle": "Een vertaling bestellen",
    "docs.howToText": "Stuur ons een foto of scan van het document voor een eerste beoordeling. Voor een globale prijsindicatie is een foto voldoende. Vermeld ook de doeltaal en geef aan of een notariële bekrachtiging of een andere vorm van legalisatie nodig is.",
    "docs.priceTitle": "Tarieven",
    "docs.priceText": "Op de website staat een richtprijs van 700 RUB per standaardvertaalpagina (1.800 tekens inclusief spaties) voor de belangrijkste Europese talen. De definitieve prijs is afhankelijk van de taal, het document, de omvang en eventuele aanvullende eisen. Laat de prijs bevestigen voordat het werk begint.",
    "docs.contactTitle": "Vraag de vereisten en prijs op",
    "docs.contactText": "Neem contact met ons op, voeg een afbeelding van het document toe en vermeld de doeltaal. Spreek vóór aanvang van de werkzaamheden de definitieve prijs, levertijd en leveringsvorm af.",
    "docs.btnMax": "Bericht ons via MAX",
    "docs.btnEmail": "Stuur ons een e-mail",
    "docs.muted": "De informatie en tarieven zijn gebaseerd op de gegevens op de homepage op het moment waarop deze pagina is opgesteld. Controleer vóór het bestellen de actuele voorwaarden.",
    "docs.otherServicesTitle": "Andere vertaaldiensten",
    "docs.linkDocs": "Documentvertalingen",
    "docs.linkPassport": "Paspoortvertaling",
    "docs.linkCertificates": "Vertaling van akten en certificaten",
    "docs.linkNotary": "Notariële bekrachtiging van vertalingen",
    "docs.linkTranscription": "Transcriptie van audio- en video-opnamen",
    "docs.otherServicesText": "De voorwaarden, omvang van de diensten en richtprijzen staan op de betreffende pagina's.",
    "docs.linkRequisites": "Bedrijfsgegevens",
    "docs.linkReviews": "Klantbeoordelingen",
    "passport.title": "Paspoortvertaling — Vertaalbureau Littera",
    "passport.back": "← Terug naar de homepage",
    "passport.h1": "Paspoortvertaling",
    "passport.p1": "Vertaalbureau Littera vertaalt de identificatiepagina van een paspoort met foto en persoonsgegevens naar de belangrijkste Europese talen. Voor de bestelling stemmen wij de doeltaal, de eisen van de ontvangende instantie, de levertijd en de documentopmaak met u af.",
    "passport.howToTitle": "Een vertaling bestellen",
    "passport.howToText": "Stuur ons voor een eerste prijsindicatie een duidelijke foto of scan van de paspoortpagina met foto en persoonsgegevens. Alle velden, de foto, nummers, aantekeningen en stempels moeten volledig zichtbaar zijn. Vermeld de doeltaal en het land of de instantie waaraan u de vertaling zult overleggen.",
    "passport.priceTitle": "Tarieven",
    "passport.priceText": "Op de homepage staat een richtprijs van 700 RUB voor een paspoortvertaling. De definitieve prijs is afhankelijk van de taal, de opmaakeisen en eventuele aanvullende diensten. Na beoordeling van het document bevestigen wij de prijs en levertijd.",
    "passport.contactTitle": "Vraag de vereisten en prijs op",
    "passport.contactText": "Neem contact met ons op, voeg een afbeelding van de paspoortpagina toe en vermeld de doeltaal, het land waar het document wordt ingediend en de gewenste levertijd. Spreek vóór aanvang de definitieve prijs, levertijd en leveringsvorm af.",
    "passport.btnMax": "Bericht ons via MAX",
    "passport.btnEmail": "Stuur ons een e-mail",
    "passport.muted": "Controleer vóór verzending of de foto, persoonsgegevens, nummers en aantekeningen leesbaar zijn. Vraag de ontvangende instantie naar de vereisten voor vertaling en bekrachtiging.",
    "passport.otherServicesTitle": "Andere vertaaldiensten",
    "passport.linkDocs": "Documentvertalingen",
    "passport.linkPassport": "Paspoortvertaling",
    "passport.linkCertificates": "Vertaling van akten en certificaten",
    "passport.linkNotary": "Notariële bekrachtiging van vertalingen",
    "passport.linkTranscription": "Transcriptie van audio- en video-opnamen",
    "passport.otherServicesText": "De voorwaarden, omvang van de diensten en richtprijzen staan op de betreffende pagina's.",
    "passport.linkRequisites": "Bedrijfsgegevens",
    "passport.linkReviews": "Klantbeoordelingen",
    "cert.title": "Vertaling van akten en certificaten — Vertaalbureau Littera",
    "cert.back": "← Terug naar de homepage",
    "cert.h1": "Vertaling van akten en certificaten",
    "cert.p1": "Vertaalbureau Littera vertaalt geboorte-, huwelijks-, echtscheidings- en overlijdensakten, evenals verklaringen over naamswijzigingen. De doeltaal, levertijd, prijs en opmaakeisen worden individueel afgesproken.",
    "cert.howToTitle": "Een vertaling bestellen",
    "cert.howToText": "Stuur ons voor een eerste prijsindicatie een duidelijke foto of volledige scan van het document, inclusief de achterkant en alle aantekeningen. Vermeld de doeltaal, het land en de ontvangende instantie, en geef aan of een notariële bekrachtiging of apostille nodig is.",
    "cert.priceTitle": "Tarieven",
    "cert.priceText": "De prijs is afhankelijk van de taal, de hoeveelheid tekst, de spoed en de eisen van de ontvangende instantie. Notariële bekrachtiging en andere aanvullende diensten worden afzonderlijk berekend. Na beoordeling van het document bevestigen wij de definitieve prijs en levertijd.",
    "cert.contactTitle": "Vraag de vereisten en prijs op",
    "cert.contactText": "Neem contact met ons op, voeg een afbeelding van het document toe en vermeld de doeltaal, het land waar het document wordt ingediend en de gewenste levertijd. Spreek vóór aanvang de definitieve prijs, levertijd en leveringsvorm af.",
    "cert.btnMax": "Bericht ons via MAX",
    "cert.btnEmail": "Stuur ons een e-mail",
    "cert.muted": "Controleer vóór het bestellen bij de ontvangende instantie de eisen voor opmaak, bekrachtiging, apostille en volledigheid van het document.",
    "cert.otherServicesTitle": "Andere vertaaldiensten",
    "cert.linkDocs": "Documentvertalingen",
    "cert.linkPassport": "Paspoortvertaling",
    "cert.linkCertificates": "Vertaling van akten en certificaten",
    "cert.linkNotary": "Notariële bekrachtiging van vertalingen",
    "cert.linkTranscription": "Transcriptie van audio- en video-opnamen",
    "cert.otherServicesText": "De voorwaarden, omvang van de diensten en richtprijzen staan op de betreffende pagina's.",
    "cert.linkRequisites": "Bedrijfsgegevens",
    "cert.linkReviews": "Klantbeoordelingen",
    "notary.title": "Notariële bekrachtiging van vertalingen — Vertaalbureau Littera",
    "notary.back": "← Terug naar de homepage",
    "notary.h1": "Notariële bekrachtiging van vertalingen",
    "notary.p1": "Vertaalbureau Littera biedt notariële bekrachtiging van vertalingen. Of en in welke vorm bekrachtiging nodig is, hangt af van de eisen van de ontvangende instantie en het land waarin het document wordt gebruikt.",
    "notary.howToTitle": "De dienst bestellen",
    "notary.howToText": "Vertel ons vóór het bestellen waar het document wordt ingediend en welke eisen aan de bekrachtiging zijn gesteld. Notariële bekrachtiging is niet altijd nodig. Controleer de vereisten vooraf om de juiste dienst te kiezen.",
    "notary.priceTitle": "Tarieven",
    "notary.priceText": "Op de website staan de volgende richtprijzen voor notariële bekrachtiging van een vertaling: 1.000 RUB in Irkoetsk en 1.300 RUB in Moskou. De bekrachtigingsverklaring en het stempel van het vertaalbureau in de doeltaal worden als gratis vermeld. Controleer de actuele prijs vóór betaling.",
    "notary.contactTitle": "Vraag de vereisten en prijs op",
    "notary.contactText": "Neem contact met ons op, voeg een afbeelding van het document toe en vermeld de doeltaal. Spreek vóór aanvang de definitieve prijs, levertijd en leveringsvorm af.",
    "notary.btnMax": "Bericht ons via MAX",
    "notary.btnEmail": "Stuur ons een e-mail",
    "notary.muted": "De informatie en tarieven zijn gebaseerd op de gegevens op de homepage op het moment waarop deze pagina is opgesteld. Controleer vóór het bestellen de actuele voorwaarden.",
    "notary.otherServicesTitle": "Andere vertaaldiensten",
    "notary.linkDocs": "Documentvertalingen",
    "notary.linkPassport": "Paspoortvertaling",
    "notary.linkCertificates": "Vertaling van akten en certificaten",
    "notary.linkNotary": "Notariële bekrachtiging van vertalingen",
    "notary.linkTranscription": "Transcriptie van audio- en video-opnamen",
    "notary.otherServicesText": "De voorwaarden, omvang van de diensten en richtprijzen staan op de betreffende pagina's.",
    "notary.linkRequisites": "Bedrijfsgegevens",
    "notary.linkReviews": "Klantbeoordelingen"
  });

  Object.assign(TRANSLATIONS.pt, {
    "lang.label": "Idioma",
    "cert.title": "Tradução de certidões — Agência de Tradução «Littera»",
    "cert.back": "← Voltar à página inicial",
    "cert.h1": "Tradução de certidões",
    "cert.p1": "A agência de tradução «Littera» traduz certidões de nascimento, casamento, divórcio, óbito e alteração de nome. O idioma, o prazo, o preço e os requisitos de formatação são acordados individualmente.",
    "cert.howToTitle": "Como fazer um pedido",
    "cert.howToText": "Envie-nos uma fotografia nítida ou uma digitalização da certidão completa, incluindo o verso e todos os carimbos. Indique o idioma de destino, o país e a entidade onde o documento será apresentado, bem como se necessita de reconhecimento notarial ou apostila.",
    "cert.priceTitle": "Preço",
    "cert.priceText": "O preço depende do idioma, da extensão do texto, da urgência e dos requisitos da entidade destinatária. O reconhecimento notarial e outros serviços adicionais são calculados separadamente. Confirmaremos o preço final e o prazo depois de analisarmos o documento.",
    "cert.contactTitle": "Esclarecer os requisitos e o preço",
    "cert.contactText": "Contacte-nos, anexe uma imagem da certidão e indique o idioma de destino, o país onde será apresentada e o prazo pretendido. Antes de iniciarmos o trabalho, confirme o preço final, o prazo e o formato de entrega.",
    "cert.btnMax": "Contacte-nos pelo MAX",
    "cert.btnEmail": "Enviar um e-mail",
    "cert.muted": "Antes de fazer o pedido, verifique os requisitos da instituição destinatária: formato, certificação, apostila e integridade do documento.",
    "cert.otherServicesTitle": "Outros serviços de tradução",
    "cert.linkDocs": "Tradução de documentos",
    "cert.linkPassport": "Tradução de passaportes",
    "cert.linkCertificates": "Tradução de certidões",
    "cert.linkNotary": "Reconhecimento notarial de traduções",
    "cert.linkTranscription": "Transcrição de áudio e vídeo",
    "cert.otherServicesText": "As condições, o âmbito e os preços indicativos dos serviços são apresentados em páginas separadas.",
    "cert.linkRequisites": "Dados da empresa",
    "cert.linkReviews": "Opiniões dos clientes",
    "docs.title": "Tradução de documentos — Agência de Tradução «Littera»",
    "docs.back": "← Voltar à página inicial",
    "docs.h1": "Tradução de documentos",
    "docs.p1": "A agência de tradução «Littera» presta serviços de tradução de documentos de e para línguas estrangeiras. O site apresenta tarifas para as principais línguas europeias; para outros idiomas, volumes, prazos e requisitos de formatação, o preço é acordado individualmente.",
    "docs.howToTitle": "Como fazer um pedido",
    "docs.howToText": "Para uma avaliação inicial, envie-nos uma fotografia ou digitalização do documento. Uma fotografia é suficiente para uma estimativa preliminar. Indique também o idioma de destino e se necessita de reconhecimento notarial ou de outra formalidade.",
    "docs.priceTitle": "Preço",
    "docs.priceText": "O site indica um preço orientativo de 700 RUB por página padrão de tradução (1.800 caracteres, incluindo espaços) para as principais línguas europeias. O preço final depende do idioma, do documento, do volume e dos requisitos adicionais. Confirme o preço antes de iniciar o trabalho.",
    "docs.contactTitle": "Confirmar os requisitos e o preço",
    "docs.contactText": "Contacte-nos, anexe uma imagem do documento e indique o idioma de destino. Antes de iniciarmos, confirme o preço final, o prazo de execução e o formato de entrega.",
    "docs.btnMax": "Contacte-nos pelo MAX",
    "docs.btnEmail": "Enviar um e-mail",
    "docs.muted": "As informações e os preços baseiam-se na página inicial do site à data da preparação deste texto. Confirme as condições em vigor antes de fazer o pedido.",
    "docs.otherServicesTitle": "Outros serviços de tradução",
    "docs.linkDocs": "Tradução de documentos",
    "docs.linkPassport": "Tradução de passaportes",
    "docs.linkCertificates": "Tradução de certidões",
    "docs.linkNotary": "Reconhecimento notarial de traduções",
    "docs.linkTranscription": "Transcrição de áudio e vídeo",
    "docs.otherServicesText": "As condições, o âmbito e os preços indicativos dos serviços são apresentados em páginas separadas.",
    "docs.linkRequisites": "Dados da empresa",
    "docs.linkReviews": "Opiniões dos clientes",
    "notary.title": "Reconhecimento notarial de traduções — Agência «Littera»",
    "notary.back": "← Voltar à página inicial",
    "notary.h1": "Reconhecimento notarial de traduções",
    "notary.p1": "A agência de tradução «Littera» presta serviços de reconhecimento notarial de traduções. A necessidade de reconhecimento e a forma exigida dependem dos requisitos da entidade destinatária e do país onde o documento será utilizado.",
    "notary.howToTitle": "Como fazer um pedido",
    "notary.howToText": "Antes de fazer o pedido, indique-nos onde o documento será apresentado e quais os requisitos de certificação que lhe foram comunicados. O reconhecimento notarial não é necessário em todos os casos; por isso, verifique previamente os requisitos para escolher o serviço adequado.",
    "notary.priceTitle": "Preço",
    "notary.priceText": "O site indica os seguintes preços para o reconhecimento notarial: 1.000 RUB em Irkutsk e 1.300 RUB em Moscovo. A certificação e o carimbo da agência de tradução no idioma de destino são indicados como gratuitos. Confirme o preço em vigor antes de efetuar o pagamento.",
    "notary.contactTitle": "Confirmar os requisitos e o preço",
    "notary.contactText": "Contacte-nos, anexe uma imagem do documento e indique o idioma de destino. Antes de iniciarmos, confirme o preço final, o prazo de execução e o formato de entrega.",
    "notary.btnMax": "Contacte-nos pelo MAX",
    "notary.btnEmail": "Enviar um e-mail",
    "notary.muted": "As informações e os preços baseiam-se na página inicial do site à data da preparação deste texto. Confirme as condições em vigor antes de fazer o pedido.",
    "notary.otherServicesTitle": "Outros serviços de tradução",
    "notary.linkDocs": "Tradução de documentos",
    "notary.linkPassport": "Tradução de passaportes",
    "notary.linkCertificates": "Tradução de certidões",
    "notary.linkNotary": "Reconhecimento notarial de traduções",
    "notary.linkTranscription": "Transcrição de áudio e vídeo",
    "notary.otherServicesText": "As condições, o âmbito e os preços indicativos dos serviços são apresentados em páginas separadas.",
    "notary.linkRequisites": "Dados da empresa",
    "notary.linkReviews": "Opiniões dos clientes",
    "passport.title": "Tradução de passaportes — Agência de Tradução «Littera»",
    "passport.back": "← Voltar à página inicial",
    "passport.h1": "Tradução de passaportes",
    "passport.p1": "A agência de tradução «Littera» traduz a página do passaporte que contém a fotografia e os dados pessoais para as principais línguas europeias. Antes de aceitar o pedido, confirmamos o idioma de destino, os requisitos da entidade destinatária, o prazo e o formato do documento.",
    "passport.howToTitle": "Como fazer um pedido",
    "passport.howToText": "Para uma avaliação inicial, envie-nos uma fotografia nítida ou uma digitalização da página do passaporte onde constam a fotografia e os dados pessoais. Certifique-se de que todos os campos, a fotografia, os números, as anotações e os carimbos estão perfeitamente legíveis. Indique o idioma de destino e o país ou a entidade onde a tradução será apresentada.",
    "passport.priceTitle": "Preço",
    "passport.priceText": "O site indica um preço orientativo de 700 RUB pela tradução do passaporte. O custo final depende do idioma, dos requisitos de formatação e dos serviços adicionais. Confirme o preço e o prazo depois de analisarmos o documento.",
    "passport.contactTitle": "Confirmar os requisitos e o preço",
    "passport.contactText": "Contacte-nos, anexe uma imagem da página do passaporte e indique o idioma de destino, o país onde será apresentado e o prazo pretendido. Antes de iniciarmos, confirme o preço final, o prazo de execução e o formato de entrega.",
    "passport.btnMax": "Contacte-nos pelo MAX",
    "passport.btnEmail": "Enviar um e-mail",
    "passport.muted": "Antes de enviar o documento, verifique se a fotografia, os dados pessoais, os números e as anotações estão legíveis. Confirme junto da entidade destinatária os requisitos de tradução e certificação.",
    "passport.otherServicesTitle": "Outros serviços de tradução",
    "passport.linkDocs": "Tradução de documentos",
    "passport.linkPassport": "Tradução de passaportes",
    "passport.linkCertificates": "Tradução de certidões",
    "passport.linkNotary": "Reconhecimento notarial de traduções",
    "passport.linkTranscription": "Transcrição de áudio e vídeo",
    "passport.otherServicesText": "As condições, o âmbito e os preços indicativos dos serviços são apresentados em páginas separadas.",
    "passport.linkRequisites": "Dados da empresa",
    "passport.linkReviews": "Opiniões dos clientes"
  });
  Object.assign(TRANSLATIONS.es, {
  "lang.label": "Idioma",
  "cert.title": "Traducción de certificados — Agencia de traducción «Littera»",
  "cert.back": "← Volver al inicio",
  "cert.h1": "Traducción de certificados",
  "cert.p1": "La agencia de traducción «Littera» traduce certificados de nacimiento, matrimonio, divorcio, defunción y cambio de nombre. El idioma, el plazo, el precio y los requisitos de formato se acuerdan individualmente.",
  "cert.howToTitle": "Cómo hacer un pedido",
  "cert.howToText": "Envíenos una imagen nítida o un escaneo del certificado completo, incluido el reverso y todos los sellos. Indique el idioma de destino, el país y la entidad donde se presentará el documento, y si necesita legalización notarial o apostilla.",
  "cert.priceTitle": "Precio",
  "cert.priceText": "El precio depende del idioma, el volumen del texto, la urgencia y los requisitos de la entidad receptora. La legalización notarial y otros servicios adicionales se calculan por separado. Confirmaremos el precio y el plazo definitivos después de revisar el documento.",
  "cert.contactTitle": "Consultar requisitos y precio",
  "cert.contactText": "Póngase en contacto con nosotros, adjunte una imagen del certificado e indique el idioma de destino, el país de presentación y el plazo deseado. Antes de empezar, acuerde el precio final, el plazo y el formato de entrega.",
  "cert.btnMax": "Escríbanos por MAX",
  "cert.btnEmail": "Enviar un correo electrónico",
  "cert.muted": "Antes de realizar el pedido, compruebe los requisitos de la institución receptora: formato, certificación, apostilla e integridad del documento.",
  "cert.otherServicesTitle": "Otros servicios de traducción",
  "cert.linkDocs": "Traducción de documentos",
  "cert.linkPassport": "Traducción de pasaportes",
  "cert.linkCertificates": "Traducción de certificados",
  "cert.linkNotary": "Legalización notarial de traducciones",
  "cert.linkTranscription": "Transcripción de audio y vídeo",
  "cert.otherServicesText": "Las condiciones, el alcance y los precios orientativos de los servicios se indican en páginas independientes.",
  "cert.linkRequisites": "Datos de la empresa",
  "cert.linkReviews": "Opiniones de clientes",
  "docs.title": "Traducción de documentos — Agencia de traducción «Littera»",
  "docs.back": "← Volver al inicio",
  "docs.h1": "Traducción de documentos",
  "docs.p1": "La agencia de traducción «Littera» ofrece servicios de traducción de documentos desde y hacia idiomas extranjeros. En el sitio se indican las tarifas para los principales idiomas europeos; para otros idiomas, el volumen, los plazos y los requisitos de formato, el precio se acuerda individualmente.",
  "docs.howToTitle": "Cómo hacer un pedido",
  "docs.howToText": "Para una primera valoración, envíenos una fotografía o un escaneo del documento. Una fotografía es suficiente para una estimación preliminar. Indique también el idioma de destino y si necesita legalización notarial u otra formalidad.",
  "docs.priceTitle": "Precio",
  "docs.priceText": "En el sitio se indica una tarifa orientativa de 700 RUB por página estándar de traducción (1.800 caracteres, espacios incluidos) a los principales idiomas europeos. El precio final depende del idioma, el documento, el volumen y los requisitos adicionales. Confirme el precio antes de comenzar el trabajo.",
  "docs.contactTitle": "Confirmar requisitos y precio",
  "docs.contactText": "Póngase en contacto con nosotros, adjunte una imagen del documento e indique el idioma de destino. Antes de empezar, acuerde el precio final, el plazo de ejecución y el formato de entrega.",
  "docs.btnMax": "Escríbanos por MAX",
  "docs.btnEmail": "Enviar un correo electrónico",
  "docs.muted": "La información y los precios se basan en la página principal del sitio en el momento de preparar este texto. Confirme las condiciones vigentes antes de realizar el pedido.",
  "docs.otherServicesTitle": "Otros servicios de traducción",
  "docs.linkDocs": "Traducción de documentos",
  "docs.linkPassport": "Traducción de pasaportes",
  "docs.linkCertificates": "Traducción de certificados",
  "docs.linkNotary": "Legalización notarial de traducciones",
  "docs.linkTranscription": "Transcripción de audio y vídeo",
  "docs.otherServicesText": "Las condiciones, el alcance y los precios orientativos de los servicios se indican en páginas independientes.",
  "docs.linkRequisites": "Datos de la empresa",
  "docs.linkReviews": "Opiniones de clientes",
  "notary.title": "Legalización notarial de traducciones — Agencia «Littera»",
  "notary.back": "← Volver al inicio",
  "notary.h1": "Legalización notarial de traducciones",
  "notary.p1": "La agencia de traducción «Littera» ofrece servicios de legalización notarial de traducciones. La necesidad de legalización y la forma que debe adoptar dependen de los requisitos de la entidad receptora y del país en el que se utilizará el documento.",
  "notary.howToTitle": "Cómo hacer un pedido",
  "notary.howToText": "Antes de realizar el pedido, indíquenos dónde se presentará el documento y qué requisitos de certificación le han comunicado. La legalización notarial no es necesaria en todos los casos; por ello, compruebe previamente los requisitos para elegir el servicio adecuado.",
  "notary.priceTitle": "Precio",
  "notary.priceText": "En el sitio se indican las siguientes tarifas de legalización notarial: 1.000 RUB en Irkutsk y 1.300 RUB en Moscú. La diligencia de certificación y el sello de la agencia de traducción en el idioma de destino figuran como gratuitos. Confirme el precio vigente antes de realizar el pago.",
  "notary.contactTitle": "Confirmar requisitos y precio",
  "notary.contactText": "Póngase en contacto con nosotros, adjunte una imagen del documento e indique el idioma de destino. Antes de empezar, acuerde el precio final, el plazo de ejecución y el formato de entrega.",
  "notary.btnMax": "Escríbanos por MAX",
  "notary.btnEmail": "Enviar un correo electrónico",
  "notary.muted": "La información y los precios se basan en la página principal del sitio en el momento de preparar este texto. Confirme las condiciones vigentes antes de realizar el pedido.",
  "notary.otherServicesTitle": "Otros servicios de traducción",
  "notary.linkDocs": "Traducción de documentos",
  "notary.linkPassport": "Traducción de pasaportes",
  "notary.linkCertificates": "Traducción de certificados",
  "notary.linkNotary": "Legalización notarial de traducciones",
  "notary.linkTranscription": "Transcripción de audio y vídeo",
  "notary.otherServicesText": "Las condiciones, el alcance y los precios orientativos de los servicios se indican en páginas independientes.",
  "notary.linkRequisites": "Datos de la empresa",
  "notary.linkReviews": "Opiniones de clientes",
  "passport.title": "Traducción de pasaportes — Agencia de traducción «Littera»",
  "passport.back": "← Volver al inicio",
  "passport.h1": "Traducción de pasaportes",
  "passport.p1": "La agencia de traducción «Littera» traduce la página del pasaporte que contiene la fotografía y los datos personales a los principales idiomas europeos. Antes de realizar el pedido, confirmamos el idioma de destino, los requisitos de la entidad receptora, el plazo y el formato del documento.",
  "passport.howToTitle": "Cómo hacer un pedido",
  "passport.howToText": "Para una primera valoración, envíenos una fotografía nítida o un escaneo de la página del pasaporte donde aparecen la fotografía y los datos personales. Asegúrese de que todos los campos, la fotografía, los números, las anotaciones y los sellos sean perfectamente legibles. Indique el idioma de destino y el país o la entidad donde se presentará la traducción.",
  "passport.priceTitle": "Precio",
  "passport.priceText": "En el sitio se indica un precio orientativo de 700 RUB por la traducción del pasaporte. El coste final depende del idioma, los requisitos de formato y los servicios adicionales. Confirme el precio y el plazo después de que revisemos el documento.",
  "passport.contactTitle": "Confirmar requisitos y precio",
  "passport.contactText": "Póngase en contacto con nosotros, adjunte una imagen de la página del pasaporte e indique el idioma de destino, el país de presentación y el plazo deseado. Antes de empezar, acuerde el precio final, el plazo de ejecución y el formato de entrega.",
  "passport.btnMax": "Escríbanos por MAX",
  "passport.btnEmail": "Enviar un correo electrónico",
  "passport.muted": "Antes de enviar el documento, compruebe que la fotografía, los datos personales, los números y las anotaciones sean legibles. Confirme con la entidad receptora los requisitos de traducción y certificación.",
  "passport.otherServicesTitle": "Otros servicios de traducción",
  "passport.linkDocs": "Traducción de documentos",
  "passport.linkPassport": "Traducción de pasaportes",
  "passport.linkCertificates": "Traducción de certificados",
  "passport.linkNotary": "Legalización notarial de traducciones",
  "passport.linkTranscription": "Transcripción de audio y vídeo",
  "passport.otherServicesText": "Las condiciones, el alcance y los precios orientativos de los servicios se indican en páginas independientes.",
  "passport.linkRequisites": "Datos de la empresa",
  "passport.linkReviews": "Opiniones de clientes"
});

  /* Every language in the selector must have its own dictionary object.
     Previously sk/sv/da/no/fi were omitted here and silently fell back to Russian. */
  Object.assign(TRANSLATIONS.it, {
    "lang.label": "Lingua",
    "cert.title": "Traduzione di certificati — Agenzia di traduzioni «Littera»",
    "cert.back": "← Torna alla pagina iniziale",
    "cert.h1": "Traduzione di certificati",
    "cert.p1": "L’agenzia di traduzioni «Littera» traduce certificati di nascita, matrimonio, divorzio, morte e cambiamento del nome. La lingua, i tempi di consegna, il prezzo e i requisiti di formattazione vengono concordati individualmente.",
    "cert.howToTitle": "Come effettuare un ordine",
    "cert.howToText": "Inviateci un’immagine nitida o una scansione del certificato completo, compreso il retro e tutti i timbri. Indicate la lingua di destinazione, il Paese e l’ente presso cui sarà presentato il documento, nonché l’eventuale necessità di autenticazione notarile o apostille.",
    "cert.priceTitle": "Prezzo",
    "cert.priceText": "Il prezzo dipende dalla lingua, dalla lunghezza del testo, dall’urgenza e dai requisiti dell’ente destinatario. L’autenticazione notarile e gli altri servizi aggiuntivi vengono calcolati separatamente. Confermeremo il prezzo definitivo e i tempi dopo aver esaminato il documento.",
    "cert.contactTitle": "Verificare requisiti e prezzo",
    "cert.contactText": "Contattateci, allegate un’immagine del certificato e indicate la lingua di destinazione, il Paese in cui sarà presentato e la scadenza desiderata. Prima di iniziare, concordate il prezzo finale, i tempi di esecuzione e il formato di consegna.",
    "cert.btnMax": "Scriveteci su MAX",
    "cert.btnEmail": "Invia un’e-mail",
    "cert.muted": "Prima di effettuare l’ordine, verificate i requisiti dell’ente destinatario: formato, certificazione, apostille e completezza del documento.",
    "cert.otherServicesTitle": "Altri servizi di traduzione",
    "cert.linkDocs": "Traduzione di documenti",
    "cert.linkPassport": "Traduzione di passaporti",
    "cert.linkCertificates": "Traduzione di certificati",
    "cert.linkNotary": "Autenticazione notarile delle traduzioni",
    "cert.linkTranscription": "Trascrizione audio e video",
    "cert.otherServicesText": "Le condizioni, l’ambito dei servizi e i prezzi indicativi sono riportati nelle pagine dedicate.",
    "cert.linkRequisites": "Dati aziendali",
    "cert.linkReviews": "Recensioni dei clienti",
    "docs.title": "Traduzione di documenti — Agenzia di traduzioni «Littera»",
    "docs.back": "← Torna alla pagina iniziale",
    "docs.h1": "Traduzione di documenti",
    "docs.p1": "L’agenzia di traduzioni «Littera» offre servizi di traduzione di documenti da e verso lingue straniere. Sul sito sono indicate le tariffe per le principali lingue europee; per le altre lingue, il volume, i tempi e i requisiti di formattazione, il prezzo viene concordato individualmente.",
    "docs.howToTitle": "Come effettuare un ordine",
    "docs.howToText": "Per una prima valutazione, inviateci una fotografia o una scansione del documento. È sufficiente una fotografia per una stima preliminare. Indicate anche la lingua di destinazione e se è necessaria l’autenticazione notarile o un’altra formalità.",
    "docs.priceTitle": "Prezzo",
    "docs.priceText": "Sul sito è indicata una tariffa orientativa di 700 RUB per pagina standard di traduzione (1.800 caratteri, spazi inclusi) nelle principali lingue europee. Il prezzo finale dipende dalla lingua, dal documento, dal volume e dai requisiti aggiuntivi. Confermate il prezzo prima dell’inizio del lavoro.",
    "docs.contactTitle": "Verificare requisiti e prezzo",
    "docs.contactText": "Contattateci, allegate un’immagine del documento e indicate la lingua di destinazione. Prima di iniziare, concordate il prezzo finale, i tempi di esecuzione e il formato di consegna.",
    "docs.btnMax": "Scriveteci su MAX",
    "docs.btnEmail": "Invia un’e-mail",
    "docs.muted": "Le informazioni e i prezzi si basano sulla pagina principale del sito al momento della preparazione di questo testo. Verificate le condizioni aggiornate prima di effettuare l’ordine.",
    "docs.otherServicesTitle": "Altri servizi di traduzione",
    "docs.linkDocs": "Traduzione di documenti",
    "docs.linkPassport": "Traduzione di passaporti",
    "docs.linkCertificates": "Traduzione di certificati",
    "docs.linkNotary": "Autenticazione notarile delle traduzioni",
    "docs.linkTranscription": "Trascrizione audio e video",
    "docs.otherServicesText": "Le condizioni, l’ambito dei servizi e i prezzi indicativi sono riportati nelle pagine dedicate.",
    "docs.linkRequisites": "Dati aziendali",
    "docs.linkReviews": "Recensioni dei clienti",
    "notary.title": "Autenticazione notarile delle traduzioni — Agenzia «Littera»",
    "notary.back": "← Torna alla pagina iniziale",
    "notary.h1": "Autenticazione notarile delle traduzioni",
    "notary.p1": "L’agenzia di traduzioni «Littera» offre servizi di autenticazione notarile delle traduzioni. La necessità dell’autenticazione e la forma richiesta dipendono dai requisiti dell’ente destinatario e dal Paese in cui il documento sarà utilizzato.",
    "notary.howToTitle": "Come effettuare un ordine",
    "notary.howToText": "Prima di effettuare l’ordine, indicate dove sarà presentato il documento e quali requisiti di certificazione vi sono stati comunicati. L’autenticazione notarile non è necessaria in tutti i casi; verificate quindi in anticipo i requisiti per scegliere il servizio corretto.",
    "notary.priceTitle": "Prezzo",
    "notary.priceText": "Sul sito sono indicate le seguenti tariffe per l’autenticazione notarile: 1.000 RUB a Irkutsk e 1.300 RUB a Mosca. L’atto di certificazione e il timbro dell’agenzia di traduzioni nella lingua di destinazione sono indicati come gratuiti. Verificate il prezzo aggiornato prima del pagamento.",
    "notary.contactTitle": "Verificare requisiti e prezzo",
    "notary.contactText": "Contattateci, allegate un’immagine del documento e indicate la lingua di destinazione. Prima di iniziare, concordate il prezzo finale, i tempi di esecuzione e il formato di consegna.",
    "notary.btnMax": "Scriveteci su MAX",
    "notary.btnEmail": "Invia un’e-mail",
    "notary.muted": "Le informazioni e i prezzi si basano sulla pagina principale del sito al momento della preparazione di questo testo. Verificate le condizioni aggiornate prima di effettuare l’ordine.",
    "notary.otherServicesTitle": "Altri servizi di traduzione",
    "notary.linkDocs": "Traduzione di documenti",
    "notary.linkPassport": "Traduzione di passaporti",
    "notary.linkCertificates": "Traduzione di certificati",
    "notary.linkNotary": "Autenticazione notarile delle traduzioni",
    "notary.linkTranscription": "Trascrizione audio e video",
    "notary.otherServicesText": "Le condizioni, l’ambito dei servizi e i prezzi indicativi sono riportati nelle pagine dedicate.",
    "notary.linkRequisites": "Dati aziendali",
    "notary.linkReviews": "Recensioni dei clienti",
    "passport.title": "Traduzione del passaporto — Agenzia di traduzioni «Littera»",
    "passport.back": "← Torna alla pagina iniziale",
    "passport.h1": "Traduzione del passaporto",
    "passport.p1": "L’agenzia di traduzioni «Littera» traduce la pagina del passaporto che contiene la fotografia e i dati personali nelle principali lingue europee. Prima di accettare l’ordine, confermiamo la lingua di destinazione, i requisiti dell’ente destinatario, i tempi e il formato del documento.",
    "passport.howToTitle": "Come effettuare un ordine",
    "passport.howToText": "Per una prima valutazione, inviateci una fotografia nitida o una scansione della pagina del passaporto con la fotografia e i dati personali. Assicuratevi che tutti i campi, la fotografia, i numeri, le annotazioni e i timbri siano perfettamente leggibili. Indicate la lingua di destinazione e il Paese o l’ente presso cui sarà presentata la traduzione.",
    "passport.priceTitle": "Prezzo",
    "passport.priceText": "Sul sito è indicato un prezzo orientativo di 700 RUB per la traduzione del passaporto. Il costo finale dipende dalla lingua, dai requisiti di formattazione e dagli eventuali servizi aggiuntivi. Confermate il prezzo e i tempi dopo che avremo esaminato il documento.",
    "passport.contactTitle": "Verificare requisiti e prezzo",
    "passport.contactText": "Contattateci, allegate un’immagine della pagina del passaporto e indicate la lingua di destinazione, il Paese in cui sarà presentata e la scadenza desiderata. Prima di iniziare, concordate il prezzo finale, i tempi di esecuzione e il formato di consegna.",
    "passport.btnMax": "Scriveteci su MAX",
    "passport.btnEmail": "Invia un’e-mail",
    "passport.muted": "Prima di inviare il documento, verificate che la fotografia, i dati personali, i numeri e le annotazioni siano leggibili. Confermate con l’ente destinatario i requisiti di traduzione e certificazione.",
    "passport.otherServicesTitle": "Altri servizi di traduzione",
    "passport.linkDocs": "Traduzione di documenti",
    "passport.linkPassport": "Traduzione di passaporti",
    "passport.linkCertificates": "Traduzione di certificati",
    "passport.linkNotary": "Autenticazione notarile delle traduzioni",
    "passport.linkTranscription": "Trascrizione audio e video",
    "passport.otherServicesText": "Le condizioni, l’ambito dei servizi e i prezzi indicativi sono riportati nelle pagine dedicate.",
    "passport.linkRequisites": "Dati aziendali",
    "passport.linkReviews": "Recensioni dei clienti"
  });

  /* German translations for all four service subpages. */
  Object.assign(TRANSLATIONS.de, {
      "docs.title": "Dokumentenübersetzung — Übersetzungsbüro Littera",
      "docs.back": "← Zurück zur Startseite",
      "docs.h1": "Dokumentenübersetzung",
      "docs.p1": "Das Übersetzungsbüro „Littera“ übersetzt Dokumente aus Fremdsprachen. Auf der Website werden Übersetzungen in die wichtigsten europäischen Sprachen angeboten. Für andere Sprachen sowie bei besonderen Anforderungen an Umfang, Fristen und Formatierung wird der Preis individuell vereinbart.",
      "docs.howToTitle": "So geben Sie einen Auftrag auf",
      "docs.howToText": "Für eine erste Einschätzung senden Sie bitte ein Foto oder einen Scan des Dokuments. Für eine vorläufige Beurteilung reicht ein Foto aus. Geben Sie außerdem die Zielsprache an und teilen Sie uns mit, ob eine notarielle Beglaubigung oder eine andere Form der Formalisierung erforderlich ist.",
      "docs.priceTitle": "Kosten",
      "docs.priceText": "Auf der Website ist ein Richtpreis von 700 RUB pro Standardübersetzungsseite (1.800 Zeichen einschließlich Leerzeichen) in die wichtigsten europäischen Sprachen angegeben. Der endgültige Preis hängt von der Sprache, dem Dokument, dem Umfang und zusätzlichen Anforderungen ab. Bitte bestätigen Sie den Preis vor Arbeitsbeginn.",
      "docs.contactTitle": "Anforderungen und Kosten klären",
      "docs.contactText": "Kontaktieren Sie uns, fügen Sie ein Bild des Dokuments bei und geben Sie die Zielsprache an. Vereinbaren Sie vor Arbeitsbeginn den endgültigen Preis, die Bearbeitungszeit und das Lieferformat.",
      "docs.btnMax": "Über MAX schreiben",
      "docs.btnEmail": "E-Mail senden",
      "docs.muted": "Die Angaben und Preise beruhen auf den Informationen der Startseite zum Zeitpunkt der Erstellung dieser Seite. Bitte bestätigen Sie die aktuellen Bedingungen vor der Auftragserteilung.",
      "docs.otherServicesTitle": "Weitere Übersetzungsleistungen",
      "docs.linkDocs": "Dokumentenübersetzung",
      "docs.linkPassport": "Reisepassübersetzung",
      "docs.linkCertificates": "Übersetzung von Urkunden",
      "docs.linkNotary": "Notarielle Beglaubigung der Übersetzung",
      "docs.linkTranscription": "Transkription von Audio und Video",
      "docs.otherServicesText": "Leistungsumfang, Bedingungen und Richtpreise werden auf den jeweiligen Unterseiten beschrieben.",
      "docs.linkRequisites": "Unternehmensangaben",
      "docs.linkReviews": "Kundenbewertungen",
  
      "passport.title": "Reisepassübersetzung — Übersetzungsbüro Littera",
      "passport.back": "← Zurück zur Startseite",
      "passport.h1": "Reisepassübersetzung",
      "passport.p1": "Das Übersetzungsbüro Littera übersetzt die Datenseite des Reisepasses mit Foto und persönlichen Angaben in die wichtigsten europäischen Sprachen. Vor der Auftragserteilung stimmen wir die Zielsprache, die Anforderungen der empfangenden Stelle, die Bearbeitungszeit und das Dokumentformat ab.",
      "passport.howToTitle": "So geben Sie einen Auftrag auf",
      "passport.howToText": "Für eine erste Einschätzung senden Sie bitte ein gut lesbares Foto oder einen Scan der Reisepassseite mit Foto und persönlichen Angaben. Alle Felder, das Foto, Nummern, Vermerke und Stempel müssen vollständig sichtbar sein. Geben Sie die Zielsprache sowie das Land oder die Stelle an, bei der die Übersetzung vorgelegt wird.",
      "passport.priceTitle": "Kosten",
      "passport.priceText": "Auf der Startseite ist ein Richtpreis von 700 RUB für die Reisepassübersetzung angegeben. Der endgültige Preis hängt von der Sprache, den Formatierungsanforderungen und zusätzlichen Leistungen ab. Preis und Bearbeitungszeit werden nach Prüfung des Dokuments bestätigt.",
      "passport.contactTitle": "Anforderungen und Kosten klären",
      "passport.contactText": "Kontaktieren Sie uns, fügen Sie ein Bild der Reisepassseite bei und geben Sie die Zielsprache, das Land der Vorlage und den gewünschten Termin an. Vereinbaren Sie vor Arbeitsbeginn den endgültigen Preis, die Bearbeitungszeit und das Lieferformat.",
      "passport.btnMax": "Über MAX schreiben",
      "passport.btnEmail": "E-Mail senden",
      "passport.muted": "Achten Sie vor dem Versand darauf, dass Foto, persönliche Angaben, Nummern und Vermerke gut lesbar sind. Klären Sie die Übersetzungs- und Beglaubigungsanforderungen mit der Stelle, bei der das Dokument eingereicht wird.",
      "passport.otherServicesTitle": "Weitere Übersetzungsleistungen",
      "passport.linkDocs": "Dokumentenübersetzung",
      "passport.linkPassport": "Reisepassübersetzung",
      "passport.linkCertificates": "Übersetzung von Urkunden",
      "passport.linkNotary": "Notarielle Beglaubigung der Übersetzung",
      "passport.linkTranscription": "Transkription von Audio und Video",
      "passport.otherServicesText": "Leistungsumfang, Bedingungen und Richtpreise werden auf den jeweiligen Unterseiten beschrieben.",
      "passport.linkRequisites": "Unternehmensangaben",
      "passport.linkReviews": "Kundenbewertungen",
  
      "cert.title": "Übersetzung von Urkunden — Übersetzungsbüro Littera",
      "cert.back": "← Zurück zur Startseite",
      "cert.h1": "Übersetzung von Urkunden",
      "cert.p1": "Das Übersetzungsbüro „Littera“ übersetzt Geburts-, Heirats-, Scheidungs- und Sterbeurkunden sowie Bescheinigungen über Namensänderungen. Zielsprache, Bearbeitungszeit, Preis und Formatierungsanforderungen werden individuell vereinbart.",
      "cert.howToTitle": "So geben Sie einen Auftrag auf",
      "cert.howToText": "Senden Sie ein gut lesbares Foto oder einen vollständigen Scan der Urkunde, einschließlich Rückseite und sämtlicher Vermerke. Geben Sie die Zielsprache, das Land und die Stelle an, bei der das Dokument vorgelegt wird, und teilen Sie mit, ob eine notarielle Beglaubigung oder eine Apostille erforderlich ist.",
      "cert.priceTitle": "Kosten",
      "cert.priceText": "Die Kosten hängen von der Sprache, dem Textumfang, der Dringlichkeit und den Anforderungen der empfangenden Stelle ab. Eine notarielle Beglaubigung und weitere Zusatzleistungen werden separat berechnet. Den endgültigen Preis und die Bearbeitungszeit bestätigen wir nach Prüfung des Dokuments.",
      "cert.contactTitle": "Anforderungen und Kosten klären",
      "cert.contactText": "Kontaktieren Sie uns, fügen Sie ein Bild der Urkunde bei und geben Sie die Zielsprache, das Land der Vorlage und den gewünschten Termin an. Vereinbaren Sie vor Arbeitsbeginn den endgültigen Preis, die Bearbeitungszeit und das Lieferformat.",
      "cert.btnMax": "Über MAX schreiben",
      "cert.btnEmail": "E-Mail senden",
      "cert.muted": "Prüfen Sie vor der Bestellung die Anforderungen der Stelle, bei der die Übersetzung eingereicht wird: Format, Beglaubigung, Apostille und Vollständigkeit des Dokuments.",
      "cert.otherServicesTitle": "Weitere Übersetzungsleistungen",
      "cert.linkDocs": "Dokumentenübersetzung",
      "cert.linkPassport": "Reisepassübersetzung",
      "cert.linkCertificates": "Übersetzung von Urkunden",
      "cert.linkNotary": "Notarielle Beglaubigung der Übersetzung",
      "cert.linkTranscription": "Transkription von Audio und Video",
      "cert.otherServicesText": "Leistungsumfang, Bedingungen und Richtpreise werden auf den jeweiligen Unterseiten beschrieben.",
      "cert.linkRequisites": "Unternehmensangaben",
      "cert.linkReviews": "Kundenbewertungen",
  
      "notary.title": "Notarielle Beglaubigung von Übersetzungen — Übersetzungsbüro Littera",
      "notary.back": "← Zurück zur Startseite",
      "notary.h1": "Notarielle Beglaubigung von Übersetzungen",
      "notary.p1": "Das Übersetzungsbüro „Littera“ bietet die notarielle Beglaubigung von Übersetzungen an. Ob eine Beglaubigung erforderlich ist und welche Form sie haben muss, richtet sich nach den Anforderungen der Stelle, bei der das Dokument eingereicht wird, sowie nach dem Land, in dem es verwendet werden soll.",
      "notary.howToTitle": "So geben Sie einen Auftrag auf",
      "notary.howToText": "Teilen Sie uns vor der Auftragserteilung mit, wo das Dokument vorgelegt wird und welche Beglaubigungsanforderungen Ihnen genannt wurden. Nicht in jedem Fall ist eine notarielle Beglaubigung erforderlich. Bitte prüfen Sie die Anforderungen im Voraus, damit die passende Leistung gewählt werden kann.",
      "notary.priceTitle": "Kosten",
      "notary.priceText": "Auf der Website sind folgende Richtpreise für die notarielle Beglaubigung einer Übersetzung angegeben: 1.000 RUB in Irkutsk und 1.300 RUB in Moskau. Der Beglaubigungsvermerk und der Stempel des Übersetzungsbüros in der Zielsprache sind als kostenlos ausgewiesen. Bitte bestätigen Sie den aktuellen Preis vor der Zahlung.",
      "notary.contactTitle": "Anforderungen und Kosten klären",
      "notary.contactText": "Kontaktieren Sie uns, fügen Sie ein Bild des Dokuments bei und geben Sie die Zielsprache an. Vereinbaren Sie vor Arbeitsbeginn den endgültigen Preis, die Bearbeitungszeit und das Lieferformat.",
      "notary.btnMax": "Über MAX schreiben",
      "notary.btnEmail": "E-Mail senden",
      "notary.muted": "Die Angaben und Preise beruhen auf den Informationen der Startseite zum Zeitpunkt der Erstellung dieser Seite. Bitte bestätigen Sie die aktuellen Bedingungen vor der Auftragserteilung.",
      "notary.otherServicesTitle": "Weitere Übersetzungsleistungen",
      "notary.linkDocs": "Dokumentenübersetzung",
      "notary.linkPassport": "Reisepassübersetzung",
      "notary.linkCertificates": "Übersetzung von Urkunden",
      "notary.linkNotary": "Notarielle Beglaubigung der Übersetzung",
      "notary.linkTranscription": "Transkription von Audio und Video",
      "notary.otherServicesText": "Leistungsumfang, Bedingungen und Richtpreise werden auf den jeweiligen Unterseiten beschrieben.",
      "notary.linkRequisites": "Unternehmensangaben",
      "notary.linkReviews": "Kundenbewertungen"
    });
  
    Object.assign(TRANSLATIONS.de, { "lang.label": "Sprache" });

  /* French translations for all four service subpages. */
  Object.assign(TRANSLATIONS.fr, {
    "docs.title": "Traduction de documents — Agence de traduction Littera",
    "docs.back": "← Retour à la page d’accueil",
    "docs.h1": "Traduction de documents",
    "docs.p1": "L’agence de traduction « Littera » traduit des documents depuis différentes langues. Le site propose des traductions vers les principales langues européennes. Pour les autres langues ou en cas d’exigences particulières concernant le volume, les délais ou la mise en forme, le tarif est établi individuellement.",
    "docs.howToTitle": "Comment passer commande",
    "docs.howToText": "Pour une première estimation, veuillez envoyer une photo ou un scan du document. Une photographie suffit pour une évaluation préliminaire. Indiquez également la langue cible et précisez si une certification notariale ou une autre forme de légalisation est nécessaire.",
    "docs.priceTitle": "Tarifs",
    "docs.priceText": "Le site indique un tarif indicatif de 700 RUB par page standard de traduction (1 800 caractères, espaces compris) vers les principales langues européennes. Le prix définitif dépend de la langue, du document, du volume et des exigences supplémentaires. Veuillez confirmer le tarif avant le début des travaux.",
    "docs.contactTitle": "Vérifier les exigences et le tarif",
    "docs.contactText": "Contactez-nous, joignez une image du document et indiquez la langue cible. Avant le début des travaux, convenez du prix définitif, du délai et du format de livraison.",
    "docs.btnMax": "Nous écrire sur MAX",
    "docs.btnEmail": "Nous écrire par e-mail",
    "docs.muted": "Les informations et les tarifs sont fondés sur les données de la page d’accueil au moment de la préparation de cette page. Veuillez vérifier les conditions en vigueur avant de passer commande.",
    "docs.otherServicesTitle": "Autres services de traduction",
    "docs.linkDocs": "Traduction de documents",
    "docs.linkPassport": "Traduction de passeport",
    "docs.linkCertificates": "Traduction d’actes et de certificats",
    "docs.linkNotary": "Certification notariale de la traduction",
    "docs.linkTranscription": "Transcription audio et vidéo",
    "docs.otherServicesText": "Les conditions, le contenu des prestations et les tarifs indicatifs sont présentés sur les pages dédiées.",
    "docs.linkRequisites": "Informations légales de l’entreprise",
    "docs.linkReviews": "Avis des clients",
    "passport.title": "Traduction de passeport — Agence de traduction Littera",
    "passport.back": "← Retour à la page d’accueil",
    "passport.h1": "Traduction de passeport",
    "passport.p1": "L’agence de traduction Littera traduit la page d’identité du passeport, avec la photo et les données personnelles, vers les principales langues européennes. Avant la commande, nous convenons de la langue cible, des exigences de l’organisme destinataire, du délai et du format du document.",
    "passport.howToTitle": "Comment passer commande",
    "passport.howToText": "Pour une première estimation, veuillez envoyer une photo nette ou un scan de la page du passeport contenant la photo et les données personnelles. Tous les champs, la photo, les numéros, les mentions et les cachets doivent être entièrement visibles. Indiquez la langue cible ainsi que le pays ou l’organisme auquel la traduction sera présentée.",
    "passport.priceTitle": "Tarifs",
    "passport.priceText": "La page d’accueil indique un tarif indicatif de 700 RUB pour la traduction d’un passeport. Le prix définitif dépend de la langue, des exigences de mise en forme et des prestations supplémentaires éventuelles. Le prix et le délai seront confirmés après examen du document.",
    "passport.contactTitle": "Vérifier les exigences et le tarif",
    "passport.contactText": "Contactez-nous, joignez une image de la page du passeport et indiquez la langue cible, le pays où le document sera présenté ainsi que le délai souhaité. Convenez du prix définitif, du délai et du format de livraison avant le début des travaux.",
    "passport.btnMax": "Nous écrire sur MAX",
    "passport.btnEmail": "Nous écrire par e-mail",
    "passport.muted": "Avant l’envoi, vérifiez que la photo, les données personnelles, les numéros et les mentions sont lisibles. Vérifiez les exigences de traduction et de certification auprès de l’organisme destinataire.",
    "passport.otherServicesTitle": "Autres services de traduction",
    "passport.linkDocs": "Traduction de documents",
    "passport.linkPassport": "Traduction de passeport",
    "passport.linkCertificates": "Traduction d’actes et de certificats",
    "passport.linkNotary": "Certification notariale de la traduction",
    "passport.linkTranscription": "Transcription audio et vidéo",
    "passport.otherServicesText": "Les conditions, le contenu des prestations et les tarifs indicatifs sont présentés sur les pages dédiées.",
    "passport.linkRequisites": "Informations légales de l’entreprise",
    "passport.linkReviews": "Avis des clients",
    "cert.title": "Traduction d’actes et de certificats — Agence Littera",
    "cert.back": "← Retour à la page d’accueil",
    "cert.h1": "Traduction d’actes et de certificats",
    "cert.p1": "L’agence de traduction « Littera » traduit les actes de naissance, de mariage, de divorce et de décès, ainsi que les certificats de changement de nom. La langue cible, le délai, le prix et les exigences de mise en forme sont convenus individuellement.",
    "cert.howToTitle": "Comment passer commande",
    "cert.howToText": "Pour une première estimation, veuillez envoyer une photo nette ou un scan complet de l’acte, y compris le verso et toutes les annotations. Indiquez la langue cible, le pays et l’organisme destinataire, ainsi que la nécessité éventuelle d’une certification notariale ou d’une apostille.",
    "cert.priceTitle": "Tarifs",
    "cert.priceText": "Le coût dépend de la langue, du volume de texte, de l’urgence et des exigences de l’organisme destinataire. La certification notariale et les autres prestations supplémentaires sont facturées séparément. Nous confirmerons le prix définitif et le délai après examen du document.",
    "cert.contactTitle": "Vérifier les exigences et le tarif",
    "cert.contactText": "Contactez-nous, joignez une image de l’acte et indiquez la langue cible, le pays où il sera présenté ainsi que le délai souhaité. Convenez du prix définitif, du délai et du format de livraison avant le début des travaux.",
    "cert.btnMax": "Nous écrire sur MAX",
    "cert.btnEmail": "Nous écrire par e-mail",
    "cert.muted": "Avant de commander, vérifiez les exigences de l’organisme destinataire concernant le format, la certification, l’apostille et l’intégralité du document.",
    "cert.otherServicesTitle": "Autres services de traduction",
    "cert.linkDocs": "Traduction de documents",
    "cert.linkPassport": "Traduction de passeport",
    "cert.linkCertificates": "Traduction d’actes et de certificats",
    "cert.linkNotary": "Certification notariale de la traduction",
    "cert.linkTranscription": "Transcription audio et vidéo",
    "cert.otherServicesText": "Les conditions, le contenu des prestations et les tarifs indicatifs sont présentés sur les pages dédiées.",
    "cert.linkRequisites": "Informations légales de l’entreprise",
    "cert.linkReviews": "Avis des clients",
    "notary.title": "Certification notariale de traductions — Agence Littera",
    "notary.back": "← Retour à la page d’accueil",
    "notary.h1": "Certification notariale de traductions",
    "notary.p1": "L’agence de traduction « Littera » propose la certification notariale des traductions. La nécessité et la forme de cette certification dépendent des exigences de l’organisme destinataire et du pays dans lequel le document sera utilisé.",
    "notary.howToTitle": "Comment passer commande",
    "notary.howToText": "Avant de passer commande, indiquez-nous où le document sera présenté et quelles exigences de certification vous ont été communiquées. Une certification notariale n’est pas toujours nécessaire. Veuillez vérifier les exigences à l’avance afin de choisir la prestation appropriée.",
    "notary.priceTitle": "Tarifs",
    "notary.priceText": "Le site indique les tarifs indicatifs suivants pour la certification notariale d’une traduction : 1 000 RUB à Irkoutsk et 1 300 RUB à Moscou. La formule de certification et le cachet de l’agence de traduction dans la langue cible sont indiqués comme gratuits. Veuillez confirmer le tarif en vigueur avant le paiement.",
    "notary.contactTitle": "Vérifier les exigences et le tarif",
    "notary.contactText": "Contactez-nous, joignez une image du document et indiquez la langue cible. Convenez du prix définitif, du délai et du format de livraison avant le début des travaux.",
    "notary.btnMax": "Nous écrire sur MAX",
    "notary.btnEmail": "Nous écrire par e-mail",
    "notary.muted": "Les informations et les tarifs sont fondés sur les données de la page d’accueil au moment de la préparation de cette page. Veuillez vérifier les conditions en vigueur avant de passer commande.",
    "notary.otherServicesTitle": "Autres services de traduction",
    "notary.linkDocs": "Traduction de documents",
    "notary.linkPassport": "Traduction de passeport",
    "notary.linkCertificates": "Traduction d’actes et de certificats",
    "notary.linkNotary": "Certification notariale de la traduction",
    "notary.linkTranscription": "Transcription audio et vidéo",
    "notary.otherServicesText": "Les conditions, le contenu des prestations et les tarifs indicatifs sont présentés sur les pages dédiées.",
    "notary.linkRequisites": "Informations légales de l’entreprise",
    "notary.linkReviews": "Avis des clients"
  });
  Object.assign(TRANSLATIONS.fr, { "lang.label": "Langue" });

  SUPPORTED_LANGS.forEach(function (lang) {
    if (lang === DEFAULT_LANG) return;
    if (!TRANSLATIONS[lang]) TRANSLATIONS[lang] = Object.assign({}, TRANSLATIONS.en);
  });

  /* The legacy phrase dictionaries contain translations keyed by Russian source text.
     Merge those phrases into the keyed dictionaries so data-i18n elements use the
     translation too, not only free-text elements marked data-i18n-phrase. */
  var extraDictionaries = window.LitteraExtraDict || {};
  SUPPORTED_LANGS.forEach(function (lang) {
    if (lang === DEFAULT_LANG) return;
    var phraseLang = lang === 'zh' ? 'zh-CN' : lang;
    var phrases = extraDictionaries[phraseLang] || {};
    var dictionary = TRANSLATIONS[lang];
    Object.keys(TRANSLATIONS[DEFAULT_LANG]).forEach(function (key) {
      var source = TRANSLATIONS[DEFAULT_LANG][key];
      if (!source) return;
      if (Object.prototype.hasOwnProperty.call(phrases, source)) {
        dictionary[key] = phrases[source];
        return;
      }
      /* Known wording variants between the keyed UI and the older phrase catalog. */
      var aliases = {
        'Бюро переводов': 'Бюро переводов Литтера',
        'Написать нам в WhatsApp': 'Написать в WhatsApp',
        'Написать нам в Telegram': 'Написать в Telegram',
        'Отправить письмо нам на почту': 'Написать на почту',
        'Расшифровка аудио': 'Расшифровка аудио и видео'
      };
      var alias = aliases[source];
      if (alias && Object.prototype.hasOwnProperty.call(phrases, alias)) {
        var translated = phrases[alias];
        if (source === 'Бюро переводов') {
          translated = translated.replace(/\s*Littera\s*/ig, ' ').trim();
        }
        dictionary[key] = translated;
      }
    });
  });


  /* Supplemental translations for common navigation and company copy. */
  var supplementalCommon = {
    en: {
      'nav.officeMoscow':'Moscow office','nav.officeIrkutsk':'Irkutsk office','nav.requisites':'Company details',
      'cta.writeViber':'Message us on Viber','cta.writeWechat':'Message us on WeChat','scroll.down':'Scroll down',
      'about.leadEnd':'has been providing language services for more than 23 years',
      'hero.text':'For more than 23 years, we have provided high-quality translations to and from languages around the world, with notarization available.'
    },
    de: {
      'nav.officeMoscow':'Büro in Moskau','nav.officeIrkutsk':'Büro in Irkutsk','nav.requisites':'Unternehmensangaben',
      'cta.writeViber':'Schreiben Sie uns auf Viber','cta.writeWechat':'Schreiben Sie uns auf WeChat','scroll.down':'Nach unten scrollen',
      'about.leadEnd':'ist seit mehr als 23 Jahren im Sprachdienstleistungsmarkt tätig',
      'hero.text':'Seit mehr als 23 Jahren bieten wir hochwertige Übersetzungen aus und in Sprachen aus aller Welt an, auf Wunsch mit notarieller Beglaubigung.'
    },
    sk: {
      'nav.officeMoscow':'Kancelária v Moskve','nav.officeIrkutsk':'Kancelária v Irkutsku','nav.requisites':'Firemné údaje',
      'cta.writeViber':'Napíšte nám cez Viber','cta.writeWechat':'Napíšte nám cez WeChat','scroll.down':'Posunúť nadol',
      'about.leadEnd':'pôsobí na trhu jazykových služieb už viac ako 23 rokov',
      'hero.text':'Už viac ako 23 rokov poskytujeme kvalitné preklady z/do jazykov celého sveta s možnosťou notárskeho overenia.'
    },
    cs: {
      'nav.officeMoscow':'Kancelář v Moskvě','nav.officeIrkutsk':'Kancelář v Irkutsku','nav.requisites':'Firemní údaje',
      'cta.writeViber':'Napište nám přes Viber','cta.writeWechat':'Napište nám přes WeChat','scroll.down':'Posunout dolů',
      'about.leadEnd':'působí na trhu jazykových služeb již více než 23 let',
      'hero.text':'Již více než 23 let poskytujeme kvalitní překlady z/do jazyků celého světa s možností notářského ověření.'
    },
    pl: {
      'nav.officeMoscow':'Biuro w Moskwie','nav.officeIrkutsk':'Biuro w Irkucku','nav.requisites':'Dane firmy',
      'cta.writeViber':'Napisz do nas na Viberze','cta.writeWechat':'Napisz do nas na WeChat','scroll.down':'Przewiń w dół',
      'about.leadEnd':'działa na rynku usług językowych od ponad 23 lat',
      'hero.text':'Od ponad 23 lat oferujemy wysokiej jakości tłumaczenia z i na języki całego świata, z możliwością poświadczenia notarialnego.'
    },
    fr: {
      'nav.officeMoscow':'Bureau de Moscou','nav.officeIrkutsk':'Bureau d’Irkoutsk','nav.requisites':'Informations sur l’entreprise',
      'cta.writeViber':'Écrivez-nous sur Viber','cta.writeWechat':'Écrivez-nous sur WeChat','scroll.down':'Faire défiler vers le bas',
      'about.leadEnd':'exerce dans le domaine des services linguistiques depuis plus de 23 ans',
      'hero.text':'Depuis plus de 23 ans, nous proposons des traductions de qualité depuis et vers les langues du monde entier, avec possibilité de certification notariale.'
    },
    es: {
      'nav.officeMoscow':'Oficina de Moscú','nav.officeIrkutsk':'Oficina de Irkutsk','nav.requisites':'Datos de la empresa',
      'cta.writeViber':'Escríbanos por Viber','cta.writeWechat':'Escríbanos por WeChat','scroll.down':'Desplazarse hacia abajo',
      'about.leadEnd':'lleva más de 23 años trabajando en el sector de los servicios lingüísticos',
      'hero.text':'Desde hace más de 23 años ofrecemos traducciones de calidad desde y hacia idiomas de todo el mundo, con posibilidad de certificación notarial.'
    },
    it: {
      'nav.officeMoscow':'Ufficio di Mosca','nav.officeIrkutsk':'Ufficio di Irkutsk','nav.requisites':'Dati aziendali',
      'cta.writeViber':'Scrivici su Viber','cta.writeWechat':'Scrivici su WeChat','scroll.down':'Scorri verso il basso',
      'about.leadEnd':'opera nel settore dei servizi linguistici da oltre 23 anni',
      'hero.text':'Da oltre 23 anni offriamo traduzioni di qualità da e verso le lingue di tutto il mondo, con possibilità di autenticazione notarile.'
    },
    zh: {
      'nav.officeMoscow':'莫斯科办公室','nav.officeIrkutsk':'伊尔库茨克办公室','nav.requisites':'公司信息',
      'cta.writeViber':'通过 Viber 联系我们','cta.writeWechat':'通过微信联系我们','scroll.down':'向下滚动',
      'about.leadEnd':'在语言服务市场拥有超过 23 年的经验',
      'hero.text':'23 年多来，我们一直提供世界各地语言之间的高质量翻译，并可办理公证认证。'
    },
    pt: {
      'nav.officeMoscow':'Escritório de Moscovo','nav.officeIrkutsk':'Escritório de Irkutsk','nav.requisites':'Dados da empresa',
      'cta.writeViber':'Escreva-nos pelo Viber','cta.writeWechat':'Escreva-nos pelo WeChat','scroll.down':'Deslizar para baixo',
      'about.leadEnd':'atua no mercado dos serviços linguísticos há mais de 23 anos',
      'hero.text':'Há mais de 23 anos, oferecemos traduções de qualidade de e para línguas de todo o mundo, com possibilidade de reconhecimento notarial.'
    },
    nl: {
      'nav.officeMoscow':'Kantoor in Moskou','nav.officeIrkutsk':'Kantoor in Irkoetsk','nav.requisites':'Bedrijfsgegevens',
      'cta.writeViber':'Stuur ons een bericht via Viber','cta.writeWechat':'Stuur ons een bericht via WeChat','scroll.down':'Omlaag scrollen',
      'about.leadEnd':'is al meer dan 23 jaar actief op de markt voor taaldiensten',
      'hero.text':'Al meer dan 23 jaar verzorgen wij hoogwaardige vertalingen van en naar talen uit de hele wereld, met de mogelijkheid van notariële bekrachtiging.'
    },
    ro: {
      'nav.officeMoscow':'Biroul din Moscova','nav.officeIrkutsk':'Biroul din Irkutsk','nav.requisites':'Datele companiei',
      'cta.writeViber':'Scrieți-ne pe Viber','cta.writeWechat':'Scrieți-ne pe WeChat','scroll.down':'Derulați în jos',
      'about.leadEnd':'activează pe piața serviciilor lingvistice de peste 23 de ani',
      'hero.text':'De peste 23 de ani oferim traduceri de calitate din și în limbile lumii, cu posibilitatea legalizării notariale.'
    },
    hu: {
      'nav.officeMoscow':'Moszkvai iroda','nav.officeIrkutsk':'Irkutszki iroda','nav.requisites':'Cégadatok',
      'cta.writeViber':'Írjon nekünk Viberen','cta.writeWechat':'Írjon nekünk WeChaten','scroll.down':'Görgetés lefelé',
      'about.leadEnd':'több mint 23 éve működik a nyelvi szolgáltatások piacán',
      'hero.text':'Több mint 23 éve kínálunk minőségi fordításokat a világ nyelveiről és nyelveire, közjegyzői hitelesítés lehetőségével.'
    },
    bg: {
      'nav.officeMoscow':'Офис в Москва','nav.officeIrkutsk':'Офис в Иркутск','nav.requisites':'Данни за фирмата',
      'cta.writeViber':'Пишете ни във Viber','cta.writeWechat':'Пишете ни в WeChat','scroll.down':'Превъртете надолу',
      'about.leadEnd':'работи на пазара на езиковите услуги повече от 23 години',
      'hero.text':'Повече от 23 години предлагаме качествени преводи от и на езиците по целия свят с възможност за нотариална заверка.'
    },
    el: {
      'nav.officeMoscow':'Γραφείο Μόσχας','nav.officeIrkutsk':'Γραφείο Ιρκούτσκ','nav.requisites':'Στοιχεία εταιρείας',
      'cta.writeViber':'Επικοινωνήστε μαζί μας στο Viber','cta.writeWechat':'Επικοινωνήστε μαζί μας στο WeChat','scroll.down':'Κύλιση προς τα κάτω',
      'about.leadEnd':'δραστηριοποιείται στην αγορά γλωσσικών υπηρεσιών για περισσότερα από 23 χρόνια',
      'hero.text':'Για περισσότερα από 23 χρόνια προσφέρουμε ποιοτικές μεταφράσεις από και προς γλώσσες όλου του κόσμου, με δυνατότητα συμβολαιογραφικής επικύρωσης.'
    },
    tr: {
      'nav.officeMoscow':'Moskova ofisi','nav.officeIrkutsk':'Irkutsk ofisi','nav.requisites':'Şirket bilgileri',
      'cta.writeViber':'Bize Viber üzerinden yazın','cta.writeWechat':'Bize WeChat üzerinden yazın','scroll.down':'Aşağı kaydır',
      'about.leadEnd':'dil hizmetleri pazarında 23 yılı aşkın süredir faaliyet göstermektedir',
      'hero.text':'23 yılı aşkın süredir dünyanın tüm dillerine ve dillerinden kaliteli çeviri hizmetleri sunuyor, noter tasdiki imkânı sağlıyoruz.'
    },
    ja: {
      'nav.officeMoscow':'モスクワ事務所','nav.officeIrkutsk':'イルクーツク事務所','nav.requisites':'会社情報',
      'cta.writeViber':'Viberでお問い合わせ','cta.writeWechat':'WeChatでお問い合わせ','scroll.down':'下にスクロール',
      'about.leadEnd':'は23年以上にわたり言語サービス市場で事業を展開しています',
      'hero.text':'23年以上にわたり、世界各国の言語間の高品質な翻訳を提供し、公証認証にも対応しています。'
    },
    ko: {
      'nav.officeMoscow':'모스크바 사무소','nav.officeIrkutsk':'이르쿠츠크 사무소','nav.requisites':'회사 정보',
      'cta.writeViber':'Viber로 문의하기','cta.writeWechat':'WeChat으로 문의하기','scroll.down':'아래로 스크롤',
      'about.leadEnd':'는 23년 이상 언어 서비스 시장에서 활동해 왔습니다',
      'hero.text':'23년 이상 전 세계 언어 간 고품질 번역 서비스를 제공하며 공증 인증도 지원합니다.'
    },
    ar: {
      'nav.officeMoscow':'مكتب موسكو','nav.officeIrkutsk':'مكتب إيركوتسك','nav.requisites':'بيانات الشركة',
      'cta.writeViber':'راسلونا عبر Viber','cta.writeWechat':'راسلونا عبر WeChat','scroll.down':'مرّر إلى الأسفل',
      'about.leadEnd':'تعمل في سوق الخدمات اللغوية منذ أكثر من 23 عامًا',
      'hero.text':'نقدم منذ أكثر من 23 عامًا خدمات ترجمة عالية الجودة من لغات العالم وإليها، مع إمكانية التوثيق لدى كاتب العدل.'
    },
    sv: {
      'nav.officeMoscow':'Kontoret i Moskva','nav.officeIrkutsk':'Kontoret i Irkutsk','nav.requisites':'Företagsuppgifter',
      'cta.writeViber':'Skriv till oss på Viber','cta.writeWechat':'Skriv till oss på WeChat','scroll.down':'Rulla ned',
      'about.leadEnd':'har varit verksamt på marknaden för språktjänster i över 23 år',
      'hero.text':'I över 23 år har vi erbjudit högkvalitativa översättningar till och från språk över hela världen, med möjlighet till notariell bestyrkning.'
    },
    da: {
      'nav.officeMoscow':'Moskva-kontoret','nav.officeIrkutsk':'Irkutsk-kontoret','nav.requisites':'Virksomhedsoplysninger',
      'cta.writeViber':'Skriv til os på Viber','cta.writeWechat':'Skriv til os på WeChat','scroll.down':'Rul ned',
      'about.leadEnd':'har været aktiv på markedet for sprogtjenester i mere end 23 år',
      'hero.text':'I mere end 23 år har vi leveret oversættelser af høj kvalitet til og fra sprog over hele verden med mulighed for notariel bekræftelse.'
    },
    no: {
      'nav.officeMoscow':'Moskva-kontoret','nav.officeIrkutsk':'Irkutsk-kontoret','nav.requisites':'Firmainformasjon',
      'cta.writeViber':'Skriv til oss på Viber','cta.writeWechat':'Skriv til oss på WeChat','scroll.down':'Rull ned',
      'about.leadEnd':'har vært aktiv i markedet for språktjenester i over 23 år',
      'hero.text':'I over 23 år har vi levert oversettelser av høy kvalitet til og fra språk over hele verden, med mulighet for notarialbekreftelse.'
    },
    fi: {
      'nav.officeMoscow':'Moskovan toimisto','nav.officeIrkutsk':'Irkutskin toimisto','nav.requisites':'Yrityksen tiedot',
      'cta.writeViber':'Kirjoita meille Viberissä','cta.writeWechat':'Kirjoita meille WeChatissa','scroll.down':'Vieritä alas',
      'about.leadEnd':'on toiminut kielipalvelualalla yli 23 vuotta',
      'hero.text':'Olemme tarjonneet yli 23 vuoden ajan laadukkaita käännöksiä maailman kielistä ja kielille sekä mahdollisuuden notaarin vahvistukseen.'
    },
    hr: {
      'nav.officeMoscow':'Ured u Moskvi','nav.officeIrkutsk':'Ured u Irkutsku','nav.requisites':'Podaci o tvrtki',
      'cta.writeViber':'Pišite nam putem Vibera','cta.writeWechat':'Pišite nam putem WeChata','scroll.down':'Pomaknite se prema dolje',
      'about.leadEnd':'djeluje na tržištu jezičnih usluga više od 23 godine',
      'hero.text':'Više od 23 godine pružamo kvalitetne prijevode s jezika cijeloga svijeta i na njih, uz mogućnost javnobilježničke ovjere.'
    }
  };
  Object.keys(supplementalCommon).forEach(function (lang) {
    Object.assign(TRANSLATIONS[lang], supplementalCommon[lang]);
  });

  /* Complete translations for Moscow and Irkutsk landing pages. */
  var cityPageCopy = {
    en: {cityM: 'Moscow', cityI: 'Irkutsk', streetM: 'Bobrov Lane, 4, building 2', streetI: 'Michurina Street, 7/2', phones: 'Phones:', services: 'Translation services', docs: 'Document translation', passport: 'Passport translation', certs: 'Certificate translation', notary: 'Notarized translation', howTitle: 'How to check prices and turnaround times', howP1: 'Contact the bureau by phone or send a request using', howLink: 'the contact form on the website', howP2: '. For an initial estimate, tell us the source and target languages and the document type. Final terms are confirmed after we review the document.', call: 'Call', call2: 'Second phone number', submit: 'Send a request', back: 'Back to the home page', bureau: 'Littera Translation Bureau'},
    de: {cityM: 'Moskau', cityI: 'Irkutsk', streetM: 'Bobrow-Gasse 4, Gebäude 2', streetI: 'Michurina-Straße 7/2', phones: 'Telefon:', services: 'Übersetzungsleistungen', docs: 'Dokumentenübersetzung', passport: 'Passübersetzung', certs: 'Urkundenübersetzung', notary: 'Notarielle Beglaubigung der Übersetzung', howTitle: 'Preise und Bearbeitungszeit erfragen', howP1: 'Kontaktieren Sie das Übersetzungsbüro telefonisch oder senden Sie eine Anfrage über', howLink: 'das Kontaktformular auf der Website', howP2: '. Für eine erste Einschätzung nennen Sie bitte die Sprachkombination und die Dokumentart. Die endgültigen Bedingungen bestätigen wir nach Prüfung des Dokuments.', call: 'Anrufen', call2: 'Zweite Telefonnummer', submit: 'Anfrage senden', back: 'Zur Startseite', bureau: 'Übersetzungsbüro Littera'},
    sk: {cityM: 'Moskva', cityI: 'Irkutsk', streetM: 'Bobrovova ulička 4, budova 2', streetI: 'Michurinova ulica 7/2', phones: 'Telefóny:', services: 'Prekladateľské služby', docs: 'Preklad dokumentov', passport: 'Preklad pasu', certs: 'Preklad osvedčení', notary: 'Notárske overenie prekladu', howTitle: 'Ako zistiť cenu a termín', howP1: 'Kontaktujte prekladateľskú kanceláriu telefonicky alebo odošlite požiadavku cez', howLink: 'kontaktný formulár na webovej stránke', howP2: '. Na predbežný odhad uveďte jazykovú kombináciu a typ dokumentu. Konečné podmienky potvrdíme po oboznámení sa s dokumentom.', call: 'Zavolať', call2: 'Druhé telefónne číslo', submit: 'Odoslať požiadavku', back: 'Späť na úvodnú stránku', bureau: 'Prekladateľská kancelária Littera'},
    cs: {cityM: 'Moskva', cityI: 'Irkutsk', streetM: 'Bobrovova ulička 4, budova 2', streetI: 'Michurinova ulice 7/2', phones: 'Telefony:', services: 'Překladatelské služby', docs: 'Překlad dokumentů', passport: 'Překlad pasu', certs: 'Překlad osvědčení', notary: 'Notářské ověření překladu', howTitle: 'Jak zjistit cenu a termín', howP1: 'Kontaktujte překladatelskou kancelář telefonicky nebo odešlete poptávku přes', howLink: 'kontaktní formulář na webu', howP2: '. Pro předběžný odhad uveďte jazykovou kombinaci a typ dokumentu. Konečné podmínky potvrdíme po seznámení s dokumentem.', call: 'Zavolat', call2: 'Druhé telefonní číslo', submit: 'Odeslat poptávku', back: 'Zpět na hlavní stránku', bureau: 'Překladatelská kancelář Littera'},
    pl: {cityM: 'Moskwa', cityI: 'Irkuck', streetM: 'ulica Bobrowa 4, budynek 2', streetI: 'ulica Miczurina 7/2', phones: 'Telefony:', services: 'Usługi tłumaczeniowe', docs: 'Tłumaczenie dokumentów', passport: 'Tłumaczenie paszportu', certs: 'Tłumaczenie aktów stanu cywilnego', notary: 'Poświadczenie notarialne tłumaczenia', howTitle: 'Jak ustalić cenę i termin realizacji', howP1: 'Skontaktuj się z biurem telefonicznie lub wyślij zapytanie przez', howLink: 'formularz kontaktowy na stronie', howP2: '. Aby uzyskać wstępną wycenę, podaj języki tłumaczenia i rodzaj dokumentu. Ostateczne warunki potwierdzimy po zapoznaniu się z dokumentem.', call: 'Zadzwoń', call2: 'Drugi numer telefonu', submit: 'Wyślij zapytanie', back: 'Wróć na stronę główną', bureau: 'Biuro tłumaczeń Littera'},
    fr: {cityM: 'Moscou', cityI: 'Irkoutsk', streetM: 'ruelle Bobrov, 4, bâtiment 2', streetI: 'rue Michourine, 7/2', phones: 'Téléphones :', services: 'Services de traduction', docs: 'Traduction de documents', passport: 'Traduction de passeport', certs: 'Traduction d’actes d’état civil', notary: 'Certification notariale de la traduction', howTitle: 'Comment connaître le prix et le délai', howP1: 'Contactez le bureau par téléphone ou envoyez une demande via', howLink: 'le formulaire de contact du site', howP2: '. Pour une première estimation, indiquez les langues concernées et le type de document. Les conditions définitives seront confirmées après examen du document.', call: 'Appeler', call2: 'Deuxième numéro', submit: 'Envoyer une demande', back: 'Retour à l’accueil', bureau: 'Bureau de traduction Littera'},
    es: {cityM: 'Moscú', cityI: 'Irkutsk', streetM: 'callejón Bobrov, 4, edificio 2', streetI: 'calle Michurina, 7/2', phones: 'Teléfonos:', services: 'Servicios de traducción', docs: 'Traducción de documentos', passport: 'Traducción de pasaporte', certs: 'Traducción de certificados', notary: 'Legalización notarial de la traducción', howTitle: 'Cómo consultar el precio y el plazo', howP1: 'Póngase en contacto con la oficina por teléfono o envíe una solicitud mediante', howLink: 'el formulario de contacto del sitio web', howP2: '. Para una estimación inicial, indique los idiomas y el tipo de documento. Las condiciones definitivas se confirman después de revisar el documento.', call: 'Llamar', call2: 'Segundo teléfono', submit: 'Enviar solicitud', back: 'Volver a la página principal', bureau: 'Oficina de traducción Littera'},
    it: {cityM: 'Mosca', cityI: 'Irkutsk', streetM: 'vicolo Bobrov, 4, edificio 2', streetI: 'via Michurina, 7/2', phones: 'Telefoni:', services: 'Servizi di traduzione', docs: 'Traduzione di documenti', passport: 'Traduzione del passaporto', certs: 'Traduzione di certificati', notary: 'Autenticazione notarile della traduzione', howTitle: 'Come conoscere prezzo e tempi', howP1: 'Contattate l’ufficio telefonicamente oppure inviate una richiesta tramite', howLink: 'il modulo di contatto sul sito', howP2: '. Per una prima valutazione, indicate le lingue e il tipo di documento. Le condizioni definitive saranno confermate dopo aver esaminato il documento.', call: 'Chiama', call2: 'Secondo numero', submit: 'Invia richiesta', back: 'Torna alla pagina principale', bureau: 'Ufficio traduzioni Littera'},
    zh: {cityM: '莫斯科', cityI: '伊尔库茨克', streetM: 'Bobrov 巷 4 号，2 号楼', streetI: 'Michurina 街 7/2 号', phones: '电话：', services: '翻译服务', docs: '文件翻译', passport: '护照翻译', certs: '证明文件翻译', notary: '翻译公证认证', howTitle: '如何了解价格和完成时间', howP1: '请致电翻译事务所，或通过', howLink: '网站上的联系表单提交请求', howP2: '. 如需初步估价，请告知翻译语言和文件类型。我们查看文件后会确认最终条件。', call: '拨打电话', call2: '第二个电话号码', submit: '提交请求', back: '返回首页', bureau: 'Littera 翻译事务所'},
    pt: {cityM: 'Moscovo', cityI: 'Irkutsk', streetM: 'travessa Bobrov, 4, edifício 2', streetI: 'rua Michurina, 7/2', phones: 'Telefones:', services: 'Serviços de tradução', docs: 'Tradução de documentos', passport: 'Tradução de passaporte', certs: 'Tradução de certidões', notary: 'Reconhecimento notarial da tradução', howTitle: 'Como consultar o preço e o prazo', howP1: 'Contacte o escritório por telefone ou envie um pedido através do', howLink: 'formulário de contacto do site', howP2: '. Para uma estimativa inicial, indique os idiomas e o tipo de documento. As condições finais serão confirmadas após a análise do documento.', call: 'Ligar', call2: 'Segundo número de telefone', submit: 'Enviar pedido', back: 'Voltar à página inicial', bureau: 'Serviço de Tradução Littera'},
    nl: {cityM: 'Moskou', cityI: 'Irkoetsk', streetM: 'Bobrov-steeg 4, gebouw 2', streetI: 'Michurinastraat 7/2', phones: 'Telefoons:', services: 'Vertaaldiensten', docs: 'Documenten vertalen', passport: 'Paspoort vertalen', certs: 'Akten vertalen', notary: 'Notariële bekrachtiging van de vertaling', howTitle: 'Prijs en doorlooptijd opvragen', howP1: 'Neem telefonisch contact op met het vertaalbureau of stuur een aanvraag via', howLink: 'het contactformulier op de website', howP2: '. Vermeld voor een eerste prijsindicatie de talen en het soort document. De definitieve voorwaarden bevestigen we na beoordeling van het document.', call: 'Bellen', call2: 'Tweede telefoonnummer', submit: 'Aanvraag verzenden', back: 'Terug naar de startpagina', bureau: 'Vertaalbureau Littera'},
    ro: {cityM: 'Moscova', cityI: 'Irkutsk', streetM: 'fundătura Bobrov, nr. 4, clădirea 2', streetI: 'strada Michurina, nr. 7/2', phones: 'Telefoane:', services: 'Servicii de traducere', docs: 'Traducerea documentelor', passport: 'Traducerea pașaportului', certs: 'Traducerea certificatelor', notary: 'Legalizarea notarială a traducerii', howTitle: 'Cum aflați prețul și termenul', howP1: 'Contactați biroul telefonic sau trimiteți o solicitare prin', howLink: 'formularul de contact de pe site', howP2: '. Pentru o estimare preliminară, precizați limbile și tipul documentului. Condițiile finale vor fi confirmate după examinarea documentului.', call: 'Sună', call2: 'Al doilea număr de telefon', submit: 'Trimite solicitarea', back: 'Înapoi la pagina principală', bureau: 'Biroul de traduceri Littera'},
    hu: {cityM: 'Moszkva', cityI: 'Irkutszk', streetM: 'Bobrov köz 4., 2. épület', streetI: 'Michurina utca 7/2.', phones: 'Telefonszámok:', services: 'Fordítási szolgáltatások', docs: 'Dokumentumfordítás', passport: 'Útlevélfordítás', certs: 'Anyakönyvi okiratok fordítása', notary: 'A fordítás közjegyzői hitelesítése', howTitle: 'Árak és határidők egyeztetése', howP1: 'Telefonon lépjen kapcsolatba az irodával, vagy küldjön ajánlatkérést a', howLink: 'weboldalon található kapcsolatfelvételi űrlapon', howP2: '. Az előzetes becsléshez adja meg a nyelveket és a dokumentum típusát. A végleges feltételeket a dokumentum megtekintése után erősítjük meg.', call: 'Hívás', call2: 'Második telefonszám', submit: 'Ajánlatkérés küldése', back: 'Vissza a főoldalra', bureau: 'Littera Fordítóiroda'},
    bg: {cityM: 'Москва', cityI: 'Иркутск', streetM: 'Бобров переулок 4, сграда 2', streetI: 'улица „Мичурина“ 7/2', phones: 'Телефони:', services: 'Преводачески услуги', docs: 'Превод на документи', passport: 'Превод на паспорт', certs: 'Превод на удостоверения', notary: 'Нотариална заверка на превода', howTitle: 'Как да уточните цена и срок', howP1: 'Свържете се с бюрото по телефона или изпратете запитване чрез', howLink: 'формуляра за контакт на сайта', howP2: '. За предварителна оценка посочете езиците и вида на документа. Окончателните условия се потвърждават след преглед на документа.', call: 'Обадете се', call2: 'Втори телефонен номер', submit: 'Изпратете запитване', back: 'Към началната страница', bureau: 'Преводаческо бюро Littera'},
    el: {cityM: 'Μόσχα', cityI: 'Ιρκούτσκ', streetM: 'στενό Bobrov 4, κτίριο 2', streetI: 'οδός Michurina 7/2', phones: 'Τηλέφωνα:', services: 'Υπηρεσίες μετάφρασης', docs: 'Μετάφραση εγγράφων', passport: 'Μετάφραση διαβατηρίου', certs: 'Μετάφραση πιστοποιητικών', notary: 'Συμβολαιογραφική επικύρωση μετάφρασης', howTitle: 'Πώς να ενημερωθείτε για την τιμή και τον χρόνο', howP1: 'Επικοινωνήστε τηλεφωνικά με το γραφείο ή στείλτε αίτημα μέσω', howLink: 'της φόρμας επικοινωνίας στον ιστότοπο', howP2: '. Για μια αρχική εκτίμηση, αναφέρετε τις γλώσσες και το είδος του εγγράφου. Οι τελικοί όροι επιβεβαιώνονται αφού εξετάσουμε το έγγραφο.', call: 'Κλήση', call2: 'Δεύτερος αριθμός', submit: 'Αποστολή αιτήματος', back: 'Επιστροφή στην αρχική σελίδα', bureau: 'Μεταφραστικό γραφείο Littera'},
    tr: {cityM: 'Moskova', cityI: 'Irkutsk', streetM: 'Bobrov çıkmazı 4, bina 2', streetI: 'Michurina Caddesi 7/2', phones: 'Telefonlar:', services: 'Çeviri hizmetleri', docs: 'Belge çevirisi', passport: 'Pasaport çevirisi', certs: 'Belge ve sertifika çevirisi', notary: 'Çevirinin noter tasdiki', howTitle: 'Fiyat ve teslim süresi nasıl öğrenilir', howP1: 'Büroyu telefonla arayın veya', howLink: 'web sitesindeki iletişim formu üzerinden talep gönderin', howP2: '. Ön fiyatlandırma için dilleri ve belge türünü belirtin. Kesin koşullar belge incelendikten sonra onaylanır.', call: 'Ara', call2: 'İkinci telefon numarası', submit: 'Talep gönder', back: 'Ana sayfaya dön', bureau: 'Littera Çeviri Bürosu'},
    ja: {cityM: 'モスクワ', cityI: 'イルクーツク', streetM: 'ボブロフ小路 4番地、2号棟', streetI: 'ミチューリナ通り 7/2', phones: '電話：', services: '翻訳サービス', docs: '書類翻訳', passport: 'パスポート翻訳', certs: '証明書翻訳', notary: '翻訳の公証認証', howTitle: '料金と納期の確認方法', howP1: '電話で事務所にお問い合わせいただくか、', howLink: 'ウェブサイトのお問い合わせフォームからご依頼ください', howP2: '. 概算のため、翻訳元・翻訳先の言語と書類の種類をお知らせください。書類を確認後、正式な条件をご案内します。', call: '電話する', call2: '2つ目の電話番号', submit: '依頼を送信', back: 'トップページに戻る', bureau: 'Littera翻訳事務所'},
    ko: {cityM: '모스크바', cityI: '이르쿠츠크', streetM: '보브로프 골목 4번지, 2동', streetI: '미추리나 거리 7/2', phones: '전화:', services: '번역 서비스', docs: '문서 번역', passport: '여권 번역', certs: '증명서 번역', notary: '번역 공증', howTitle: '가격 및 소요 기간 문의 방법', howP1: '사무실에 전화하거나', howLink: '웹사이트 문의 양식을 통해 요청을 보내 주세요', howP2: '. 사전 견적을 위해 번역 언어와 문서 종류를 알려 주세요. 문서를 확인한 후 최종 조건을 안내해 드립니다.', call: '전화하기', call2: '두 번째 전화번호', submit: '요청 보내기', back: '홈페이지로 돌아가기', bureau: 'Littera 번역 사무소'},
    ar: {cityM: 'موسكو', cityI: 'إيركوتسك', streetM: 'زقاق بوبروف 4، المبنى 2', streetI: 'شارع ميتشورينا 7/2', phones: 'الهواتف:', services: 'خدمات الترجمة', docs: 'ترجمة المستندات', passport: 'ترجمة جواز السفر', certs: 'ترجمة الشهادات', notary: 'التوثيق لدى كاتب العدل للترجمة', howTitle: 'كيفية الاستفسار عن السعر والمدة', howP1: 'اتصلوا بالمكتب هاتفيًا أو أرسلوا طلبًا عبر', howLink: 'نموذج الاتصال على الموقع', howP2: '. للحصول على تقدير أولي، يرجى تحديد اللغات ونوع المستند. نؤكد الشروط النهائية بعد الاطلاع على المستند.', call: 'اتصل', call2: 'رقم الهاتف الثاني', submit: 'إرسال طلب', back: 'العودة إلى الصفحة الرئيسية', bureau: 'مكتب Littera للترجمة'},
    sv: {cityM: 'Moskva', cityI: 'Irkutsk', streetM: 'Bobrovgränden 4, byggnad 2', streetI: 'Michurinagatan 7/2', phones: 'Telefon:', services: 'Översättningstjänster', docs: 'Dokumentöversättning', passport: 'Passöversättning', certs: 'Översättning av intyg', notary: 'Notariell bestyrkning av översättningen', howTitle: 'Så får du information om pris och leveranstid', howP1: 'Kontakta byrån per telefon eller skicka en förfrågan via', howLink: 'kontaktformuläret på webbplatsen', howP2: '. Ange språk och dokumenttyp för en preliminär bedömning. Slutliga villkor bekräftas efter att vi har granskat dokumentet.', call: 'Ring', call2: 'Andra telefonnumret', submit: 'Skicka förfrågan', back: 'Tillbaka till startsidan', bureau: 'Översättningsbyrån Littera'},
    da: {cityM: 'Moskva', cityI: 'Irkutsk', streetM: 'Bobrov-stræde 4, bygning 2', streetI: 'Michurina-gade 7/2', phones: 'Telefoner:', services: 'Oversættelsestjenester', docs: 'Dokumentoversættelse', passport: 'Pasoversættelse', certs: 'Oversættelse af attester', notary: 'Notariel bekræftelse af oversættelsen', howTitle: 'Sådan får du oplyst pris og leveringstid', howP1: 'Kontakt bureauet telefonisk, eller send en forespørgsel via', howLink: 'kontaktformularen på hjemmesiden', howP2: '. Oplys sprog og dokumenttype for et foreløbigt overslag. De endelige vilkår bekræftes, når vi har gennemgået dokumentet.', call: 'Ring', call2: 'Andet telefonnummer', submit: 'Send forespørgsel', back: 'Tilbage til forsiden', bureau: 'Littera Oversættelsesbureau'},
    no: {cityM: 'Moskva', cityI: 'Irkutsk', streetM: 'Bobrov-smuget 4, bygning 2', streetI: 'Michurina-gaten 7/2', phones: 'Telefoner:', services: 'Oversettelsestjenester', docs: 'Dokumentoversettelse', passport: 'Passoversettelse', certs: 'Oversettelse av attester', notary: 'Notarialbekreftelse av oversettelsen', howTitle: 'Slik får du vite pris og leveringstid', howP1: 'Kontakt byrået på telefon eller send en forespørsel via', howLink: 'kontaktskjemaet på nettstedet', howP2: '. Oppgi språk og dokumenttype for et foreløpig prisoverslag. Endelige vilkår bekreftes etter at vi har gjennomgått dokumentet.', call: 'Ring', call2: 'Andre telefonnummer', submit: 'Send forespørsel', back: 'Tilbake til forsiden', bureau: 'Littera oversettelsesbyrå'},
    fi: {cityM: 'Moskova', cityI: 'Irkutsk', streetM: 'Bobrovin kuja 4, rakennus 2', streetI: 'Michurina-katu 7/2', phones: 'Puhelimet:', services: 'Käännöspalvelut', docs: 'Asiakirjojen käännös', passport: 'Passin käännös', certs: 'Todistusten käännös', notary: 'Käännöksen notaarin vahvistus', howTitle: 'Näin saat tiedot hinnasta ja toimitusajasta', howP1: 'Ota toimistoon yhteyttä puhelimitse tai lähetä pyyntö', howLink: 'verkkosivuston yhteydenottolomakkeella', howP2: '. Alustavaa arviota varten ilmoita kielet ja asiakirjan tyyppi. Lopulliset ehdot vahvistetaan asiakirjan tarkistamisen jälkeen.', call: 'Soita', call2: 'Toinen puhelinnumero', submit: 'Lähetä pyyntö', back: 'Takaisin etusivulle', bureau: 'Littera-käännöstoimisto'},
    hr: {cityM: 'Moskva', cityI: 'Irkutsk', streetM: 'Bobrovljeva uličica 4, zgrada 2', streetI: 'Ulica Michurina 7/2', phones: 'Telefoni:', services: 'Usluge prevođenja', docs: 'Prijevod dokumenata', passport: 'Prijevod putovnice', certs: 'Prijevod potvrda', notary: 'Javnobilježnička ovjera prijevoda', howTitle: 'Kako saznati cijenu i rok izrade', howP1: 'Nazovite ured ili pošaljite upit putem', howLink: 'kontakt obrasca na mrežnoj stranici', howP2: '. Za početnu procjenu navedite jezike i vrstu dokumenta. Konačne uvjete potvrđujemo nakon pregleda dokumenta.', call: 'Nazovi', call2: 'Drugi telefonski broj', submit: 'Pošalji upit', back: 'Povratak na početnu stranicu', bureau: 'Prevoditeljski ured Littera'},
  };
  ['moscow','irkutsk'].forEach(function (cityKey) {
    Object.keys(cityPageCopy).forEach(function (lang) {
      var c = cityPageCopy[lang];
      var isMoscow = cityKey === 'moscow';
      var cityName = isMoscow ? c.cityM : c.cityI;
      var street = isMoscow ? c.streetM : c.streetI;
      var label = isMoscow ? 'Moscow' : 'Irkutsk';
      var d = TRANSLATIONS[lang] || (TRANSLATIONS[lang] = {});
      d[cityKey + '.title'] = c.bureau + ' ' + cityName + ' — ' + c.docs;
      d[cityKey + '.h1'] = c.bureau + ' ' + cityName;
      d[cityKey + '.p1'] = ({
        en:'Littera Translation Bureau provides written document translation services and assists with notarization. The terms, price and turnaround time depend on the language, document length and requirements of the receiving organization.',
        de:'Das Übersetzungsbüro Littera bietet schriftliche Dokumentenübersetzungen an und unterstützt bei der notariellen Beglaubigung. Bedingungen, Preis und Bearbeitungszeit hängen von der Sprache, dem Umfang und den Anforderungen der empfangenden Stelle ab.',
        sk:'Prekladateľská kancelária Littera poskytuje písomné preklady dokumentov a pomáha so zabezpečením notárskeho overenia. Podmienky, cena a termín závisia od jazyka, rozsahu a požiadaviek prijímajúcej organizácie.',
        cs:'Překladatelská kancelář Littera zajišťuje písemné překlady dokumentů a pomáhá s notářským ověřením. Podmínky, cena a termín závisí na jazyce, rozsahu a požadavcích instituce, které bude dokument předložen.',
        pl:'Biuro tłumaczeń Littera wykonuje tłumaczenia pisemne dokumentów i pomaga w uzyskaniu poświadczenia notarialnego. Warunki, cena i termin zależą od języka, objętości oraz wymagań instytucji przyjmującej dokument.',
        fr:'Le bureau de traduction Littera réalise des traductions écrites de documents et accompagne les démarches de certification notariale. Les conditions, le prix et le délai dépendent de la langue, du volume et des exigences de l’organisme destinataire.',
        es:'La oficina de traducción Littera realiza traducciones escritas de documentos y ayuda a gestionar la certificación notarial. Las condiciones, el precio y el plazo dependen del idioma, la extensión y los requisitos de la entidad destinataria.',
        it:'L’ufficio traduzioni Littera esegue traduzioni scritte di documenti e fornisce assistenza per l’autenticazione notarile. Condizioni, prezzo e tempi dipendono dalla lingua, dal volume e dai requisiti dell’ente destinatario.',
        zh:'Littera 翻译事务所提供文件笔译服务，并可协助办理公证认证。具体条件、价格和完成时间取决于语种、文件篇幅及接收机构的要求。',
        pt:'O serviço de tradução Littera realiza traduções escritas de documentos e presta apoio na certificação notarial. As condições, o preço e o prazo dependem dos idiomas, da extensão e dos requisitos da entidade destinatária.',
        nl:'Vertaalbureau Littera verzorgt schriftelijke documentvertalingen en ondersteunt bij notariële bekrachtiging. De voorwaarden, prijs en doorlooptijd hangen af van de talen, de omvang en de eisen van de ontvangende instantie.',
        ro:'Biroul de traduceri Littera efectuează traduceri scrise de documente și oferă sprijin pentru legalizarea notarială. Condițiile, prețul și termenul depind de limbi, volumul documentului și cerințele instituției destinatare.',
        hu:'A Littera Fordítóiroda írásos dokumentumfordítást végez, és segítséget nyújt a közjegyzői hitelesítésben. A feltételek, az ár és a határidő a nyelvtől, a terjedelemtől és a dokumentumot fogadó szervezet követelményeitől függ.',
        bg:'Преводаческо бюро Littera извършва писмени преводи на документи и съдейства за нотариална заверка. Условията, цената и срокът зависят от езика, обема и изискванията на приемащата организация.',
        el:'Το μεταφραστικό γραφείο Littera παρέχει γραπτές μεταφράσεις εγγράφων και υποστηρίζει τη διαδικασία συμβολαιογραφικής επικύρωσης. Οι όροι, η τιμή και ο χρόνος εξαρτώνται από τη γλώσσα, τον όγκο και τις απαιτήσεις του φορέα παραλαβής.',
        tr:'Littera Çeviri Bürosu yazılı belge çevirisi hizmeti sunar ve noter tasdiki işlemlerine yardımcı olur. Koşullar, ücret ve teslim süresi dile, belge uzunluğuna ve belgeyi kabul edecek kurumun gerekliliklerine bağlıdır.',
        ja:'Littera翻訳事務所では書類の翻訳を行い、公証認証の手続きもサポートします。条件、料金、納期は言語、分量、提出先機関の要件によって異なります。',
        ko:'Littera 번역 사무소는 문서 번역 서비스를 제공하며 번역 공증 절차도 지원합니다. 조건과 비용, 소요 기간은 언어, 분량 및 제출 기관의 요구 사항에 따라 달라집니다.',
        ar:'يقدم مكتب Littera ترجمة تحريرية للمستندات ويساعد في إجراءات التوثيق لدى كاتب العدل. تختلف الشروط والتكلفة ومدة الإنجاز حسب اللغة وحجم المستند ومتطلبات الجهة المستلمة.',
        sv:'Littera översättningsbyrå utför skriftliga dokumentöversättningar och hjälper till med notariell bestyrkning. Villkor, pris och leveranstid beror på språk, omfattning och mottagarens krav.',
        da:'Littera Oversættelsesbureau udfører skriftlige dokumentoversættelser og hjælper med notariel bekræftelse. Vilkår, pris og leveringstid afhænger af sprog, omfang og modtagerens krav.',
        no:'Littera oversettelsesbyrå utfører skriftlige dokumentoversettelser og hjelper med notarialbekreftelse. Vilkår, pris og leveringstid avhenger av språk, omfang og kravene fra mottakeren.',
        fi:'Littera-käännöstoimisto kääntää asiakirjoja kirjallisesti ja auttaa notaarin vahvistuksen järjestämisessä. Ehdot, hinta ja toimitusaika riippuvat kielestä, laajuudesta ja vastaanottavan tahon vaatimuksista.',
        hr:'Prevoditeljski ured Littera pruža usluge pisanog prevođenja dokumenata i pomaže pri javnobilježničkoj ovjeri. Uvjeti, cijena i rok ovise o jeziku, opsegu i zahtjevima ustanove kojoj se dokument predaje.'
      })[lang] || '';
      d[cityKey + '.addressTitle'] = isMoscow ? ({en:'Moscow office address',de:'Adresse des Büros in Moskau',sk:'Adresa moskovskej kancelárie',cs:'Adresa moskevské kanceláře',pl:'Adres biura w Moskwie',fr:'Adresse du bureau de Moscou',es:'Dirección de la oficina de Moscú',it:'Indirizzo dell’ufficio di Mosca',zh:'莫斯科办公室地址',pt:'Endereço do escritório de Moscovo',nl:'Adres van het kantoor in Moskou',ro:'Adresa biroului din Moscova',hu:'A moszkvai iroda címe',bg:'Адрес на офиса в Москва',el:'Διεύθυνση γραφείου Μόσχας',tr:'Moskova ofisinin adresi',ja:'モスクワ事務所の住所',ko:'모스크바 사무소 주소',ar:'عنوان مكتب موسكو',sv:'Adress till kontoret i Moskva',da:'Adresse på kontoret i Moskva',no:'Adressen til kontoret i Moskva',fi:'Moskovan toimiston osoite',hr:'Adresa ureda u Moskvi'}[lang]) : ({en:'Irkutsk office address',de:'Adresse des Büros in Irkutsk',sk:'Adresa irkutskej kancelárie',cs:'Adresa irkutské kanceláře',pl:'Adres biura w Irkucku',fr:'Adresse du bureau d’Irkoutsk',es:'Dirección de la oficina de Irkutsk',it:'Indirizzo dell’ufficio di Irkutsk',zh:'伊尔库茨克办公室地址',pt:'Endereço do escritório de Irkutsk',nl:'Adres van het kantoor in Irkoetsk',ro:'Adresa biroului din Irkutsk',hu:'Az irkutszki iroda címe',bg:'Адрес на офиса в Иркутск',el:'Διεύθυνση γραφείου Ιρκούτσκ',tr:'Irkutsk ofisinin adresi',ja:'イルクーツク事務所の住所',ko:'이르쿠츠크 사무소 주소',ar:'عنوان مكتب إيركوتسك',sv:'Adress till kontoret i Irkutsk',da:'Adresse på kontoret i Irkutsk',no:'Adressen til kontoret i Irkutsk',fi:'Irkutskin toimiston osoite',hr:'Adresa ureda u Irkutsku'}[lang]);
      d[cityKey + '.address'] = cityName + ', ' + street + '.';
      d[cityKey + '.phones'] = c.phones;
      d[cityKey + '.servicesTitle'] = c.services;
      d[cityKey + '.linkDocs'] = c.docs;
      d[cityKey + '.linkPassport'] = c.passport;
      d[cityKey + '.linkCertificates'] = c.certs;
      d[cityKey + '.linkNotary'] = c.notary;
      d[cityKey + '.howToTitle'] = c.howTitle;
      d[cityKey + '.howToP1'] = c.howP1;
      d[cityKey + '.howToLink'] = c.howLink;
      d[cityKey + '.howToP2'] = c.howP2;
      d[cityKey + '.callBtn'] = c.call;
      d[cityKey + '.callBtn2'] = c.call2;
      d[cityKey + '.submitBtn'] = c.submit;
      d[cityKey + '.backHome'] = c.back;
      d[cityKey + '.footer'] = c.bureau + ' · ' + cityName;
    });
  });


  /* Translations for shared service cards and links. */
  var supplementalServiceLabels = {
    en: {'services.detail.title': 'More about our translation services', 'service.link.docs': 'Document translation →', 'service.link.passport': 'Passport translation →', 'service.link.certificates': 'Certificate translation →', 'service.link.notary': 'Notarized translation →', 'service.passport.desc': 'Notarization: RUB 1,000 in Irkutsk and RUB 1,300 in Moscow.', 'service.standard.title': 'Translation of standard documents into major European languages', 'service.link.transcription': 'Audio and video transcription →', 'service.link.officeMoscow': 'Moscow office →', 'service.link.officeIrkutsk': 'Irkutsk office →'},
    de: {'services.detail.title': 'Weitere Informationen zu unseren Übersetzungsleistungen', 'service.link.docs': 'Dokumentenübersetzung →', 'service.link.passport': 'Passübersetzung →', 'service.link.certificates': 'Übersetzung von Urkunden →', 'service.link.notary': 'Notarielle Beglaubigung →', 'service.passport.desc': 'Notarielle Beglaubigung: 1.000 RUB in Irkutsk und 1.300 RUB in Moskau.', 'service.standard.title': 'Übersetzung von Standarddokumenten in die wichtigsten europäischen Sprachen', 'service.link.transcription': 'Transkription von Audio und Video →', 'service.link.officeMoscow': 'Büro in Moskau →', 'service.link.officeIrkutsk': 'Büro in Irkutsk →'},
    sk: {'services.detail.title': 'Viac o prekladateľských službách', 'service.link.docs': 'Preklad dokumentov →', 'service.link.passport': 'Preklad pasu →', 'service.link.certificates': 'Preklad osvedčení →', 'service.link.notary': 'Notárske overenie prekladu →', 'service.passport.desc': 'Notárske overenie: 1 000 RUB v Irkutsku a 1 300 RUB v Moskve.', 'service.standard.title': 'Preklad štandardných dokumentov do hlavných európskych jazykov', 'service.link.transcription': 'Prepis audia a videa →', 'service.link.officeMoscow': 'Kancelária v Moskve →', 'service.link.officeIrkutsk': 'Kancelária v Irkutsku →'},
    cs: {'services.detail.title': 'Více o překladatelských službách', 'service.link.docs': 'Překlad dokumentů →', 'service.link.passport': 'Překlad pasu →', 'service.link.certificates': 'Překlad osvědčení →', 'service.link.notary': 'Notářské ověření překladu →', 'service.passport.desc': 'Notářské ověření: 1 000 RUB v Irkutsku a 1 300 RUB v Moskvě.', 'service.standard.title': 'Překlad standardních dokumentů do hlavních evropských jazyků', 'service.link.transcription': 'Přepis audia a videa →', 'service.link.officeMoscow': 'Kancelář v Moskvě →', 'service.link.officeIrkutsk': 'Kancelář v Irkutsku →'},
    pl: {'services.detail.title': 'Więcej o usługach tłumaczeniowych', 'service.link.docs': 'Tłumaczenie dokumentów →', 'service.link.passport': 'Tłumaczenie paszportu →', 'service.link.certificates': 'Tłumaczenie aktów stanu cywilnego →', 'service.link.notary': 'Poświadczenie notarialne tłumaczenia →', 'service.passport.desc': 'Poświadczenie notarialne: 1000 RUB w Irkucku i 1300 RUB w Moskwie.', 'service.standard.title': 'Tłumaczenie standardowych dokumentów na główne języki europejskie', 'service.link.transcription': 'Transkrypcja audio i wideo →', 'service.link.officeMoscow': 'Biuro w Moskwie →', 'service.link.officeIrkutsk': 'Biuro w Irkucku →'},
    fr: {'services.detail.title': 'En savoir plus sur nos services de traduction', 'service.link.docs': 'Traduction de documents →', 'service.link.passport': 'Traduction de passeport →', 'service.link.certificates': 'Traduction d’actes →', 'service.link.notary': 'Certification notariale →', 'service.passport.desc': 'Certification notariale : 1 000 RUB à Irkoutsk et 1 300 RUB à Moscou.', 'service.standard.title': 'Traduction de documents standards vers les principales langues européennes', 'service.link.transcription': 'Transcription audio et vidéo →', 'service.link.officeMoscow': 'Bureau de Moscou →', 'service.link.officeIrkutsk': 'Bureau d’Irkoutsk →'},
    es: {'services.detail.title': 'Más información sobre nuestros servicios de traducción', 'service.link.docs': 'Traducción de documentos →', 'service.link.passport': 'Traducción de pasaporte →', 'service.link.certificates': 'Traducción de certificados →', 'service.link.notary': 'Legalización notarial de la traducción →', 'service.passport.desc': 'Legalización notarial: 1.000 RUB en Irkutsk y 1.300 RUB en Moscú.', 'service.standard.title': 'Traducción de documentos estándar a los principales idiomas europeos', 'service.link.transcription': 'Transcripción de audio y vídeo →', 'service.link.officeMoscow': 'Oficina de Moscú →', 'service.link.officeIrkutsk': 'Oficina de Irkutsk →'},
    it: {'services.detail.title': 'Maggiori informazioni sui servizi di traduzione', 'service.link.docs': 'Traduzione di documenti →', 'service.link.passport': 'Traduzione del passaporto →', 'service.link.certificates': 'Traduzione di certificati →', 'service.link.notary': 'Autenticazione notarile →', 'service.passport.desc': 'Autenticazione notarile: 1.000 RUB a Irkutsk e 1.300 RUB a Mosca.', 'service.standard.title': 'Traduzione di documenti standard nelle principali lingue europee', 'service.link.transcription': 'Trascrizione audio e video →', 'service.link.officeMoscow': 'Ufficio di Mosca →', 'service.link.officeIrkutsk': 'Ufficio di Irkutsk →'},
    zh: {'services.detail.title': '了解更多翻译服务', 'service.link.docs': '文件翻译 →', 'service.link.passport': '护照翻译 →', 'service.link.certificates': '证明文件翻译 →', 'service.link.notary': '翻译公证认证 →', 'service.passport.desc': '公证认证费用：伊尔库茨克 1,000 卢布，莫斯科 1,300 卢布。', 'service.standard.title': '主要欧洲语言的标准文件翻译', 'service.link.transcription': '音频和视频转写 →', 'service.link.officeMoscow': '莫斯科办公室 →', 'service.link.officeIrkutsk': '伊尔库茨克办公室 →'},
    pt: {'services.detail.title': 'Mais informações sobre os serviços de tradução', 'service.link.docs': 'Tradução de documentos →', 'service.link.passport': 'Tradução de passaporte →', 'service.link.certificates': 'Tradução de certidões →', 'service.link.notary': 'Reconhecimento notarial da tradução →', 'service.passport.desc': 'Reconhecimento notarial: 1 000 RUB em Irkutsk e 1 300 RUB em Moscovo.', 'service.standard.title': 'Tradução de documentos padrão para as principais línguas europeias', 'service.link.transcription': 'Transcrição de áudio e vídeo →', 'service.link.officeMoscow': 'Escritório de Moscovo →', 'service.link.officeIrkutsk': 'Escritório de Irkutsk →'},
    nl: {'services.detail.title': 'Meer informatie over onze vertaaldiensten', 'service.link.docs': 'Documenten vertalen →', 'service.link.passport': 'Paspoort vertalen →', 'service.link.certificates': 'Akten vertalen →', 'service.link.notary': 'Notariële bekrachtiging →', 'service.passport.desc': 'Notariële bekrachtiging: 1.000 RUB in Irkoetsk en 1.300 RUB in Moskou.', 'service.standard.title': 'Vertaling van standaarddocumenten naar de belangrijkste Europese talen', 'service.link.transcription': 'Audio- en videotranscriptie →', 'service.link.officeMoscow': 'Kantoor in Moskou →', 'service.link.officeIrkutsk': 'Kantoor in Irkoetsk →'},
    ro: {'services.detail.title': 'Mai multe despre serviciile noastre de traducere', 'service.link.docs': 'Traducerea documentelor →', 'service.link.passport': 'Traducerea pașaportului →', 'service.link.certificates': 'Traducerea certificatelor →', 'service.link.notary': 'Legalizarea notarială a traducerii →', 'service.passport.desc': 'Legalizare notarială: 1.000 RUB în Irkutsk și 1.300 RUB în Moscova.', 'service.standard.title': 'Traducerea documentelor standard în principalele limbi europene', 'service.link.transcription': 'Transcriere audio și video →', 'service.link.officeMoscow': 'Biroul din Moscova →', 'service.link.officeIrkutsk': 'Biroul din Irkutsk →'},
    hu: {'services.detail.title': 'További információ a fordítási szolgáltatásokról', 'service.link.docs': 'Dokumentumfordítás →', 'service.link.passport': 'Útlevélfordítás →', 'service.link.certificates': 'Anyakönyvi okiratok fordítása →', 'service.link.notary': 'Fordítás közjegyzői hitelesítése →', 'service.passport.desc': 'Közjegyzői hitelesítés: 1 000 RUB Irkutszkban és 1 300 RUB Moszkvában.', 'service.standard.title': 'Szabványos dokumentumok fordítása a főbb európai nyelvekre', 'service.link.transcription': 'Hang- és videóátírás →', 'service.link.officeMoscow': 'Moszkvai iroda →', 'service.link.officeIrkutsk': 'Irkutszki iroda →'},
    bg: {'services.detail.title': 'Повече за преводаческите услуги', 'service.link.docs': 'Превод на документи →', 'service.link.passport': 'Превод на паспорт →', 'service.link.certificates': 'Превод на удостоверения →', 'service.link.notary': 'Нотариална заверка на превода →', 'service.passport.desc': 'Нотариална заверка: 1 000 RUB в Иркутск и 1 300 RUB в Москва.', 'service.standard.title': 'Превод на стандартни документи на основните европейски езици', 'service.link.transcription': 'Транскрипция на аудио и видео →', 'service.link.officeMoscow': 'Офис в Москва →', 'service.link.officeIrkutsk': 'Офис в Иркутск →'},
    el: {'services.detail.title': 'Περισσότερα για τις υπηρεσίες μετάφρασης', 'service.link.docs': 'Μετάφραση εγγράφων →', 'service.link.passport': 'Μετάφραση διαβατηρίου →', 'service.link.certificates': 'Μετάφραση πιστοποιητικών →', 'service.link.notary': 'Συμβολαιογραφική επικύρωση μετάφρασης →', 'service.passport.desc': 'Συμβολαιογραφική επικύρωση: 1.000 RUB στο Ιρκούτσκ και 1.300 RUB στη Μόσχα.', 'service.standard.title': 'Μετάφραση τυπικών εγγράφων στις κύριες ευρωπαϊκές γλώσσες', 'service.link.transcription': 'Απομαγνητοφώνηση ήχου και βίντεο →', 'service.link.officeMoscow': 'Γραφείο Μόσχας →', 'service.link.officeIrkutsk': 'Γραφείο Ιρκούτσκ →'},
    tr: {'services.detail.title': 'Çeviri hizmetleri hakkında daha fazla bilgi', 'service.link.docs': 'Belge çevirisi →', 'service.link.passport': 'Pasaport çevirisi →', 'service.link.certificates': 'Sertifika çevirisi →', 'service.link.notary': 'Çevirinin noter tasdiki →', 'service.passport.desc': 'Noter tasdiki: Irkutsk’ta 1.000 RUB, Moskova’da 1.300 RUB.', 'service.standard.title': 'Standart belgelerin başlıca Avrupa dillerine çevirisi', 'service.link.transcription': 'Ses ve video dökümü →', 'service.link.officeMoscow': 'Moskova ofisi →', 'service.link.officeIrkutsk': 'Irkutsk ofisi →'},
    ja: {'services.detail.title': '翻訳サービスの詳細', 'service.link.docs': '書類翻訳 →', 'service.link.passport': 'パスポート翻訳 →', 'service.link.certificates': '証明書翻訳 →', 'service.link.notary': '翻訳の公証認証 →', 'service.passport.desc': '公証認証料金：イルクーツク 1,000 RUB、モスクワ 1,300 RUB。', 'service.standard.title': '主要なヨーロッパ言語への標準書類の翻訳', 'service.link.transcription': '音声・動画の文字起こし →', 'service.link.officeMoscow': 'モスクワ事務所 →', 'service.link.officeIrkutsk': 'イルクーツク事務所 →'},
    ko: {'services.detail.title': '번역 서비스 자세히 보기', 'service.link.docs': '문서 번역 →', 'service.link.passport': '여권 번역 →', 'service.link.certificates': '증명서 번역 →', 'service.link.notary': '번역 공증 →', 'service.passport.desc': '공증 비용: 이르쿠츠크 1,000 RUB, 모스크바 1,300 RUB.', 'service.standard.title': '주요 유럽 언어로 표준 문서 번역', 'service.link.transcription': '오디오 및 비디오 전사 →', 'service.link.officeMoscow': '모스크바 사무소 →', 'service.link.officeIrkutsk': '이르쿠츠크 사무소 →'},
    ar: {'services.detail.title': 'المزيد عن خدمات الترجمة', 'service.link.docs': 'ترجمة المستندات ←', 'service.link.passport': 'ترجمة جواز السفر ←', 'service.link.certificates': 'ترجمة الشهادات ←', 'service.link.notary': 'التوثيق لدى كاتب العدل ←', 'service.passport.desc': 'رسوم التوثيق: 1,000 روبل في إيركوتسك و1,300 روبل في موسكو.', 'service.standard.title': 'ترجمة المستندات القياسية إلى اللغات الأوروبية الرئيسية', 'service.link.transcription': 'تفريغ الصوت والفيديو ←', 'service.link.officeMoscow': 'مكتب موسكو ←', 'service.link.officeIrkutsk': 'مكتب إيركوتسك ←'},
    sv: {'services.detail.title': 'Mer information om våra översättningstjänster', 'service.link.docs': 'Dokumentöversättning →', 'service.link.passport': 'Passöversättning →', 'service.link.certificates': 'Översättning av intyg →', 'service.link.notary': 'Notariell bestyrkning →', 'service.passport.desc': 'Notariell bestyrkning: 1 000 RUB i Irkutsk och 1 300 RUB i Moskva.', 'service.standard.title': 'Översättning av standarddokument till de viktigaste europeiska språken', 'service.link.transcription': 'Transkribering av ljud och video →', 'service.link.officeMoscow': 'Kontoret i Moskva →', 'service.link.officeIrkutsk': 'Kontoret i Irkutsk →'},
    da: {'services.detail.title': 'Mere om vores oversættelsestjenester', 'service.link.docs': 'Dokumentoversættelse →', 'service.link.passport': 'Pasoversættelse →', 'service.link.certificates': 'Oversættelse af attester →', 'service.link.notary': 'Notariel bekræftelse →', 'service.passport.desc': 'Notariel bekræftelse: 1.000 RUB i Irkutsk og 1.300 RUB i Moskva.', 'service.standard.title': 'Oversættelse af standarddokumenter til de vigtigste europæiske sprog', 'service.link.transcription': 'Transskription af lyd og video →', 'service.link.officeMoscow': 'Moskva-kontoret →', 'service.link.officeIrkutsk': 'Irkutsk-kontoret →'},
    no: {'services.detail.title': 'Mer om oversettelsestjenestene våre', 'service.link.docs': 'Dokumentoversettelse →', 'service.link.passport': 'Passoversettelse →', 'service.link.certificates': 'Oversettelse av attester →', 'service.link.notary': 'Notarialbekreftelse →', 'service.passport.desc': 'Notarialbekreftelse: 1 000 RUB i Irkutsk og 1 300 RUB i Moskva.', 'service.standard.title': 'Oversettelse av standarddokumenter til de viktigste europeiske språkene', 'service.link.transcription': 'Transkripsjon av lyd og video →', 'service.link.officeMoscow': 'Moskva-kontoret →', 'service.link.officeIrkutsk': 'Irkutsk-kontoret →'},
    fi: {'services.detail.title': 'Lisätietoja käännöspalveluistamme', 'service.link.docs': 'Asiakirjojen käännös →', 'service.link.passport': 'Passin käännös →', 'service.link.certificates': 'Todistusten käännös →', 'service.link.notary': 'Käännöksen notaarin vahvistus →', 'service.passport.desc': 'Notaarin vahvistus: 1 000 RUB Irkutskissa ja 1 300 RUB Moskovassa.', 'service.standard.title': 'Tavallisten asiakirjojen käännös tärkeimmille eurooppalaisille kielille', 'service.link.transcription': 'Äänen ja videon litterointi →', 'service.link.officeMoscow': 'Moskovan toimisto →', 'service.link.officeIrkutsk': 'Irkutskin toimisto →'},
    hr: {'services.detail.title': 'Više o našim prevoditeljskim uslugama', 'service.link.docs': 'Prijevod dokumenata →', 'service.link.passport': 'Prijevod putovnice →', 'service.link.certificates': 'Prijevod potvrda →', 'service.link.notary': 'Javnobilježnička ovjera prijevoda →', 'service.passport.desc': 'Javnobilježnička ovjera: 1.000 RUB u Irkutsku i 1.300 RUB u Moskvi.', 'service.standard.title': 'Prijevod standardnih dokumenata na glavne europske jezike', 'service.link.transcription': 'Transkripcija zvuka i videa →', 'service.link.officeMoscow': 'Ured u Moskvi →', 'service.link.officeIrkutsk': 'Ured u Irkutsku →'},
  };
  Object.keys(supplementalServiceLabels).forEach(function (lang) {
    var d = TRANSLATIONS[lang] || (TRANSLATIONS[lang] = {});
    Object.assign(d, supplementalServiceLabels[lang]);
    d['service.page.desc'] = supplementalServiceLabels[lang]['service.passport.desc'];
    d['service.standard.desc'] = supplementalServiceLabels[lang]['service.passport.desc'];
    d['price.700'] = '700 ₽';
  });

  /* Contact-form and legal/company-label translations for all non-Russian locales. */
  var supplementalFormLegal = {
    en: {'form.title': 'Ask your question here', 'form.name': 'Name', 'form.phone': 'Phone', 'form.email': 'Email', 'form.message': 'Message', 'form.fileSelect': 'Choose files', 'form.fileNotSelected': 'No file selected', 'form.fileLimit': 'Up to 5 files, no more than 10 MB each. Formats: PDF, DOC, DOCX, JPG, JPEG, PNG.', 'form.submit': 'Send', 'form.success': 'Form submitted successfully!', 'form.error': 'An error occurred while sending the form.', 'privacy.button': 'Privacy Policy', 'privacy.title': 'Littera Translation Bureau Privacy Policy', 'requisites.title': 'Company details', 'requisites.organization': 'Legal address of the organization', 'requisites.inn': 'Taxpayer identification number (INN)', 'requisites.ogrn': 'State registration number (OGRN/OGRNIP)', 'requisites.account': 'Settlement account', 'requisites.bankName': 'Bank', 'requisites.ks': 'Correspondent account', 'requisites.bik': 'Bank identification code (BIK)', 'requisites.hideBtn': 'Hide company details ×', 'requisites.showBtn': 'Show company details +', 'requisites.bankAddress': 'Bank legal address'},
    de: {'form.title': 'Stellen Sie hier Ihre Frage', 'form.name': 'Name', 'form.phone': 'Telefon', 'form.email': 'E-Mail', 'form.message': 'Nachricht', 'form.fileSelect': 'Dateien auswählen', 'form.fileNotSelected': 'Keine Datei ausgewählt', 'form.fileLimit': 'Bis zu 5 Dateien, jeweils höchstens 10 MB. Formate: PDF, DOC, DOCX, JPG, JPEG, PNG.', 'form.submit': 'Senden', 'form.success': 'Das Formular wurde erfolgreich gesendet!', 'form.error': 'Beim Senden des Formulars ist ein Fehler aufgetreten.', 'privacy.button': 'Datenschutzerklärung', 'privacy.title': 'Datenschutzerklärung des Übersetzungsbüros Littera', 'requisites.title': 'Unternehmensangaben', 'requisites.organization': 'Rechtliche Anschrift der Organisation', 'requisites.inn': 'Steueridentifikationsnummer (INN)', 'requisites.ogrn': 'Staatliche Registrierungsnummer (OGRN/OGRNIP)', 'requisites.account': 'Bankkonto', 'requisites.bankName': 'Bank', 'requisites.ks': 'Korrespondenzkonto', 'requisites.bik': 'Bankleitzahl (BIK)', 'requisites.hideBtn': 'Unternehmensangaben ausblenden ×', 'requisites.showBtn': 'Unternehmensangaben anzeigen +', 'requisites.bankAddress': 'Rechtliche Anschrift der Bank'},
    sk: {'form.title': 'Napíšte nám svoju otázku', 'form.name': 'Meno', 'form.phone': 'Telefón', 'form.email': 'E-mail', 'form.message': 'Správa', 'form.fileSelect': 'Vybrať súbory', 'form.fileNotSelected': 'Nie je vybraný žiadny súbor', 'form.fileLimit': 'Najviac 5 súborov, každý do 10 MB. Formáty: PDF, DOC, DOCX, JPG, JPEG, PNG.', 'form.submit': 'Odoslať', 'form.success': 'Formulár bol úspešne odoslaný!', 'form.error': 'Pri odosielaní formulára sa vyskytla chyba.', 'privacy.button': 'Zásady ochrany osobných údajov', 'privacy.title': 'Zásady ochrany osobných údajov prekladateľskej agentúry Littera', 'requisites.title': 'Firemné údaje', 'requisites.organization': 'Právna adresa organizácie', 'requisites.inn': 'Daňové identifikačné číslo (INN)', 'requisites.ogrn': 'Štátne registračné číslo (OGRN/OGRNIP)', 'requisites.account': 'Bankový účet', 'requisites.bankName': 'Banka', 'requisites.ks': 'Korešpondenčný účet', 'requisites.bik': 'Bankový identifikačný kód (BIK)', 'requisites.hideBtn': 'Skryť firemné údaje ×', 'requisites.showBtn': 'Zobraziť firemné údaje +', 'requisites.bankAddress': 'Právna adresa banky'},
    cs: {'form.title': 'Napište nám svůj dotaz', 'form.name': 'Jméno', 'form.phone': 'Telefon', 'form.email': 'E-mail', 'form.message': 'Zpráva', 'form.fileSelect': 'Vybrat soubory', 'form.fileNotSelected': 'Není vybrán žádný soubor', 'form.fileLimit': 'Nejvýše 5 souborů, každý do 10 MB. Formáty: PDF, DOC, DOCX, JPG, JPEG, PNG.', 'form.submit': 'Odeslat', 'form.success': 'Formulář byl úspěšně odeslán!', 'form.error': 'Při odesílání formuláře došlo k chybě.', 'privacy.button': 'Zásady ochrany osobních údajů', 'privacy.title': 'Zásady ochrany osobních údajů překladatelské agentury Littera', 'requisites.title': 'Firemní údaje', 'requisites.organization': 'Právní adresa organizace', 'requisites.inn': 'Daňové identifikační číslo (INN)', 'requisites.ogrn': 'Státní registrační číslo (OGRN/OGRNIP)', 'requisites.account': 'Bankovní účet', 'requisites.bankName': 'Banka', 'requisites.ks': 'Korespondenční účet', 'requisites.bik': 'Identifikační kód banky (BIK)', 'requisites.hideBtn': 'Skrýt firemní údaje ×', 'requisites.showBtn': 'Zobrazit firemní údaje +', 'requisites.bankAddress': 'Právní adresa banky'},
    pl: {'form.title': 'Zadaj nam tutaj swoje pytanie', 'form.name': 'Imię', 'form.phone': 'Telefon', 'form.email': 'E-mail', 'form.message': 'Wiadomość', 'form.fileSelect': 'Wybierz pliki', 'form.fileNotSelected': 'Nie wybrano pliku', 'form.fileLimit': 'Maksymalnie 5 plików, każdy do 10 MB. Formaty: PDF, DOC, DOCX, JPG, JPEG, PNG.', 'form.submit': 'Wyślij', 'form.success': 'Formularz został wysłany pomyślnie!', 'form.error': 'Wystąpił błąd podczas wysyłania formularza.', 'privacy.button': 'Polityka prywatności', 'privacy.title': 'Polityka prywatności Biura Tłumaczeń Littera', 'requisites.title': 'Dane firmy', 'requisites.organization': 'Adres prawny organizacji', 'requisites.inn': 'Numer identyfikacji podatkowej (INN)', 'requisites.ogrn': 'Numer rejestracji państwowej (OGRN/OGRNIP)', 'requisites.account': 'Rachunek rozliczeniowy', 'requisites.bankName': 'Bank', 'requisites.ks': 'Rachunek korespondencyjny', 'requisites.bik': 'Kod identyfikacyjny banku (BIK)', 'requisites.hideBtn': 'Ukryj dane firmy ×', 'requisites.showBtn': 'Pokaż dane firmy +', 'requisites.bankAddress': 'Adres prawny banku'},
    fr: {'form.title': 'Posez votre question ici', 'form.name': 'Nom', 'form.phone': 'Téléphone', 'form.email': 'E-mail', 'form.message': 'Message', 'form.fileSelect': 'Choisir des fichiers', 'form.fileNotSelected': 'Aucun fichier sélectionné', 'form.fileLimit': 'Jusqu’à 5 fichiers, 10 Mo maximum chacun. Formats : PDF, DOC, DOCX, JPG, JPEG, PNG.', 'form.submit': 'Envoyer', 'form.success': 'Le formulaire a été envoyé avec succès !', 'form.error': 'Une erreur est survenue lors de l’envoi du formulaire.', 'privacy.button': 'Politique de confidentialité', 'privacy.title': 'Politique de confidentialité du bureau de traduction Littera', 'requisites.title': 'Informations sur l’entreprise', 'requisites.organization': 'Adresse légale de l’organisation', 'requisites.inn': 'Numéro d’identification fiscale (INN)', 'requisites.ogrn': 'Numéro d’enregistrement d’État (OGRN/OGRNIP)', 'requisites.account': 'Compte de règlement', 'requisites.bankName': 'Banque', 'requisites.ks': 'Compte correspondant', 'requisites.bik': 'Code d’identification bancaire (BIK)', 'requisites.hideBtn': 'Masquer les informations de l’entreprise ×', 'requisites.showBtn': 'Afficher les informations de l’entreprise +', 'requisites.bankAddress': 'Adresse légale de la banque'},
    es: {'form.title': 'Escriba aquí su pregunta', 'form.name': 'Nombre', 'form.phone': 'Teléfono', 'form.email': 'Correo electrónico', 'form.message': 'Mensaje', 'form.fileSelect': 'Seleccionar archivos', 'form.fileNotSelected': 'No se ha seleccionado ningún archivo', 'form.fileLimit': 'Hasta 5 archivos, máximo 10 MB cada uno. Formatos: PDF, DOC, DOCX, JPG, JPEG, PNG.', 'form.submit': 'Enviar', 'form.success': '¡El formulario se ha enviado correctamente!', 'form.error': 'Se ha producido un error al enviar el formulario.', 'privacy.button': 'Política de privacidad', 'privacy.title': 'Política de privacidad de la agencia de traducción Littera', 'requisites.title': 'Datos de la empresa', 'requisites.organization': 'Domicilio legal de la organización', 'requisites.inn': 'Número de identificación fiscal (INN)', 'requisites.ogrn': 'Número de registro estatal (OGRN/OGRNIP)', 'requisites.account': 'Cuenta corriente', 'requisites.bankName': 'Banco', 'requisites.ks': 'Cuenta corresponsal', 'requisites.bik': 'Código de identificación bancaria (BIK)', 'requisites.hideBtn': 'Ocultar datos de la empresa ×', 'requisites.showBtn': 'Mostrar datos de la empresa +', 'requisites.bankAddress': 'Domicilio legal del banco'},
    it: {'form.title': 'Scrivi qui la tua domanda', 'form.name': 'Nome', 'form.phone': 'Telefono', 'form.email': 'E-mail', 'form.message': 'Messaggio', 'form.fileSelect': 'Seleziona file', 'form.fileNotSelected': 'Nessun file selezionato', 'form.fileLimit': 'Fino a 5 file, massimo 10 MB ciascuno. Formati: PDF, DOC, DOCX, JPG, JPEG, PNG.', 'form.submit': 'Invia', 'form.success': 'Il modulo è stato inviato correttamente!', 'form.error': 'Si è verificato un errore durante l’invio del modulo.', 'privacy.button': 'Informativa sulla privacy', 'privacy.title': 'Informativa sulla privacy dell’agenzia di traduzioni Littera', 'requisites.title': 'Dati aziendali', 'requisites.organization': 'Indirizzo legale dell’organizzazione', 'requisites.inn': 'Codice fiscale (INN)', 'requisites.ogrn': 'Numero di registrazione statale (OGRN/OGRNIP)', 'requisites.account': 'Conto corrente', 'requisites.bankName': 'Banca', 'requisites.ks': 'Conto di corrispondenza', 'requisites.bik': 'Codice identificativo bancario (BIK)', 'requisites.hideBtn': 'Nascondi i dati aziendali ×', 'requisites.showBtn': 'Mostra i dati aziendali +', 'requisites.bankAddress': 'Indirizzo legale della banca'},
    zh: {'form.title': '请在此提出您的问题', 'form.name': '姓名', 'form.phone': '电话', 'form.email': '电子邮箱', 'form.message': '留言', 'form.fileSelect': '选择文件', 'form.fileNotSelected': '未选择文件', 'form.fileLimit': '最多 5 个文件，每个文件不超过 10 MB。格式：PDF、DOC、DOCX、JPG、JPEG、PNG。', 'form.submit': '发送', 'form.success': '表单已成功提交！', 'form.error': '提交表单时发生错误。', 'privacy.button': '隐私政策', 'privacy.title': 'Littera 翻译事务所隐私政策', 'requisites.title': '公司信息', 'requisites.organization': '组织法定地址', 'requisites.inn': '纳税人识别号（INN）', 'requisites.ogrn': '国家注册编号（OGRN/OGRNIP）', 'requisites.account': '结算账户', 'requisites.bankName': '银行', 'requisites.ks': '代理账户', 'requisites.bik': '银行识别代码（BIK）', 'requisites.hideBtn': '隐藏公司信息 ×', 'requisites.showBtn': '显示公司信息 +', 'requisites.bankAddress': '银行法定地址'},
    pt: {'form.title': 'Escreva aqui a sua pergunta', 'form.name': 'Nome', 'form.phone': 'Telefone', 'form.email': 'E-mail', 'form.message': 'Mensagem', 'form.fileSelect': 'Selecionar ficheiros', 'form.fileNotSelected': 'Nenhum ficheiro selecionado', 'form.fileLimit': 'Até 5 ficheiros, no máximo 10 MB cada. Formatos: PDF, DOC, DOCX, JPG, JPEG, PNG.', 'form.submit': 'Enviar', 'form.success': 'O formulário foi enviado com sucesso!', 'form.error': 'Ocorreu um erro ao enviar o formulário.', 'privacy.button': 'Política de privacidade', 'privacy.title': 'Política de privacidade do gabinete de tradução Littera', 'requisites.title': 'Dados da empresa', 'requisites.organization': 'Morada legal da organização', 'requisites.inn': 'Número de identificação fiscal (INN)', 'requisites.ogrn': 'Número de registo estatal (OGRN/OGRNIP)', 'requisites.account': 'Conta à ordem', 'requisites.bankName': 'Banco', 'requisites.ks': 'Conta correspondente', 'requisites.bik': 'Código de identificação bancária (BIK)', 'requisites.hideBtn': 'Ocultar dados da empresa ×', 'requisites.showBtn': 'Mostrar dados da empresa +', 'requisites.bankAddress': 'Morada legal do banco'},
    nl: {'form.title': 'Stel hier uw vraag', 'form.name': 'Naam', 'form.phone': 'Telefoon', 'form.email': 'E-mail', 'form.message': 'Bericht', 'form.fileSelect': 'Bestanden kiezen', 'form.fileNotSelected': 'Geen bestand geselecteerd', 'form.fileLimit': 'Maximaal 5 bestanden, elk maximaal 10 MB. Formaten: PDF, DOC, DOCX, JPG, JPEG, PNG.', 'form.submit': 'Verzenden', 'form.success': 'Het formulier is succesvol verzonden!', 'form.error': 'Er is een fout opgetreden bij het verzenden van het formulier.', 'privacy.button': 'Privacyverklaring', 'privacy.title': 'Privacyverklaring van vertaalbureau Littera', 'requisites.title': 'Bedrijfsgegevens', 'requisites.organization': 'Wettelijk adres van de organisatie', 'requisites.inn': 'Fiscaal identificatienummer (INN)', 'requisites.ogrn': 'Staatsregistratienummer (OGRN/OGRNIP)', 'requisites.account': 'Rekeningnummer', 'requisites.bankName': 'Bank', 'requisites.ks': 'Correspondentrekening', 'requisites.bik': 'Bankidentificatiecode (BIK)', 'requisites.hideBtn': 'Bedrijfsgegevens verbergen ×', 'requisites.showBtn': 'Bedrijfsgegevens tonen +', 'requisites.bankAddress': 'Wettelijk adres van de bank'},
    ro: {'form.title': 'Adresați-ne întrebarea aici', 'form.name': 'Nume', 'form.phone': 'Telefon', 'form.email': 'E-mail', 'form.message': 'Mesaj', 'form.fileSelect': 'Alegeți fișierele', 'form.fileNotSelected': 'Nu a fost selectat niciun fișier', 'form.fileLimit': 'Maximum 5 fișiere, cel mult 10 MB fiecare. Formate: PDF, DOC, DOCX, JPG, JPEG, PNG.', 'form.submit': 'Trimite', 'form.success': 'Formularul a fost trimis cu succes!', 'form.error': 'A apărut o eroare la trimiterea formularului.', 'privacy.button': 'Politica de confidențialitate', 'privacy.title': 'Politica de confidențialitate a biroului de traduceri Littera', 'requisites.title': 'Datele companiei', 'requisites.organization': 'Adresa juridică a organizației', 'requisites.inn': 'Cod de identificare fiscală (INN)', 'requisites.ogrn': 'Număr de înregistrare de stat (OGRN/OGRNIP)', 'requisites.account': 'Cont curent', 'requisites.bankName': 'Bancă', 'requisites.ks': 'Cont corespondent', 'requisites.bik': 'Cod de identificare bancară (BIK)', 'requisites.hideBtn': 'Ascunde datele companiei ×', 'requisites.showBtn': 'Afișează datele companiei +', 'requisites.bankAddress': 'Adresa juridică a băncii'},
    hu: {'form.title': 'Írja ide kérdését', 'form.name': 'Név', 'form.phone': 'Telefon', 'form.email': 'E-mail', 'form.message': 'Üzenet', 'form.fileSelect': 'Fájlok kiválasztása', 'form.fileNotSelected': 'Nincs kiválasztott fájl', 'form.fileLimit': 'Legfeljebb 5 fájl, fájlonként maximum 10 MB. Formátumok: PDF, DOC, DOCX, JPG, JPEG, PNG.', 'form.submit': 'Küldés', 'form.success': 'Az űrlap sikeresen elküldve!', 'form.error': 'Hiba történt az űrlap elküldése közben.', 'privacy.button': 'Adatvédelmi tájékoztató', 'privacy.title': 'A Littera Fordítóiroda adatvédelmi tájékoztatója', 'requisites.title': 'Cégadatok', 'requisites.organization': 'A szervezet hivatalos címe', 'requisites.inn': 'Adóazonosító szám (INN)', 'requisites.ogrn': 'Állami nyilvántartási szám (OGRN/OGRNIP)', 'requisites.account': 'Bankszámlaszám', 'requisites.bankName': 'Bank', 'requisites.ks': 'Bankközi számla', 'requisites.bik': 'Bankazonosító kód (BIK)', 'requisites.hideBtn': 'Cégadatok elrejtése ×', 'requisites.showBtn': 'Cégadatok megjelenítése +', 'requisites.bankAddress': 'A bank hivatalos címe'},
    bg: {'form.title': 'Задайте въпроса си тук', 'form.name': 'Име', 'form.phone': 'Телефон', 'form.email': 'Имейл', 'form.message': 'Съобщение', 'form.fileSelect': 'Изберете файлове', 'form.fileNotSelected': 'Няма избран файл', 'form.fileLimit': 'До 5 файла, максимум 10 MB всеки. Формати: PDF, DOC, DOCX, JPG, JPEG, PNG.', 'form.submit': 'Изпрати', 'form.success': 'Формулярът е изпратен успешно!', 'form.error': 'Възникна грешка при изпращането на формуляра.', 'privacy.button': 'Политика за поверителност', 'privacy.title': 'Политика за поверителност на преводаческа агенция Littera', 'requisites.title': 'Данни за фирмата', 'requisites.organization': 'Юридически адрес на организацията', 'requisites.inn': 'Идентификационен номер на данъкоплатеца (INN)', 'requisites.ogrn': 'Държавен регистрационен номер (OGRN/OGRNIP)', 'requisites.account': 'Разплащателна сметка', 'requisites.bankName': 'Банка', 'requisites.ks': 'Кореспондентска сметка', 'requisites.bik': 'Банков идентификационен код (BIK)', 'requisites.hideBtn': 'Скрий фирмените данни ×', 'requisites.showBtn': 'Покажи фирмените данни +', 'requisites.bankAddress': 'Юридически адрес на банката'},
    el: {'form.title': 'Υποβάλετε την ερώτησή σας εδώ', 'form.name': 'Όνομα', 'form.phone': 'Τηλέφωνο', 'form.email': 'Email', 'form.message': 'Μήνυμα', 'form.fileSelect': 'Επιλογή αρχείων', 'form.fileNotSelected': 'Δεν έχει επιλεγεί αρχείο', 'form.fileLimit': 'Έως 5 αρχεία, έως 10 MB το καθένα. Μορφές: PDF, DOC, DOCX, JPG, JPEG, PNG.', 'form.submit': 'Αποστολή', 'form.success': 'Η φόρμα υποβλήθηκε με επιτυχία!', 'form.error': 'Παρουσιάστηκε σφάλμα κατά την αποστολή της φόρμας.', 'privacy.button': 'Πολιτική απορρήτου', 'privacy.title': 'Πολιτική απορρήτου του μεταφραστικού γραφείου Littera', 'requisites.title': 'Στοιχεία εταιρείας', 'requisites.organization': 'Νομική διεύθυνση του οργανισμού', 'requisites.inn': 'Αριθμός φορολογικού μητρώου (INN)', 'requisites.ogrn': 'Αριθμός κρατικής εγγραφής (OGRN/OGRNIP)', 'requisites.account': 'Τρεχούμενος λογαριασμός', 'requisites.bankName': 'Τράπεζα', 'requisites.ks': 'Ανταποκριτικός λογαριασμός', 'requisites.bik': 'Κωδικός αναγνώρισης τράπεζας (BIK)', 'requisites.hideBtn': 'Απόκρυψη στοιχείων εταιρείας ×', 'requisites.showBtn': 'Εμφάνιση στοιχείων εταιρείας +', 'requisites.bankAddress': 'Νομική διεύθυνση της τράπεζας'},
    tr: {'form.title': 'Sorunuzu buraya yazın', 'form.name': 'Ad', 'form.phone': 'Telefon', 'form.email': 'E-posta', 'form.message': 'Mesaj', 'form.fileSelect': 'Dosya seç', 'form.fileNotSelected': 'Dosya seçilmedi', 'form.fileLimit': 'En fazla 5 dosya, her biri en çok 10 MB. Biçimler: PDF, DOC, DOCX, JPG, JPEG, PNG.', 'form.submit': 'Gönder', 'form.success': 'Form başarıyla gönderildi!', 'form.error': 'Form gönderilirken bir hata oluştu.', 'privacy.button': 'Gizlilik Politikası', 'privacy.title': 'Littera Çeviri Bürosu Gizlilik Politikası', 'requisites.title': 'Şirket bilgileri', 'requisites.organization': 'Kuruluşun yasal adresi', 'requisites.inn': 'Vergi kimlik numarası (INN)', 'requisites.ogrn': 'Devlet kayıt numarası (OGRN/OGRNIP)', 'requisites.account': 'Cari hesap', 'requisites.bankName': 'Banka', 'requisites.ks': 'Muhabir hesap', 'requisites.bik': 'Banka kimlik kodu (BIK)', 'requisites.hideBtn': 'Şirket bilgilerini gizle ×', 'requisites.showBtn': 'Şirket bilgilerini göster +', 'requisites.bankAddress': 'Bankanın yasal adresi'},
    ja: {'form.title': 'お問い合わせ内容をご入力ください', 'form.name': 'お名前', 'form.phone': '電話番号', 'form.email': 'メールアドレス', 'form.message': 'メッセージ', 'form.fileSelect': 'ファイルを選択', 'form.fileNotSelected': 'ファイルが選択されていません', 'form.fileLimit': 'ファイルは最大5件、各10 MBまで。形式：PDF、DOC、DOCX、JPG、JPEG、PNG。', 'form.submit': '送信', 'form.success': 'フォームは正常に送信されました！', 'form.error': 'フォームの送信中にエラーが発生しました。', 'privacy.button': 'プライバシーポリシー', 'privacy.title': 'Littera翻訳事務所のプライバシーポリシー', 'requisites.title': '会社情報', 'requisites.organization': '組織の登記上の住所', 'requisites.inn': '納税者識別番号（INN）', 'requisites.ogrn': '国家登録番号（OGRN/OGRNIP）', 'requisites.account': '決済口座', 'requisites.bankName': '銀行', 'requisites.ks': 'コルレス口座', 'requisites.bik': '銀行識別コード（BIK）', 'requisites.hideBtn': '会社情報を隠す ×', 'requisites.showBtn': '会社情報を表示 +', 'requisites.bankAddress': '銀行の登記上の住所'},
    ko: {'form.title': '문의 사항을 여기에 입력해 주세요', 'form.name': '이름', 'form.phone': '전화번호', 'form.email': '이메일', 'form.message': '메시지', 'form.fileSelect': '파일 선택', 'form.fileNotSelected': '선택된 파일이 없습니다', 'form.fileLimit': '최대 5개 파일, 파일당 10MB 이하. 형식: PDF, DOC, DOCX, JPG, JPEG, PNG.', 'form.submit': '보내기', 'form.success': '양식이 성공적으로 전송되었습니다!', 'form.error': '양식 전송 중 오류가 발생했습니다.', 'privacy.button': '개인정보 처리방침', 'privacy.title': 'Littera 번역 사무소 개인정보 처리방침', 'requisites.title': '회사 정보', 'requisites.organization': '기관의 법적 주소', 'requisites.inn': '납세자 식별번호(INN)', 'requisites.ogrn': '국가 등록번호(OGRN/OGRNIP)', 'requisites.account': '결제 계좌', 'requisites.bankName': '은행', 'requisites.ks': '환거래 계좌', 'requisites.bik': '은행 식별 코드(BIK)', 'requisites.hideBtn': '회사 정보 숨기기 ×', 'requisites.showBtn': '회사 정보 표시 +', 'requisites.bankAddress': '은행의 법적 주소'},
    ar: {'form.title': 'اكتب سؤالك هنا', 'form.name': 'الاسم', 'form.phone': 'الهاتف', 'form.email': 'البريد الإلكتروني', 'form.message': 'الرسالة', 'form.fileSelect': 'اختيار الملفات', 'form.fileNotSelected': 'لم يتم اختيار ملف', 'form.fileLimit': 'حتى 5 ملفات، بحد أقصى 10 ميغابايت لكل ملف. الصيغ: PDF وDOC وDOCX وJPG وJPEG وPNG.', 'form.submit': 'إرسال', 'form.success': 'تم إرسال النموذج بنجاح!', 'form.error': 'حدث خطأ أثناء إرسال النموذج.', 'privacy.button': 'سياسة الخصوصية', 'privacy.title': 'سياسة الخصوصية لمكتب Littera للترجمة', 'requisites.title': 'بيانات الشركة', 'requisites.organization': 'العنوان القانوني للمؤسسة', 'requisites.inn': 'رقم تعريف دافع الضرائب (INN)', 'requisites.ogrn': 'رقم التسجيل الحكومي (OGRN/OGRNIP)', 'requisites.account': 'الحساب الجاري', 'requisites.bankName': 'البنك', 'requisites.ks': 'الحساب المراسل', 'requisites.bik': 'رمز تعريف البنك (BIK)', 'requisites.hideBtn': 'إخفاء بيانات الشركة ×', 'requisites.showBtn': 'عرض بيانات الشركة +', 'requisites.bankAddress': 'العنوان القانوني للبنك'},
    sv: {'form.title': 'Ställ din fråga här', 'form.name': 'Namn', 'form.phone': 'Telefon', 'form.email': 'E-post', 'form.message': 'Meddelande', 'form.fileSelect': 'Välj filer', 'form.fileNotSelected': 'Ingen fil har valts', 'form.fileLimit': 'Högst 5 filer, maximalt 10 MB per fil. Format: PDF, DOC, DOCX, JPG, JPEG, PNG.', 'form.submit': 'Skicka', 'form.success': 'Formuläret har skickats!', 'form.error': 'Ett fel uppstod när formuläret skulle skickas.', 'privacy.button': 'Integritetspolicy', 'privacy.title': 'Integritetspolicy för översättningsbyrån Littera', 'requisites.title': 'Företagsuppgifter', 'requisites.organization': 'Organisationens juridiska adress', 'requisites.inn': 'Skatteidentifikationsnummer (INN)', 'requisites.ogrn': 'Statligt registreringsnummer (OGRN/OGRNIP)', 'requisites.account': 'Bankkonto', 'requisites.bankName': 'Bank', 'requisites.ks': 'Korrespondentkonto', 'requisites.bik': 'Bankidentifieringskod (BIK)', 'requisites.hideBtn': 'Dölj företagsuppgifter ×', 'requisites.showBtn': 'Visa företagsuppgifter +', 'requisites.bankAddress': 'Bankens juridiska adress'},
    da: {'form.title': 'Skriv dit spørgsmål her', 'form.name': 'Navn', 'form.phone': 'Telefon', 'form.email': 'E-mail', 'form.message': 'Besked', 'form.fileSelect': 'Vælg filer', 'form.fileNotSelected': 'Ingen fil valgt', 'form.fileLimit': 'Højst 5 filer, maksimalt 10 MB pr. fil. Formater: PDF, DOC, DOCX, JPG, JPEG, PNG.', 'form.submit': 'Send', 'form.success': 'Formularen er sendt!', 'form.error': 'Der opstod en fejl under afsendelsen af formularen.', 'privacy.button': 'Privatlivspolitik', 'privacy.title': 'Privatlivspolitik for oversættelsesbureauet Littera', 'requisites.title': 'Virksomhedsoplysninger', 'requisites.organization': 'Organisationens juridiske adresse', 'requisites.inn': 'Skatteidentifikationsnummer (INN)', 'requisites.ogrn': 'Statens registreringsnummer (OGRN/OGRNIP)', 'requisites.account': 'Bankkonto', 'requisites.bankName': 'Bank', 'requisites.ks': 'Korrespondentkonto', 'requisites.bik': 'Bankidentifikationskode (BIK)', 'requisites.hideBtn': 'Skjul virksomhedsoplysninger ×', 'requisites.showBtn': 'Vis virksomhedsoplysninger +', 'requisites.bankAddress': 'Bankens juridiske adresse'},
    no: {'form.title': 'Skriv spørsmålet ditt her', 'form.name': 'Navn', 'form.phone': 'Telefon', 'form.email': 'E-post', 'form.message': 'Melding', 'form.fileSelect': 'Velg filer', 'form.fileNotSelected': 'Ingen fil valgt', 'form.fileLimit': 'Maksimalt 5 filer, opptil 10 MB per fil. Formater: PDF, DOC, DOCX, JPG, JPEG, PNG.', 'form.submit': 'Send', 'form.success': 'Skjemaet er sendt!', 'form.error': 'Det oppstod en feil under sending av skjemaet.', 'privacy.button': 'Personvernerklæring', 'privacy.title': 'Personvernerklæring for oversettelsesbyrået Littera', 'requisites.title': 'Selskapsopplysninger', 'requisites.organization': 'Organisasjonens juridiske adresse', 'requisites.inn': 'Skatteidentifikasjonsnummer (INN)', 'requisites.ogrn': 'Statlig registreringsnummer (OGRN/OGRNIP)', 'requisites.account': 'Driftskonto', 'requisites.bankName': 'Bank', 'requisites.ks': 'Korrespondentkonto', 'requisites.bik': 'Bankidentifikasjonskode (BIK)', 'requisites.hideBtn': 'Skjul selskapsopplysninger ×', 'requisites.showBtn': 'Vis selskapsopplysninger +', 'requisites.bankAddress': 'Bankens juridiske adresse'},
    fi: {'form.title': 'Kirjoita kysymyksesi tähän', 'form.name': 'Nimi', 'form.phone': 'Puhelin', 'form.email': 'Sähköposti', 'form.message': 'Viesti', 'form.fileSelect': 'Valitse tiedostot', 'form.fileNotSelected': 'Tiedostoa ei ole valittu', 'form.fileLimit': 'Enintään 5 tiedostoa, kukin enintään 10 Mt. Tiedostomuodot: PDF, DOC, DOCX, JPG, JPEG, PNG.', 'form.submit': 'Lähetä', 'form.success': 'Lomake on lähetetty onnistuneesti!', 'form.error': 'Lomakkeen lähettämisessä tapahtui virhe.', 'privacy.button': 'Tietosuojakäytäntö', 'privacy.title': 'Littera-käännöstoimiston tietosuojakäytäntö', 'requisites.title': 'Yrityksen tiedot', 'requisites.organization': 'Organisaation virallinen osoite', 'requisites.inn': 'Verotunniste (INN)', 'requisites.ogrn': 'Valtion rekisteröintinumero (OGRN/OGRNIP)', 'requisites.account': 'Käyttötili', 'requisites.bankName': 'Pankki', 'requisites.ks': 'Kirjeenvaihtajatili', 'requisites.bik': 'Pankin tunnuskoodi (BIK)', 'requisites.hideBtn': 'Piilota yrityksen tiedot ×', 'requisites.showBtn': 'Näytä yrityksen tiedot +', 'requisites.bankAddress': 'Pankin virallinen osoite'},
    hr: {'form.title': 'Ovdje postavite svoje pitanje', 'form.name': 'Ime', 'form.phone': 'Telefon', 'form.email': 'E-pošta', 'form.message': 'Poruka', 'form.fileSelect': 'Odaberi datoteke', 'form.fileNotSelected': 'Nijedna datoteka nije odabrana', 'form.fileLimit': 'Najviše 5 datoteka, do 10 MB po datoteci. Formati: PDF, DOC, DOCX, JPG, JPEG, PNG.', 'form.submit': 'Pošalji', 'form.success': 'Obrazac je uspješno poslan!', 'form.error': 'Došlo je do pogreške pri slanju obrasca.', 'privacy.button': 'Pravila privatnosti', 'privacy.title': 'Pravila privatnosti prevoditeljskog ureda Littera', 'requisites.title': 'Podaci o tvrtki', 'requisites.organization': 'Pravna adresa organizacije', 'requisites.inn': 'Porezni identifikacijski broj (INN)', 'requisites.ogrn': 'Državni registracijski broj (OGRN/OGRNIP)', 'requisites.account': 'Transakcijski račun', 'requisites.bankName': 'Banka', 'requisites.ks': 'Korespondentni račun', 'requisites.bik': 'Identifikacijski kod banke (BIK)', 'requisites.hideBtn': 'Sakrij podatke o tvrtki ×', 'requisites.showBtn': 'Prikaži podatke o tvrtki +', 'requisites.bankAddress': 'Pravna adresa banke'},
  };
  Object.keys(supplementalFormLegal).forEach(function (lang) {
    Object.assign(TRANSLATIONS[lang], supplementalFormLegal[lang]);
  });
    TRANSLATIONS['en']['requisites.kpp'] = 'Tax registration reason code (KPP)';
    TRANSLATIONS['en']['requisites.bankInn'] = 'Bank taxpayer identification number';
    TRANSLATIONS['de']['requisites.kpp'] = 'Steuerregistrierungscode (KPP)';
    TRANSLATIONS['de']['requisites.bankInn'] = 'Steueridentifikationsnummer der Bank';
    TRANSLATIONS['sk']['requisites.kpp'] = 'Kód dôvodu daňovej registrácie (KPP)';
    TRANSLATIONS['sk']['requisites.bankInn'] = 'Daňové identifikačné číslo banky';
    TRANSLATIONS['cs']['requisites.kpp'] = 'Kód důvodu daňové registrace (KPP)';
    TRANSLATIONS['cs']['requisites.bankInn'] = 'Daňové identifikační číslo banky';
    TRANSLATIONS['pl']['requisites.kpp'] = 'Kod przyczyny rejestracji podatkowej (KPP)';
    TRANSLATIONS['pl']['requisites.bankInn'] = 'Numer identyfikacji podatkowej banku';
    TRANSLATIONS['fr']['requisites.kpp'] = 'Code du motif d’enregistrement fiscal (KPP)';
    TRANSLATIONS['fr']['requisites.bankInn'] = 'Numéro d’identification fiscale de la banque';
    TRANSLATIONS['es']['requisites.kpp'] = 'Código del motivo de registro fiscal (KPP)';
    TRANSLATIONS['es']['requisites.bankInn'] = 'Número de identificación fiscal del banco';
    TRANSLATIONS['it']['requisites.kpp'] = 'Codice del motivo di registrazione fiscale (KPP)';
    TRANSLATIONS['it']['requisites.bankInn'] = 'Codice fiscale della banca';
    TRANSLATIONS['zh']['requisites.kpp'] = '税务登记原因代码（KPP）';
    TRANSLATIONS['zh']['requisites.bankInn'] = '银行纳税人识别号';
    TRANSLATIONS['pt']['requisites.kpp'] = 'Código do motivo de registo fiscal (KPP)';
    TRANSLATIONS['pt']['requisites.bankInn'] = 'Número de identificação fiscal do banco';
    TRANSLATIONS['nl']['requisites.kpp'] = 'Code voor de reden van belastingregistratie (KPP)';
    TRANSLATIONS['nl']['requisites.bankInn'] = 'Fiscaal identificatienummer van de bank';
    TRANSLATIONS['ro']['requisites.kpp'] = 'Codul motivului înregistrării fiscale (KPP)';
    TRANSLATIONS['ro']['requisites.bankInn'] = 'Codul de identificare fiscală al băncii';
    TRANSLATIONS['hu']['requisites.kpp'] = 'Adóügyi nyilvántartási okkód (KPP)';
    TRANSLATIONS['hu']['requisites.bankInn'] = 'A bank adóazonosító száma';
    TRANSLATIONS['bg']['requisites.kpp'] = 'Код на основанието за данъчна регистрация (KPP)';
    TRANSLATIONS['bg']['requisites.bankInn'] = 'Данъчен идентификационен номер на банката';
    TRANSLATIONS['el']['requisites.kpp'] = 'Κωδικός αιτίας φορολογικής εγγραφής (KPP)';
    TRANSLATIONS['el']['requisites.bankInn'] = 'Αριθμός φορολογικής ταυτοποίησης της τράπεζας';
    TRANSLATIONS['tr']['requisites.kpp'] = 'Vergi kayıt nedeni kodu (KPP)';
    TRANSLATIONS['tr']['requisites.bankInn'] = 'Bankanın vergi kimlik numarası';
    TRANSLATIONS['ja']['requisites.kpp'] = '税務登録事由コード（KPP）';
    TRANSLATIONS['ja']['requisites.bankInn'] = '銀行の納税者識別番号';
    TRANSLATIONS['ko']['requisites.kpp'] = '세무 등록 사유 코드(KPP)';
    TRANSLATIONS['ko']['requisites.bankInn'] = '은행 납세자 식별번호';
    TRANSLATIONS['ar']['requisites.kpp'] = 'رمز سبب التسجيل الضريبي (KPP)';
    TRANSLATIONS['ar']['requisites.bankInn'] = 'رقم التعريف الضريبي للبنك';
    TRANSLATIONS['sv']['requisites.kpp'] = 'Kod för skatteregistreringsorsak (KPP)';
    TRANSLATIONS['sv']['requisites.bankInn'] = 'Bankens skatteidentifikationsnummer';
    TRANSLATIONS['da']['requisites.kpp'] = 'Kode for årsag til skatteregistrering (KPP)';
    TRANSLATIONS['da']['requisites.bankInn'] = 'Bankens skatteidentifikationsnummer';
    TRANSLATIONS['no']['requisites.kpp'] = 'Kode for årsak til skatteregistrering (KPP)';
    TRANSLATIONS['no']['requisites.bankInn'] = 'Bankens skatteidentifikasjonsnummer';
    TRANSLATIONS['fi']['requisites.kpp'] = 'Verorekisteröinnin perustekoodi (KPP)';
    TRANSLATIONS['fi']['requisites.bankInn'] = 'Pankin verotunniste';
    TRANSLATIONS['hr']['requisites.kpp'] = 'Šifra razloga porezne registracije (KPP)';
    TRANSLATIONS['hr']['requisites.bankInn'] = 'Porezni identifikacijski broj banke';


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

  function updateSeoMetadata() {
    try {
      var canonical = document.querySelector('link[rel="canonical"]');
      var baseUrl = canonical ? canonical.getAttribute('href') : (window.location.origin + window.location.pathname);
      baseUrl = (baseUrl || (window.location.origin + window.location.pathname)).split('?')[0];
      var localizedUrl = baseUrl;
      if (currentLang !== 'ru') localizedUrl += '?lang=' + encodeURIComponent(currentLang);
      if (canonical) canonical.setAttribute('href', localizedUrl);
      var ogUrl = document.querySelector('meta[property="og:url"]');
      if (ogUrl) ogUrl.setAttribute('content', localizedUrl);
      var title = document.title || '';
      var ogTitle = document.querySelector('meta[property="og:title"]');
      var twitterTitle = document.querySelector('meta[name="twitter:title"]');
      if (ogTitle) ogTitle.setAttribute('content', title);
      if (twitterTitle) twitterTitle.setAttribute('content', title);
      var description = document.querySelector('meta[name="description"]');
      var firstText = document.querySelector('p[data-i18n]');
      var descriptionText = firstText && firstText.textContent ? firstText.textContent.trim() : (description ? description.getAttribute('content') : '');
      if (descriptionText) {
        descriptionText = descriptionText.replace(/\s+/g, ' ').slice(0, 300);
        if (description) description.setAttribute('content', descriptionText);
        var ogDescription = document.querySelector('meta[property="og:description"]');
        var twitterDescription = document.querySelector('meta[name="twitter:description"]');
        if (ogDescription) ogDescription.setAttribute('content', descriptionText);
        if (twitterDescription) twitterDescription.setAttribute('content', descriptionText);
      }
      var localeMap = {ru:'ru_RU',en:'en_US',de:'de_DE',sk:'sk_SK',cs:'cs_CZ',pl:'pl_PL',fr:'fr_FR',es:'es_ES',it:'it_IT',zh:'zh_CN',pt:'pt_PT',nl:'nl_NL',ro:'ro_RO',hu:'hu_HU',bg:'bg_BG',el:'el_GR',tr:'tr_TR',ja:'ja_JP',ko:'ko_KR',ar:'ar_AR',sv:'sv_SE',da:'da_DK',no:'nb_NO',fi:'fi_FI',hr:'hr_HR'};
      var ogLocale = document.querySelector('meta[property="og:locale"]');
      if (ogLocale) ogLocale.setAttribute('content', localeMap[currentLang] || 'ru_RU');
    } catch (seoError) {}
  }

  function applyDirection() {
    document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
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
    applyDirection();
    syncLanguageLinks();
    var langInput = document.querySelector('[data-i18n-lang]');
    if (langInput) langInput.value = lang;
    applyTranslations();
    updateSeoMetadata();
  }

  /* Keep the selected language when the visitor opens another page of this site.
     Language-selector links are intentionally excluded: each has its own language. */
  function syncLanguageLinks() {
    var links = document.querySelectorAll('a[href]');
    for (var i = 0; i < links.length; i++) {
      var link = links[i];
      if (link.matches('.littera-lang-dropdown a[data-lang]')) continue;
      var raw = link.getAttribute('href') || '';
      if (!raw || raw.charAt(0) === '#' || /^(mailto:|tel:|javascript:|data:)/i.test(raw)) continue;
      try {
        var url = new URL(raw, window.location.href);
        if (url.origin !== window.location.origin) continue;
        url.searchParams.set('lang', currentLang);
        link.setAttribute('href', url.pathname + url.search + url.hash);
      } catch (e) {}
    }
  }

  function t(key) {
    if (!key) return '';
    var dict = TRANSLATIONS[currentLang] || TRANSLATIONS[DEFAULT_LANG];
    if (dict && dict[key] !== undefined) return dict[key];
    var ruDict = TRANSLATIONS[DEFAULT_LANG];
    return (ruDict && ruDict[key] !== undefined) ? ruDict[key] : '';
  }

  function applyTranslations() {
    var brandNodes = document.querySelectorAll('[data-brand="littera"]');
    for (var b = 0; b < brandNodes.length; b++) {
      brandNodes[b].textContent = currentLang === 'ru' ? 'Литтера' : 'Littera';
    }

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
    var formSuccess = document.querySelector('[data-status-success]');
    var formError = document.getElementById('contact-error-message');
    if (formSuccess && FORM_MESSAGES[currentLang]) formSuccess.textContent = FORM_MESSAGES[currentLang].success;
    if (formError && FORM_MESSAGES[currentLang]) formError.textContent = FORM_MESSAGES[currentLang].error;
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
    message: function (key) {
      var dict = FORM_MESSAGES[currentLang] || FORM_MESSAGES.en;
      return dict && dict[key] ? dict[key] : (FORM_MESSAGES.en[key] || '');
    },
    lang: function () { return currentLang; }
  };

  /* Complete service-page dictionaries for ZH, TR, JA, KO, AR, SV, DA, NO, FI and HR. */
  Object.assign(TRANSLATIONS.zh, {
    "docs.title": "文件翻译 — Littera 翻译事务所",
    "docs.back": "← 返回首页",
    "docs.h1": "文件翻译",
    "docs.p1": "Littera 翻译事务所提供各类外文文件的翻译服务。网站列出了主要欧洲语言的翻译服务；其他语言以及特殊的文件篇幅、交付期限或排版要求，价格需单独协商。",
    "docs.howToTitle": "如何订购",
    "docs.howToText": "如需初步估价，请发送文件的照片或扫描件。初步评估时，清晰的照片即可。请同时说明目标语言，以及是否需要公证或其他形式的认证。",
    "docs.priceTitle": "费用",
    "docs.priceText": "网站列出的参考价格为：主要欧洲语言的标准翻译页（含空格 1,800 个字符）每页 700 卢布。最终价格取决于语言、文件类型、篇幅及其他要求。请在开始工作前确认价格。",
    "docs.contactTitle": "确认要求和费用",
    "docs.contactText": "请联系我们，附上文件图片并说明目标语言。开始工作前，请确认最终价格、完成时间和交付格式。",
    "docs.btnMax": "通过 MAX 联系我们",
    "docs.btnEmail": "给我们发送电子邮件",
    "docs.muted": "本页信息和价格依据编写时网站首页所列内容。下单前请确认当前服务条件。",
    "docs.otherServicesTitle": "其他翻译服务",
    "docs.linkDocs": "文件翻译",
    "docs.linkPassport": "护照翻译",
    "docs.linkCertificates": "证书及民事登记文件翻译",
    "docs.linkNotary": "翻译公证认证",
    "docs.linkTranscription": "音频和视频转写",
    "docs.otherServicesText": "各项服务的条件、范围及参考价格请参阅相应服务页面。",
    "docs.linkRequisites": "公司信息",
    "docs.linkReviews": "客户评价"
  });

  Object.assign(TRANSLATIONS.zh, {
    "passport.title": "护照翻译 — Littera 翻译事务所",
    "passport.back": "← 返回首页",
    "passport.h1": "护照翻译",
    "passport.p1": "Littera 翻译事务所可将包含照片和个人资料的护照页面翻译成主要欧洲语言。接受订单前，我们会确认目标语言、接收机构的要求、交付时间和文件格式。",
    "passport.howToTitle": "如何订购",
    "passport.howToText": "如需初步估价，请发送护照照片及个人资料所在页面的清晰照片或扫描件。请确保所有字段、照片、号码、备注和印章均清晰可见。请说明目标语言，以及译文将提交的国家或机构。",
    "passport.priceTitle": "费用",
    "passport.priceText": "网站列出的护照翻译参考价格为 700 卢布。最终费用取决于语言、排版要求及附加服务。审核文件后，请确认价格和交付时间。",
    "passport.contactTitle": "确认要求和费用",
    "passport.contactText": "请联系我们，附上护照页面图片，并说明目标语言、提交国家及期望期限。开始工作前，请确认最终价格、完成时间和交付格式。",
    "passport.btnMax": "通过 MAX 联系我们",
    "passport.btnEmail": "给我们发送电子邮件",
    "passport.muted": "发送前请确认照片、个人资料、号码和备注清晰可读。请向接收机构确认翻译及认证要求。",
    "passport.otherServicesTitle": "其他翻译服务",
    "passport.linkDocs": "文件翻译",
    "passport.linkPassport": "护照翻译",
    "passport.linkCertificates": "证书及民事登记文件翻译",
    "passport.linkNotary": "翻译公证认证",
    "passport.linkTranscription": "音频和视频转写",
    "passport.otherServicesText": "各项服务的条件、范围及参考价格请参阅相应服务页面。",
    "passport.linkRequisites": "公司信息",
    "passport.linkReviews": "客户评价"
  });

  Object.assign(TRANSLATIONS.zh, {
    "cert.title": "证书及民事登记文件翻译 — Littera 翻译事务所",
    "cert.back": "← 返回首页",
    "cert.h1": "证书及民事登记文件翻译",
    "cert.p1": "Littera 翻译事务所翻译出生、结婚、离婚、死亡证明以及姓名变更证明。目标语言、交付时间、价格和排版要求均需单独协商。",
    "cert.howToTitle": "如何订购",
    "cert.howToText": "请发送完整证书的清晰照片或扫描件，包括背面以及所有印章和批注。请说明目标语言、文件提交国家和接收机构，以及是否需要公证或 Apostille（海牙认证）。",
    "cert.priceTitle": "费用",
    "cert.priceText": "费用取决于语言、文本篇幅、紧急程度和接收机构的要求。公证及其他附加服务另行计费。审核文件后，我们会确认最终价格和交付时间。",
    "cert.contactTitle": "确认要求和费用",
    "cert.contactText": "请联系我们，附上证书图片，并说明目标语言、提交国家和期望期限。开始工作前，请确认最终价格、完成时间和交付格式。",
    "cert.btnMax": "通过 MAX 联系我们",
    "cert.btnEmail": "给我们发送电子邮件",
    "cert.muted": "下单前，请向接收机构确认对格式、认证、公证、Apostille（海牙认证）及文件完整性的要求。",
    "cert.otherServicesTitle": "其他翻译服务",
    "cert.linkDocs": "文件翻译",
    "cert.linkPassport": "护照翻译",
    "cert.linkCertificates": "证书及民事登记文件翻译",
    "cert.linkNotary": "翻译公证认证",
    "cert.linkTranscription": "音频和视频转写",
    "cert.otherServicesText": "各项服务的条件、范围及参考价格请参阅相应服务页面。",
    "cert.linkRequisites": "公司信息",
    "cert.linkReviews": "客户评价"
  });

  Object.assign(TRANSLATIONS.zh, {
    "notary.title": "翻译公证认证 — Littera 翻译事务所",
    "notary.back": "← 返回首页",
    "notary.h1": "翻译公证认证",
    "notary.p1": "Littera 翻译事务所提供翻译公证服务。是否需要公证以及公证形式，取决于接收文件的机构及文件使用国家的要求。",
    "notary.howToTitle": "如何订购",
    "notary.howToText": "下单前，请告知文件将提交至何处，以及您收到的认证要求。并非所有情况都需要公证，请提前核实要求，以便选择合适的服务。",
    "notary.priceTitle": "费用",
    "notary.priceText": "网站列出的翻译公证参考价格为：伊尔库茨克 1,000 卢布，莫斯科 1,300 卢布。目标语言的认证声明及翻译公司印章标示为免费。付款前请确认当前价格。",
    "notary.contactTitle": "确认要求和费用",
    "notary.contactText": "请联系我们，附上文件图片并说明目标语言。开始工作前，请确认最终价格、完成时间和交付格式。",
    "notary.btnMax": "通过 MAX 联系我们",
    "notary.btnEmail": "给我们发送电子邮件",
    "notary.muted": "本页信息和价格依据编写时网站首页所列内容。下单前请确认当前服务条件。",
    "notary.otherServicesTitle": "其他翻译服务",
    "notary.linkDocs": "文件翻译",
    "notary.linkPassport": "护照翻译",
    "notary.linkCertificates": "证书及民事登记文件翻译",
    "notary.linkNotary": "翻译公证认证",
    "notary.linkTranscription": "音频和视频转写",
    "notary.otherServicesText": "各项服务的条件、范围及参考价格请参阅相应服务页面。",
    "notary.linkRequisites": "公司信息",
    "notary.linkReviews": "客户评价"
  });

  Object.assign(TRANSLATIONS.tr, {
    "docs.title": "Belge Çevirisi — Littera Tercüme Bürosu",
    "docs.back": "← Ana sayfaya dön",
    "docs.h1": "Belge Çevirisi",
    "docs.p1": "Littera Tercüme Bürosu, yabancı dillerden belge çevirisi hizmeti sunar. Web sitesinde başlıca Avrupa dillerine çeviri ücretleri belirtilmiştir; diğer diller, belge hacmi, teslim süresi ve biçimlendirme gereklilikleri için fiyat ayrıca belirlenir.",
    "docs.howToTitle": "Nasıl sipariş verilir",
    "docs.howToText": "Ön değerlendirme için belgenin fotoğrafını veya taranmış kopyasını gönderin. İlk fiyat tahmini için fotoğraf yeterlidir. Hedef dili ve noter tasdiki ya da başka bir resmî onay gerekip gerekmediğini de belirtin.",
    "docs.priceTitle": "Ücret",
    "docs.priceText": "Web sitesinde başlıca Avrupa dillerinde standart bir çeviri sayfası (boşluklar dâhil 1.800 karakter) için 700 RUB gösterge fiyatı yer alır. Nihai fiyat dile, belgeye, hacme ve ek gerekliliklere bağlıdır. Çalışma başlamadan önce fiyatı teyit edin.",
    "docs.contactTitle": "Gereklilikleri ve ücreti netleştirin",
    "docs.contactText": "Bizimle iletişime geçin, belgenin görselini ekleyin ve hedef dili belirtin. Çalışma başlamadan önce nihai fiyatı, teslim süresini ve teslim biçimini kararlaştırın.",
    "docs.btnMax": "MAX üzerinden bize yazın",
    "docs.btnEmail": "Bize e-posta gönderin",
    "docs.muted": "Bilgiler ve fiyatlar, bu sayfa hazırlanırken web sitesinin ana sayfasında yer alan verilere dayanmaktadır. Sipariş vermeden önce güncel koşulları teyit edin.",
    "docs.otherServicesTitle": "Diğer çeviri hizmetleri",
    "docs.linkDocs": "Belge çevirisi",
    "docs.linkPassport": "Pasaport çevirisi",
    "docs.linkCertificates": "Sertifika ve nüfus kayıt belgesi çevirisi",
    "docs.linkNotary": "Çevirinin noter tasdiki",
    "docs.linkTranscription": "Ses ve video deşifresi",
    "docs.otherServicesText": "Hizmet koşulları, kapsamı ve yaklaşık fiyatlar ilgili hizmet sayfalarında açıklanmıştır.",
    "docs.linkRequisites": "Şirket bilgileri",
    "docs.linkReviews": "Müşteri yorumları"
  });

  Object.assign(TRANSLATIONS.tr, {
    "passport.title": "Pasaport Çevirisi — Littera Tercüme Bürosu",
    "passport.back": "← Ana sayfaya dön",
    "passport.h1": "Pasaport Çevirisi",
    "passport.p1": "Littera Tercüme Bürosu, fotoğraf ve kişisel bilgilerin bulunduğu pasaport sayfasını başlıca Avrupa dillerine çevirir. Siparişi kabul etmeden önce hedef dili, belgeyi kabul edecek kurumun gerekliliklerini, teslim süresini ve belge biçimini teyit ederiz.",
    "passport.howToTitle": "Nasıl sipariş verilir",
    "passport.howToText": "Ön değerlendirme için pasaportun fotoğraf ve kişisel bilgileri içeren sayfasının net bir fotoğrafını veya taramasını gönderin. Tüm alanların, fotoğrafın, numaraların, notların ve damgaların okunaklı olduğundan emin olun. Hedef dili ve çevirinin sunulacağı ülkeyi veya kurumu belirtin.",
    "passport.priceTitle": "Ücret",
    "passport.priceText": "Web sitesinde pasaport çevirisi için 700 RUB gösterge fiyatı belirtilmiştir. Nihai ücret dile, biçimlendirme gerekliliklerine ve ek hizmetlere bağlıdır. Belge incelendikten sonra fiyatı ve teslim süresini teyit edin.",
    "passport.contactTitle": "Gereklilikleri ve ücreti netleştirin",
    "passport.contactText": "Bizimle iletişime geçin, pasaport sayfasının görselini ekleyin ve hedef dili, sunulacağı ülkeyi ve istediğiniz teslim tarihini belirtin. Çalışma başlamadan önce nihai fiyatı, süreyi ve teslim biçimini kararlaştırın.",
    "passport.btnMax": "MAX üzerinden bize yazın",
    "passport.btnEmail": "Bize e-posta gönderin",
    "passport.muted": "Göndermeden önce fotoğrafın, kişisel bilgilerin, numaraların ve notların okunaklı olduğundan emin olun. Çeviri ve tasdik gerekliliklerini belgeyi kabul edecek kurumdan teyit edin.",
    "passport.otherServicesTitle": "Diğer çeviri hizmetleri",
    "passport.linkDocs": "Belge çevirisi",
    "passport.linkPassport": "Pasaport çevirisi",
    "passport.linkCertificates": "Sertifika ve nüfus kayıt belgesi çevirisi",
    "passport.linkNotary": "Çevirinin noter tasdiki",
    "passport.linkTranscription": "Ses ve video deşifresi",
    "passport.otherServicesText": "Hizmet koşulları, kapsamı ve yaklaşık fiyatlar ilgili hizmet sayfalarında açıklanmıştır.",
    "passport.linkRequisites": "Şirket bilgileri",
    "passport.linkReviews": "Müşteri yorumları"
  });

  Object.assign(TRANSLATIONS.tr, {
    "cert.title": "Sertifika ve Nüfus Kayıt Belgesi Çevirisi — Littera Tercüme Bürosu",
    "cert.back": "← Ana sayfaya dön",
    "cert.h1": "Sertifika ve Nüfus Kayıt Belgesi Çevirisi",
    "cert.p1": "Littera Tercüme Bürosu doğum, evlilik, boşanma ve ölüm belgeleri ile ad değişikliği belgelerini çevirir. Hedef dil, teslim süresi, fiyat ve biçimlendirme gereklilikleri her sipariş için ayrıca kararlaştırılır.",
    "cert.howToTitle": "Nasıl sipariş verilir",
    "cert.howToText": "Belgenin arka yüzü ile tüm damga ve notlar dâhil eksiksiz hâlinin net fotoğrafını veya taramasını gönderin. Hedef dili, belgenin sunulacağı ülke ve kurumu, noter tasdiki veya apostil gerekip gerekmediğini belirtin.",
    "cert.priceTitle": "Ücret",
    "cert.priceText": "Ücret dile, metin uzunluğuna, aciliyete ve belgeyi kabul edecek kurumun gerekliliklerine bağlıdır. Noter tasdiki ve diğer ek hizmetler ayrıca hesaplanır. Belgeyi inceledikten sonra nihai fiyatı ve süreyi bildiririz.",
    "cert.contactTitle": "Gereklilikleri ve ücreti netleştirin",
    "cert.contactText": "Bizimle iletişime geçin, belgenin görselini ekleyin ve hedef dili, sunulacağı ülkeyi ve istediğiniz teslim tarihini belirtin. Çalışma başlamadan önce nihai fiyatı, süreyi ve teslim biçimini kararlaştırın.",
    "cert.btnMax": "MAX üzerinden bize yazın",
    "cert.btnEmail": "Bize e-posta gönderin",
    "cert.muted": "Sipariş vermeden önce belgeyi kabul edecek kurumun biçim, tasdik, apostil ve belgenin eksiksiz olmasıyla ilgili gerekliliklerini kontrol edin.",
    "cert.otherServicesTitle": "Diğer çeviri hizmetleri",
    "cert.linkDocs": "Belge çevirisi",
    "cert.linkPassport": "Pasaport çevirisi",
    "cert.linkCertificates": "Sertifika ve nüfus kayıt belgesi çevirisi",
    "cert.linkNotary": "Çevirinin noter tasdiki",
    "cert.linkTranscription": "Ses ve video deşifresi",
    "cert.otherServicesText": "Hizmet koşulları, kapsamı ve yaklaşık fiyatlar ilgili hizmet sayfalarında açıklanmıştır.",
    "cert.linkRequisites": "Şirket bilgileri",
    "cert.linkReviews": "Müşteri yorumları"
  });

  Object.assign(TRANSLATIONS.tr, {
    "notary.title": "Çevirinin Noter Tasdiki — Littera Tercüme Bürosu",
    "notary.back": "← Ana sayfaya dön",
    "notary.h1": "Çevirinin Noter Tasdiki",
    "notary.p1": "Littera Tercüme Bürosu çevirilerin noter tasdiki hizmetini sunar. Noter tasdikinin gerekip gerekmediği ve hangi biçimde yapılacağı, belgeyi kabul edecek kurumun ve belgenin kullanılacağı ülkenin gerekliliklerine bağlıdır.",
    "notary.howToTitle": "Nasıl sipariş verilir",
    "notary.howToText": "Sipariş vermeden önce belgenin nereye sunulacağını ve size bildirilen tasdik gerekliliklerini belirtin. Her durumda noter tasdiki gerekmez; uygun hizmeti seçmek için gereklilikleri önceden kontrol edin.",
    "notary.priceTitle": "Ücret",
    "notary.priceText": "Web sitesinde çeviri noter tasdiki için İrkutsk’ta 1.000 RUB, Moskova’da 1.300 RUB fiyatları belirtilmiştir. Hedef dilde tasdik şerhi ve tercüme bürosunun kaşesi ücretsiz olarak gösterilmiştir. Ödeme yapmadan önce güncel fiyatı teyit edin.",
    "notary.contactTitle": "Gereklilikleri ve ücreti netleştirin",
    "notary.contactText": "Bizimle iletişime geçin, belgenin görselini ekleyin ve hedef dili belirtin. Çalışma başlamadan önce nihai fiyatı, teslim süresini ve teslim biçimini kararlaştırın.",
    "notary.btnMax": "MAX üzerinden bize yazın",
    "notary.btnEmail": "Bize e-posta gönderin",
    "notary.muted": "Bilgiler ve fiyatlar, bu sayfa hazırlanırken web sitesinin ana sayfasında yer alan verilere dayanmaktadır. Sipariş vermeden önce güncel koşulları teyit edin.",
    "notary.otherServicesTitle": "Diğer çeviri hizmetleri",
    "notary.linkDocs": "Belge çevirisi",
    "notary.linkPassport": "Pasaport çevirisi",
    "notary.linkCertificates": "Sertifika ve nüfus kayıt belgesi çevirisi",
    "notary.linkNotary": "Çevirinin noter tasdiki",
    "notary.linkTranscription": "Ses ve video deşifresi",
    "notary.otherServicesText": "Hizmet koşulları, kapsamı ve yaklaşık fiyatlar ilgili hizmet sayfalarında açıklanmıştır.",
    "notary.linkRequisites": "Şirket bilgileri",
    "notary.linkReviews": "Müşteri yorumları"
  });

  Object.assign(TRANSLATIONS.ja, {
    "docs.title": "書類翻訳 — Littera翻訳事務所",
    "docs.back": "← トップページに戻る",
    "docs.h1": "書類翻訳",
    "docs.p1": "Littera翻訳事務所は、外国語の書類翻訳を承ります。ウェブサイトには主なヨーロッパ言語への翻訳料金を掲載しています。その他の言語、文書量、納期、書式に関する特別な要件については個別にお見積もりします。",
    "docs.howToTitle": "ご依頼方法",
    "docs.howToText": "概算のお見積もりには、書類の写真またはスキャン画像をお送りください。初期確認には写真で十分です。翻訳先の言語と、公証またはその他の認証が必要かどうかもお知らせください。",
    "docs.priceTitle": "料金",
    "docs.priceText": "ウェブサイト掲載の目安料金は、主なヨーロッパ言語への標準翻訳1ページ（スペースを含む1,800文字）につき700ルーブルです。最終料金は言語、書類の種類・分量、追加要件によって異なります。作業開始前に料金をご確認ください。",
    "docs.contactTitle": "要件と料金の確認",
    "docs.contactText": "書類の画像を添えてお問い合わせいただき、翻訳先の言語をお知らせください。作業開始前に最終料金、納期、納品形式をご確認ください。",
    "docs.btnMax": "MAXでお問い合わせ",
    "docs.btnEmail": "メールを送信",
    "docs.muted": "本ページの情報と料金は、作成時点でウェブサイトのトップページに掲載されていた内容に基づきます。ご注文前に最新の条件をご確認ください。",
    "docs.otherServicesTitle": "その他の翻訳サービス",
    "docs.linkDocs": "書類翻訳",
    "docs.linkPassport": "パスポート翻訳",
    "docs.linkCertificates": "証明書・身分事項証明書の翻訳",
    "docs.linkNotary": "翻訳文の公証",
    "docs.linkTranscription": "音声・動画の文字起こし",
    "docs.otherServicesText": "各サービスの条件、対応範囲、参考料金は各サービスページをご覧ください。",
    "docs.linkRequisites": "会社情報",
    "docs.linkReviews": "お客様の声"
  });

  Object.assign(TRANSLATIONS.ja, {
    "passport.title": "パスポート翻訳 — Littera翻訳事務所",
    "passport.back": "← トップページに戻る",
    "passport.h1": "パスポート翻訳",
    "passport.p1": "Littera翻訳事務所は、顔写真と個人情報が記載されたパスポートページを主なヨーロッパ言語に翻訳します。ご依頼をお受けする前に、翻訳先の言語、提出先機関の要件、納期、書類形式を確認します。",
    "passport.howToTitle": "ご依頼方法",
    "passport.howToText": "概算のお見積もりには、顔写真と個人情報が記載されたパスポートページの鮮明な写真またはスキャン画像をお送りください。すべての欄、写真、番号、注記、スタンプがはっきり読めることをご確認ください。翻訳先の言語と提出先の国または機関もお知らせください。",
    "passport.priceTitle": "料金",
    "passport.priceText": "ウェブサイト掲載のパスポート翻訳の目安料金は700ルーブルです。最終料金は言語、書式要件、追加サービスによって異なります。書類確認後に料金と納期をご確認ください。",
    "passport.contactTitle": "要件と料金の確認",
    "passport.contactText": "パスポートページの画像を添えてお問い合わせいただき、翻訳先の言語、提出先の国、ご希望の納期をお知らせください。作業開始前に最終料金、納期、納品形式をご確認ください。",
    "passport.btnMax": "MAXでお問い合わせ",
    "passport.btnEmail": "メールを送信",
    "passport.muted": "送信前に、写真、個人情報、番号、注記が判読できることをご確認ください。翻訳および認証の要件は提出先機関にご確認ください。",
    "passport.otherServicesTitle": "その他の翻訳サービス",
    "passport.linkDocs": "書類翻訳",
    "passport.linkPassport": "パスポート翻訳",
    "passport.linkCertificates": "証明書・身分事項証明書の翻訳",
    "passport.linkNotary": "翻訳文の公証",
    "passport.linkTranscription": "音声・動画の文字起こし",
    "passport.otherServicesText": "各サービスの条件、対応範囲、参考料金は各サービスページをご覧ください。",
    "passport.linkRequisites": "会社情報",
    "passport.linkReviews": "お客様の声"
  });

  Object.assign(TRANSLATIONS.ja, {
    "cert.title": "証明書・戸籍関連書類の翻訳 — Littera翻訳事務所",
    "cert.back": "← トップページに戻る",
    "cert.h1": "証明書・戸籍関連書類の翻訳",
    "cert.p1": "Littera翻訳事務所は、出生、婚姻、離婚、死亡の証明書および氏名変更に関する書類を翻訳します。翻訳先の言語、納期、料金、書式要件は個別に調整します。",
    "cert.howToTitle": "ご依頼方法",
    "cert.howToText": "裏面やすべてのスタンプ・注記を含む証明書全体の鮮明な写真またはスキャン画像をお送りください。翻訳先の言語、提出先の国と機関、公証またはアポスティーユが必要かどうかをお知らせください。",
    "cert.priceTitle": "料金",
    "cert.priceText": "料金は言語、文章量、緊急度、提出先機関の要件によって異なります。公証やその他の追加サービスは別料金です。書類を確認後、最終料金と納期をお知らせします。",
    "cert.contactTitle": "要件と料金の確認",
    "cert.contactText": "証明書の画像を添えてお問い合わせいただき、翻訳先の言語、提出先の国、ご希望の納期をお知らせください。作業開始前に最終料金、納期、納品形式をご確認ください。",
    "cert.btnMax": "MAXでお問い合わせ",
    "cert.btnEmail": "メールを送信",
    "cert.muted": "ご注文前に、提出先機関に書式、認証、公証、アポスティーユ、書類の完全性に関する要件をご確認ください。",
    "cert.otherServicesTitle": "その他の翻訳サービス",
    "cert.linkDocs": "書類翻訳",
    "cert.linkPassport": "パスポート翻訳",
    "cert.linkCertificates": "証明書・身分事項証明書の翻訳",
    "cert.linkNotary": "翻訳文の公証",
    "cert.linkTranscription": "音声・動画の文字起こし",
    "cert.otherServicesText": "各サービスの条件、対応範囲、参考料金は各サービスページをご覧ください。",
    "cert.linkRequisites": "会社情報",
    "cert.linkReviews": "お客様の声"
  });

  Object.assign(TRANSLATIONS.ja, {
    "notary.title": "翻訳文の公証 — Littera翻訳事務所",
    "notary.back": "← トップページに戻る",
    "notary.h1": "翻訳文の公証",
    "notary.p1": "Littera翻訳事務所では翻訳文の公証手続きを承ります。公証が必要かどうか、また必要な形式は、書類の提出先機関および使用する国の要件によって異なります。",
    "notary.howToTitle": "ご依頼方法",
    "notary.howToText": "ご注文前に、書類の提出先と案内されている認証要件をお知らせください。公証が常に必要とは限りません。適切なサービスを選ぶため、事前に要件をご確認ください。",
    "notary.priceTitle": "料金",
    "notary.priceText": "ウェブサイト掲載の翻訳公証料金は、イルクーツク1,000ルーブル、モスクワ1,300ルーブルです。翻訳先言語による認証文と翻訳事務所のスタンプは無料と記載されています。お支払い前に最新料金をご確認ください。",
    "notary.contactTitle": "要件と料金の確認",
    "notary.contactText": "書類の画像を添えてお問い合わせいただき、翻訳先の言語をお知らせください。作業開始前に最終料金、納期、納品形式をご確認ください。",
    "notary.btnMax": "MAXでお問い合わせ",
    "notary.btnEmail": "メールを送信",
    "notary.muted": "本ページの情報と料金は、作成時点でウェブサイトのトップページに掲載されていた内容に基づきます。ご注文前に最新の条件をご確認ください。",
    "notary.otherServicesTitle": "その他の翻訳サービス",
    "notary.linkDocs": "書類翻訳",
    "notary.linkPassport": "パスポート翻訳",
    "notary.linkCertificates": "証明書・身分事項証明書の翻訳",
    "notary.linkNotary": "翻訳文の公証",
    "notary.linkTranscription": "音声・動画の文字起こし",
    "notary.otherServicesText": "各サービスの条件、対応範囲、参考料金は各サービスページをご覧ください。",
    "notary.linkRequisites": "会社情報",
    "notary.linkReviews": "お客様の声"
  });

  Object.assign(TRANSLATIONS.ko, {
    "docs.title": "문서 번역 — Littera 번역 사무소",
    "docs.back": "← 홈으로 돌아가기",
    "docs.h1": "문서 번역",
    "docs.p1": "Littera 번역 사무소는 외국어 문서 번역 서비스를 제공합니다. 웹사이트에는 주요 유럽 언어 번역 요금이 안내되어 있으며, 그 밖의 언어와 문서 분량, 납기 및 서식 요건은 개별적으로 견적을 산정합니다.",
    "docs.howToTitle": "주문 방법",
    "docs.howToText": "초기 견적을 위해 문서 사진이나 스캔본을 보내 주세요. 사전 검토에는 사진만으로도 충분합니다. 목표 언어와 공증 또는 기타 인증이 필요한지도 알려 주세요.",
    "docs.priceTitle": "비용",
    "docs.priceText": "웹사이트에는 주요 유럽 언어 기준 표준 번역 1페이지(공백 포함 1,800자)의 참고 요금이 700루블로 안내되어 있습니다. 최종 요금은 언어, 문서 종류와 분량, 추가 요건에 따라 달라집니다. 작업을 시작하기 전에 요금을 확인해 주세요.",
    "docs.contactTitle": "요건 및 비용 확인",
    "docs.contactText": "문서 이미지를 첨부하여 문의하시고 목표 언어를 알려 주세요. 작업 시작 전에 최종 요금, 소요 기간 및 납품 형식을 확인해 주세요.",
    "docs.btnMax": "MAX로 문의하기",
    "docs.btnEmail": "이메일 보내기",
    "docs.muted": "이 페이지의 정보와 요금은 작성 당시 웹사이트 첫 페이지에 게시된 내용을 기준으로 합니다. 주문 전에 현재 조건을 확인해 주세요.",
    "docs.otherServicesTitle": "기타 번역 서비스",
    "docs.linkDocs": "문서 번역",
    "docs.linkPassport": "여권 번역",
    "docs.linkCertificates": "증명서 및 신분관계 서류 번역",
    "docs.linkNotary": "번역 공증",
    "docs.linkTranscription": "오디오 및 비디오 전사",
    "docs.otherServicesText": "서비스 조건, 제공 범위 및 참고 가격은 각 서비스 페이지에서 확인할 수 있습니다.",
    "docs.linkRequisites": "회사 정보",
    "docs.linkReviews": "고객 후기"
  });

  Object.assign(TRANSLATIONS.ko, {
    "passport.title": "여권 번역 — Littera 번역 사무소",
    "passport.back": "← 홈으로 돌아가기",
    "passport.h1": "여권 번역",
    "passport.p1": "Littera 번역 사무소는 사진과 개인정보가 기재된 여권 면을 주요 유럽 언어로 번역합니다. 주문을 접수하기 전에 목표 언어, 제출 기관의 요건, 처리 기간 및 문서 형식을 확인합니다.",
    "passport.howToTitle": "주문 방법",
    "passport.howToText": "초기 견적을 위해 사진과 개인정보가 있는 여권 면을 선명하게 촬영하거나 스캔하여 보내 주세요. 모든 항목, 사진, 번호, 메모 및 도장이 또렷하게 보여야 합니다. 목표 언어와 번역문을 제출할 국가 또는 기관도 알려 주세요.",
    "passport.priceTitle": "비용",
    "passport.priceText": "웹사이트에는 여권 번역 참고 요금이 700루블로 안내되어 있습니다. 최종 비용은 언어, 서식 요건 및 추가 서비스에 따라 달라집니다. 문서를 검토한 후 요금과 처리 기간을 확인해 주세요.",
    "passport.contactTitle": "요건 및 비용 확인",
    "passport.contactText": "여권 면 이미지를 첨부하여 문의하시고 목표 언어, 제출 국가 및 희망 기한을 알려 주세요. 작업 시작 전에 최종 요금, 처리 기간 및 납품 형식을 확인해 주세요.",
    "passport.btnMax": "MAX로 문의하기",
    "passport.btnEmail": "이메일 보내기",
    "passport.muted": "보내기 전에 사진, 개인정보, 번호 및 메모를 읽을 수 있는지 확인해 주세요. 번역 및 인증 요건은 제출 기관에 확인해 주세요.",
    "passport.otherServicesTitle": "기타 번역 서비스",
    "passport.linkDocs": "문서 번역",
    "passport.linkPassport": "여권 번역",
    "passport.linkCertificates": "증명서 및 신분관계 서류 번역",
    "passport.linkNotary": "번역 공증",
    "passport.linkTranscription": "오디오 및 비디오 전사",
    "passport.otherServicesText": "서비스 조건, 제공 범위 및 참고 가격은 각 서비스 페이지에서 확인할 수 있습니다.",
    "passport.linkRequisites": "회사 정보",
    "passport.linkReviews": "고객 후기"
  });

  Object.assign(TRANSLATIONS.ko, {
    "cert.title": "증명서 및 가족관계 등록 서류 번역 — Littera 번역 사무소",
    "cert.back": "← 홈으로 돌아가기",
    "cert.h1": "증명서 및 가족관계 등록 서류 번역",
    "cert.p1": "Littera 번역 사무소는 출생, 혼인, 이혼, 사망 증명서와 개명 관련 서류를 번역합니다. 목표 언어, 납기, 요금 및 서식 요건은 개별적으로 협의합니다.",
    "cert.howToTitle": "주문 방법",
    "cert.howToText": "뒷면과 모든 도장 및 기재 사항을 포함한 증명서 전체의 선명한 사진이나 스캔본을 보내 주세요. 목표 언어, 제출 국가와 기관, 공증 또는 아포스티유가 필요한지 알려 주세요.",
    "cert.priceTitle": "비용",
    "cert.priceText": "요금은 언어, 텍스트 분량, 긴급성 및 접수 기관의 요건에 따라 달라집니다. 공증 및 기타 추가 서비스는 별도 산정됩니다. 문서를 검토한 후 최종 요금과 처리 기간을 안내합니다.",
    "cert.contactTitle": "요건 및 비용 확인",
    "cert.contactText": "증명서 이미지를 첨부하여 문의하시고 목표 언어, 제출 국가 및 희망 기한을 알려 주세요. 작업 시작 전에 최종 요금, 처리 기간 및 납품 형식을 확인해 주세요.",
    "cert.btnMax": "MAX로 문의하기",
    "cert.btnEmail": "이메일 보내기",
    "cert.muted": "주문 전에 접수 기관에 서식, 인증, 아포스티유 및 문서 완전성 관련 요건을 확인해 주세요.",
    "cert.otherServicesTitle": "기타 번역 서비스",
    "cert.linkDocs": "문서 번역",
    "cert.linkPassport": "여권 번역",
    "cert.linkCertificates": "증명서 및 신분관계 서류 번역",
    "cert.linkNotary": "번역 공증",
    "cert.linkTranscription": "오디오 및 비디오 전사",
    "cert.otherServicesText": "서비스 조건, 제공 범위 및 참고 가격은 각 서비스 페이지에서 확인할 수 있습니다.",
    "cert.linkRequisites": "회사 정보",
    "cert.linkReviews": "고객 후기"
  });

  Object.assign(TRANSLATIONS.ko, {
    "notary.title": "번역 공증 — Littera 번역 사무소",
    "notary.back": "← 홈으로 돌아가기",
    "notary.h1": "번역 공증",
    "notary.p1": "Littera 번역 사무소는 번역문 공증 서비스를 제공합니다. 공증이 필요한지와 공증 형식은 문서를 접수하는 기관 및 문서를 사용할 국가의 요건에 따라 달라집니다.",
    "notary.howToTitle": "주문 방법",
    "notary.howToText": "주문 전에 문서를 제출할 곳과 안내받은 인증 요건을 알려 주세요. 모든 경우에 공증이 필요한 것은 아니므로 적절한 서비스를 선택할 수 있도록 요건을 미리 확인해 주세요.",
    "notary.priceTitle": "비용",
    "notary.priceText": "웹사이트에는 번역 공증 참고 요금으로 이르쿠츠크 1,000루블, 모스크바 1,300루블이 안내되어 있습니다. 목표 언어로 된 인증 문구와 번역 사무소 도장은 무료로 표시되어 있습니다. 결제 전에 현재 요금을 확인해 주세요.",
    "notary.contactTitle": "요건 및 비용 확인",
    "notary.contactText": "문서 이미지를 첨부하여 문의하시고 목표 언어를 알려 주세요. 작업 시작 전에 최종 요금, 처리 기간 및 납품 형식을 확인해 주세요.",
    "notary.btnMax": "MAX로 문의하기",
    "notary.btnEmail": "이메일 보내기",
    "notary.muted": "이 페이지의 정보와 요금은 작성 당시 웹사이트 첫 페이지에 게시된 내용을 기준으로 합니다. 주문 전에 현재 조건을 확인해 주세요.",
    "notary.otherServicesTitle": "기타 번역 서비스",
    "notary.linkDocs": "문서 번역",
    "notary.linkPassport": "여권 번역",
    "notary.linkCertificates": "증명서 및 신분관계 서류 번역",
    "notary.linkNotary": "번역 공증",
    "notary.linkTranscription": "오디오 및 비디오 전사",
    "notary.otherServicesText": "서비스 조건, 제공 범위 및 참고 가격은 각 서비스 페이지에서 확인할 수 있습니다.",
    "notary.linkRequisites": "회사 정보",
    "notary.linkReviews": "고객 후기"
  });

  Object.assign(TRANSLATIONS.ar, {
    "docs.title": "ترجمة المستندات — مكتب Littera للترجمة",
    "docs.back": "← العودة إلى الصفحة الرئيسية",
    "docs.h1": "ترجمة المستندات",
    "docs.p1": "يقدم مكتب Littera للترجمة خدمات ترجمة المستندات من اللغات الأجنبية. يعرض الموقع أسعار الترجمة إلى اللغات الأوروبية الرئيسية؛ أما اللغات الأخرى وحجم المستند والمهلة ومتطلبات التنسيق فتُحدد تكلفتها بصورة فردية.",
    "docs.howToTitle": "كيفية الطلب",
    "docs.howToText": "للحصول على تقدير أولي، أرسلوا صورة للمستند أو نسخة ممسوحة ضوئيًا. تكفي الصورة للتقييم المبدئي. يُرجى أيضًا تحديد اللغة المستهدفة وما إذا كانت الترجمة تحتاج إلى توثيق لدى كاتب العدل أو أي تصديق آخر.",
    "docs.priceTitle": "التكلفة",
    "docs.priceText": "يعرض الموقع سعرًا استرشاديًا قدره 700 روبل روسي لصفحة ترجمة قياسية (1,800 حرف بما في ذلك المسافات) إلى اللغات الأوروبية الرئيسية. تعتمد التكلفة النهائية على اللغة ونوع المستند وحجمه والمتطلبات الإضافية. يُرجى تأكيد السعر قبل بدء العمل.",
    "docs.contactTitle": "تأكيد المتطلبات والتكلفة",
    "docs.contactText": "تواصلوا معنا وأرفقوا صورة المستند وحددوا اللغة المستهدفة. اتفقوا على السعر النهائي وموعد الإنجاز وصيغة التسليم قبل بدء العمل.",
    "docs.btnMax": "راسلونا عبر MAX",
    "docs.btnEmail": "أرسلوا لنا بريدًا إلكترونيًا",
    "docs.muted": "تستند المعلومات والأسعار الواردة في هذه الصفحة إلى ما كان منشورًا في الصفحة الرئيسية للموقع وقت إعدادها. يُرجى تأكيد الشروط الحالية قبل الطلب.",
    "docs.otherServicesTitle": "خدمات ترجمة أخرى",
    "docs.linkDocs": "ترجمة المستندات",
    "docs.linkPassport": "ترجمة جواز السفر",
    "docs.linkCertificates": "ترجمة الشهادات ووثائق الأحوال المدنية",
    "docs.linkNotary": "التوثيق لدى كاتب العدل للترجمة",
    "docs.linkTranscription": "تفريغ التسجيلات الصوتية والمرئية",
    "docs.otherServicesText": "تُعرض شروط الخدمات ونطاقها والأسعار الاسترشادية في صفحات الخدمات ذات الصلة.",
    "docs.linkRequisites": "بيانات الشركة",
    "docs.linkReviews": "آراء العملاء"
  });

  Object.assign(TRANSLATIONS.ar, {
    "passport.title": "ترجمة جواز السفر — مكتب Littera للترجمة",
    "passport.back": "← العودة إلى الصفحة الرئيسية",
    "passport.h1": "ترجمة جواز السفر",
    "passport.p1": "يترجم مكتب Littera للترجمة صفحة جواز السفر التي تتضمن الصورة والبيانات الشخصية إلى اللغات الأوروبية الرئيسية. قبل قبول الطلب، نؤكد اللغة المستهدفة ومتطلبات الجهة المستلمة والمهلة وصيغة المستند.",
    "passport.howToTitle": "كيفية الطلب",
    "passport.howToText": "للحصول على تقدير أولي، أرسلوا صورة واضحة أو نسخة ممسوحة ضوئيًا لصفحة جواز السفر التي تحتوي على الصورة والبيانات الشخصية. تأكدوا من وضوح جميع الخانات والصورة والأرقام والملاحظات والأختام. حددوا اللغة المستهدفة والبلد أو الجهة التي ستُقدَّم إليها الترجمة.",
    "passport.priceTitle": "التكلفة",
    "passport.priceText": "يعرض الموقع سعرًا استرشاديًا قدره 700 روبل روسي لترجمة جواز السفر. تعتمد التكلفة النهائية على اللغة ومتطلبات التنسيق والخدمات الإضافية. يُرجى تأكيد السعر والمهلة بعد مراجعة المستند.",
    "passport.contactTitle": "تأكيد المتطلبات والتكلفة",
    "passport.contactText": "تواصلوا معنا وأرفقوا صورة صفحة جواز السفر وحددوا اللغة المستهدفة وبلد التقديم والموعد المطلوب. اتفقوا على السعر النهائي والمهلة وصيغة التسليم قبل بدء العمل.",
    "passport.btnMax": "راسلونا عبر MAX",
    "passport.btnEmail": "أرسلوا لنا بريدًا إلكترونيًا",
    "passport.muted": "قبل الإرسال، تأكدوا من وضوح الصورة والبيانات الشخصية والأرقام والملاحظات. تحققوا من متطلبات الترجمة والتصديق لدى الجهة التي ستستلم المستند.",
    "passport.otherServicesTitle": "خدمات ترجمة أخرى",
    "passport.linkDocs": "ترجمة المستندات",
    "passport.linkPassport": "ترجمة جواز السفر",
    "passport.linkCertificates": "ترجمة الشهادات ووثائق الأحوال المدنية",
    "passport.linkNotary": "التوثيق لدى كاتب العدل للترجمة",
    "passport.linkTranscription": "تفريغ التسجيلات الصوتية والمرئية",
    "passport.otherServicesText": "تُعرض شروط الخدمات ونطاقها والأسعار الاسترشادية في صفحات الخدمات ذات الصلة.",
    "passport.linkRequisites": "بيانات الشركة",
    "passport.linkReviews": "آراء العملاء"
  });

  Object.assign(TRANSLATIONS.ar, {
    "cert.title": "ترجمة الشهادات ووثائق الأحوال المدنية — مكتب Littera للترجمة",
    "cert.back": "← العودة إلى الصفحة الرئيسية",
    "cert.h1": "ترجمة الشهادات ووثائق الأحوال المدنية",
    "cert.p1": "يترجم مكتب Littera للترجمة شهادات الميلاد والزواج والطلاق والوفاة، وكذلك وثائق تغيير الاسم. ويُتفق بصورة فردية على اللغة المستهدفة والمهلة والسعر ومتطلبات التنسيق.",
    "cert.howToTitle": "كيفية الطلب",
    "cert.howToText": "أرسلوا صورة واضحة أو نسخة ممسوحة ضوئيًا للشهادة كاملة، بما في ذلك الوجه الخلفي وجميع الأختام والملاحظات. حددوا اللغة المستهدفة والبلد والجهة التي سيُقدَّم إليها المستند، وما إذا كان يلزم توثيق لدى كاتب العدل أو أبوستيل.",
    "cert.priceTitle": "التكلفة",
    "cert.priceText": "تعتمد التكلفة على اللغة وحجم النص ودرجة الاستعجال ومتطلبات الجهة المستلمة. تُحتسب خدمات التوثيق والخدمات الإضافية الأخرى بصورة منفصلة. سنؤكد السعر النهائي والمهلة بعد مراجعة المستند.",
    "cert.contactTitle": "تأكيد المتطلبات والتكلفة",
    "cert.contactText": "تواصلوا معنا وأرفقوا صورة الشهادة وحددوا اللغة المستهدفة وبلد التقديم والموعد المطلوب. اتفقوا على السعر النهائي والمهلة وصيغة التسليم قبل بدء العمل.",
    "cert.btnMax": "راسلونا عبر MAX",
    "cert.btnEmail": "أرسلوا لنا بريدًا إلكترونيًا",
    "cert.muted": "قبل الطلب، تحققوا لدى الجهة المستلمة من متطلبات التنسيق والتصديق والتوثيق والأبوستيل واكتمال المستند.",
    "cert.otherServicesTitle": "خدمات ترجمة أخرى",
    "cert.linkDocs": "ترجمة المستندات",
    "cert.linkPassport": "ترجمة جواز السفر",
    "cert.linkCertificates": "ترجمة الشهادات ووثائق الأحوال المدنية",
    "cert.linkNotary": "التوثيق لدى كاتب العدل للترجمة",
    "cert.linkTranscription": "تفريغ التسجيلات الصوتية والمرئية",
    "cert.otherServicesText": "تُعرض شروط الخدمات ونطاقها والأسعار الاسترشادية في صفحات الخدمات ذات الصلة.",
    "cert.linkRequisites": "بيانات الشركة",
    "cert.linkReviews": "آراء العملاء"
  });

  Object.assign(TRANSLATIONS.ar, {
    "notary.title": "التوثيق لدى كاتب العدل للترجمة — مكتب Littera للترجمة",
    "notary.back": "← العودة إلى الصفحة الرئيسية",
    "notary.h1": "التوثيق لدى كاتب العدل للترجمة",
    "notary.p1": "يقدم مكتب Littera للترجمة خدمات توثيق الترجمات لدى كاتب العدل. ويتوقف لزوم التوثيق وشكله على متطلبات الجهة التي ستستلم المستند والبلد الذي سيُستخدم فيه.",
    "notary.howToTitle": "كيفية الطلب",
    "notary.howToText": "قبل تقديم الطلب، أخبرونا بالمكان الذي سيُقدَّم إليه المستند وبمتطلبات التصديق التي أُبلغتم بها. لا يكون التوثيق لدى كاتب العدل مطلوبًا في جميع الحالات؛ لذا يُرجى التحقق من المتطلبات مسبقًا لاختيار الخدمة المناسبة.",
    "notary.priceTitle": "التكلفة",
    "notary.priceText": "يعرض الموقع أسعارًا استرشادية لتوثيق الترجمة قدرها 1,000 روبل في إيركوتسك و1,300 روبل في موسكو. ويُذكر أن صيغة التصديق وختم مكتب الترجمة باللغة المستهدفة مجانيان. يُرجى تأكيد السعر الحالي قبل الدفع.",
    "notary.contactTitle": "تأكيد المتطلبات والتكلفة",
    "notary.contactText": "تواصلوا معنا وأرفقوا صورة المستند وحددوا اللغة المستهدفة. اتفقوا على السعر النهائي والمهلة وصيغة التسليم قبل بدء العمل.",
    "notary.btnMax": "راسلونا عبر MAX",
    "notary.btnEmail": "أرسلوا لنا بريدًا إلكترونيًا",
    "notary.muted": "تستند المعلومات والأسعار الواردة في هذه الصفحة إلى ما كان منشورًا في الصفحة الرئيسية للموقع وقت إعدادها. يُرجى تأكيد الشروط الحالية قبل الطلب.",
    "notary.otherServicesTitle": "خدمات ترجمة أخرى",
    "notary.linkDocs": "ترجمة المستندات",
    "notary.linkPassport": "ترجمة جواز السفر",
    "notary.linkCertificates": "ترجمة الشهادات ووثائق الأحوال المدنية",
    "notary.linkNotary": "التوثيق لدى كاتب العدل للترجمة",
    "notary.linkTranscription": "تفريغ التسجيلات الصوتية والمرئية",
    "notary.otherServicesText": "تُعرض شروط الخدمات ونطاقها والأسعار الاسترشادية في صفحات الخدمات ذات الصلة.",
    "notary.linkRequisites": "بيانات الشركة",
    "notary.linkReviews": "آراء العملاء"
  });

  Object.assign(TRANSLATIONS.sv, {
    "docs.title": "Dokumentöversättning — Littera översättningsbyrå",
    "docs.back": "← Tillbaka till startsidan",
    "docs.h1": "Dokumentöversättning",
    "docs.p1": "Littera översättningsbyrå erbjuder översättning av dokument från främmande språk. Webbplatsen anger priser för översättning till de större europeiska språken; för andra språk samt särskilda krav på omfattning, leveranstid och formatering lämnas en individuell offert.",
    "docs.howToTitle": "Så beställer du",
    "docs.howToText": "Skicka ett foto eller en skanning av dokumentet för en preliminär bedömning. Ett foto räcker för den första uppskattningen. Ange också målspråk och om notarisering eller någon annan form av bestyrkande behövs.",
    "docs.priceTitle": "Pris",
    "docs.priceText": "Webbplatsen anger ett riktpris på 700 RUB per standardsida (1 800 tecken inklusive blanksteg) för översättning till de större europeiska språken. Slutpriset beror på språk, dokument, omfattning och ytterligare krav. Bekräfta priset innan arbetet börjar.",
    "docs.contactTitle": "Bekräfta krav och pris",
    "docs.contactText": "Kontakta oss, bifoga en bild av dokumentet och ange målspråk. Kom överens om slutpris, leveranstid och leveransformat innan arbetet börjar.",
    "docs.btnMax": "Skriv till oss på MAX",
    "docs.btnEmail": "Skicka e-post till oss",
    "docs.muted": "Informationen och priserna bygger på uppgifterna på webbplatsens startsida när denna sida togs fram. Bekräfta aktuella villkor före beställning.",
    "docs.otherServicesTitle": "Fler översättningstjänster",
    "docs.linkDocs": "Dokumentöversättning",
    "docs.linkPassport": "Passöversättning",
    "docs.linkCertificates": "Översättning av intyg och registerhandlingar",
    "docs.linkNotary": "Notarisering av översättning",
    "docs.linkTranscription": "Transkribering av ljud och video",
    "docs.otherServicesText": "Villkor, omfattning och riktpriser för tjänsterna anges på respektive tjänstesida.",
    "docs.linkRequisites": "Företagsuppgifter",
    "docs.linkReviews": "Kundomdömen"
  });

  Object.assign(TRANSLATIONS.sv, {
    "passport.title": "Passöversättning — Littera översättningsbyrå",
    "passport.back": "← Tillbaka till startsidan",
    "passport.h1": "Passöversättning",
    "passport.p1": "Littera översättningsbyrå översätter passidan med fotografi och personuppgifter till de större europeiska språken. Innan vi tar emot en beställning bekräftar vi målspråk, mottagarens krav, leveranstid och dokumentformat.",
    "passport.howToTitle": "Så beställer du",
    "passport.howToText": "Skicka ett tydligt foto eller en skanning av passidan med fotografi och personuppgifter för en preliminär bedömning. Se till att alla fält, fotot, nummer, anteckningar och stämplar är fullt läsbara. Ange målspråk och landet eller organisationen där översättningen ska lämnas in.",
    "passport.priceTitle": "Pris",
    "passport.priceText": "Webbplatsen anger ett riktpris på 700 RUB för passöversättning. Slutpriset beror på språk, formateringskrav och eventuella tilläggstjänster. Bekräfta pris och leveranstid efter att dokumentet har granskats.",
    "passport.contactTitle": "Bekräfta krav och pris",
    "passport.contactText": "Kontakta oss, bifoga en bild av passidan och ange målspråk, inlämningsland och önskad tidsfrist. Kom överens om slutpris, leveranstid och leveransformat innan arbetet börjar.",
    "passport.btnMax": "Skriv till oss på MAX",
    "passport.btnEmail": "Skicka e-post till oss",
    "passport.muted": "Kontrollera före inskickandet att fotografiet, personuppgifterna, numren och anteckningarna är läsbara. Bekräfta kraven på översättning och bestyrkande med mottagande organisation.",
    "passport.otherServicesTitle": "Fler översättningstjänster",
    "passport.linkDocs": "Dokumentöversättning",
    "passport.linkPassport": "Passöversättning",
    "passport.linkCertificates": "Översättning av intyg och registerhandlingar",
    "passport.linkNotary": "Notarisering av översättning",
    "passport.linkTranscription": "Transkribering av ljud och video",
    "passport.otherServicesText": "Villkor, omfattning och riktpriser för tjänsterna anges på respektive tjänstesida.",
    "passport.linkRequisites": "Företagsuppgifter",
    "passport.linkReviews": "Kundomdömen"
  });

  Object.assign(TRANSLATIONS.sv, {
    "cert.title": "Översättning av intyg och registerhandlingar — Littera översättningsbyrå",
    "cert.back": "← Tillbaka till startsidan",
    "cert.h1": "Översättning av intyg och registerhandlingar",
    "cert.p1": "Littera översättningsbyrå översätter födelse-, vigsel-, skilsmässo- och dödsintyg samt handlingar om namnändring. Målspråk, leveranstid, pris och formateringskrav avtalas individuellt.",
    "cert.howToTitle": "Så beställer du",
    "cert.howToText": "Skicka ett tydligt foto eller en skanning av hela intyget, inklusive baksidan och alla stämplar och anteckningar. Ange målspråk, landet och organisationen där handlingen ska lämnas in samt om notarisering eller apostille krävs.",
    "cert.priceTitle": "Pris",
    "cert.priceText": "Priset beror på språk, textmängd, brådska och mottagarens krav. Notarisering och andra tilläggstjänster beräknas separat. Vi bekräftar slutpris och leveranstid efter att ha granskat dokumentet.",
    "cert.contactTitle": "Bekräfta krav och pris",
    "cert.contactText": "Kontakta oss, bifoga en bild av intyget och ange målspråk, inlämningsland och önskad tidsfrist. Kom överens om slutpris, leveranstid och leveransformat innan arbetet börjar.",
    "cert.btnMax": "Skriv till oss på MAX",
    "cert.btnEmail": "Skicka e-post till oss",
    "cert.muted": "Kontrollera före beställning mottagarens krav på format, bestyrkande, apostille och att handlingen är komplett.",
    "cert.otherServicesTitle": "Fler översättningstjänster",
    "cert.linkDocs": "Dokumentöversättning",
    "cert.linkPassport": "Passöversättning",
    "cert.linkCertificates": "Översättning av intyg och registerhandlingar",
    "cert.linkNotary": "Notarisering av översättning",
    "cert.linkTranscription": "Transkribering av ljud och video",
    "cert.otherServicesText": "Villkor, omfattning och riktpriser för tjänsterna anges på respektive tjänstesida.",
    "cert.linkRequisites": "Företagsuppgifter",
    "cert.linkReviews": "Kundomdömen"
  });

  Object.assign(TRANSLATIONS.sv, {
    "notary.title": "Notarisering av översättning — Littera översättningsbyrå",
    "notary.back": "← Tillbaka till startsidan",
    "notary.h1": "Notarisering av översättning",
    "notary.p1": "Littera översättningsbyrå erbjuder notarisering av översättningar. Om notarisering behövs och i vilken form beror på kraven från organisationen som tar emot handlingen och landet där den ska användas.",
    "notary.howToTitle": "Så beställer du",
    "notary.howToText": "Berätta före beställningen var handlingen ska lämnas in och vilka krav på bestyrkande ni har fått. Notarisering krävs inte i alla fall; kontrollera därför kraven i förväg så att ni väljer rätt tjänst.",
    "notary.priceTitle": "Pris",
    "notary.priceText": "Webbplatsen anger riktpriser för notarisering av översättning: 1 000 RUB i Irkutsk och 1 300 RUB i Moskva. Bestyrkandeformuleringen och översättningsbyråns stämpel på målspråket anges vara kostnadsfria. Bekräfta aktuellt pris före betalning.",
    "notary.contactTitle": "Bekräfta krav och pris",
    "notary.contactText": "Kontakta oss, bifoga en bild av dokumentet och ange målspråk. Kom överens om slutpris, leveranstid och leveransformat innan arbetet börjar.",
    "notary.btnMax": "Skriv till oss på MAX",
    "notary.btnEmail": "Skicka e-post till oss",
    "notary.muted": "Informationen och priserna bygger på uppgifterna på webbplatsens startsida när denna sida togs fram. Bekräfta aktuella villkor före beställning.",
    "notary.otherServicesTitle": "Fler översättningstjänster",
    "notary.linkDocs": "Dokumentöversättning",
    "notary.linkPassport": "Passöversättning",
    "notary.linkCertificates": "Översättning av intyg och registerhandlingar",
    "notary.linkNotary": "Notarisering av översättning",
    "notary.linkTranscription": "Transkribering av ljud och video",
    "notary.otherServicesText": "Villkor, omfattning och riktpriser för tjänsterna anges på respektive tjänstesida.",
    "notary.linkRequisites": "Företagsuppgifter",
    "notary.linkReviews": "Kundomdömen"
  });

  Object.assign(TRANSLATIONS.da, {
    "docs.title": "Dokumentoversættelse — Littera oversættelsesbureau",
    "docs.back": "← Tilbage til forsiden",
    "docs.h1": "Dokumentoversættelse",
    "docs.p1": "Littera oversættelsesbureau tilbyder oversættelse af dokumenter fra fremmedsprog. Webstedet viser priser for oversættelse til de større europæiske sprog; for andre sprog og særlige krav til omfang, frister og formatering fastsættes prisen individuelt.",
    "docs.howToTitle": "Sådan bestiller du",
    "docs.howToText": "Send et foto eller en scanning af dokumentet for at få en indledende vurdering. Et foto er tilstrækkeligt til et foreløbigt overslag. Oplys også målsproget, og om der er behov for notarbekræftelse eller anden form for legalisering.",
    "docs.priceTitle": "Pris",
    "docs.priceText": "Webstedet angiver en vejledende pris på 700 RUB pr. standardside (1.800 tegn inklusive mellemrum) til de større europæiske sprog. Den endelige pris afhænger af sprog, dokument, omfang og yderligere krav. Bekræft prisen, før arbejdet begynder.",
    "docs.contactTitle": "Afklar krav og pris",
    "docs.contactText": "Kontakt os, vedhæft et billede af dokumentet, og oplys målsproget. Aftal den endelige pris, leveringstid og leveringsformat, før arbejdet begynder.",
    "docs.btnMax": "Skriv til os på MAX",
    "docs.btnEmail": "Send os en e-mail",
    "docs.muted": "Oplysningerne og priserne bygger på indholdet på webstedets forside på tidspunktet for udarbejdelsen. Bekræft de aktuelle vilkår før bestilling.",
    "docs.otherServicesTitle": "Flere oversættelsestjenester",
    "docs.linkDocs": "Dokumentoversættelse",
    "docs.linkPassport": "Pasoversættelse",
    "docs.linkCertificates": "Oversættelse af attester og civilstands dokumenter",
    "docs.linkNotary": "Notariel bekræftelse af oversættelse",
    "docs.linkTranscription": "Transskription af lyd og video",
    "docs.otherServicesText": "Servicevilkår, omfang og vejledende priser fremgår af de enkelte servicesider.",
    "docs.linkRequisites": "Virksomhedsoplysninger",
    "docs.linkReviews": "Kundeanmeldelser"
  });

  Object.assign(TRANSLATIONS.da, {
    "passport.title": "Pasoversættelse — Littera oversættelsesbureau",
    "passport.back": "← Tilbage til forsiden",
    "passport.h1": "Pasoversættelse",
    "passport.p1": "Littera oversættelsesbureau oversætter passiden med foto og personoplysninger til de større europæiske sprog. Før vi accepterer en bestilling, bekræfter vi målsprog, modtagerens krav, leveringstid og dokumentformat.",
    "passport.howToTitle": "Sådan bestiller du",
    "passport.howToText": "Send et tydeligt foto eller en scanning af passiden med foto og personoplysninger til en indledende vurdering. Sørg for, at alle felter, fotoet, numre, bemærkninger og stempler er tydeligt læselige. Oplys målsproget og landet eller myndigheden, hvor oversættelsen skal afleveres.",
    "passport.priceTitle": "Pris",
    "passport.priceText": "Webstedet angiver en vejledende pris på 700 RUB for pasoversættelse. Den endelige pris afhænger af sproget, formateringskrav og eventuelle tillægsydelser. Bekræft pris og leveringstid, når dokumentet er gennemgået.",
    "passport.contactTitle": "Afklar krav og pris",
    "passport.contactText": "Kontakt os, vedhæft et billede af passiden, og oplys målsprog, afleveringsland og ønsket frist. Aftal den endelige pris, leveringstid og leveringsformat, før arbejdet begynder.",
    "passport.btnMax": "Skriv til os på MAX",
    "passport.btnEmail": "Send os en e-mail",
    "passport.muted": "Kontrollér før afsendelse, at foto, personoplysninger, numre og bemærkninger er læselige. Bekræft kravene til oversættelse og certificering hos den modtagende myndighed.",
    "passport.otherServicesTitle": "Flere oversættelsestjenester",
    "passport.linkDocs": "Dokumentoversættelse",
    "passport.linkPassport": "Pasoversættelse",
    "passport.linkCertificates": "Oversættelse af attester og civilstands dokumenter",
    "passport.linkNotary": "Notariel bekræftelse af oversættelse",
    "passport.linkTranscription": "Transskription af lyd og video",
    "passport.otherServicesText": "Servicevilkår, omfang og vejledende priser fremgår af de enkelte servicesider.",
    "passport.linkRequisites": "Virksomhedsoplysninger",
    "passport.linkReviews": "Kundeanmeldelser"
  });

  Object.assign(TRANSLATIONS.da, {
    "cert.title": "Oversættelse af attester og civilstands dokumenter — Littera oversættelsesbureau",
    "cert.back": "← Tilbage til forsiden",
    "cert.h1": "Oversættelse af attester og civilstands dokumenter",
    "cert.p1": "Littera oversættelsesbureau oversætter fødsels-, vielses-, skilsmisse- og dødsattester samt dokumenter om navneændring. Målsprog, leveringstid, pris og formateringskrav aftales individuelt.",
    "cert.howToTitle": "Sådan bestiller du",
    "cert.howToText": "Send et tydeligt foto eller en scanning af hele attesten, inklusive bagsiden og alle stempler og bemærkninger. Oplys målsprog, landet og myndigheden, hvor dokumentet skal afleveres, samt om notarbekræftelse eller apostille er påkrævet.",
    "cert.priceTitle": "Pris",
    "cert.priceText": "Prisen afhænger af sprog, tekstmængde, hastegrad og den modtagende myndigheds krav. Notarbekræftelse og andre tillægsydelser beregnes særskilt. Vi bekræfter den endelige pris og leveringstid efter gennemgang af dokumentet.",
    "cert.contactTitle": "Afklar krav og pris",
    "cert.contactText": "Kontakt os, vedhæft et billede af attesten, og oplys målsprog, afleveringsland og ønsket frist. Aftal den endelige pris, leveringstid og leveringsformat, før arbejdet begynder.",
    "cert.btnMax": "Skriv til os på MAX",
    "cert.btnEmail": "Send os en e-mail",
    "cert.muted": "Kontrollér før bestilling den modtagende myndigheds krav til format, certificering, apostille og dokumentets fuldstændighed.",
    "cert.otherServicesTitle": "Flere oversættelsestjenester",
    "cert.linkDocs": "Dokumentoversættelse",
    "cert.linkPassport": "Pasoversættelse",
    "cert.linkCertificates": "Oversættelse af attester og civilstands dokumenter",
    "cert.linkNotary": "Notariel bekræftelse af oversættelse",
    "cert.linkTranscription": "Transskription af lyd og video",
    "cert.otherServicesText": "Servicevilkår, omfang og vejledende priser fremgår af de enkelte servicesider.",
    "cert.linkRequisites": "Virksomhedsoplysninger",
    "cert.linkReviews": "Kundeanmeldelser"
  });

  Object.assign(TRANSLATIONS.da, {
    "notary.title": "Notariel bekræftelse af oversættelse — Littera oversættelsesbureau",
    "notary.back": "← Tilbage til forsiden",
    "notary.h1": "Notariel bekræftelse af oversættelse",
    "notary.p1": "Littera oversættelsesbureau tilbyder notariel bekræftelse af oversættelser. Om bekræftelse er nødvendig, og hvilken form der kræves, afhænger af kravene hos den myndighed, der modtager dokumentet, og det land, hvor det skal bruges.",
    "notary.howToTitle": "Sådan bestiller du",
    "notary.howToText": "Fortæl os før bestilling, hvor dokumentet skal afleveres, og hvilke krav til certificering I har fået oplyst. Notarbekræftelse er ikke nødvendig i alle tilfælde; kontrollér derfor kravene på forhånd for at vælge den rette service.",
    "notary.priceTitle": "Pris",
    "notary.priceText": "Webstedet angiver vejledende priser for notariel bekræftelse af oversættelse: 1.000 RUB i Irkutsk og 1.300 RUB i Moskva. Bekræftelsespåtegningen og oversættelsesbureauets stempel på målsproget er angivet som gratis. Bekræft den aktuelle pris før betaling.",
    "notary.contactTitle": "Afklar krav og pris",
    "notary.contactText": "Kontakt os, vedhæft et billede af dokumentet, og oplys målsproget. Aftal den endelige pris, leveringstid og leveringsformat, før arbejdet begynder.",
    "notary.btnMax": "Skriv til os på MAX",
    "notary.btnEmail": "Send os en e-mail",
    "notary.muted": "Oplysningerne og priserne bygger på indholdet på webstedets forside på tidspunktet for udarbejdelsen. Bekræft de aktuelle vilkår før bestilling.",
    "notary.otherServicesTitle": "Flere oversættelsestjenester",
    "notary.linkDocs": "Dokumentoversættelse",
    "notary.linkPassport": "Pasoversættelse",
    "notary.linkCertificates": "Oversættelse af attester og civilstands dokumenter",
    "notary.linkNotary": "Notariel bekræftelse af oversættelse",
    "notary.linkTranscription": "Transskription af lyd og video",
    "notary.otherServicesText": "Servicevilkår, omfang og vejledende priser fremgår af de enkelte servicesider.",
    "notary.linkRequisites": "Virksomhedsoplysninger",
    "notary.linkReviews": "Kundeanmeldelser"
  });

  Object.assign(TRANSLATIONS.no, {
    "docs.title": "Dokumentoversettelse — Littera oversettelsesbyrå",
    "docs.back": "← Tilbake til forsiden",
    "docs.h1": "Dokumentoversettelse",
    "docs.p1": "Littera oversettelsesbyrå tilbyr oversettelse av dokumenter fra fremmedspråk. Nettstedet viser priser for oversettelse til de viktigste europeiske språkene. For andre språk og særskilte krav til omfang, frister og formatering fastsettes prisen individuelt.",
    "docs.howToTitle": "Slik bestiller du",
    "docs.howToText": "Send et bilde eller en skanning av dokumentet for en foreløpig vurdering. Et bilde er tilstrekkelig for et innledende prisoverslag. Oppgi også målspråket og om notarialbekreftelse eller annen form for legalisering er nødvendig.",
    "docs.priceTitle": "Pris",
    "docs.priceText": "Nettstedet oppgir en veiledende pris på 700 RUB per standardside (1 800 tegn inkludert mellomrom) til de viktigste europeiske språkene. Endelig pris avhenger av språk, dokument, omfang og tilleggskrav. Bekreft prisen før arbeidet starter.",
    "docs.contactTitle": "Avklar krav og pris",
    "docs.contactText": "Kontakt oss, legg ved et bilde av dokumentet og oppgi målspråket. Avtal endelig pris, leveringstid og leveringsformat før arbeidet starter.",
    "docs.btnMax": "Skriv til oss på MAX",
    "docs.btnEmail": "Send oss en e-post",
    "docs.muted": "Informasjonen og prisene bygger på opplysningene på nettstedets hovedside da denne siden ble utarbeidet. Bekreft gjeldende vilkår før bestilling.",
    "docs.otherServicesTitle": "Flere oversettelsestjenester",
    "docs.linkDocs": "Dokumentoversettelse",
    "docs.linkPassport": "Passoversettelse",
    "docs.linkCertificates": "Oversettelse av attester og folkeregisterdokumenter",
    "docs.linkNotary": "Notarialbekreftelse av oversettelse",
    "docs.linkTranscription": "Transkribering av lyd og video",
    "docs.otherServicesText": "Vilkår, omfang og veiledende priser for tjenestene står på de respektive tjenestesidene.",
    "docs.linkRequisites": "Firmainformasjon",
    "docs.linkReviews": "Kundeomtaler"
  });

  Object.assign(TRANSLATIONS.no, {
    "passport.title": "Passoversettelse — Littera oversettelsesbyrå",
    "passport.back": "← Tilbake til forsiden",
    "passport.h1": "Passoversettelse",
    "passport.p1": "Littera oversettelsesbyrå oversetter passiden med fotografi og personopplysninger til de viktigste europeiske språkene. Før vi godtar en bestilling, bekrefter vi målspråk, mottakerens krav, leveringstid og dokumentformat.",
    "passport.howToTitle": "Slik bestiller du",
    "passport.howToText": "Send et tydelig bilde eller en skanning av passiden med fotografi og personopplysninger for en foreløpig vurdering. Kontroller at alle felt, fotografiet, numre, merknader og stempler er godt leselige. Oppgi målspråket og landet eller organet der oversettelsen skal leveres.",
    "passport.priceTitle": "Pris",
    "passport.priceText": "Nettstedet oppgir en veiledende pris på 700 RUB for passoversettelse. Endelig pris avhenger av språk, formateringskrav og eventuelle tilleggstjenester. Bekreft pris og leveringstid etter at dokumentet er gjennomgått.",
    "passport.contactTitle": "Avklar krav og pris",
    "passport.contactText": "Kontakt oss, legg ved et bilde av passiden og oppgi målspråk, innleveringsland og ønsket frist. Avtal endelig pris, leveringstid og leveringsformat før arbeidet starter.",
    "passport.btnMax": "Skriv til oss på MAX",
    "passport.btnEmail": "Send oss en e-post",
    "passport.muted": "Før innsending må du kontrollere at fotografiet, personopplysningene, numrene og merknadene er leselige. Bekreft kravene til oversettelse og sertifisering hos mottakeren.",
    "passport.otherServicesTitle": "Flere oversettelsestjenester",
    "passport.linkDocs": "Dokumentoversettelse",
    "passport.linkPassport": "Passoversettelse",
    "passport.linkCertificates": "Oversettelse av attester og folkeregisterdokumenter",
    "passport.linkNotary": "Notarialbekreftelse av oversettelse",
    "passport.linkTranscription": "Transkribering av lyd og video",
    "passport.otherServicesText": "Vilkår, omfang og veiledende priser for tjenestene står på de respektive tjenestesidene.",
    "passport.linkRequisites": "Firmainformasjon",
    "passport.linkReviews": "Kundeomtaler"
  });

  Object.assign(TRANSLATIONS.no, {
    "cert.title": "Oversettelse av attester og folkeregisterdokumenter — Littera oversettelsesbyrå",
    "cert.back": "← Tilbake til forsiden",
    "cert.h1": "Oversettelse av attester og folkeregisterdokumenter",
    "cert.p1": "Littera oversettelsesbyrå oversetter fødsels-, vigsels-, skilsmisse- og dødsattester samt dokumenter om navneendring. Målspråk, leveringstid, pris og formateringskrav avtales individuelt.",
    "cert.howToTitle": "Slik bestiller du",
    "cert.howToText": "Send et tydelig bilde eller en skanning av hele attesten, inkludert baksiden og alle stempler og merknader. Oppgi målspråket, landet og organet der dokumentet skal leveres, samt om notarialbekreftelse eller apostille er nødvendig.",
    "cert.priceTitle": "Pris",
    "cert.priceText": "Prisen avhenger av språk, tekstmengde, hvor raskt det haster og kravene til mottakeren. Notarialbekreftelse og andre tilleggstjenester beregnes separat. Vi bekrefter endelig pris og leveringstid etter å ha gjennomgått dokumentet.",
    "cert.contactTitle": "Avklar krav og pris",
    "cert.contactText": "Kontakt oss, legg ved et bilde av attesten og oppgi målspråk, innleveringsland og ønsket frist. Avtal endelig pris, leveringstid og leveringsformat før arbeidet starter.",
    "cert.btnMax": "Skriv til oss på MAX",
    "cert.btnEmail": "Send oss en e-post",
    "cert.muted": "Kontroller før bestilling mottakerens krav til format, sertifisering, apostille og at dokumentet er komplett.",
    "cert.otherServicesTitle": "Flere oversettelsestjenester",
    "cert.linkDocs": "Dokumentoversettelse",
    "cert.linkPassport": "Passoversettelse",
    "cert.linkCertificates": "Oversettelse av attester og folkeregisterdokumenter",
    "cert.linkNotary": "Notarialbekreftelse av oversettelse",
    "cert.linkTranscription": "Transkribering av lyd og video",
    "cert.otherServicesText": "Vilkår, omfang og veiledende priser for tjenestene står på de respektive tjenestesidene.",
    "cert.linkRequisites": "Firmainformasjon",
    "cert.linkReviews": "Kundeomtaler"
  });

  Object.assign(TRANSLATIONS.no, {
    "notary.title": "Notarialbekreftelse av oversettelse — Littera oversettelsesbyrå",
    "notary.back": "← Tilbake til forsiden",
    "notary.h1": "Notarialbekreftelse av oversettelse",
    "notary.p1": "Littera oversettelsesbyrå tilbyr notarialbekreftelse av oversettelser. Om bekreftelse er nødvendig og hvilken form som kreves, avhenger av kravene fra organet som mottar dokumentet og landet der det skal brukes.",
    "notary.howToTitle": "Slik bestiller du",
    "notary.howToText": "Fortell oss før bestilling hvor dokumentet skal leveres, og hvilke krav til bekreftelse dere har fått oppgitt. Notarialbekreftelse er ikke nødvendig i alle tilfeller; kontroller derfor kravene på forhånd for å velge riktig tjeneste.",
    "notary.priceTitle": "Pris",
    "notary.priceText": "Nettstedet oppgir veiledende priser for notarialbekreftelse av oversettelse: 1 000 RUB i Irkutsk og 1 300 RUB i Moskva. Bekreftelsespåtegningen og oversettelsesbyråets stempel på målspråket er oppført som gratis. Bekreft gjeldende pris før betaling.",
    "notary.contactTitle": "Avklar krav og pris",
    "notary.contactText": "Kontakt oss, legg ved et bilde av dokumentet og oppgi målspråket. Avtal endelig pris, leveringstid og leveringsformat før arbeidet starter.",
    "notary.btnMax": "Skriv til oss på MAX",
    "notary.btnEmail": "Send oss en e-post",
    "notary.muted": "Informasjonen og prisene bygger på opplysningene på nettstedets hovedside da denne siden ble utarbeidet. Bekreft gjeldende vilkår før bestilling.",
    "notary.otherServicesTitle": "Flere oversettelsestjenester",
    "notary.linkDocs": "Dokumentoversettelse",
    "notary.linkPassport": "Passoversettelse",
    "notary.linkCertificates": "Oversettelse av attester og folkeregisterdokumenter",
    "notary.linkNotary": "Notarialbekreftelse av oversettelse",
    "notary.linkTranscription": "Transkribering av lyd og video",
    "notary.otherServicesText": "Vilkår, omfang og veiledende priser for tjenestene står på de respektive tjenestesidene.",
    "notary.linkRequisites": "Firmainformasjon",
    "notary.linkReviews": "Kundeomtaler"
  });

  Object.assign(TRANSLATIONS.fi, {
    "docs.title": "Asiakirjojen käännös — Littera-käännöstoimisto",
    "docs.back": "← Takaisin etusivulle",
    "docs.h1": "Asiakirjojen käännös",
    "docs.p1": "Littera-käännöstoimisto tarjoaa asiakirjojen käännöspalveluja vieraista kielistä. Verkkosivustolla ilmoitetaan hinnat tärkeimmille eurooppalaisille kielille; muiden kielten sekä asiakirjan laajuuden, määräajan ja muotoiluvaatimusten osalta hinta sovitaan erikseen.",
    "docs.howToTitle": "Näin tilaat",
    "docs.howToText": "Lähetä asiakirjasta valokuva tai skannaus alustavaa arviota varten. Alustavaan arvioon riittää valokuva. Ilmoita myös kohdekieli ja se, tarvitaanko notaarin vahvistus tai jokin muu laillistus.",
    "docs.priceTitle": "Hinta",
    "docs.priceText": "Verkkosivustolla ilmoitettu suuntaa-antava hinta tärkeimmille eurooppalaisille kielille on 700 RUB tavalliselta käännössivulta (1 800 merkkiä välilyönteineen). Lopullinen hinta riippuu kielestä, asiakirjasta, laajuudesta ja lisävaatimuksista. Vahvista hinta ennen työn aloittamista.",
    "docs.contactTitle": "Varmista vaatimukset ja hinta",
    "docs.contactText": "Ota meihin yhteyttä, liitä mukaan kuva asiakirjasta ja ilmoita kohdekieli. Sovi lopullisesta hinnasta, toimitusajasta ja toimitusmuodosta ennen työn aloittamista.",
    "docs.btnMax": "Lähetä meille viesti MAXissa",
    "docs.btnEmail": "Lähetä meille sähköpostia",
    "docs.muted": "Tämän sivun tiedot ja hinnat perustuvat verkkosivuston etusivulla sivun laatimishetkellä olleisiin tietoihin. Vahvista voimassa olevat ehdot ennen tilaamista.",
    "docs.otherServicesTitle": "Muut käännöspalvelut",
    "docs.linkDocs": "Asiakirjojen käännös",
    "docs.linkPassport": "Passin käännös",
    "docs.linkCertificates": "Todistusten ja väestörekisteriasiakirjojen käännös",
    "docs.linkNotary": "Käännöksen notaarin vahvistaminen",
    "docs.linkTranscription": "Äänen ja videon litterointi",
    "docs.otherServicesText": "Palvelujen ehdot, sisältö ja suuntaa-antavat hinnat esitetään palvelukohtaisilla sivuilla.",
    "docs.linkRequisites": "Yrityksen tiedot",
    "docs.linkReviews": "Asiakasarviot"
  });

  Object.assign(TRANSLATIONS.fi, {
    "passport.title": "Passin käännös — Littera-käännöstoimisto",
    "passport.back": "← Takaisin etusivulle",
    "passport.h1": "Passin käännös",
    "passport.p1": "Littera-käännöstoimisto kääntää passin valokuvan ja henkilötiedot sisältävän sivun tärkeimmille eurooppalaisille kielille. Ennen tilauksen hyväksymistä varmistamme kohdekielen, vastaanottavan viranomaisen vaatimukset, toimitusajan ja asiakirjan muodon.",
    "passport.howToTitle": "Näin tilaat",
    "passport.howToText": "Lähetä alustavaa arviota varten selkeä valokuva tai skannaus passin sivusta, jossa ovat valokuva ja henkilötiedot. Varmista, että kaikki kentät, valokuva, numerot, merkinnät ja leimat näkyvät selvästi. Ilmoita kohdekieli sekä maa tai viranomainen, jolle käännös toimitetaan.",
    "passport.priceTitle": "Hinta",
    "passport.priceText": "Verkkosivustolla passin käännöksen suuntaa-antavaksi hinnaksi ilmoitetaan 700 RUB. Lopullinen hinta riippuu kielestä, muotoiluvaatimuksista ja lisäpalveluista. Vahvista hinta ja toimitusaika asiakirjan tarkistamisen jälkeen.",
    "passport.contactTitle": "Varmista vaatimukset ja hinta",
    "passport.contactText": "Ota meihin yhteyttä, liitä mukaan kuva passin sivusta ja ilmoita kohdekieli, toimitusmaa ja toivottu määräaika. Sovi lopullisesta hinnasta, toimitusajasta ja toimitusmuodosta ennen työn aloittamista.",
    "passport.btnMax": "Lähetä meille viesti MAXissa",
    "passport.btnEmail": "Lähetä meille sähköpostia",
    "passport.muted": "Varmista ennen lähettämistä, että valokuva, henkilötiedot, numerot ja merkinnät ovat luettavissa. Tarkista käännös- ja vahvistusvaatimukset vastaanottavalta viranomaiselta.",
    "passport.otherServicesTitle": "Muut käännöspalvelut",
    "passport.linkDocs": "Asiakirjojen käännös",
    "passport.linkPassport": "Passin käännös",
    "passport.linkCertificates": "Todistusten ja väestörekisteriasiakirjojen käännös",
    "passport.linkNotary": "Käännöksen notaarin vahvistaminen",
    "passport.linkTranscription": "Äänen ja videon litterointi",
    "passport.otherServicesText": "Palvelujen ehdot, sisältö ja suuntaa-antavat hinnat esitetään palvelukohtaisilla sivuilla.",
    "passport.linkRequisites": "Yrityksen tiedot",
    "passport.linkReviews": "Asiakasarviot"
  });

  Object.assign(TRANSLATIONS.fi, {
    "cert.title": "Todistusten ja väestörekisteriasiakirjojen käännös — Littera-käännöstoimisto",
    "cert.back": "← Takaisin etusivulle",
    "cert.h1": "Todistusten ja väestörekisteriasiakirjojen käännös",
    "cert.p1": "Littera-käännöstoimisto kääntää syntymä-, avioliitto-, avioero- ja kuolintodistuksia sekä nimenmuutosta koskevia asiakirjoja. Kohdekieli, toimitusaika, hinta ja muotoiluvaatimukset sovitaan tapauskohtaisesti.",
    "cert.howToTitle": "Näin tilaat",
    "cert.howToText": "Lähetä selkeä valokuva tai skannaus koko todistuksesta, myös kääntöpuolesta sekä kaikista leimoista ja merkinnöistä. Ilmoita kohdekieli, maa ja viranomainen, jolle asiakirja toimitetaan, sekä tarvitaanko notaarin vahvistus tai apostille.",
    "cert.priceTitle": "Hinta",
    "cert.priceText": "Hinta riippuu kielestä, tekstin määrästä, kiireellisyydestä ja vastaanottavan viranomaisen vaatimuksista. Notaarin vahvistus ja muut lisäpalvelut hinnoitellaan erikseen. Vahvistamme lopullisen hinnan ja toimitusajan asiakirjan tarkistamisen jälkeen.",
    "cert.contactTitle": "Varmista vaatimukset ja hinta",
    "cert.contactText": "Ota meihin yhteyttä, liitä mukaan kuva todistuksesta ja ilmoita kohdekieli, toimitusmaa ja toivottu määräaika. Sovi lopullisesta hinnasta, toimitusajasta ja toimitusmuodosta ennen työn aloittamista.",
    "cert.btnMax": "Lähetä meille viesti MAXissa",
    "cert.btnEmail": "Lähetä meille sähköpostia",
    "cert.muted": "Tarkista ennen tilaamista vastaanottavan viranomaisen vaatimukset muodosta, vahvistamisesta, apostillesta ja asiakirjan täydellisyydestä.",
    "cert.otherServicesTitle": "Muut käännöspalvelut",
    "cert.linkDocs": "Asiakirjojen käännös",
    "cert.linkPassport": "Passin käännös",
    "cert.linkCertificates": "Todistusten ja väestörekisteriasiakirjojen käännös",
    "cert.linkNotary": "Käännöksen notaarin vahvistaminen",
    "cert.linkTranscription": "Äänen ja videon litterointi",
    "cert.otherServicesText": "Palvelujen ehdot, sisältö ja suuntaa-antavat hinnat esitetään palvelukohtaisilla sivuilla.",
    "cert.linkRequisites": "Yrityksen tiedot",
    "cert.linkReviews": "Asiakasarviot"
  });

  Object.assign(TRANSLATIONS.fi, {
    "notary.title": "Käännöksen notaarin vahvistaminen — Littera-käännöstoimisto",
    "notary.back": "← Takaisin etusivulle",
    "notary.h1": "Käännöksen notaarin vahvistaminen",
    "notary.p1": "Littera-käännöstoimisto tarjoaa käännösten notaarin vahvistamispalvelua. Vahvistuksen tarve ja vaadittu muoto riippuvat asiakirjan vastaanottavan viranomaisen sekä käyttömaan vaatimuksista.",
    "notary.howToTitle": "Näin tilaat",
    "notary.howToText": "Kerro ennen tilaamista, mihin asiakirja toimitetaan ja mitä vahvistusvaatimuksia teille on ilmoitettu. Notaarin vahvistusta ei tarvita kaikissa tapauksissa, joten tarkista vaatimukset etukäteen sopivan palvelun valitsemiseksi.",
    "notary.priceTitle": "Hinta",
    "notary.priceText": "Verkkosivustolla ilmoitetut käännöksen notaarin vahvistamisen suuntaa-antavat hinnat ovat 1 000 RUB Irkutskissa ja 1 300 RUB Moskovassa. Kohdekielinen vahvistusmerkintä ja käännöstoimiston leima on ilmoitettu maksuttomiksi. Vahvista voimassa oleva hinta ennen maksua.",
    "notary.contactTitle": "Varmista vaatimukset ja hinta",
    "notary.contactText": "Ota meihin yhteyttä, liitä mukaan kuva asiakirjasta ja ilmoita kohdekieli. Sovi lopullisesta hinnasta, toimitusajasta ja toimitusmuodosta ennen työn aloittamista.",
    "notary.btnMax": "Lähetä meille viesti MAXissa",
    "notary.btnEmail": "Lähetä meille sähköpostia",
    "notary.muted": "Tämän sivun tiedot ja hinnat perustuvat verkkosivuston etusivulla sivun laatimishetkellä olleisiin tietoihin. Vahvista voimassa olevat ehdot ennen tilaamista.",
    "notary.otherServicesTitle": "Muut käännöspalvelut",
    "notary.linkDocs": "Asiakirjojen käännös",
    "notary.linkPassport": "Passin käännös",
    "notary.linkCertificates": "Todistusten ja väestörekisteriasiakirjojen käännös",
    "notary.linkNotary": "Käännöksen notaarin vahvistaminen",
    "notary.linkTranscription": "Äänen ja videon litterointi",
    "notary.otherServicesText": "Palvelujen ehdot, sisältö ja suuntaa-antavat hinnat esitetään palvelukohtaisilla sivuilla.",
    "notary.linkRequisites": "Yrityksen tiedot",
    "notary.linkReviews": "Asiakasarviot"
  });

  Object.assign(TRANSLATIONS.hr, {
    "docs.title": "Prijevod dokumenata — Prevoditeljski ured Littera",
    "docs.back": "← Povratak na početnu stranicu",
    "docs.h1": "Prijevod dokumenata",
    "docs.p1": "Prevoditeljski ured Littera pruža usluge prijevoda dokumenata sa stranih jezika. Na web-stranici navedene su cijene prijevoda na glavne europske jezike; za druge jezike te posebne zahtjeve u pogledu opsega, rokova i oblikovanja cijena se određuje pojedinačno.",
    "docs.howToTitle": "Kako naručiti",
    "docs.howToText": "Za početnu procjenu pošaljite fotografiju ili skeniranu kopiju dokumenta. Za preliminarnu procjenu dovoljna je fotografija. Navedite i ciljni jezik te je li potrebna ovjera kod javnog bilježnika ili neki drugi oblik legalizacije.",
    "docs.priceTitle": "Cijena",
    "docs.priceText": "Na web-stranici navedena je okvirna cijena od 700 RUB za standardnu prevoditeljsku karticu (1.800 znakova s razmacima) na glavne europske jezike. Konačna cijena ovisi o jeziku, dokumentu, opsegu i dodatnim zahtjevima. Potvrdite cijenu prije početka rada.",
    "docs.contactTitle": "Provjerite zahtjeve i cijenu",
    "docs.contactText": "Kontaktirajte nas, priložite sliku dokumenta i navedite ciljni jezik. Prije početka rada dogovorite konačnu cijenu, rok izrade i format isporuke.",
    "docs.btnMax": "Pošaljite nam poruku putem MAX-a",
    "docs.btnEmail": "Pošaljite nam e-poštu",
    "docs.muted": "Informacije i cijene temelje se na podacima s početne stranice web-mjesta u trenutku izrade ove stranice. Prije narudžbe provjerite aktualne uvjete.",
    "docs.otherServicesTitle": "Ostale prevoditeljske usluge",
    "docs.linkDocs": "Prijevod dokumenata",
    "docs.linkPassport": "Prijevod putovnice",
    "docs.linkCertificates": "Prijevod potvrda i matičnih isprava",
    "docs.linkNotary": "Ovjera prijevoda kod javnog bilježnika",
    "docs.linkTranscription": "Transkripcija zvuka i videa",
    "docs.otherServicesText": "Uvjeti, opseg usluga i okvirne cijene navedeni su na odgovarajućim stranicama usluga.",
    "docs.linkRequisites": "Podaci o tvrtki",
    "docs.linkReviews": "Recenzije klijenata"
  });

  Object.assign(TRANSLATIONS.hr, {
    "passport.title": "Prijevod putovnice — Prevoditeljski ured Littera",
    "passport.back": "← Povratak na početnu stranicu",
    "passport.h1": "Prijevod putovnice",
    "passport.p1": "Prevoditeljski ured Littera prevodi stranicu putovnice s fotografijom i osobnim podacima na glavne europske jezike. Prije prihvaćanja narudžbe potvrđujemo ciljni jezik, zahtjeve ustanove koja prima dokument, rok izrade i format dokumenta.",
    "passport.howToTitle": "Kako naručiti",
    "passport.howToText": "Za početnu procjenu pošaljite jasnu fotografiju ili skeniranu kopiju stranice putovnice s fotografijom i osobnim podacima. Provjerite jesu li sva polja, fotografija, brojevi, napomene i pečati potpuno čitljivi. Navedite ciljni jezik te državu ili ustanovu kojoj će se prijevod predati.",
    "passport.priceTitle": "Cijena",
    "passport.priceText": "Na web-stranici navedena je okvirna cijena od 700 RUB za prijevod putovnice. Konačna cijena ovisi o jeziku, zahtjevima oblikovanja i dodatnim uslugama. Nakon pregleda dokumenta potvrdite cijenu i rok izrade.",
    "passport.contactTitle": "Provjerite zahtjeve i cijenu",
    "passport.contactText": "Kontaktirajte nas, priložite sliku stranice putovnice i navedite ciljni jezik, državu predaje i željeni rok. Prije početka rada dogovorite konačnu cijenu, rok izrade i format isporuke.",
    "passport.btnMax": "Pošaljite nam poruku putem MAX-a",
    "passport.btnEmail": "Pošaljite nam e-poštu",
    "passport.muted": "Prije slanja provjerite jesu li fotografija, osobni podaci, brojevi i napomene čitljivi. Zahtjeve za prijevod i ovjeru potvrdite kod ustanove koja prima dokument.",
    "passport.otherServicesTitle": "Ostale prevoditeljske usluge",
    "passport.linkDocs": "Prijevod dokumenata",
    "passport.linkPassport": "Prijevod putovnice",
    "passport.linkCertificates": "Prijevod potvrda i matičnih isprava",
    "passport.linkNotary": "Ovjera prijevoda kod javnog bilježnika",
    "passport.linkTranscription": "Transkripcija zvuka i videa",
    "passport.otherServicesText": "Uvjeti, opseg usluga i okvirne cijene navedeni su na odgovarajućim stranicama usluga.",
    "passport.linkRequisites": "Podaci o tvrtki",
    "passport.linkReviews": "Recenzije klijenata"
  });

  Object.assign(TRANSLATIONS.hr, {
    "cert.title": "Prijevod potvrda i matičnih isprava — Prevoditeljski ured Littera",
    "cert.back": "← Povratak na početnu stranicu",
    "cert.h1": "Prijevod potvrda i matičnih isprava",
    "cert.p1": "Prevoditeljski ured Littera prevodi rodne, vjenčane, razvodne i smrtne listove te dokumente o promjeni imena. Ciljni jezik, rok, cijena i zahtjevi oblikovanja dogovaraju se pojedinačno.",
    "cert.howToTitle": "Kako naručiti",
    "cert.howToText": "Pošaljite jasnu fotografiju ili skeniranu kopiju cijele potvrde, uključujući poleđinu i sve pečate i napomene. Navedite ciljni jezik, državu i ustanovu kojoj će dokument biti predan te je li potrebna ovjera kod javnog bilježnika ili apostille.",
    "cert.priceTitle": "Cijena",
    "cert.priceText": "Cijena ovisi o jeziku, opsegu teksta, hitnosti i zahtjevima ustanove koja prima dokument. Ovjera kod javnog bilježnika i druge dodatne usluge obračunavaju se zasebno. Konačnu cijenu i rok potvrdit ćemo nakon pregleda dokumenta.",
    "cert.contactTitle": "Provjerite zahtjeve i cijenu",
    "cert.contactText": "Kontaktirajte nas, priložite sliku potvrde i navedite ciljni jezik, državu predaje i željeni rok. Prije početka rada dogovorite konačnu cijenu, rok izrade i format isporuke.",
    "cert.btnMax": "Pošaljite nam poruku putem MAX-a",
    "cert.btnEmail": "Pošaljite nam e-poštu",
    "cert.muted": "Prije narudžbe provjerite kod ustanove koja prima dokument zahtjeve u pogledu formata, ovjere, apostillea i potpunosti dokumenta.",
    "cert.otherServicesTitle": "Ostale prevoditeljske usluge",
    "cert.linkDocs": "Prijevod dokumenata",
    "cert.linkPassport": "Prijevod putovnice",
    "cert.linkCertificates": "Prijevod potvrda i matičnih isprava",
    "cert.linkNotary": "Ovjera prijevoda kod javnog bilježnika",
    "cert.linkTranscription": "Transkripcija zvuka i videa",
    "cert.otherServicesText": "Uvjeti, opseg usluga i okvirne cijene navedeni su na odgovarajućim stranicama usluga.",
    "cert.linkRequisites": "Podaci o tvrtki",
    "cert.linkReviews": "Recenzije klijenata"
  });

  Object.assign(TRANSLATIONS.hr, {
    "notary.title": "Ovjera prijevoda kod javnog bilježnika — Prevoditeljski ured Littera",
    "notary.back": "← Povratak na početnu stranicu",
    "notary.h1": "Ovjera prijevoda kod javnog bilježnika",
    "notary.p1": "Prevoditeljski ured Littera pruža usluge ovjere prijevoda kod javnog bilježnika. Potreba za ovjerom i njezin oblik ovise o zahtjevima ustanove koja prima dokument i države u kojoj će se dokument koristiti.",
    "notary.howToTitle": "Kako naručiti",
    "notary.howToText": "Prije narudžbe recite nam gdje će dokument biti predan i koje su vam zahtjeve za ovjeru priopćili. Ovjera kod javnog bilježnika nije potrebna u svakom slučaju, stoga unaprijed provjerite zahtjeve kako biste odabrali odgovarajuću uslugu.",
    "notary.priceTitle": "Cijena",
    "notary.priceText": "Na web-stranici navedene su okvirne cijene ovjere prijevoda: 1.000 RUB u Irkutsku i 1.300 RUB u Moskvi. Ovjerna klauzula i pečat prevoditeljskog ureda na ciljnom jeziku navedeni su kao besplatni. Prije plaćanja potvrdite važeću cijenu.",
    "notary.contactTitle": "Provjerite zahtjeve i cijenu",
    "notary.contactText": "Kontaktirajte nas, priložite sliku dokumenta i navedite ciljni jezik. Prije početka rada dogovorite konačnu cijenu, rok izrade i format isporuke.",
    "notary.btnMax": "Pošaljite nam poruku putem MAX-a",
    "notary.btnEmail": "Pošaljite nam e-poštu",
    "notary.muted": "Informacije i cijene temelje se na podacima s početne stranice web-mjesta u trenutku izrade ove stranice. Prije narudžbe provjerite aktualne uvjete.",
    "notary.otherServicesTitle": "Ostale prevoditeljske usluge",
    "notary.linkDocs": "Prijevod dokumenata",
    "notary.linkPassport": "Prijevod putovnice",
    "notary.linkCertificates": "Prijevod potvrda i matičnih isprava",
    "notary.linkNotary": "Ovjera prijevoda kod javnog bilježnika",
    "notary.linkTranscription": "Transkripcija zvuka i videa",
    "notary.otherServicesText": "Uvjeti, opseg usluga i okvirne cijene navedeni su na odgovarajućim stranicama usluga.",
    "notary.linkRequisites": "Podaci o tvrtki",
    "notary.linkReviews": "Recenzije klijenata"
  });

  /* Romanian translations for all four service subpages (88 keys). */
  Object.assign(TRANSLATIONS.ro, {
    "lang.label": "Limbă",
    "docs.title": "Traducerea documentelor — Biroul de traduceri Littera",
    "docs.back": "← Înapoi la pagina principală",
    "docs.h1": "Traducerea documentelor",
    "docs.p1": "Biroul de traduceri Littera traduce documente din diverse limbi. Oferim traduceri în principalele limbi europene. Pentru alte limbi sau pentru cerințe speciale privind volumul, termenul ori formatarea, stabilim prețul individual.",
    "docs.howToTitle": "Cum comandați o traducere",
    "docs.howToText": "Pentru o evaluare preliminară, trimiteți-ne o fotografie sau o scanare a documentului. Pentru o estimare orientativă este suficientă o fotografie. Indicați și limba-țintă și precizați dacă este necesară legalizarea notarială sau o altă formă de legalizare.",
    "docs.priceTitle": "Tarife",
    "docs.priceText": "Pe site este indicat un preț orientativ de 700 RUB pentru o pagină standard de traducere (1.800 de caractere, inclusiv spațiile) în principalele limbi europene. Prețul final depinde de limbă, document, volum și alte cerințe. Confirmați prețul înainte de începerea lucrării.",
    "docs.contactTitle": "Verificați cerințele și prețul",
    "docs.contactText": "Contactați-ne, atașați o imagine a documentului și indicați limba-țintă. Înainte de începerea lucrării, conveniți prețul final, termenul și formatul de predare.",
    "docs.btnMax": "Scrieți-ne pe MAX",
    "docs.btnEmail": "Trimiteți-ne un e-mail",
    "docs.muted": "Informațiile și prețurile se bazează pe datele de pe pagina principală la momentul pregătirii acestei pagini. Verificați condițiile actuale înainte de a plasa comanda.",
    "docs.otherServicesTitle": "Alte servicii de traducere",
    "docs.linkDocs": "Traducerea documentelor",
    "docs.linkPassport": "Traducerea pașaportului",
    "docs.linkCertificates": "Traducerea certificatelor și actelor de stare civilă",
    "docs.linkNotary": "Legalizarea notarială a traducerii",
    "docs.linkTranscription": "Transcriere audio și video",
    "docs.otherServicesText": "Condițiile, volumul serviciilor și prețurile orientative sunt prezentate pe paginile dedicate.",
    "docs.linkRequisites": "Datele de identificare ale companiei",
    "docs.linkReviews": "Recenziile clienților",
    "passport.title": "Traducerea pașaportului — Biroul de traduceri Littera",
    "passport.back": "← Înapoi la pagina principală",
    "passport.h1": "Traducerea pașaportului",
    "passport.p1": "Biroul de traduceri Littera traduce pagina de identificare a pașaportului, cu fotografie și date personale, în principalele limbi europene. Înainte de comandă, stabilim limba-țintă, cerințele instituției destinatare, termenul și formatul documentului.",
    "passport.howToTitle": "Cum comandați o traducere",
    "passport.howToText": "Pentru o estimare preliminară, trimiteți-ne o fotografie clară sau o scanare a paginii pașaportului care conține fotografia și datele personale. Toate câmpurile, fotografia, numerele, mențiunile și ștampilele trebuie să fie complet vizibile. Indicați limba-țintă și țara sau instituția căreia îi veți prezenta traducerea.",
    "passport.priceTitle": "Tarife",
    "passport.priceText": "Pe pagina principală este indicat un preț orientativ de 700 RUB pentru traducerea pașaportului. Prețul final depinde de limbă, cerințele de formatare și eventualele servicii suplimentare. Vom confirma prețul și termenul după examinarea documentului.",
    "passport.contactTitle": "Verificați cerințele și prețul",
    "passport.contactText": "Contactați-ne, atașați imaginea paginii pașaportului și indicați limba-țintă, țara în care va fi prezentat documentul și termenul dorit. Înainte de începerea lucrării, conveniți prețul final, termenul și formatul de predare.",
    "passport.btnMax": "Scrieți-ne pe MAX",
    "passport.btnEmail": "Trimiteți-ne un e-mail",
    "passport.muted": "Înainte de trimitere, verificați dacă fotografia, datele personale, numerele și mențiunile sunt lizibile. Confirmați la instituția destinatară cerințele privind traducerea și legalizarea.",
    "passport.otherServicesTitle": "Alte servicii de traducere",
    "passport.linkDocs": "Traducerea documentelor",
    "passport.linkPassport": "Traducerea pașaportului",
    "passport.linkCertificates": "Traducerea certificatelor și actelor de stare civilă",
    "passport.linkNotary": "Legalizarea notarială a traducerii",
    "passport.linkTranscription": "Transcriere audio și video",
    "passport.otherServicesText": "Condițiile, volumul serviciilor și prețurile orientative sunt prezentate pe paginile dedicate.",
    "passport.linkRequisites": "Datele de identificare ale companiei",
    "passport.linkReviews": "Recenziile clienților",
    "cert.title": "Traducerea certificatelor și actelor de stare civilă — Biroul Littera",
    "cert.back": "← Înapoi la pagina principală",
    "cert.h1": "Traducerea certificatelor și actelor de stare civilă",
    "cert.p1": "Biroul de traduceri Littera traduce certificate de naștere, căsătorie, divorț și deces, precum și certificate privind schimbarea numelui. Limba-țintă, termenul, prețul și cerințele de formatare se stabilesc individual.",
    "cert.howToTitle": "Cum comandați o traducere",
    "cert.howToText": "Pentru o estimare preliminară, trimiteți-ne o fotografie clară sau o scanare completă a documentului, inclusiv verso-ul și toate mențiunile. Indicați limba-țintă, țara și instituția destinatară, precum și dacă este necesară legalizarea notarială sau apostila.",
    "cert.priceTitle": "Tarife",
    "cert.priceText": "Prețul depinde de limbă, volumul textului, urgență și cerințele instituției destinatare. Legalizarea notarială și celelalte servicii suplimentare se taxează separat. Vom confirma prețul final și termenul după examinarea documentului.",
    "cert.contactTitle": "Verificați cerințele și prețul",
    "cert.contactText": "Contactați-ne, atașați o imagine a documentului și indicați limba-țintă, țara în care va fi prezentat și termenul dorit. Înainte de începerea lucrării, conveniți prețul final, termenul și formatul de predare.",
    "cert.btnMax": "Scrieți-ne pe MAX",
    "cert.btnEmail": "Trimiteți-ne un e-mail",
    "cert.muted": "Înainte de comandă, verificați la instituția destinatară cerințele privind formatul, legalizarea, apostila și caracterul complet al documentului.",
    "cert.otherServicesTitle": "Alte servicii de traducere",
    "cert.linkDocs": "Traducerea documentelor",
    "cert.linkPassport": "Traducerea pașaportului",
    "cert.linkCertificates": "Traducerea certificatelor și actelor de stare civilă",
    "cert.linkNotary": "Legalizarea notarială a traducerii",
    "cert.linkTranscription": "Transcriere audio și video",
    "cert.otherServicesText": "Condițiile, volumul serviciilor și prețurile orientative sunt prezentate pe paginile dedicate.",
    "cert.linkRequisites": "Datele de identificare ale companiei",
    "cert.linkReviews": "Recenziile clienților",
    "notary.title": "Legalizarea notarială a traducerilor — Biroul Littera",
    "notary.back": "← Înapoi la pagina principală",
    "notary.h1": "Legalizarea notarială a traducerilor",
    "notary.p1": "Biroul de traduceri Littera oferă servicii de legalizare notarială a traducerilor. Necesitatea și forma unei astfel de legalizări depind de cerințele instituției destinatare și ale țării în care va fi utilizat documentul.",
    "notary.howToTitle": "Cum comandați serviciul",
    "notary.howToText": "Înainte de comandă, comunicați-ne unde va fi prezentat documentul și ce cerințe de legalizare vi s-au comunicat. Legalizarea notarială nu este întotdeauna necesară. Verificați în prealabil cerințele pentru a alege serviciul potrivit.",
    "notary.priceTitle": "Tarife",
    "notary.priceText": "Pe site sunt indicate următoarele prețuri orientative pentru legalizarea notarială a traducerii: 1.000 RUB în Irkutsk și 1.300 RUB în Moscova. Mențiunea de certificare și ștampila biroului de traduceri în limba-țintă sunt indicate ca fiind gratuite. Verificați prețul actual înainte de plată.",
    "notary.contactTitle": "Verificați cerințele și prețul",
    "notary.contactText": "Contactați-ne, atașați o imagine a documentului și indicați limba-țintă. Înainte de începerea lucrării, conveniți prețul final, termenul și formatul de predare.",
    "notary.btnMax": "Scrieți-ne pe MAX",
    "notary.btnEmail": "Trimiteți-ne un e-mail",
    "notary.muted": "Informațiile și prețurile se bazează pe datele de pe pagina principală la momentul pregătirii acestei pagini. Verificați condițiile actuale înainte de a plasa comanda.",
    "notary.otherServicesTitle": "Alte servicii de traducere",
    "notary.linkDocs": "Traducerea documentelor",
    "notary.linkPassport": "Traducerea pașaportului",
    "notary.linkCertificates": "Traducerea certificatelor și actelor de stare civilă",
    "notary.linkNotary": "Legalizarea notarială a traducerii",
    "notary.linkTranscription": "Transcriere audio și video",
    "notary.otherServicesText": "Condițiile, volumul serviciilor și prețurile orientative sunt prezentate pe paginile dedicate.",
    "notary.linkRequisites": "Datele de identificare ale companiei",
    "notary.linkReviews": "Recenziile clienților"
  });

  /* Hungarian translations for all four service subpages (88 keys). */
  Object.assign(TRANSLATIONS.hu, {
    "lang.label": "Nyelv",
    "docs.title": "Dokumentumfordítás — Littera Fordítóiroda",
    "docs.back": "← Vissza a főoldalra",
    "docs.h1": "Dokumentumok fordítása",
    "docs.p1": "A Littera Fordítóiroda különböző nyelvekről és nyelvekre vállal dokumentumfordítást. A legfontosabb európai nyelveken dolgozunk. Más nyelvek, illetve különleges terjedelmi, határidő- vagy formázási igények esetén az árat egyedileg határozzuk meg.",
    "docs.howToTitle": "Hogyan rendelhet fordítást",
    "docs.howToText": "Az előzetes felméréshez küldje el a dokumentum fényképét vagy szkennelt másolatát. Egy tájékoztató árajánlathoz elegendő egy fénykép. Adja meg a célnyelvet, és jelezze, szükséges-e közjegyzői hitelesítés vagy más legalizálás.",
    "docs.priceTitle": "Árak",
    "docs.priceText": "A weboldalon tájékoztató árként 700 RUB szerepel egy szabványos fordítási oldalért (1800 karakter szóközökkel együtt), a főbb európai nyelveken. A végleges ár a nyelvtől, a dokumentumtól, a terjedelemtől és az egyéb követelményektől függ. A munka megkezdése előtt kérjük, erősítse meg az árat.",
    "docs.contactTitle": "A követelmények és az ár egyeztetése",
    "docs.contactText": "Vegye fel velünk a kapcsolatot, csatolja a dokumentum képét, és adja meg a célnyelvet. A munka megkezdése előtt egyeztessük a végleges árat, a határidőt és az átadás formátumát.",
    "docs.btnMax": "Írjon nekünk a MAX-on",
    "docs.btnEmail": "Küldjön e-mailt",
    "docs.muted": "Az információk és az árak az oldal főoldalán a jelen aloldal elkészítésekor feltüntetett adatokon alapulnak. Megrendelés előtt ellenőrizze az aktuális feltételeket.",
    "docs.otherServicesTitle": "További fordítási szolgáltatások",
    "docs.linkDocs": "Dokumentumok fordítása",
    "docs.linkPassport": "Útlevél fordítása",
    "docs.linkCertificates": "Anyakönyvi kivonatok és igazolások fordítása",
    "docs.linkNotary": "A fordítás közjegyzői hitelesítése",
    "docs.linkTranscription": "Hang- és videóanyagok átírása",
    "docs.otherServicesText": "A feltételekről, a szolgáltatások köréről és a tájékoztató árakról a külön szolgáltatási oldalakon talál információt.",
    "docs.linkRequisites": "A vállalkozás adatai",
    "docs.linkReviews": "Ügyfélvélemények",
    "passport.title": "Útlevélfordítás — Littera Fordítóiroda",
    "passport.back": "← Vissza a főoldalra",
    "passport.h1": "Útlevél fordítása",
    "passport.p1": "A Littera Fordítóiroda az útlevél fényképet és személyes adatokat tartalmazó adatoldalát fordítja a főbb európai nyelvekre. Megrendelés előtt egyeztetjük a célnyelvet, a fogadó intézmény követelményeit, a határidőt és a dokumentum formátumát.",
    "passport.howToTitle": "Hogyan rendelhet fordítást",
    "passport.howToText": "Az előzetes árajánlathoz küldjön jól olvasható fényképet vagy szkennelt másolatot az útlevél fényképet és személyes adatokat tartalmazó oldaláról. Minden mezőnek, a fényképnek, a számoknak, a megjegyzéseknek és a bélyegzőknek teljes egészében láthatónak kell lenniük. Adja meg a célnyelvet, valamint azt az országot vagy intézményt, ahol a fordítást be kívánja nyújtani.",
    "passport.priceTitle": "Árak",
    "passport.priceText": "A főoldalon az útlevél fordításának tájékoztató ára 700 RUB. A végleges ár a nyelvtől, a formázási követelményektől és az esetleges kiegészítő szolgáltatásoktól függ. A dokumentum megvizsgálása után megerősítjük az árat és a határidőt.",
    "passport.contactTitle": "A követelmények és az ár egyeztetése",
    "passport.contactText": "Vegye fel velünk a kapcsolatot, csatolja az útlevél adatoldalának képét, és adja meg a célnyelvet, a benyújtás országát, valamint a kívánt határidőt. A munka megkezdése előtt egyeztessük a végleges árat, a határidőt és az átadás formátumát.",
    "passport.btnMax": "Írjon nekünk a MAX-on",
    "passport.btnEmail": "Küldjön e-mailt",
    "passport.muted": "Küldés előtt ellenőrizze, hogy a fénykép, a személyes adatok, a számok és a megjegyzések jól olvashatók-e. A fogadó intézménynél ellenőrizze a fordításra és a hitelesítésre vonatkozó követelményeket.",
    "passport.otherServicesTitle": "További fordítási szolgáltatások",
    "passport.linkDocs": "Dokumentumok fordítása",
    "passport.linkPassport": "Útlevél fordítása",
    "passport.linkCertificates": "Anyakönyvi kivonatok és igazolások fordítása",
    "passport.linkNotary": "A fordítás közjegyzői hitelesítése",
    "passport.linkTranscription": "Hang- és videóanyagok átírása",
    "passport.otherServicesText": "A feltételekről, a szolgáltatások köréről és a tájékoztató árakról a külön szolgáltatási oldalakon talál információt.",
    "passport.linkRequisites": "A vállalkozás adatai",
    "passport.linkReviews": "Ügyfélvélemények",
    "cert.title": "Anyakönyvi kivonatok és igazolások fordítása — Littera Fordítóiroda",
    "cert.back": "← Vissza a főoldalra",
    "cert.h1": "Anyakönyvi kivonatok és igazolások fordítása",
    "cert.p1": "A Littera Fordítóiroda születési, házassági, válási és halotti anyakönyvi kivonatokat, valamint névváltoztatási igazolásokat fordít. A célnyelvet, a határidőt, az árat és a formázási követelményeket egyedileg egyeztetjük.",
    "cert.howToTitle": "Hogyan rendelhet fordítást",
    "cert.howToText": "Az előzetes árajánlathoz küldje el a dokumentum jól olvasható fényképét vagy teljes szkennelt másolatát, beleértve a hátoldalt és valamennyi bejegyzést. Adja meg a célnyelvet, az országot és a fogadó intézményt, továbbá jelezze, szükséges-e közjegyzői hitelesítés vagy apostille.",
    "cert.priceTitle": "Árak",
    "cert.priceText": "Az ár a nyelvtől, a szöveg terjedelmétől, a sürgősségtől és a fogadó intézmény követelményeitől függ. A közjegyzői hitelesítés és az egyéb kiegészítő szolgáltatások külön díjkötelesek. A dokumentum megvizsgálása után megerősítjük a végleges árat és a határidőt.",
    "cert.contactTitle": "A követelmények és az ár egyeztetése",
    "cert.contactText": "Vegye fel velünk a kapcsolatot, csatolja a dokumentum képét, és adja meg a célnyelvet, a benyújtás országát, valamint a kívánt határidőt. A munka megkezdése előtt egyeztessük a végleges árat, a határidőt és az átadás formátumát.",
    "cert.btnMax": "Írjon nekünk a MAX-on",
    "cert.btnEmail": "Küldjön e-mailt",
    "cert.muted": "Megrendelés előtt a fogadó intézménynél ellenőrizze a formátumra, a hitelesítésre, az apostille-ra és a dokumentum teljességére vonatkozó követelményeket.",
    "cert.otherServicesTitle": "További fordítási szolgáltatások",
    "cert.linkDocs": "Dokumentumok fordítása",
    "cert.linkPassport": "Útlevél fordítása",
    "cert.linkCertificates": "Anyakönyvi kivonatok és igazolások fordítása",
    "cert.linkNotary": "A fordítás közjegyzői hitelesítése",
    "cert.linkTranscription": "Hang- és videóanyagok átírása",
    "cert.otherServicesText": "A feltételekről, a szolgáltatások köréről és a tájékoztató árakról a külön szolgáltatási oldalakon talál információt.",
    "cert.linkRequisites": "A vállalkozás adatai",
    "cert.linkReviews": "Ügyfélvélemények",
    "notary.title": "Fordítások közjegyzői hitelesítése — Littera Fordítóiroda",
    "notary.back": "← Vissza a főoldalra",
    "notary.h1": "Fordítások közjegyzői hitelesítése",
    "notary.p1": "A Littera Fordítóiroda fordítások közjegyzői hitelesítését is vállalja. Az ilyen hitelesítés szükségessége és formája attól függ, hogy a fogadó intézmény és az ország, ahol a dokumentumot felhasználják, milyen követelményeket támaszt.",
    "notary.howToTitle": "A szolgáltatás megrendelése",
    "notary.howToText": "Megrendelés előtt tájékoztasson bennünket arról, hogy hol nyújtja be a dokumentumot, és milyen hitelesítési követelményeket közöltek Önnel. A közjegyzői hitelesítés nem minden esetben szükséges. A megfelelő szolgáltatás kiválasztása érdekében előzetesen ellenőrizze a követelményeket.",
    "notary.priceTitle": "Árak",
    "notary.priceText": "A weboldalon a fordítás közjegyzői hitelesítésének tájékoztató ára Irkutszkban 1000 RUB, Moszkvában 1300 RUB. A célnyelven feltüntetett hitelesítési záradék és a fordítóiroda bélyegzője díjmentesként szerepel. Fizetés előtt ellenőrizze az aktuális árat.",
    "notary.contactTitle": "A követelmények és az ár egyeztetése",
    "notary.contactText": "Vegye fel velünk a kapcsolatot, csatolja a dokumentum képét, és adja meg a célnyelvet. A munka megkezdése előtt egyeztessük a végleges árat, a határidőt és az átadás formátumát.",
    "notary.btnMax": "Írjon nekünk a MAX-on",
    "notary.btnEmail": "Küldjön e-mailt",
    "notary.muted": "Az információk és az árak az oldal főoldalán a jelen aloldal elkészítésekor feltüntetett adatokon alapulnak. Megrendelés előtt ellenőrizze az aktuális feltételeket.",
    "notary.otherServicesTitle": "További fordítási szolgáltatások",
    "notary.linkDocs": "Dokumentumok fordítása",
    "notary.linkPassport": "Útlevél fordítása",
    "notary.linkCertificates": "Anyakönyvi kivonatok és igazolások fordítása",
    "notary.linkNotary": "A fordítás közjegyzői hitelesítése",
    "notary.linkTranscription": "Hang- és videóanyagok átírása",
    "notary.otherServicesText": "A feltételekről, a szolgáltatások köréről és a tájékoztató árakról a külön szolgáltatási oldalakon talál információt.",
    "notary.linkRequisites": "A vállalkozás adatai",
    "notary.linkReviews": "Ügyfélvélemények"
  });


  /* Bulgarian translations for all four service subpages (88 keys). */
  Object.assign(TRANSLATIONS.bg, {
    "lang.label": "Език",
    "docs.title": "Превод на документи — Преводаческа агенция Littera",
    "docs.back": "← Обратно към началната страница",
    "docs.h1": "Превод на документи",
    "docs.p1": "Преводаческа агенция Littera извършва преводи от и на различни езици. Работим с основните европейски езици. Цената за други езици, както и при специални изисквания за обем, срок или оформление, се определя индивидуално.",
    "docs.howToTitle": "Как да поръчате превод",
    "docs.howToText": "За предварителна оценка изпратете снимка или сканирано копие на документа. За ориентировъчна оферта е достатъчна снимка. Посочете езика, на който трябва да бъде преведен документът, и уточнете дали е необходима нотариална заверка или друга легализация.",
    "docs.priceTitle": "Цени",
    "docs.priceText": "На сайта е посочена ориентировъчна цена от 700 RUB за една стандартна преводаческа страница (1800 знака с интервалите) на основните европейски езици. Крайната цена зависи от езика, документа, обема и допълнителните изисквания. Моля, потвърдете цената преди започване на работата.",
    "docs.contactTitle": "Уточнете изискванията и цената",
    "docs.contactText": "Свържете се с нас, приложете изображение на документа и посочете целевия език. Преди започване на работата ще уточним крайната цена, срока и формата на предаване.",
    "docs.btnMax": "Пишете ни в MAX",
    "docs.btnEmail": "Изпратете ни имейл",
    "docs.muted": "Информацията и цените са въз основа на данните, посочени на началната страница към момента на подготовка на тази страница. Проверете актуалните условия преди поръчка.",
    "docs.otherServicesTitle": "Други преводачески услуги",
    "docs.linkDocs": "Превод на документи",
    "docs.linkPassport": "Превод на паспорт",
    "docs.linkCertificates": "Превод на удостоверения и актове за гражданско състояние",
    "docs.linkNotary": "Нотариална заверка на превод",
    "docs.linkTranscription": "Транскрипция на аудио и видео",
    "docs.otherServicesText": "Условията, обхватът на услугите и ориентировъчните цени са представени на отделните страници за услугите.",
    "docs.linkRequisites": "Фирмени данни",
    "docs.linkReviews": "Отзиви на клиенти",
    "passport.title": "Превод на паспорт — Преводаческа агенция Littera",
    "passport.back": "← Обратно към началната страница",
    "passport.h1": "Превод на паспорт",
    "passport.p1": "Преводаческа агенция Littera превежда страницата на паспорта със снимка и лични данни на основните европейски езици. Преди поръчката уточняваме целевия език, изискванията на приемащата институция, срока и формата на документа.",
    "passport.howToTitle": "Как да поръчате превод",
    "passport.howToText": "За предварителна оферта изпратете ясна снимка или сканирано копие на страницата от паспорта със снимката и личните данни. Всички полета, снимката, номерата, бележките и печатите трябва да се виждат изцяло. Посочете целевия език и държавата или институцията, пред която ще представите превода.",
    "passport.priceTitle": "Цени",
    "passport.priceText": "На началната страница ориентировъчната цена за превод на паспорт е 700 RUB. Крайната цена зависи от езика, изискванията за оформление и евентуалните допълнителни услуги. След преглед на документа ще потвърдим цената и срока.",
    "passport.contactTitle": "Уточнете изискванията и цената",
    "passport.contactText": "Свържете се с нас, приложете изображение на страницата с личните данни в паспорта и посочете целевия език, държавата на представяне и желания срок. Преди започване на работата ще уточним крайната цена, срока и формата на предаване.",
    "passport.btnMax": "Пишете ни в MAX",
    "passport.btnEmail": "Изпратете ни имейл",
    "passport.muted": "Преди изпращане проверете дали снимката, личните данни, номерата и бележките се четат ясно. Проверете в приемащата институция изискванията за превод и заверка.",
    "passport.otherServicesTitle": "Други преводачески услуги",
    "passport.linkDocs": "Превод на документи",
    "passport.linkPassport": "Превод на паспорт",
    "passport.linkCertificates": "Превод на удостоверения и актове за гражданско състояние",
    "passport.linkNotary": "Нотариална заверка на превод",
    "passport.linkTranscription": "Транскрипция на аудио и видео",
    "passport.otherServicesText": "Условията, обхватът на услугите и ориентировъчните цени са представени на отделните страници за услугите.",
    "passport.linkRequisites": "Фирмени данни",
    "passport.linkReviews": "Отзиви на клиенти",
    "cert.title": "Превод на удостоверения и актове — Преводаческа агенция Littera",
    "cert.back": "← Обратно към началната страница",
    "cert.h1": "Превод на удостоверения и актове за гражданско състояние",
    "cert.p1": "Преводаческа агенция Littera превежда актове за раждане, брак, развод и смърт, както и удостоверения за промяна на име. Целевият език, срокът, цената и изискванията за оформление се уточняват индивидуално.",
    "cert.howToTitle": "Как да поръчате превод",
    "cert.howToText": "За предварителна оферта изпратете ясна снимка или пълно сканирано копие на документа, включително обратната страна и всички вписвания. Посочете целевия език, държавата и приемащата институция, както и дали е необходима нотариална заверка или апостил.",
    "cert.priceTitle": "Цени",
    "cert.priceText": "Цената зависи от езика, обема на текста, спешността и изискванията на приемащата институция. Нотариалната заверка и другите допълнителни услуги се заплащат отделно. След преглед на документа ще потвърдим крайната цена и срока.",
    "cert.contactTitle": "Уточнете изискванията и цената",
    "cert.contactText": "Свържете се с нас, приложете изображение на документа и посочете целевия език, държавата на представяне и желания срок. Преди започване на работата ще уточним крайната цена, срока и формата на предаване.",
    "cert.btnMax": "Пишете ни в MAX",
    "cert.btnEmail": "Изпратете ни имейл",
    "cert.muted": "Преди поръчка проверете в приемащата институция изискванията за формат, заверка, апостил и пълнота на документа.",
    "cert.otherServicesTitle": "Други преводачески услуги",
    "cert.linkDocs": "Превод на документи",
    "cert.linkPassport": "Превод на паспорт",
    "cert.linkCertificates": "Превод на удостоверения и актове за гражданско състояние",
    "cert.linkNotary": "Нотариална заверка на превод",
    "cert.linkTranscription": "Транскрипция на аудио и видео",
    "cert.otherServicesText": "Условията, обхватът на услугите и ориентировъчните цени са представени на отделните страници за услугите.",
    "cert.linkRequisites": "Фирмени данни",
    "cert.linkReviews": "Отзиви на клиенти",
    "notary.title": "Нотариална заверка на преводи — Преводаческа агенция Littera",
    "notary.back": "← Обратно към началната страница",
    "notary.h1": "Нотариална заверка на преводи",
    "notary.p1": "Преводаческа агенция Littera предлага и нотариална заверка на преводи. Необходимостта и формата на такава заверка зависят от изискванията на приемащата институция и държавата, в която ще бъде използван документът.",
    "notary.howToTitle": "Как да поръчате услугата",
    "notary.howToText": "Преди поръчка ни уведомете къде ще представите документа и какви изисквания за легализация са ви посочени. Нотариалната заверка не е необходима във всички случаи. Проверете предварително изискванията, за да изберете подходящата услуга.",
    "notary.priceTitle": "Цени",
    "notary.priceText": "На сайта са посочени следните ориентировъчни цени за нотариална заверка на превод: 1000 RUB в Иркутск и 1300 RUB в Москва. Удостоверителният надпис и печатът на преводаческата агенция на целевия език са посочени като безплатни. Проверете актуалната цена преди плащане.",
    "notary.contactTitle": "Уточнете изискванията и цената",
    "notary.contactText": "Свържете се с нас, приложете изображение на документа и посочете целевия език. Преди започване на работата ще уточним крайната цена, срока и формата на предаване.",
    "notary.btnMax": "Пишете ни в MAX",
    "notary.btnEmail": "Изпратете ни имейл",
    "notary.muted": "Информацията и цените са въз основа на данните, посочени на началната страница към момента на подготовка на тази страница. Проверете актуалните условия преди поръчка.",
    "notary.otherServicesTitle": "Други преводачески услуги",
    "notary.linkDocs": "Превод на документи",
    "notary.linkPassport": "Превод на паспорт",
    "notary.linkCertificates": "Превод на удостоверения и актове за гражданско състояние",
    "notary.linkNotary": "Нотариална заверка на превод",
    "notary.linkTranscription": "Транскрипция на аудио и видео",
    "notary.otherServicesText": "Условията, обхватът на услугите и ориентировъчните цени са представени на отделните страници за услугите.",
    "notary.linkRequisites": "Фирмени данни",
    "notary.linkReviews": "Отзиви на клиенти"
  });


  /* Greek translations for all four service subpages (88 keys). */
  Object.assign(TRANSLATIONS.el, {
    "lang.label": "Γλώσσα",
    "docs.title": "Μετάφραση εγγράφων — Μεταφραστικό γραφείο Littera",
    "docs.back": "← Επιστροφή στην αρχική σελίδα",
    "docs.h1": "Μετάφραση εγγράφων",
    "docs.p1": "Το μεταφραστικό γραφείο Littera αναλαμβάνει μεταφράσεις εγγράφων από διάφορες γλώσσες. Προσφέρουμε μεταφράσεις στις κυριότερες ευρωπαϊκές γλώσσες. Για άλλες γλώσσες ή για ειδικές απαιτήσεις ως προς τον όγκο, την προθεσμία ή τη μορφοποίηση, η τιμή καθορίζεται εξατομικευμένα.",
    "docs.howToTitle": "Πώς να παραγγείλετε μετάφραση",
    "docs.howToText": "Για μια αρχική εκτίμηση, στείλτε μας φωτογραφία ή σαρωμένο αντίγραφο του εγγράφου. Για μια ενδεικτική προσφορά αρκεί μια φωτογραφία. Αναφέρετε επίσης τη γλώσσα-στόχο και ενημερώστε μας εάν απαιτείται συμβολαιογραφική επικύρωση ή άλλη μορφή νομιμοποίησης.",
    "docs.priceTitle": "Κόστος",
    "docs.priceText": "Στον ιστότοπο αναφέρεται ενδεικτική τιμή 700 RUB ανά τυπική σελίδα μετάφρασης (1.800 χαρακτήρες μαζί με τα κενά) για τις κυριότερες ευρωπαϊκές γλώσσες. Η τελική τιμή εξαρτάται από τη γλώσσα, το έγγραφο, τον όγκο και τις πρόσθετες απαιτήσεις. Επιβεβαιώστε την τιμή πριν από την έναρξη της εργασίας.",
    "docs.contactTitle": "Διευκρινίστε τις απαιτήσεις και το κόστος",
    "docs.contactText": "Επικοινωνήστε μαζί μας, επισυνάψτε εικόνα του εγγράφου και αναφέρετε τη γλώσσα-στόχο. Πριν ξεκινήσει η εργασία, συμφωνήστε την τελική τιμή, τον χρόνο παράδοσης και τη μορφή παράδοσης.",
    "docs.btnMax": "Στείλτε μας μήνυμα στο MAX",
    "docs.btnEmail": "Στείλτε μας email",
    "docs.muted": "Οι πληροφορίες και οι τιμές βασίζονται στα στοιχεία που αναφέρονταν στην αρχική σελίδα κατά την προετοιμασία αυτής της σελίδας. Επιβεβαιώστε τους ισχύοντες όρους πριν από την παραγγελία.",
    "docs.otherServicesTitle": "Άλλες μεταφραστικές υπηρεσίες",
    "docs.linkDocs": "Μετάφραση εγγράφων",
    "docs.linkPassport": "Μετάφραση διαβατηρίου",
    "docs.linkCertificates": "Μετάφραση πιστοποιητικών και ληξιαρχικών πράξεων",
    "docs.linkNotary": "Συμβολαιογραφική επικύρωση μετάφρασης",
    "docs.linkTranscription": "Απομαγνητοφώνηση ήχου και βίντεο",
    "docs.otherServicesText": "Οι όροι, το εύρος των υπηρεσιών και οι ενδεικτικές τιμές παρουσιάζονται στις αντίστοιχες σελίδες υπηρεσιών.",
    "docs.linkRequisites": "Στοιχεία επιχείρησης",
    "docs.linkReviews": "Κριτικές πελατών",

    "passport.title": "Μετάφραση διαβατηρίου — Μεταφραστικό γραφείο Littera",
    "passport.back": "← Επιστροφή στην αρχική σελίδα",
    "passport.h1": "Μετάφραση διαβατηρίου",
    "passport.p1": "Το μεταφραστικό γραφείο Littera μεταφράζει τη σελίδα του διαβατηρίου που περιλαμβάνει τη φωτογραφία και τα προσωπικά στοιχεία στις κυριότερες ευρωπαϊκές γλώσσες. Πριν από την παραγγελία, επιβεβαιώνουμε τη γλώσσα-στόχο, τις απαιτήσεις του φορέα παραλαβής, τον χρόνο παράδοσης και τη μορφή του εγγράφου.",
    "passport.howToTitle": "Πώς να παραγγείλετε μετάφραση",
    "passport.howToText": "Για μια αρχική εκτίμηση, στείλτε καθαρή φωτογραφία ή σαρωμένο αντίγραφο της σελίδας του διαβατηρίου με τη φωτογραφία και τα προσωπικά στοιχεία. Βεβαιωθείτε ότι όλα τα πεδία, η φωτογραφία, οι αριθμοί, οι σημειώσεις και οι σφραγίδες φαίνονται ολόκληρα και καθαρά. Αναφέρετε τη γλώσσα-στόχο και τη χώρα ή τον φορέα στον οποίο θα κατατεθεί η μετάφραση.",
    "passport.priceTitle": "Κόστος",
    "passport.priceText": "Στην αρχική σελίδα αναφέρεται ενδεικτική τιμή 700 RUB για τη μετάφραση διαβατηρίου. Η τελική τιμή εξαρτάται από τη γλώσσα, τις απαιτήσεις μορφοποίησης και τυχόν πρόσθετες υπηρεσίες. Θα επιβεβαιώσουμε την τιμή και τον χρόνο παράδοσης αφού εξετάσουμε το έγγραφο.",
    "passport.contactTitle": "Διευκρινίστε τις απαιτήσεις και το κόστος",
    "passport.contactText": "Επικοινωνήστε μαζί μας, επισυνάψτε εικόνα της σελίδας του διαβατηρίου και αναφέρετε τη γλώσσα-στόχο, τη χώρα υποβολής και την επιθυμητή προθεσμία. Πριν ξεκινήσει η εργασία, συμφωνήστε την τελική τιμή, τον χρόνο παράδοσης και τη μορφή παράδοσης.",
    "passport.btnMax": "Στείλτε μας μήνυμα στο MAX",
    "passport.btnEmail": "Στείλτε μας email",
    "passport.muted": "Πριν από την αποστολή, ελέγξτε ότι η φωτογραφία, τα προσωπικά στοιχεία, οι αριθμοί και οι σημειώσεις είναι ευανάγνωστα. Επιβεβαιώστε με τον φορέα παραλαβής τις απαιτήσεις για τη μετάφραση και την επικύρωσή της.",
    "passport.otherServicesTitle": "Άλλες μεταφραστικές υπηρεσίες",
    "passport.linkDocs": "Μετάφραση εγγράφων",
    "passport.linkPassport": "Μετάφραση διαβατηρίου",
    "passport.linkCertificates": "Μετάφραση πιστοποιητικών και ληξιαρχικών πράξεων",
    "passport.linkNotary": "Συμβολαιογραφική επικύρωση μετάφρασης",
    "passport.linkTranscription": "Απομαγνητοφώνηση ήχου και βίντεο",
    "passport.otherServicesText": "Οι όροι, το εύρος των υπηρεσιών και οι ενδεικτικές τιμές παρουσιάζονται στις αντίστοιχες σελίδες υπηρεσιών.",
    "passport.linkRequisites": "Στοιχεία επιχείρησης",
    "passport.linkReviews": "Κριτικές πελατών",

    "cert.title": "Μετάφραση πιστοποιητικών και ληξιαρχικών πράξεων — Μεταφραστικό γραφείο Littera",
    "cert.back": "← Επιστροφή στην αρχική σελίδα",
    "cert.h1": "Μετάφραση πιστοποιητικών και ληξιαρχικών πράξεων",
    "cert.p1": "Το μεταφραστικό γραφείο Littera μεταφράζει πιστοποιητικά γέννησης, γάμου, διαζυγίου και θανάτου, καθώς και έγγραφα αλλαγής ονόματος. Η γλώσσα-στόχος, ο χρόνος παράδοσης, η τιμή και οι απαιτήσεις μορφοποίησης συμφωνούνται εξατομικευμένα.",
    "cert.howToTitle": "Πώς να παραγγείλετε μετάφραση",
    "cert.howToText": "Για μια αρχική εκτίμηση, στείλτε ευκρινή φωτογραφία ή πλήρες σαρωμένο αντίγραφο του πιστοποιητικού, συμπεριλαμβανομένης της πίσω όψης και όλων των σφραγίδων ή σημειώσεων. Αναφέρετε τη γλώσσα-στόχο, τη χώρα και τον φορέα στον οποίο θα κατατεθεί το έγγραφο, καθώς και εάν απαιτείται συμβολαιογραφική επικύρωση ή Apostille.",
    "cert.priceTitle": "Κόστος",
    "cert.priceText": "Η τιμή εξαρτάται από τη γλώσσα, τον όγκο του κειμένου, τον επείγοντα χαρακτήρα και τις απαιτήσεις του φορέα παραλαβής. Η συμβολαιογραφική επικύρωση και οι άλλες πρόσθετες υπηρεσίες χρεώνονται ξεχωριστά. Θα επιβεβαιώσουμε την τελική τιμή και τον χρόνο παράδοσης αφού εξετάσουμε το έγγραφο.",
    "cert.contactTitle": "Διευκρινίστε τις απαιτήσεις και το κόστος",
    "cert.contactText": "Επικοινωνήστε μαζί μας, επισυνάψτε εικόνα του πιστοποιητικού και αναφέρετε τη γλώσσα-στόχο, τη χώρα υποβολής και την επιθυμητή προθεσμία. Πριν ξεκινήσει η εργασία, συμφωνήστε την τελική τιμή, τον χρόνο παράδοσης και τη μορφή παράδοσης.",
    "cert.btnMax": "Στείλτε μας μήνυμα στο MAX",
    "cert.btnEmail": "Στείλτε μας email",
    "cert.muted": "Πριν από την παραγγελία, ελέγξτε με τον φορέα παραλαβής τις απαιτήσεις σχετικά με τη μορφή, την επικύρωση, την Apostille και την πληρότητα του εγγράφου.",
    "cert.otherServicesTitle": "Άλλες μεταφραστικές υπηρεσίες",
    "cert.linkDocs": "Μετάφραση εγγράφων",
    "cert.linkPassport": "Μετάφραση διαβατηρίου",
    "cert.linkCertificates": "Μετάφραση πιστοποιητικών και ληξιαρχικών πράξεων",
    "cert.linkNotary": "Συμβολαιογραφική επικύρωση μετάφρασης",
    "cert.linkTranscription": "Απομαγνητοφώνηση ήχου και βίντεο",
    "cert.otherServicesText": "Οι όροι, το εύρος των υπηρεσιών και οι ενδεικτικές τιμές παρουσιάζονται στις αντίστοιχες σελίδες υπηρεσιών.",
    "cert.linkRequisites": "Στοιχεία επιχείρησης",
    "cert.linkReviews": "Κριτικές πελατών",

    "notary.title": "Συμβολαιογραφική επικύρωση μεταφράσεων — Μεταφραστικό γραφείο Littera",
    "notary.back": "← Επιστροφή στην αρχική σελίδα",
    "notary.h1": "Συμβολαιογραφική επικύρωση μεταφράσεων",
    "notary.p1": "Το μεταφραστικό γραφείο Littera προσφέρει επίσης συμβολαιογραφική επικύρωση μεταφράσεων. Η ανάγκη και η μορφή αυτής της επικύρωσης εξαρτώνται από τις απαιτήσεις του φορέα που θα παραλάβει το έγγραφο και της χώρας όπου θα χρησιμοποιηθεί.",
    "notary.howToTitle": "Πώς να παραγγείλετε την υπηρεσία",
    "notary.howToText": "Πριν από την παραγγελία, ενημερώστε μας πού θα κατατεθεί το έγγραφο και ποιες απαιτήσεις επικύρωσης σας έχουν γνωστοποιηθεί. Η συμβολαιογραφική επικύρωση δεν απαιτείται σε κάθε περίπτωση. Ελέγξτε εκ των προτέρων τις απαιτήσεις, ώστε να επιλέξετε την κατάλληλη υπηρεσία.",
    "notary.priceTitle": "Κόστος",
    "notary.priceText": "Στον ιστότοπο αναφέρονται οι ακόλουθες ενδεικτικές τιμές για τη συμβολαιογραφική επικύρωση μετάφρασης: 1.000 RUB στο Ιρκούτσκ και 1.300 RUB στη Μόσχα. Η βεβαιωτική πράξη και η σφραγίδα του μεταφραστικού γραφείου στη γλώσσα-στόχο αναφέρονται ως δωρεάν. Επιβεβαιώστε την ισχύουσα τιμή πριν από την πληρωμή.",
    "notary.contactTitle": "Διευκρινίστε τις απαιτήσεις και το κόστος",
    "notary.contactText": "Επικοινωνήστε μαζί μας, επισυνάψτε εικόνα του εγγράφου και αναφέρετε τη γλώσσα-στόχο. Πριν ξεκινήσει η εργασία, συμφωνήστε την τελική τιμή, τον χρόνο παράδοσης και τη μορφή παράδοσης.",
    "notary.btnMax": "Στείλτε μας μήνυμα στο MAX",
    "notary.btnEmail": "Στείλτε μας email",
    "notary.muted": "Οι πληροφορίες και οι τιμές βασίζονται στα στοιχεία που αναφέρονταν στην αρχική σελίδα κατά την προετοιμασία αυτής της σελίδας. Επιβεβαιώστε τους ισχύοντες όρους πριν από την παραγγελία.",
    "notary.otherServicesTitle": "Άλλες μεταφραστικές υπηρεσίες",
    "notary.linkDocs": "Μετάφραση εγγράφων",
    "notary.linkPassport": "Μετάφραση διαβατηρίου",
    "notary.linkCertificates": "Μετάφραση πιστοποιητικών και ληξιαρχικών πράξεων",
    "notary.linkNotary": "Συμβολαιογραφική επικύρωση μετάφρασης",
    "notary.linkTranscription": "Απομαγνητοφώνηση ήχου και βίντεο",
    "notary.otherServicesText": "Οι όροι, το εύρος των υπηρεσιών και οι ενδεικτικές τιμές παρουσιάζονται στις αντίστοιχες σελίδες υπηρεσιών.",
    "notary.linkRequisites": "Στοιχεία επιχείρησης",
    "notary.linkReviews": "Κριτικές πελατών"
  });


  /* Audio-transcription page keys reuse the reviewed translations already present
     in the shared service/navigation dictionaries. */
  var languageLabels = {
    ru:'Язык', en:'Language', de:'Sprache', sk:'Jazyk', cs:'Jazyk', pl:'Język',
    fr:'Langue', es:'Idioma', it:'Lingua', zh:'语言', pt:'Idioma', nl:'Taal',
    ro:'Limbă', hu:'Nyelv', bg:'Език', el:'Γλώσσα', tr:'Dil', ja:'言語',
    ko:'언어', ar:'اللغة', sv:'Språk', da:'Sprog', no:'Språk', fi:'Kieli', hr:'Jezik'
  };
  SUPPORTED_LANGS.forEach(function (lang) {
    var d = TRANSLATIONS[lang];
    d['lang.label'] = languageLabels[lang];
    var phraseDict = (window.LitteraExtraDict || {})[lang === 'zh' ? 'zh-CN' : lang] || {};
    if (lang === 'ru') {
      d['audio.h1']='Расшифровка аудио- и видеоматериалов';
      d['audio.p1']='Бюро переводов «Littera» принимает заказы на расшифровку аудио- и видеозаписей в текст. Подготавливаем читаемые стенограммы по материалам заказчика.';
      d['audio.whatTitle']='Что расшифровываем'; d['audio.what1']='Аудиозаписи и диктофонные записи'; d['audio.what2']='Стенограммы судебных заседаний';
      d['audio.what3']='Интервью, беседы и подкасты'; d['audio.what4']='Другие аудио- и видеоматериалы'; d['audio.conditionsTitle']='Условия заказа';
      d['audio.conditionsText']='Для оценки отправьте аудио- или видеофайл, укажите язык записи, желаемый формат стенограммы и срок. Возможность обработки, стоимость и сроки согласуются после ознакомления с материалом. Если требуется дословная расшифровка, тайм-коды или обозначение говорящих, сообщите об этом заранее.';
      d['audio.howToTitle']='Как оформить заказ'; d['audio.howToText']='Напишите нам и приложите файл или ссылку на материал. До начала работы согласуйте окончательную стоимость, срок и формат выдачи текста.';
      d['audio.muted']='Стоимость зависит от длительности, качества записи, количества говорящих и дополнительных требований.'; d['audio.title']='Расшифровка аудио- и видеоматериалов — Бюро переводов «Литтера»';
    }
    var audioPhrases = {
      'audio.h1':'Расшифровка аудио- и видеоматериалов',
      'audio.p1':'Бюро переводов «Littera» принимает заказы на расшифровку аудио- и видеозаписей в текст. Подготавливаем читаемые стенограммы по материалам заказчика.',
      'audio.whatTitle':'Что расшифровываем',
      'audio.what1':'Аудиозаписи и диктофонные записи',
      'audio.what2':'Стенограммы судебных заседаний',
      'audio.what3':'Интервью, беседы и подкасты',
      'audio.what4':'Другие аудио- и видеоматериалы',
      'audio.conditionsTitle':'Условия заказа',
      'audio.conditionsText':'Для оценки отправьте аудио- или видеофайл, укажите язык записи, желаемый формат стенограммы и срок. Возможность обработки, стоимость и сроки согласуются после ознакомления с материалом. Если требуется дословная расшифровка, тайм-коды или обозначение говорящих, сообщите об этом заранее.',
      'audio.howToTitle':'Как оформить заказ',
      'audio.howToText':'Напишите нам и приложите файл или ссылку на материал. До начала работы согласуйте окончательную стоимость, срок и формат выдачи текста.',
      'audio.muted':'Стоимость зависит от длительности, качества записи, количества говорящих и дополнительных требований.'
    };
    Object.keys(audioPhrases).forEach(function (key) {
      if (phraseDict[audioPhrases[key]]) d[key] = phraseDict[audioPhrases[key]];
    });
    d['audio.title'] = (phraseDict['Расшифровка аудио- и видеоматериалов'] || d['audio.h1'] || 'Audio and video transcription') + ' — Littera';
    d['audio.back'] = '← ' + ({ru:'На главную',en:'Back to home',de:'Zur Startseite',sk:'Späť na úvodnú stránku',cs:'Zpět na hlavní stránku',pl:'Powrót na stronę główną',fr:'Retour à l’accueil',es:'Volver al inicio',it:'Torna alla pagina iniziale',zh:'返回首页',pt:'Voltar à página inicial',nl:'Terug naar de startpagina',ro:'Înapoi la pagina principală',hu:'Vissza a főoldalra',bg:'Към началната страница',el:'Επιστροφή στην αρχική σελίδα',tr:'Ana sayfaya dön',ja:'トップページへ戻る',ko:'메인 페이지로 돌아가기',ar:'العودة إلى الصفحة الرئيسية',sv:'Till startsidan',da:'Til forsiden',no:'Til forsiden',fi:'Takaisin etusivulle',hr:'Povratak na početnu stranicu'}[lang]);
    d['audio.otherServicesTitle'] = phraseDict['Список услуг'] || d['services.title'] || d['services.detail.title'] || 'Services';
    d['audio.linkDocs'] = d['docs.linkDocs'] || d['service.link.docs'] || 'Document translation';
    d['audio.linkPassport'] = d['passport.linkPassport'] || d['service.link.passport'] || 'Passport translation';
    d['audio.linkCertificates'] = d['cert.linkCertificates'] || d['service.link.certificates'] || 'Certificate translation';
    d['audio.linkNotary'] = d['notary.linkNotary'] || d['service.link.notary'] || 'Notarization';
    d['audio.linkRequisites'] = ({ru:'Реквизиты',en:'Company details',de:'Unternehmensangaben',sk:'Údaje o spoločnosti',cs:'Údaje o společnosti',pl:'Dane firmy',fr:'Informations sur l’entreprise',es:'Datos de la empresa',it:'Dati aziendali',zh:'公司信息',pt:'Dados da empresa',nl:'Bedrijfsgegevens',ro:'Datele companiei',hu:'Cégadatok',bg:'Данни за фирмата',el:'Στοιχεία επιχείρησης',tr:'Şirket bilgileri',ja:'会社情報',ko:'회사 정보',ar:'بيانات الشركة',sv:'Företagsuppgifter',da:'Virksomhedsoplysninger',no:'Selskapsopplysninger',fi:'Yrityksen tiedot',hr:'Podaci o tvrtki'}[lang]);
    d['audio.linkReviews'] = phraseDict['Живые отзывы о нас на различных площадках'] || d['nav.reviews'] || 'Reviews';
    d['audio.btnMax'] = d['cta.writeMax'] || 'Contact us on MAX';
    d['audio.btnEmail'] = d['cta.writeEmail'] || 'Email us';
  });

  /* Verified homepage translations: contact, payment and previously English fallback copy. */
  var homepageCompletion = {
    ru:{'pay.title':'Оплата услуг'},"en":{"contacts.text":"We are available every day from 09:00 to 23:00 and also respond outside working hours. Write to us!","contacts.phone":"Phone:","requisites.bankName":"Bank name","pay.title":"Payment for services"},"de":{"contacts.text":"Wir sind täglich von 09:00 bis 23:00 Uhr für Sie da und antworten auch außerhalb der Geschäftszeiten. Schreiben Sie uns!","contacts.phone":"Telefon:","requisites.bankName":"Name der Bank","pay.title":"Bezahlung der Dienstleistungen"},"sk":{"contacts.text":"Sme tu pre vás každý deň od 09:00 do 23:00 a odpovedáme aj mimo pracovného času. Napíšte nám!","contacts.phone":"Telefón:","requisites.bankName":"Názov banky","pay.title":"Platba za služby"},"cs":{"contacts.text":"Jsme tu pro vás každý den od 09:00 do 23:00 a odpovídáme i mimo pracovní dobu. Napište nám!","contacts.phone":"Telefon:","requisites.bankName":"Název banky","pay.title":"Platba za služby"},"pl":{"contacts.text":"Jesteśmy do Państwa dyspozycji codziennie od 09:00 do 23:00 i odpowiadamy także poza godzinami pracy. Napisz do nas!","contacts.phone":"Telefon:","requisites.bankName":"Nazwa banku","pay.title":"Płatność za usługi"},"fr":{"contacts.text":"Nous sommes à votre disposition tous les jours de 09 h 00 à 23 h 00 et répondons également en dehors des heures de travail. Écrivez-nous !","contacts.phone":"Téléphone :","requisites.bankName":"Nom de la banque","pay.title":"Paiement des services"},"es":{"contacts.text":"Estamos a su disposición todos los días de 09:00 a 23:00 y también respondemos fuera del horario laboral. ¡Escríbanos!","contacts.phone":"Teléfono:","requisites.bankName":"Nombre del banco","pay.title":"Pago de los servicios"},"it":{"contacts.text":"Siamo a vostra disposizione ogni giorno dalle 09:00 alle 23:00 e rispondiamo anche fuori orario. Scriveteci!","contacts.phone":"Telefono:","requisites.bankName":"Nome della banca","pay.title":"Pagamento dei servizi"},"zh":{"contacts.text":"我们每天 09:00 至 23:00 为您服务，非工作时间也会回复。欢迎联系我们！","contacts.phone":"电话：","requisites.bankName":"银行名称","pay.title":"服务付款"},"pt":{"contacts.text":"Estamos disponíveis todos os dias, das 09:00 às 23:00, e também respondemos fora do horário de trabalho. Escreva-nos!","contacts.phone":"Telefone:","requisites.bankName":"Nome do banco","pay.title":"Pagamento dos serviços"},"nl":{"contacts.text":"Wij staan elke dag van 09.00 tot 23.00 uur voor u klaar en reageren ook buiten werktijd. Stuur ons een bericht!","contacts.phone":"Telefoon:","requisites.bankName":"Naam van de bank","pay.title":"Betaling van diensten"},"ro":{"contacts.text":"Suntem disponibili zilnic între orele 09:00 și 23:00 și răspundem și în afara programului de lucru. Scrieți-ne!","contacts.phone":"Telefon:","requisites.bankName":"Denumirea băncii","pay.title":"Plata serviciilor"},"hu":{"contacts.text":"Minden nap 09:00 és 23:00 között állunk rendelkezésére, és munkaidőn kívül is válaszolunk. Írjon nekünk!","contacts.phone":"Telefon:","requisites.bankName":"Bank neve","pay.title":"Szolgáltatások fizetése"},"bg":{"contacts.text":"Работим за вас всеки ден от 09:00 до 23:00 ч., но отговаряме и извън работното време. Пишете ни!","contacts.phone":"Телефон:","requisites.bankName":"Наименование на банката","pay.title":"Плащане на услугите"},"el":{"contacts.text":"Είμαστε στη διάθεσή σας καθημερινά από τις 09:00 έως τις 23:00 και απαντάμε και εκτός ωραρίου. Γράψτε μας!","contacts.phone":"Τηλέφωνο:","requisites.bankName":"Επωνυμία τράπεζας","pay.title":"Πληρωμή υπηρεσιών"},"tr":{"contacts.text":"Her gün 09.00–23.00 saatleri arasında hizmetinizdeyiz; çalışma saatleri dışında da yanıt veriyoruz. Bize yazın!","contacts.phone":"Telefon:","requisites.bankName":"Banka adı","pay.title":"Hizmet ödemesi"},"ja":{"contacts.text":"毎日9:00～23:00まで対応しており、営業時間外も返信いたします。お気軽にご連絡ください。","contacts.phone":"電話：","requisites.bankName":"銀行名","pay.title":"サービスのお支払い"},"ko":{"contacts.text":"매일 09:00부터 23:00까지 운영하며 업무 시간 외에도 답변해 드립니다. 편하게 문의해 주세요!","contacts.phone":"전화:","requisites.bankName":"은행명","pay.title":"서비스 결제"},"ar":{"contacts.text":"نحن متاحون لخدمتكم يوميًا من الساعة 09:00 حتى 23:00، ونرد أيضًا خارج ساعات العمل. راسلونا!","contacts.phone":"الهاتف:","requisites.bankName":"اسم البنك","pay.title":"دفع مقابل الخدمات"},"sv":{"contacts.text":"Vi finns här för dig varje dag kl. 09.00–23.00 och svarar även utanför arbetstid. Skriv till oss!","contacts.phone":"Telefon:","requisites.bankName":"Bankens namn","pay.title":"Betalning för tjänster"},"da":{"contacts.text":"Vi er til rådighed hver dag fra kl. 09.00 til 23.00 og svarer også uden for åbningstiden. Skriv til os!","contacts.phone":"Telefon:","requisites.bankName":"Bankens navn","pay.title":"Betaling for ydelser"},"no":{"contacts.text":"Vi er tilgjengelige hver dag fra kl. 09.00 til 23.00, og vi svarer også utenom åpningstiden. Skriv til oss!","contacts.phone":"Telefon:","requisites.bankName":"Bankens navn","pay.title":"Betaling for tjenester"},"fi":{"contacts.text":"Palvelemme päivittäin klo 9.00–23.00 ja vastaamme myös aukioloaikojen ulkopuolella. Kirjoita meille!","contacts.phone":"Puhelin:","requisites.bankName":"Pankin nimi","pay.title":"Palveluiden maksaminen"},"hr":{"contacts.text":"Dostupni smo svaki dan od 09:00 do 23:00, a odgovaramo i izvan radnog vremena. Pišite nam!","contacts.phone":"Telefon:","requisites.bankName":"Naziv banke","pay.title":"Plaćanje usluga"}};
  var homepageFallbackFixes = {"pt":{"about.text":"Contacte-nos e teremos todo o gosto em aconselhá-lo detalhadamente não só sobre a tradução, mas também sobre os requisitos de certificação e legalização dos seus documentos.","adv.1.title":"Rapidez","adv.1.text":"Traduções em poucas horas","adv.2.title":"Respondemos mesmo enquanto dorme","adv.2.text":"Pode contactar-nos a qualquer hora","adv.3.title":"Simplicidade","adv.3.text":"Envie-nos uma fotografia do documento por e-mail ou por qualquer aplicação de mensagens; isso é suficiente para preparar a tradução.","service.passport.title":"Tradução da página do passaporte com fotografia para as principais línguas europeias","service.page.title":"Uma página normalizada de tradução (1.800 caracteres, incluindo espaços) para as principais línguas europeias","reviews.title":"Avaliações dos nossos clientes no Yandex Maps","reviews.button":"Ver no Yandex Maps","pay.button":"Pague os serviços com cartão diretamente no site"},"nl":{"about.text":"Neem contact met ons op. We adviseren u graag uitgebreid over de vertaling en over de vereisten voor waarmerking en legalisatie van uw documenten.","adv.1.title":"Snel","adv.1.text":"Vertalingen binnen enkele uren","adv.2.title":"We antwoorden zelfs terwijl u slaapt","adv.2.text":"U kunt op elk moment contact met ons opnemen","adv.3.title":"Eenvoudig","adv.3.text":"Stuur ons een foto van het document per e-mail of via een berichtenapp; dat is voldoende om de vertaling te maken.","service.passport.title":"Vertaling van de paspoortpagina met foto naar de belangrijkste Europese talen","service.page.title":"Eén standaardvertalingspagina (1.800 tekens inclusief spaties) naar de belangrijkste Europese talen","reviews.title":"Klantbeoordelingen op Yandex Maps","reviews.button":"Bekijken op Yandex Maps","pay.button":"Betaal de diensten rechtstreeks op de website met een kaart"},"ro":{"about.text":"Scrieți-ne și vă vom oferi consultanță detaliată atât despre traducere, cât și despre cerințele de certificare și legalizare a documentelor.","adv.1.title":"Promptitudine","adv.1.text":"Traduceri în câteva ore","adv.2.title":"Vă răspundem chiar și când dormiți","adv.2.text":"Ne puteți contacta oricând","adv.3.title":"Simplu","adv.3.text":"Trimiteți-ne o fotografie a documentului prin e-mail sau prin orice aplicație de mesagerie; este suficient pentru traducere.","service.passport.title":"Traducerea paginii pașaportului cu fotografie în principalele limbi europene","service.page.title":"O pagină standard de traducere (1.800 de caractere cu spații) în principalele limbi europene","reviews.title":"Recenziile clienților noștri pe Yandex Maps","reviews.button":"Citiți pe Yandex Maps","pay.button":"Plătiți serviciile cu cardul direct pe site"},"hu":{"about.text":"Írjon nekünk, és részletes tanácsot adunk nemcsak a fordítással, hanem az iratok hitelesítésére és legalizálására vonatkozó követelményekkel kapcsolatban is.","adv.1.title":"Gyorsaság","adv.1.text":"Fordítás akár néhány órán belül","adv.2.title":"Akkor is válaszolunk, amikor Ön alszik","adv.2.text":"Bármikor kapcsolatba léphet velünk","adv.3.title":"Egyszerű","adv.3.text":"Küldje el a dokumentum fényképét e-mailben vagy bármely üzenetküldő alkalmazáson keresztül; a fordításhoz ez elegendő.","service.passport.title":"A fényképet tartalmazó útlevéloldal fordítása a főbb európai nyelvekre","service.page.title":"Egy szabványos fordítási oldal (1 800 karakter szóközökkel) a főbb európai nyelvekre","reviews.title":"Ügyfeleink értékelései a Yandex Térképen","reviews.button":"Megtekintés a Yandex Térképen","pay.button":"Fizesse ki a szolgáltatásokat bankkártyával közvetlenül a weboldalon"},"el":{"about.text":"Επικοινωνήστε μαζί μας και θα σας συμβουλεύσουμε αναλυτικά τόσο για τη μετάφραση όσο και για τις απαιτήσεις επικύρωσης και νομιμοποίησης των εγγράφων σας.","adv.1.title":"Ταχύτητα","adv.1.text":"Μεταφράσεις μέσα σε λίγες ώρες","adv.2.title":"Απαντάμε ακόμη κι όταν κοιμάστε","adv.2.text":"Μπορείτε να επικοινωνήσετε μαζί μας οποιαδήποτε στιγμή","adv.3.title":"Απλά","adv.3.text":"Στείλτε μας φωτογραφία του εγγράφου μέσω email ή οποιασδήποτε εφαρμογής μηνυμάτων· αυτό αρκεί για τη μετάφραση.","service.passport.title":"Μετάφραση της σελίδας διαβατηρίου με τη φωτογραφία στις κύριες ευρωπαϊκές γλώσσες","service.page.title":"Μία τυπική σελίδα μετάφρασης (1.800 χαρακτήρες μαζί με τα κενά) στις κύριες ευρωπαϊκές γλώσσες","reviews.title":"Κριτικές των πελατών μας στους Χάρτες Yandex","reviews.button":"Δείτε τις στους Χάρτες Yandex","pay.button":"Πληρώστε τις υπηρεσίες με κάρτα απευθείας στον ιστότοπο"},"sv":{"about.text":"Kontakta oss så ger vi dig gärna utförlig rådgivning, både om översättningen och om kraven för bestyrkande och legalisering av dina dokument.","adv.1.title":"Snabbt","adv.1.text":"Översättningar inom några timmar","adv.2.title":"Vi svarar även när du sover","adv.2.text":"Du kan kontakta oss när som helst","adv.3.title":"Enkelt","adv.3.text":"Skicka ett foto av dokumentet till oss via e-post eller valfri meddelandeapp; det räcker för att göra en översättning.","service.passport.title":"Översättning av passidan med foto till de viktigaste europeiska språken","service.page.title":"En standardsida översättning (1 800 tecken inklusive blanksteg) till de viktigaste europeiska språken","reviews.title":"Våra kunders omdömen på Yandex Maps","reviews.button":"Läs på Yandex Maps","pay.button":"Betala för tjänster med kort direkt på webbplatsen"},"da":{"about.text":"Skriv til os, så rådgiver vi dig grundigt både om oversættelsen og om kravene til bekræftelse og legalisering af dine dokumenter.","adv.1.title":"Hurtigt","adv.1.text":"Oversættelser på få timer","adv.2.title":"Vi svarer, selv mens du sover","adv.2.text":"Du kan kontakte os når som helst","adv.3.title":"Enkelt","adv.3.text":"Send os et foto af dokumentet via e-mail eller en beskedapp; det er nok til at udarbejde oversættelsen.","service.passport.title":"Oversættelse af passets side med foto til de vigtigste europæiske sprog","service.page.title":"Én standardside oversættelse (1.800 tegn inklusive mellemrum) til de vigtigste europæiske sprog","reviews.title":"Vores kunders anmeldelser på Yandex Maps","reviews.button":"Læs på Yandex Maps","pay.button":"Betal for ydelser med kort direkte på hjemmesiden"},"no":{"about.text":"Skriv til oss, så gir vi deg grundig veiledning både om oversettelsen og om kravene til bekreftelse og legalisering av dokumentene dine.","adv.1.title":"Raskt","adv.1.text":"Oversettelser på noen få timer","adv.2.title":"Vi svarer selv mens du sover","adv.2.text":"Du kan kontakte oss når som helst","adv.3.title":"Enkelt","adv.3.text":"Send oss et bilde av dokumentet på e-post eller via en valgfri meldingstjeneste; det er nok til å utføre oversettelsen.","service.passport.title":"Oversettelse av passiden med bilde til de viktigste europeiske språkene","service.page.title":"Én standardside med oversettelse (1 800 tegn inkludert mellomrom) til de viktigste europeiske språkene","reviews.title":"Kundenes anmeldelser av oss på Yandex Maps","reviews.button":"Les på Yandex Maps","pay.button":"Betal for tjenestene med kort direkte på nettstedet"},"fi":{"about.text":"Ota meihin yhteyttä, niin neuvomme sinua yksityiskohtaisesti sekä käännöksestä että asiakirjojen vahvistamiseen ja laillistamiseen liittyvistä vaatimuksista.","adv.1.title":"Nopeasti","adv.1.text":"Käännökset muutamassa tunnissa","adv.2.title":"Vastaamme, vaikka nukkuisit","adv.2.text":"Voit ottaa meihin yhteyttä milloin tahansa","adv.3.title":"Helppoa","adv.3.text":"Lähetä asiakirjasta kuva sähköpostitse tai millä tahansa viestisovelluksella; se riittää käännöksen laatimiseen.","service.passport.title":"Valokuvan sisältävän passiaukeaman käännös tärkeimmille eurooppalaisille kielille","service.page.title":"Yksi vakiomuotoinen käännössivu (1 800 merkkiä välilyönteineen) tärkeimmille eurooppalaisille kielille","reviews.title":"Asiakkaidemme arvostelut Yandex Mapsissa","reviews.button":"Lue Yandex Mapsissa","pay.button":"Maksa palveluista kortilla suoraan verkkosivustolla"},"hr":{"about.text":"Javite nam se i detaljno ćemo vas savjetovati ne samo o prijevodu nego i o zahtjevima za ovjeru i legalizaciju vaših dokumenata.","adv.1.title":"Brzo","adv.1.text":"Prijevodi u roku od nekoliko sati","adv.2.title":"Odgovaramo čak i dok spavate","adv.2.text":"Možete nam se obratiti u bilo kojem trenutku","adv.3.title":"Jednostavno","adv.3.text":"Pošaljite nam fotografiju dokumenta e-poštom ili putem bilo koje aplikacije za razmjenu poruka; to je dovoljno za prijevod.","service.passport.title":"Prijevod stranice putovnice s fotografijom na glavne europske jezike","service.page.title":"Jedna standardna stranica prijevoda (1.800 znakova s razmacima) na glavne europske jezike","reviews.title":"Recenzije naših klijenata na Yandex Mapsu","reviews.button":"Pročitajte na Yandex Mapsu","pay.button":"Platite usluge karticom izravno na web-stranici"}};
  Object.keys(homepageCompletion).forEach(function(lang){ Object.assign(TRANSLATIONS[lang] || (TRANSLATIONS[lang] = {}), homepageCompletion[lang]); });
  Object.keys(homepageFallbackFixes).forEach(function(lang){ Object.assign(TRANSLATIONS[lang] || (TRANSLATIONS[lang] = {}), homepageFallbackFixes[lang]); });

  function init() {
    currentLang = getLang();
    document.documentElement.lang = currentLang;
    applyDirection();
    try { localStorage.setItem('littera_lang', currentLang); } catch (storageError) {}

    var langLinks = document.querySelectorAll('.littera-lang-dropdown a[data-lang]');
    for (var i = 0; i < langLinks.length; i++) {
      if (langLinks[i].getAttribute('data-lang') === currentLang) {
        langLinks[i].setAttribute('aria-current', 'true');
      } else {
        langLinks[i].removeAttribute('aria-current');
      }
    }

    applyTranslations();
    updateSeoMetadata();
    syncLanguageLinks();
    var langInput = document.querySelector('[data-i18n-lang]');
    if (langInput) langInput.value = currentLang;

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
