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
     Недостающие записи остаются на русском.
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
      'about.lead': 'Littera Translation Bureau has been operating in the language services market for over 23 years',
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
      'cookies.close': 'Close the bottom panel',

      'scroll.down': 'Scroll down',

      'form.title': 'Send us your question',
      'form.name': 'Name',
      'form.phone': 'Phone',
      'form.email': 'Email',
      'form.message': 'Message',
      'form.fileSelect': 'Choose files',
      'form.fileNotSelected': 'No file selected',
      'form.fileSelected': 'Files selected:',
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
      'requisites.showBtn': 'Hide company details ×',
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
    },

    de: {
      'hero.title': 'Übersetzungsbüro Littera',
      'hero.subtitle': 'Übersetzungen aus und in alle Sprachen der Welt',
      'hero.text': 'Seit über 23 Jahren bieten wir hochwertige Übersetzungen aus und in Sprachen der ganzen Welt an, einschließlich beglaubigter Übersetzungen.',

      'cta.writeMax': 'Schreiben Sie uns auf MAX',
      'cta.leaveRequest': 'Anfrage senden',

      'nav.about': 'Über uns',
      'nav.advantages': 'Vorteile',
      'nav.reviews': 'Bewertungen',
      'nav.transcription': 'Audio-Transkription',
      'nav.requisites': 'Impressum',
      'nav.contacts': 'Kontakt',

      'lang.label': 'Sprache',

      'about.title': 'Über uns',
      'about.lead': 'Das Übersetzungsbüro Littera ist seit über 23 Jahren auf dem Markt für Sprachdienstleistungen tätig',
      'about.text': 'Kontaktieren Sie uns für eine ausführliche Beratung zu Übersetzung, Beglaubigung und Legalisation von Dokumenten.',

      'adv.title': '3 Gründe, uns zu wählen',
      'adv.1.title': 'Schnell',
      'adv.1.text': 'Übersetzungen innerhalb weniger Stunden',
      'adv.2.title': 'Rund um die Uhr erreichbar',
      'adv.2.text': 'Sie können uns jederzeit kontaktieren',
      'adv.3.title': 'Einfach',
      'adv.3.text': 'Senden Sie uns ein Foto Ihres Dokuments per E-Mail oder Messenger. Das genügt für den Start.',

      'services.title': 'Unsere Leistungen',
      'services.detail.title': 'Mehr über die Übersetzungsleistungen von Littera',

      'service.passport.title': 'Übersetzung einer Passseite mit Foto in die wichtigsten europäischen Sprachen',
      'service.passport.desc': 'Beglaubigung der Übersetzung: 1.000 RUB in Irkutsk, 1.300 RUB in Moskau.',

      'service.page.title': 'Eine Übersetzungsseite (1.800 Zeichen inkl. Leerzeichen) in die wichtigsten europäischen Sprachen',
      'service.page.desc': 'Beglaubigung der Übersetzung: 1.000 RUB in Irkutsk, 1.300 RUB in Moskau.',

      'service.standard.title': 'Übersetzung von Standarddokumenten in die wichtigsten europäischen Sprachen',
      'service.standard.desc': 'Beglaubigung der Übersetzung: 1.000 RUB in Irkutsk, 1.300 RUB in Moskau.',

      'price.700': '700 RUB',

      'service.link.docs': 'Dokumentenübersetzung →',
      'service.link.passport': 'Passübersetzung →',
      'service.link.certificates': 'Urkundenübersetzung →',
      'service.link.notary': 'Beglaubigung →',
      'service.link.transcription': 'Audio- und Videotranskription →',

      'cookies.text': 'Wir verwenden Cookies, um die Website zu verbessern. Details finden Sie in unserer Datenschutzerklärung. Durch die weitere Nutzung der Website stimmen Sie der Verwendung von Cookies zu.',
      'cookies.more': 'Mehr erfahren',
      'cookies.close': 'Unteres Panel schließen',

      'scroll.down': 'Nach unten scrollen',

      'form.title': 'Stellen Sie uns Ihre Frage',
      'form.name': 'Name',
      'form.phone': 'Telefon',
      'form.email': 'E-Mail',
      'form.message': 'Nachricht',
      'form.fileSelect': 'Dateien auswählen',
      'form.fileNotSelected': 'Keine Datei ausgewählt',
      'form.fileSelected': 'Ausgewählte Dateien:',
      'form.fileLimit': 'Bis zu 5 Dateien, maximal 10 MB pro Datei. Formate: PDF, DOC, DOCX, JPG, JPEG, PNG.',
      'form.submit': 'Senden',
      'form.success': 'Ihre Anfrage wurde erfolgreich gesendet!',
      'form.error': 'Beim Senden des Formulars ist ein Fehler aufgetreten.',

      'contacts.title': 'Kontakt',
      'contacts.text': 'Wir sind täglich von 09:00 bis 23:00 Uhr erreichbar und antworten auch außerhalb der Geschäftszeiten. Schreiben Sie uns!',

      'cta.writeWhatsapp': 'Schreiben Sie uns auf WhatsApp',
      'cta.writeTelegram': 'Schreiben Sie uns auf Telegram',
      'cta.writeEmail': 'Schreiben Sie uns eine E-Mail',
      'cta.writeViber': 'Schreiben Sie uns auf Viber',
      'cta.writeWechat': 'Schreiben Sie uns auf WeChat',

      'privacy.button': 'Datenschutzerklärung',
      'pay.button': 'Leistungen direkt auf der Website per Karte bezahlen',

      'requisites.hideBtn': 'Impressum anzeigen +',
      'requisites.showBtn': 'Impressum ausblenden ×',
      'requisites.title': 'Impressum',
      'requisites.organization': 'Organisation',
      'requisites.account': 'Konto',
      'requisites.bankName': 'Bankname',
      'requisites.companyName': 'Übersetzungsbüro Littera',

      'pay.products': 'Artikel',
      'pay.productName': 'Übersetzung aus/in eine Fremdsprache',
      'pay.buyer': 'Kundendaten',
      'pay.pay': 'Bezahlen',

      'privacy.title': 'Datenschutzerklärung des Übersetzungsbüros Littera',
      'privacy.text': 'Ich stimme der Verarbeitung meiner personenbezogenen Daten durch das Übersetzungsbüro Littera zu.'
    },

    fr: {
      'hero.title': 'Bureau de traduction Littera',
      'hero.subtitle': 'Traductions depuis et vers toutes les langues du monde',
      'hero.text': 'Depuis plus de 23 ans, nous proposons des traductions de haute qualité depuis et vers les langues du monde entier, avec possibilité de certification notariale.',

      'cta.writeMax': 'Écrivez-nous sur MAX',
      'cta.leaveRequest': 'Envoyer une demande',

      'nav.about': 'À propos',
      'nav.advantages': 'Avantages',
      'nav.reviews': 'Avis',
      'nav.transcription': 'Transcription audio',
      'nav.requisites': 'Mentions légales',
      'nav.contacts': 'Contacts',

      'lang.label': 'Langue',

      'about.title': 'À propos',
      'about.lead': 'Le bureau de traduction Littera opère sur le marché des services linguistiques depuis plus de 23 ans',
      'about.text': 'Contactez-nous pour des conseils détaillés sur la traduction, la certification et la légalisation des documents.',

      'adv.title': '3 raisons de nous choisir',
      'adv.1.title': 'Rapide',
      'adv.1.text': 'Traductions en quelques heures',
      'adv.2.title': 'Disponible à toute heure',
      'adv.2.text': 'Vous pouvez nous contacter à tout moment',
      'adv.3.title': 'Simple',
      'adv.3.text': 'Envoyez-nous une photo de votre document par e-mail ou messagerie. Cela suffit pour commencer.',

      'services.title': 'Nos services',
      'services.detail.title': 'En savoir plus sur les services de traduction Littera',

      'service.passport.title': 'Traduction d’une page de passeport avec photo vers les principales langues européennes',
      'service.passport.desc': 'Certification de la traduction : 1 000 RUB à Irkoutsk, 1 300 RUB à Moscou.',

      'service.page.title': 'Une page de traduction (1 800 caractères espaces compris) vers les principales langues européennes',
      'service.page.desc': 'Certification de la traduction : 1 000 RUB à Irkoutsk, 1 300 RUB à Moscou.',

      'service.standard.title': 'Traduction de documents standard vers les principales langues européennes',
      'service.standard.desc': 'Certification de la traduction : 1 000 RUB à Irkoutsk, 1 300 RUB à Moscou.',

      'price.700': '700 RUB',

      'service.link.docs': 'Traduction de documents →',
      'service.link.passport': 'Traduction de passeport →',
      'service.link.certificates': 'Traduction d’actes →',
      'service.link.notary': 'Certification notariale →',
      'service.link.transcription': 'Transcription audio et vidéo →',

      'cookies.text': 'Nous utilisons des cookies pour améliorer le site. Pour plus de détails, consultez notre Politique de confidentialité. En continuant à utiliser ce site, vous acceptez l’utilisation de cookies.',
      'cookies.more': 'En savoir plus',
      'cookies.close': 'Fermer le panneau inférieur',

      'scroll.down': 'Faire défiler vers le bas',

      'form.title': 'Posez-nous votre question',
      'form.name': 'Nom',
      'form.phone': 'Téléphone',
      'form.email': 'E-mail',
      'form.message': 'Message',
      'form.fileSelect': 'Choisir des fichiers',
      'form.fileNotSelected': 'Aucun fichier sélectionné',
      'form.fileSelected': 'Fichiers sélectionnés :',
      'form.fileLimit': 'Jusqu’à 5 fichiers, 10 Mo maximum chacun. Formats : PDF, DOC, DOCX, JPG, JPEG, PNG.',
      'form.submit': 'Envoyer',
      'form.success': 'Votre demande a bien été envoyée !',
      'form.error': 'Une erreur s’est produite lors de l’envoi du formulaire.',

      'contacts.title': 'Contacts',
      'contacts.text': 'Nous sommes disponibles tous les jours de 09h00 à 23h00 et répondons également en dehors des horaires. Écrivez-nous !',

      'cta.writeWhatsapp': 'Écrivez-nous sur WhatsApp',
      'cta.writeTelegram': 'Écrivez-nous sur Telegram',
      'cta.writeEmail': 'Envoyez-nous un e-mail',
      'cta.writeViber': 'Écrivez-nous sur Viber',
      'cta.writeWechat': 'Écrivez-nous sur WeChat',

      'privacy.button': 'Politique de confidentialité',
      'pay.button': 'Payer les services par carte directement sur le site',

      'requisites.hideBtn': 'Afficher les mentions légales +',
      'requisites.showBtn': 'Masquer les mentions légales ×',
      'requisites.title': 'Mentions légales',
      'requisites.organization': 'Organisation',
      'requisites.account': 'Compte',
      'requisites.bankName': 'Nom de la banque',
      'requisites.companyName': 'Bureau de traduction Littera',

      'pay.products': 'Articles',
      'pay.productName': 'Traduction depuis/vers une langue étrangère',
      'pay.buyer': 'Coordonnées du client',
      'pay.pay': 'Payer',

      'privacy.title': 'Politique de confidentialité du bureau de traduction Littera',
      'privacy.text': 'Je consens au traitement de mes données personnelles par le bureau de traduction Littera.'
    },

    es: {
      'hero.title': 'Agencia de traducción Littera',
      'hero.subtitle': 'Traducciones desde y hacia cualquier idioma del mundo',
      'hero.text': 'Durante más de 23 años ofrecemos traducciones de alta calidad desde y hacia idiomas de todo el mundo, con posibilidad de certificación notarial.',

      'cta.writeMax': 'Escríbanos en MAX',
      'cta.leaveRequest': 'Enviar solicitud',

      'nav.about': 'Sobre nosotros',
      'nav.advantages': 'Ventajas',
      'nav.reviews': 'Opiniones',
      'nav.transcription': 'Transcripción de audio',
      'nav.requisites': 'Datos legales',
      'nav.contacts': 'Contactos',

      'lang.label': 'Idioma',

      'about.title': 'Sobre nosotros',
      'about.lead': 'La agencia de traducción Littera lleva más de 23 años en el mercado de servicios lingüísticos',
      'about.text': 'Contáctenos para recibir asesoramiento detallado sobre traducción, certificación y legalización de documentos.',

      'adv.title': '3 razones para elegirnos',
      'adv.1.title': 'Rápido',
      'adv.1.text': 'Traducciones en pocas horas',
      'adv.2.title': 'Disponibles a cualquier hora',
      'adv.2.text': 'Puede contactarnos en cualquier momento',
      'adv.3.title': 'Sencillo',
      'adv.3.text': 'Envíenos una foto de su documento por correo o mensajería. Es suficiente para empezar.',

      'services.title': 'Nuestros servicios',
      'services.detail.title': 'Más sobre los servicios de traducción de Littera',

      'service.passport.title': 'Traducción de una página de pasaporte con foto a los principales idiomas europeos',
      'service.passport.desc': 'Certificación de la traducción: 1000 RUB en Irkutsk y 1300 RUB en Moscú.',

      'service.page.title': 'Una página de traducción (1800 caracteres con espacios) a los principales idiomas europeos',
      'service.page.desc': 'Certificación de la traducción: 1000 RUB en Irkutsk y 1300 RUB en Moscú.',

      'service.standard.title': 'Traducción de documentos estándar a los principales idiomas europeos',
      'service.standard.desc': 'Certificación de la traducción: 1000 RUB en Irkutsk y 1300 RUB en Moscú.',

      'price.700': '700 RUB',

      'service.link.docs': 'Traducción de documentos →',
      'service.link.passport': 'Traducción de pasaporte →',
      'service.link.certificates': 'Traducción de certificados →',
      'service.link.notary': 'Certificación notarial →',
      'service.link.transcription': 'Transcripción de audio y vídeo →',

      'cookies.text': 'Utilizamos cookies para mejorar el sitio web. Para más detalles, consulte nuestra Política de privacidad. Al continuar usando este sitio, acepta el uso de cookies.',
      'cookies.more': 'Más información',
      'cookies.close': 'Cerrar el panel inferior',

      'scroll.down': 'Desplazar hacia abajo',

      'form.title': 'Envíenos su pregunta',
      'form.name': 'Nombre',
      'form.phone': 'Teléfono',
      'form.email': 'Correo electrónico',
      'form.message': 'Mensaje',
      'form.fileSelect': 'Elegir archivos',
      'form.fileNotSelected': 'Ningún archivo seleccionado',
      'form.fileSelected': 'Archivos seleccionados:',
      'form.fileLimit': 'Hasta 5 archivos, máximo 10 MB cada uno. Formatos: PDF, DOC, DOCX, JPG, JPEG, PNG.',
      'form.submit': 'Enviar',
      'form.success': '¡Su solicitud se ha enviado correctamente!',
      'form.error': 'Se produjo un error al enviar el formulario.',

      'contacts.title': 'Contactos',
      'contacts.text': 'Estamos disponibles todos los días de 09:00 a 23:00 y también respondemos fuera del horario laboral. ¡Escríbanos!',

      'cta.writeWhatsapp': 'Escríbanos por WhatsApp',
      'cta.writeTelegram': 'Escríbanos por Telegram',
      'cta.writeEmail': 'Envíenos un correo',
      'cta.writeViber': 'Escríbanos por Viber',
      'cta.writeWechat': 'Escríbanos por WeChat',

      'privacy.button': 'Política de privacidad',
      'pay.button': 'Pagar los servicios con tarjeta directamente en el sitio',

      'requisites.hideBtn': 'Mostrar datos legales +',
      'requisites.showBtn': 'Ocultar datos legales ×',
      'requisites.title': 'Datos legales',
      'requisites.organization': 'Organización',
      'requisites.account': 'Cuenta',
      'requisites.bankName': 'Nombre del banco',
      'requisites.companyName': 'Agencia de traducción Littera',

      'pay.products': 'Artículos',
      'pay.productName': 'Traducción desde/hacia un idioma extranjero',
      'pay.buyer': 'Datos del cliente',
      'pay.pay': 'Pagar',

      'privacy.title': 'Política de privacidad de la agencia de traducción Littera',
      'privacy.text': 'Doy mi consentimiento al tratamiento de mis datos personales por la agencia de traducción Littera.'
    },

    it: {
      'hero.title': 'Agenzia di traduzioni Littera',
      'hero.subtitle': 'Traduzioni da e verso tutte le lingue del mondo',
      'hero.text': 'Da oltre 23 anni offriamo traduzioni di alta qualità da e verso le lingue di tutto il mondo, con possibilità di certificazione notarile.',

      'cta.writeMax': 'Scrivici su MAX',
      'cta.leaveRequest': 'Invia una richiesta',

      'nav.about': 'Chi siamo',
      'nav.advantages': 'Vantaggi',
      'nav.reviews': 'Recensioni',
      'nav.transcription': 'Trascrizione audio',
      'nav.requisites': 'Dati societari',
      'nav.contacts': 'Contatti',

      'lang.label': 'Lingua',

      'about.title': 'Chi siamo',
      'about.lead': 'L’agenzia di traduzioni Littera opera nel mercato dei servizi linguistici da oltre 23 anni',
      'about.text': 'Contattaci per una consulenza dettagliata su traduzione, certificazione e legalizzazione dei documenti.',

      'adv.title': '3 motivi per sceglierci',
      'adv.1.title': 'Rapidi',
      'adv.1.text': 'Traduzioni in poche ore',
      'adv.2.title': 'Disponibili a ogni ora',
      'adv.2.text': 'Puoi contattarci in qualsiasi momento',
      'adv.3.title': 'Semplice',
      'adv.3.text': 'Inviaci una foto del documento via e-mail o messenger. È sufficiente per iniziare.',

      'services.title': 'I nostri servizi',
      'services.detail.title': 'Scopri di più sui servizi di traduzione Littera',

      'service.passport.title': 'Traduzione di una pagina del passaporto con foto nelle principali lingue europee',
      'service.passport.desc': 'Certificazione della traduzione: 1.000 RUB a Irkutsk e 1.300 RUB a Mosca.',

      'service.page.title': 'Una pagina di traduzione (1.800 caratteri spazi inclusi) nelle principali lingue europee',
      'service.page.desc': 'Certificazione della traduzione: 1.000 RUB a Irkutsk e 1.300 RUB a Mosca.',

      'service.standard.title': 'Traduzione di documenti standard nelle principali lingue europee',
      'service.standard.desc': 'Certificazione della traduzione: 1.000 RUB a Irkutsk e 1.300 RUB a Mosca.',

      'price.700': '700 RUB',

      'service.link.docs': 'Traduzione di documenti →',
      'service.link.passport': 'Traduzione del passaporto →',
      'service.link.certificates': 'Traduzione di certificati →',
      'service.link.notary': 'Certificazione notarile →',
      'service.link.transcription': 'Trascrizione audio e video →',

      'cookies.text': 'Utilizziamo i cookie per migliorare il sito. Per i dettagli, consulta la nostra Informativa sulla privacy. Continuando a utilizzare il sito, accetti l’uso dei cookie.',
      'cookies.more': 'Scopri di più',
      'cookies.close': 'Chiudi il pannello inferiore',

      'scroll.down': 'Scorri verso il basso',

      'form.title': 'Inviaci la tua domanda',
      'form.name': 'Nome',
      'form.phone': 'Telefono',
      'form.email': 'E-mail',
      'form.message': 'Messaggio',
      'form.fileSelect': 'Scegli i file',
      'form.fileNotSelected': 'Nessun file selezionato',
      'form.fileSelected': 'File selezionati:',
      'form.fileLimit': 'Fino a 5 file, massimo 10 MB ciascuno. Formati: PDF, DOC, DOCX, JPG, JPEG, PNG.',
      'form.submit': 'Invia',
      'form.success': 'La tua richiesta è stata inviata con successo!',
      'form.error': 'Si è verificato un errore durante l’invio del modulo.',

      'contacts.title': 'Contatti',
      'contacts.text': 'Siamo disponibili tutti i giorni dalle 09:00 alle 23:00 e rispondiamo anche fuori orario. Scrivici!',

      'cta.writeWhatsapp': 'Scrivici su WhatsApp',
      'cta.writeTelegram': 'Scrivici su Telegram',
      'cta.writeEmail': 'Inviaci un’e-mail',
      'cta.writeViber': 'Scrivici su Viber',
      'cta.writeWechat': 'Scrivici su WeChat',

      'privacy.button': 'Informativa sulla privacy',
      'pay.button': 'Paga i servizi con carta direttamente sul sito',

      'requisites.hideBtn': 'Mostra i dati societari +',
      'requisites.showBtn': 'Nascondi i dati societari ×',
      'requisites.title': 'Dati societari',
      'requisites.organization': 'Organizzazione',
      'requisites.account': 'Conto',
      'requisites.bankName': 'Nome della banca',
      'requisites.companyName': 'Agenzia di traduzioni Littera',

      'pay.products': 'Articoli',
      'pay.productName': 'Traduzione da/verso una lingua straniera',
      'pay.buyer': 'Dati del cliente',
      'pay.pay': 'Paga',

      'privacy.title': 'Informativa sulla privacy dell’agenzia di traduzioni Littera',
      'privacy.text': 'Acconsento al trattamento dei miei dati personali da parte dell’agenzia di traduzioni Littera.'
    },

    pt: {
      'hero.title': 'Agência de tradução Littera',
      'hero.subtitle': 'Traduções de e para todos os idiomas do mundo',
      'hero.text': 'Há mais de 23 anos oferecemos traduções de alta qualidade de e para idiomas de todo o mundo, com possibilidade de certificação notarial.',

      'cta.writeMax': 'Escreva-nos no MAX',
      'cta.leaveRequest': 'Enviar um pedido',

      'nav.about': 'Sobre nós',
      'nav.advantages': 'Vantagens',
      'nav.reviews': 'Avaliações',
      'nav.transcription': 'Transcrição de áudio',
      'nav.requisites': 'Dados legais',
      'nav.contacts': 'Contactos',

      'lang.label': 'Idioma',

      'about.title': 'Sobre nós',
      'about.lead': 'A agência de tradução Littera atua no mercado de serviços linguísticos há mais de 23 anos',
      'about.text': 'Contacte-nos para obter aconselhamento detalhado sobre tradução, certificação e legalização de documentos.',

      'adv.title': '3 razões para nos escolher',
      'adv.1.title': 'Rápido',
      'adv.1.text': 'Traduções em poucas horas',
      'adv.2.title': 'Disponíveis a qualquer hora',
      'adv.2.text': 'Pode contactar-nos a qualquer momento',
      'adv.3.title': 'Simples',
      'adv.3.text': 'Envie-nos uma foto do seu documento por e-mail ou mensageiro. É o suficiente para começar.',

      'services.title': 'Os nossos serviços',
      'services.detail.title': 'Saiba mais sobre os serviços de tradução da Littera',

      'service.passport.title': 'Tradução de uma página do passaporte com foto para as principais línguas europeias',
      'service.passport.desc': 'Certificação da tradução: 1.000 RUB em Irkutsk e 1.300 RUB em Moscovo.',

      'service.page.title': 'Uma página de tradução (1.800 caracteres com espaços) para as principais línguas europeias',
      'service.page.desc': 'Certificação da tradução: 1.000 RUB em Irkutsk e 1.300 RUB em Moscovo.',

      'service.standard.title': 'Tradução de documentos padrão para as principais línguas europeias',
      'service.standard.desc': 'Certificação da tradução: 1.000 RUB em Irkutsk e 1.300 RUB em Moscovo.',

      'price.700': '700 RUB',

      'service.link.docs': 'Tradução de documentos →',
      'service.link.passport': 'Tradução de passaporte →',
      'service.link.certificates': 'Tradução de certidões →',
      'service.link.notary': 'Certificação notarial →',
      'service.link.transcription': 'Transcrição de áudio e vídeo →',

      'cookies.text': 'Utilizamos cookies para melhorar o site. Para mais detalhes, consulte a nossa Política de Privacidade. Ao continuar a utilizar este site, aceita a utilização de cookies.',
      'cookies.more': 'Saber mais',
      'cookies.close': 'Fechar o painel inferior',

      'scroll.down': 'Deslocar para baixo',

      'form.title': 'Envie-nos a sua pergunta',
      'form.name': 'Nome',
      'form.phone': 'Telefone',
      'form.email': 'E-mail',
      'form.message': 'Mensagem',
      'form.fileSelect': 'Escolher ficheiros',
      'form.fileNotSelected': 'Nenhum ficheiro selecionado',
      'form.fileSelected': 'Ficheiros selecionados:',
      'form.fileLimit': 'Até 5 ficheiros, no máximo 10 MB cada. Formatos: PDF, DOC, DOCX, JPG, JPEG, PNG.',
      'form.submit': 'Enviar',
      'form.success': 'O seu pedido foi enviado com sucesso!',
      'form.error': 'Ocorreu um erro ao enviar o formulário.',

      'contacts.title': 'Contactos',
      'contacts.text': 'Estamos disponíveis todos os dias das 09:00 às 23:00 e também respondemos fora do horário. Escreva-nos!',

      'cta.writeWhatsapp': 'Escreva-nos no WhatsApp',
      'cta.writeTelegram': 'Escreva-nos no Telegram',
      'cta.writeEmail': 'Envie-nos um e-mail',
      'cta.writeViber': 'Escreva-nos no Viber',
      'cta.writeWechat': 'Escreva-nos no WeChat',

      'privacy.button': 'Política de Privacidade',
      'pay.button': 'Pagar os serviços com cartão diretamente no site',

      'requisites.hideBtn': 'Mostrar dados legais +',
      'requisites.showBtn': 'Ocultar dados legais ×',
      'requisites.title': 'Dados legais',
      'requisites.organization': 'Organização',
      'requisites.account': 'Conta',
      'requisites.bankName': 'Nome do banco',
      'requisites.companyName': 'Agência de tradução Littera',

      'pay.products': 'Artigos',
      'pay.productName': 'Tradução de/para uma língua estrangeira',
      'pay.buyer': 'Dados do cliente',
      'pay.pay': 'Pagar',

      'privacy.title': 'Política de Privacidade da agência de tradução Littera',
      'privacy.text': 'Dou o meu consentimento ao tratamento dos meus dados pessoais pela agência de tradução Littera.'
    },

    nl: {
      'hero.title': 'Vertaalbureau Littera',
      'hero.subtitle': 'Vertalingen van en naar alle talen van de wereld',
      'hero.text': 'Al meer dan 23 jaar bieden wij hoogwaardige vertalingen van en naar talen over de hele wereld, met de mogelijkheid tot notariële legalisatie.',

      'cta.writeMax': 'Schrijf ons op MAX',
      'cta.leaveRequest': 'Aanvraag versturen',

      'nav.about': 'Over ons',
      'nav.advantages': 'Voordelen',
      'nav.reviews': 'Beoordelingen',
      'nav.transcription': 'Audioptranscriptie',
      'nav.requisites': 'Bedrijfsgegevens',
      'nav.contacts': 'Contact',

      'lang.label': 'Taal',

      'about.title': 'Over ons',
      'about.lead': 'Vertaalbureau Littera is al meer dan 23 jaar actief op de markt voor taaldiensten',
      'about.text': 'Neem contact met ons op voor uitgebreid advies over vertaling, legalisatie en legalisatievereisten van documenten.',

      'adv.title': '3 redenen om voor ons te kiezen',
      'adv.1.title': 'Snel',
      'adv.1.text': 'Vertalingen binnen enkele uren',
      'adv.2.title': 'Altijd bereikbaar',
      'adv.2.text': 'U kunt ons op elk moment contacteren',
      'adv.3.title': 'Eenvoudig',
      'adv.3.text': 'Stuur ons een foto van uw document per e-mail of messenger. Dat is genoeg om te beginnen.',

      'services.title': 'Onze diensten',
      'services.detail.title': 'Meer over de vertaaldiensten van Littera',

      'service.passport.title': 'Vertaling van een paspoortpagina met foto naar de belangrijkste Europese talen',
      'service.passport.desc': 'Legalisatie van de vertaling: RUB 1.000 in Irkoetsk en RUB 1.300 in Moskou.',

      'service.page.title': 'Eén vertaalpagina (1.800 tekens inclusief spaties) naar de belangrijkste Europese talen',
      'service.page.desc': 'Legalisatie van de vertaling: RUB 1.000 in Irkoetsk en RUB 1.300 in Moskou.',

      'service.standard.title': 'Vertaling van standaarddocumenten naar de belangrijkste Europese talen',
      'service.standard.desc': 'Legalisatie van de vertaling: RUB 1.000 in Irkoetsk en RUB 1.300 in Moskou.',

      'price.700': 'RUB 700',

      'service.link.docs': 'Documentvertaling →',
      'service.link.passport': 'Paspoortvertaling →',
      'service.link.certificates': 'Aktevertaling →',
      'service.link.notary': 'Notariële legalisatie →',
      'service.link.transcription': 'Audio- en videotranscriptie →',

      'cookies.text': 'Wij gebruiken cookies om de website te verbeteren. Zie ons Privacybeleid voor meer informatie. Door deze website te blijven gebruiken, stemt u in met het gebruik van cookies.',
      'cookies.more': 'Meer informatie',
      'cookies.close': 'Sluit het onderste paneel',

      'scroll.down': 'Naar beneden scrollen',

      'form.title': 'Stel ons uw vraag',
      'form.name': 'Naam',
      'form.phone': 'Telefoon',
      'form.email': 'E-mail',
      'form.message': 'Bericht',
      'form.fileSelect': 'Bestanden kiezen',
      'form.fileNotSelected': 'Geen bestand gekozen',
      'form.fileSelected': 'Gekozen bestanden:',
      'form.fileLimit': 'Maximaal 5 bestanden, elk maximaal 10 MB. Format: PDF, DOC, DOCX, JPG, JPEG, PNG.',
      'form.submit': 'Versturen',
      'form.success': 'Uw aanvraag is succesvol verzonden!',
      'form.error': 'Er is een fout opgetreden bij het verzenden van het formulier.',

      'contacts.title': 'Contact',
      'contacts.text': 'Wij zijn elke dag bereikbaar van 09:00 tot 23:00 en reageren ook buiten kantooruren. Schrijf ons!',

      'cta.writeWhatsapp': 'Schrijf ons op WhatsApp',
      'cta.writeTelegram': 'Schrijf ons op Telegram',
      'cta.writeEmail': 'Stuur ons een e-mail',
      'cta.writeViber': 'Schrijf ons op Viber',
      'cta.writeWechat': 'Schrijf ons op WeChat',

      'privacy.button': 'Privacybeleid',
      'pay.button': 'Betaal diensten per kaart direct op de website',

      'requisites.hideBtn': 'Bedrijfsgegevens tonen +',
      'requisites.showBtn': 'Bedrijfsgegevens verbergen ×',
      'requisites.title': 'Bedrijfsgegevens',
      'requisites.organization': 'Organisatie',
      'requisites.account': 'Rekening',
      'requisites.bankName': 'Banknaam',
      'requisites.companyName': 'Vertaalbureau Littera',

      'pay.products': 'Artikelen',
      'pay.productName': 'Vertaling van/naar een vreemde taal',
      'pay.buyer': 'Klantgegevens',
      'pay.pay': 'Betalen',

      'privacy.title': 'Privacybeleid van Vertaalbureau Littera',
      'privacy.text': 'Ik geef toestemming voor de verwerking van mijn persoonsgegevens door Vertaalbureau Littera.'
    },

    pl: {
      'hero.title': 'Biuro tłumaczeń Littera',
      'hero.subtitle': 'Tłumaczenia z i na wszystkie języki świata',
      'hero.text': 'Od ponad 23 lat oferujemy wysokiej jakości tłumaczenia z i na języki całego świata, z możliwością poświadczenia notarialnego.',

      'cta.writeMax': 'Napisz do nas na MAX',
      'cta.leaveRequest': 'Wyślij zapytanie',

      'nav.about': 'O firmie',
      'nav.advantages': 'Zalety',
      'nav.reviews': 'Opinie',
      'nav.transcription': 'Transkrypcja audio',
      'nav.requisites': 'Dane firmy',
      'nav.contacts': 'Kontakt',

      'lang.label': 'Język',

      'about.title': 'O firmie',
      'about.lead': 'Biuro tłumaczeń Littera działa na rynku usług językowych od ponad 23 lat',
      'about.text': 'Skontaktuj się z nami, aby uzyskać szczegółowe porady dotyczące tłumaczeń, poświadczeń i legalizacji dokumentów.',

      'adv.title': '3 powody, aby wybrać nas',
      'adv.1.title': 'Szybko',
      'adv.1.text': 'Tłumaczenia w ciągu kilku godzin',
      'adv.2.title': 'Dostępni o każdej porze',
      'adv.2.text': 'Możesz skontaktować się z nami w dowolnym momencie',
      'adv.3.title': 'Prosto',
      'adv.3.text': 'Wyślij nam zdjęcie dokumentu e-mailem lub przez komunikator. To wystarczy, aby zacząć.',

      'services.title': 'Nasze usługi',
      'services.detail.title': 'Więcej o usługach tłumaczeniowych Littera',

      'service.passport.title': 'Tłumaczenie strony paszportu ze zdjęciem na główne języki europejskie',
      'service.passport.desc': 'Poświadczenie tłumaczenia: 1000 RUB w Irkucku i 1300 RUB w Moskwie.',

      'service.page.title': 'Jedna strona tłumaczenia (1800 znaków ze spacjami) na główne języki europejskie',
      'service.page.desc': 'Poświadczenie tłumaczenia: 1000 RUB w Irkucku i 1300 RUB w Moskwie.',

      'service.standard.title': 'Tłumaczenie standardowych dokumentów na główne języki europejskie',
      'service.standard.desc': 'Poświadczenie tłumaczenia: 1000 RUB w Irkucku i 1300 RUB w Moskwie.',

      'price.700': '700 RUB',

      'service.link.docs': 'Tłumaczenie dokumentów →',
      'service.link.passport': 'Tłumaczenie paszportu →',
      'service.link.certificates': 'Tłumaczenie aktów →',
      'service.link.notary': 'Poświadczenie notarialne →',
      'service.link.transcription': 'Transkrypcja audio i wideo →',

      'cookies.text': 'Używamy plików cookie, aby ulepszać witrynę. Szczegóły znajdziesz w naszej Polityce prywatności. Kontynuując korzystanie z witryny, wyrażasz zgodę na używanie plików cookie.',
      'cookies.more': 'Dowiedz się więcej',
      'cookies.close': 'Zamknij dolny panel',

      'scroll.down': 'Przewiń w dół',

      'form.title': 'Zadaj nam pytanie',
      'form.name': 'Imię',
      'form.phone': 'Telefon',
      'form.email': 'E-mail',
      'form.message': 'Wiadomość',
      'form.fileSelect': 'Wybierz pliki',
      'form.fileNotSelected': 'Nie wybrano pliku',
      'form.fileSelected': 'Wybrane pliki:',
      'form.fileLimit': 'Do 5 plików, każdy maksymalnie 10 MB. Formaty: PDF, DOC, DOCX, JPG, JPEG, PNG.',
      'form.submit': 'Wyślij',
      'form.success': 'Twoje zapytanie zostało pomyślnie wysłane!',
      'form.error': 'Wystąpił błąd podczas wysyłania formularza.',

      'contacts.title': 'Kontakt',
      'contacts.text': 'Jesteśmy dostępni codziennie od 09:00 do 23:00 i odpowiadamy również poza godzinami pracy. Napisz do nas!',

      'cta.writeWhatsapp': 'Napisz do nas na WhatsApp',
      'cta.writeTelegram': 'Napisz do nas na Telegram',
      'cta.writeEmail': 'Wyślij nam e-mail',
      'cta.writeViber': 'Napisz do nas na Viber',
      'cta.writeWechat': 'Napisz do nas na WeChat',

      'privacy.button': 'Polityka prywatności',
      'pay.button': 'Zapłać za usługi kartą bezpośrednio na stronie',

      'requisites.hideBtn': 'Pokaż dane firmy +',
      'requisites.showBtn': 'Ukryj dane firmy ×',
      'requisites.title': 'Dane firmy',
      'requisites.organization': 'Organizacja',
      'requisites.account': 'Konto',
      'requisites.bankName': 'Nazwa banku',
      'requisites.companyName': 'Biuro tłumaczeń Littera',

      'pay.products': 'Pozycje',
      'pay.productName': 'Tłumaczenie z/na język obcy',
      'pay.buyer': 'Dane klienta',
      'pay.pay': 'Zapłać',

      'privacy.title': 'Polityka prywatności biura tłumaczeń Littera',
      'privacy.text': 'Wyrażam zgodę na przetwarzanie moich danych osobowych przez biuro tłumaczeń Littera.'
    },

    cs: {
      'hero.title': 'Překladatelská agentura Littera',
      'hero.subtitle': 'Překlady z a do všech jazyků světa',
      'hero.text': 'Již více než 23 let nabízíme kvalitní překlady z a do jazyků celého světa s možností notářského ověření.',

      'cta.writeMax': 'Napište nám na MAX',
      'cta.leaveRequest': 'Odeslat poptávku',

      'nav.about': 'O nás',
      'nav.advantages': 'Výhody',
      'nav.reviews': 'Recenze',
      'nav.transcription': 'Přepis audia',
      'nav.requisites': 'Údaje o firmě',
      'nav.contacts': 'Kontakty',

      'lang.label': 'Jazyk',

      'about.title': 'O nás',
      'about.lead': 'Překladatelská agentura Littera působí na trhu jazykových služeb více než 23 let',
      'about.text': 'Kontaktujte nás pro podrobné poradenství ohledně překladů, ověření a legalizace dokumentů.',

      'adv.title': '3 důvody, proč si vybrat nás',
      'adv.1.title': 'Rychle',
      'adv.1.text': 'Překlady během několika hodin',
      'adv.2.title': 'K dispozici kdykoli',
      'adv.2.text': 'Můžete nás kontaktovat kdykoli',
      'adv.3.title': 'Jednoduše',
      'adv.3.text': 'Pošlete nám fotografii dokumentu e-mailem nebo přes messenger. To stačí k zahájení.',

      'services.title': 'Naše služby',
      'services.detail.title': 'Více o překladatelských službách Littera',

      'service.passport.title': 'Překlad stránky pasu s fotografií do hlavních evropských jazyků',
      'service.passport.desc': 'Ověření překladu: 1 000 RUB v Irkutsku a 1 300 RUB v Moskvě.',

      'service.page.title': 'Jedna stránka překladu (1 800 znaků včetně mezer) do hlavních evropských jazyků',
      'service.page.desc': 'Ověření překladu: 1 000 RUB v Irkutsku a 1 300 RUB v Moskvě.',

      'service.standard.title': 'Překlad standardních dokumentů do hlavních evropských jazyků',
      'service.standard.desc': 'Ověření překladu: 1 000 RUB v Irkutsku a 1 300 RUB v Moskvě.',

      'price.700': '700 RUB',

      'service.link.docs': 'Překlad dokumentů →',
      'service.link.passport': 'Překlad pasu →',
      'service.link.certificates': 'Překlad osvědčení →',
      'service.link.notary': 'Notářské ověření →',
      'service.link.transcription': 'Přepis audia a videa →',

      'cookies.text': 'Používáme soubory cookie ke zlepšení webu. Podrobnosti najdete v našich Zásadách ochrany osobních údajů. Pokračováním v používání webu souhlasíte s používáním souborů cookie.',
      'cookies.more': 'Zjistit více',
      'cookies.close': 'Zavřít spodní panel',

      'scroll.down': 'Přejít dolů',

      'form.title': 'Zeptejte se nás',
      'form.name': 'Jméno',
      'form.phone': 'Telefon',
      'form.email': 'E-mail',
      'form.message': 'Zpráva',
      'form.fileSelect': 'Vybrat soubory',
      'form.fileNotSelected': 'Není vybrán žádný soubor',
      'form.fileSelected': 'Vybrané soubory:',
      'form.fileLimit': 'Až 5 souborů, každý maximálně 10 MB. Formáty: PDF, DOC, DOCX, JPG, JPEG, PNG.',
      'form.submit': 'Odeslat',
      'form.success': 'Vaše poptávka byla úspěšně odeslána!',
      'form.error': 'Při odesílání formuláře došlo k chybě.',

      'contacts.title': 'Kontakty',
      'contacts.text': 'Jsme k dispozici každý den od 09:00 do 23:00 a odpovídáme i mimo pracovní dobu. Napište nám!',

      'cta.writeWhatsapp': 'Napište nám na WhatsApp',
      'cta.writeTelegram': 'Napište nám na Telegram',
      'cta.writeEmail': 'Pošlete nám e-mail',
      'cta.writeViber': 'Napište nám na Viber',
      'cta.writeWechat': 'Napište nám na WeChat',

      'privacy.button': 'Zásady ochrany osobních údajů',
      'pay.button': 'Zaplaťte za služby kartou přímo na webu',

      'requisites.hideBtn': 'Zobrazit údaje o firmě +',
      'requisites.showBtn': 'Skrýt údaje o firmě ×',
      'requisites.title': 'Údaje o firmě',
      'requisites.organization': 'Organizace',
      'requisites.account': 'Účet',
      'requisites.bankName': 'Název banky',
      'requisites.companyName': 'Překladatelská agentura Littera',

      'pay.products': 'Položky',
      'pay.productName': 'Překlad z/do cizího jazyka',
      'pay.buyer': 'Údaje zákazníka',
      'pay.pay': 'Zaplatit',

      'privacy.title': 'Zásady ochrany osobních údajů překladatelské agentury Littera',
      'privacy.text': 'Souhlasím se zpracováním svých osobních údajů překladatelskou agenturou Littera.'
    },

    ro: {
      'hero.title': 'Biroul de traduceri Littera',
      'hero.subtitle': 'Traduceri din și în toate limbile lumii',
      'hero.text': 'De peste 23 de ani oferim traduceri de înaltă calitate din și în limbile lumii, cu posibilitatea autentificării notariale.',

      'cta.writeMax': 'Scrieți-ne pe MAX',
      'cta.leaveRequest': 'Trimiteți o solicitare',

      'nav.about': 'Despre noi',
      'nav.advantages': 'Avantaje',
      'nav.reviews': 'Recenzii',
      'nav.transcription': 'Transcriere audio',
      'nav.requisites': 'Datele companiei',
      'nav.contacts': 'Contacte',

      'lang.label': 'Limbă',

      'about.title': 'Despre noi',
      'about.lead': 'Biroul de traduceri Littera activează pe piața serviciilor lingvistice de peste 23 de ani',
      'about.text': 'Contactați-ne pentru consultanță detaliată privind traducerea, autentificarea și legalizarea documentelor.',

      'adv.title': '3 motive să ne alegeți',
      'adv.1.title': 'Rapid',
      'adv.1.text': 'Traduceri în câteva ore',
      'adv.2.title': 'Disponibili oricând',
      'adv.2.text': 'Ne puteți contacta în orice moment',
      'adv.3.title': 'Simplu',
      'adv.3.text': 'Trimiteți-ne o fotografie a documentului prin e-mail sau mesagerie. Este suficient pentru a începe.',

      'services.title': 'Serviciile noastre',
      'services.detail.title': 'Mai multe despre serviciile de traducere Littera',

      'service.passport.title': 'Traducerea unei pagini de pașaport cu fotografie în principalele limbi europene',
      'service.passport.desc': 'Autentificarea traducerii: 1.000 RUB în Irkutsk și 1.300 RUB în Moscova.',

      'service.page.title': 'O pagină de traducere (1.800 de caractere cu spații) în principalele limbi europene',
      'service.page.desc': 'Autentificarea traducerii: 1.000 RUB în Irkutsk și 1.300 RUB în Moscova.',

      'service.standard.title': 'Traducerea documentelor standard în principalele limbi europene',
      'service.standard.desc': 'Autentificarea traducerii: 1.000 RUB în Irkutsk și 1.300 RUB în Moscova.',

      'price.700': '700 RUB',

      'service.link.docs': 'Traducere documente →',
      'service.link.passport': 'Traducere pașaport →',
      'service.link.certificates': 'Traducere certificate →',
      'service.link.notary': 'Autentificare notarială →',
      'service.link.transcription': 'Transcriere audio și video →',

      'cookies.text': 'Folosim cookie-uri pentru a îmbunătăți site-ul. Pentru detalii, consultați Politica noastră de confidențialitate. Continuând să utilizați site-ul, sunteți de acord cu utilizarea cookie-urilor.',
      'cookies.more': 'Aflați mai multe',
      'cookies.close': 'Închide panoul inferior',

      'scroll.down': 'Derulați în jos',

      'form.title': 'Trimiteți-ne întrebarea dumneavoastră',
      'form.name': 'Nume',
      'form.phone': 'Telefon',
      'form.email': 'E-mail',
      'form.message': 'Mesaj',
      'form.fileSelect': 'Alegeți fișiere',
      'form.fileNotSelected': 'Niciun fișier selectat',
      'form.fileSelected': 'Fișiere selectate:',
      'form.fileLimit': 'Până la 5 fișiere, maximum 10 MB fiecare. Formate: PDF, DOC, DOCX, JPG, JPEG, PNG.',
      'form.submit': 'Trimite',
      'form.success': 'Solicitarea dumneavoastră a fost trimisă cu succes!',
      'form.error': 'A apărut o eroare la trimiterea formularului.',

      'contacts.title': 'Contacte',
      'contacts.text': 'Suntem disponibili zilnic între 09:00 și 23:00 și răspundem și în afara orelor de program. Scrieți-ne!',

      'cta.writeWhatsapp': 'Scrieți-ne pe WhatsApp',
      'cta.writeTelegram': 'Scrieți-ne pe Telegram',
      'cta.writeEmail': 'Trimiteți-ne un e-mail',
      'cta.writeViber': 'Scrieți-ne pe Viber',
      'cta.writeWechat': 'Scrieți-ne pe WeChat',

      'privacy.button': 'Politica de confidențialitate',
      'pay.button': 'Plătiți serviciile cu cardul direct pe site',

      'requisites.hideBtn': 'Afișați datele companiei +',
      'requisites.showBtn': 'Ascundeți datele companiei ×',
      'requisites.title': 'Datele companiei',
      'requisites.organization': 'Organizație',
      'requisites.account': 'Cont',
      'requisites.bankName': 'Numele băncii',
      'requisites.companyName': 'Biroul de traduceri Littera',

      'pay.products': 'Articole',
      'pay.productName': 'Traducere din/în limba străină',
      'pay.buyer': 'Datele clientului',
      'pay.pay': 'Plătește',

      'privacy.title': 'Politica de confidențialitate a biroului de traduceri Littera',
      'privacy.text': 'Îmi dau consimțământul pentru prelucrarea datelor mele personale de către biroul de traduceri Littera.'
    },

    hu: {
      'hero.title': 'Littera Fordítóiroda',
      'hero.subtitle': 'Fordítások a világ minden nyelvéről és nyelvére',
      'hero.text': 'Több mint 23 éve kínálunk kiváló minőségű fordításokat a világ nyelveiről és nyelveire, közjegyzői hitelesítés lehetőségével.',

      'cta.writeMax': 'Írjon nekünk a MAX-on',
      'cta.leaveRequest': 'Ajánlatkérés küldése',

      'nav.about': 'Rólunk',
      'nav.advantages': 'Előnyök',
      'nav.reviews': 'Vélemények',
      'nav.transcription': 'Hangátirat',
      'nav.requisites': 'Cégadatok',
      'nav.contacts': 'Kapcsolat',

      'lang.label': 'Nyelv',

      'about.title': 'Rólunk',
      'about.lead': 'A Littera Fordítóiroda több mint 23 éve van jelen a nyelvi szolgáltatások piacán',
      'about.text': 'Forduljon hozzánk részletes tanácsért a fordítás, a hitelesítés és a dokumentumok legalizálása terén.',

      'adv.title': '3 ok, hogy minket válasszon',
      'adv.1.title': 'Gyors',
      'adv.1.text': 'Fordítások néhány órán belül',
      'adv.2.title': 'Bármikor elérhető',
      'adv.2.text': 'Bármikor kapcsolatba léphet velünk',
      'adv.3.title': 'Egyszerű',
      'adv.3.text': 'Küldje el nekünk a dokumentum fényképét e-mailben vagy üzenetküldőn. Ez elég az induláshoz.',

      'services.title': 'Szolgáltatásaink',
      'services.detail.title': 'További információ a Littera fordítási szolgáltatásairól',

      'service.passport.title': 'Fényképes útlevéloldal fordítása a főbb európai nyelvekre',
      'service.passport.desc': 'A fordítás hitelesítése: 1 000 RUB Irkutszkban és 1 300 RUB Moszkvában.',

      'service.page.title': 'Egy fordítási oldal (1 800 karakter szóközökkel) a főbb európai nyelvekre',
      'service.page.desc': 'A fordítás hitelesítése: 1 000 RUB Irkutszkban és 1 300 RUB Moszkvában.',

      'service.standard.title': 'Szabványos dokumentumok fordítása a főbb európai nyelvekre',
      'service.standard.desc': 'A fordítás hitelesítése: 1 000 RUB Irkutszkban és 1 300 RUB Moszkvában.',

      'price.700': '700 RUB',

      'service.link.docs': 'Dokumentumfordítás →',
      'service.link.passport': 'Útlevélfordítás →',
      'service.link.certificates': 'Anyakönyvi kivonat fordítása →',
      'service.link.notary': 'Közjegyzői hitelesítés →',
      'service.link.transcription': 'Hang- és videóátirat →',

      'cookies.text': 'Cookie-kat használunk a weboldal fejlesztéséhez. Részletek az Adatvédelmi irányelvekben. A weboldal további használatával Ön hozzájárul a cookie-k használatához.',
      'cookies.more': 'További információ',
      'cookies.close': 'Alsó panel bezárása',

      'scroll.down': 'Görgessen le',

      'form.title': 'Tegye fel kérdését',
      'form.name': 'Név',
      'form.phone': 'Telefon',
      'form.email': 'E-mail',
      'form.message': 'Üzenet',
      'form.fileSelect': 'Fájlok kiválasztása',
      'form.fileNotSelected': 'Nincs kiválasztott fájl',
      'form.fileSelected': 'Kiválasztott fájlok:',
      'form.fileLimit': 'Legfeljebb 5 fájl, egyenként legfeljebb 10 MB. Formátumok: PDF, DOC, DOCX, JPG, JPEG, PNG.',
      'form.submit': 'Küldés',
      'form.success': 'Kérését sikeresen elküldtük!',
      'form.error': 'Hiba történt az űrlap küldése közben.',

      'contacts.title': 'Kapcsolat',
      'contacts.text': 'Minden nap 09:00 és 23:00 között vagyunk elérhetők, és munkaidőn kívül is válaszolunk. Írjon nekünk!',

      'cta.writeWhatsapp': 'Írjon nekünk WhatsAppon',
      'cta.writeTelegram': 'Írjon nekünk Telegramon',
      'cta.writeEmail': 'Küldjön nekünk e-mailt',
      'cta.writeViber': 'Írjon nekünk Viberen',
      'cta.writeWechat': 'Írjon nekünk WeChaten',

      'privacy.button': 'Adatvédelmi irányelvek',
      'pay.button': 'Fizessen a szolgáltatásokért kártyával közvetlenül az oldalon',

      'requisites.hideBtn': 'Cégadatok megjelenítése +',
      'requisites.showBtn': 'Cégadatok elrejtése ×',
      'requisites.title': 'Cégadatok',
      'requisites.organization': 'Szervezet',
      'requisites.account': 'Számla',
      'requisites.bankName': 'Bank neve',
      'requisites.companyName': 'Littera Fordítóiroda',

      'pay.products': 'Tételek',
      'pay.productName': 'Fordítás idegen nyelvről/nyelvre',
      'pay.buyer': 'Ügyfél adatai',
      'pay.pay': 'Fizetés',

      'privacy.title': 'A Littera Fordítóiroda adatvédelmi irányelvei',
      'privacy.text': 'Hozzájárulok személyes adataimnak a Littera Fordítóiroda általi kezeléséhez.'
    },

    bg: {
      'hero.title': 'Преводаческа агенция Littera',
      'hero.subtitle': 'Преводи от и на всички езици по света',
      'hero.text': 'Повече от 23 години предлагаме висококачествени преводи от и на езици по целия свят с възможност за нотариално заверение.',

      'cta.writeMax': 'Пишете ни в MAX',
      'cta.leaveRequest': 'Изпратете заявка',

      'nav.about': 'За нас',
      'nav.advantages': 'Предимства',
      'nav.reviews': 'Отзиви',
      'nav.transcription': 'Аудио транскрипция',
      'nav.requisites': 'Данни на фирмата',
      'nav.contacts': 'Контакти',

      'lang.label': 'Език',

      'about.title': 'За нас',
      'about.lead': 'Преводаческа агенция Littera работи на пазара на езикови услуги повече от 23 години',
      'about.text': 'Свържете се с нас за подробна консултация относно преводи, заверка и легализация на документи.',

      'adv.title': '3 причини да изберете нас',
      'adv.1.title': 'Бързо',
      'adv.1.text': 'Преводи в рамките на няколко часа',
      'adv.2.title': 'Достъпни по всяко време',
      'adv.2.text': 'Можете да се свържете с нас по всяко време',
      'adv.3.title': 'Просто',
      'adv.3.text': 'Изпратете ни снимка на документа по имейл или чрез месинджър. Това е достатъчно, за да започнем.',

      'services.title': 'Нашите услуги',
      'services.detail.title': 'Повече за преводаческите услуги на Littera',

      'service.passport.title': 'Превод на страница от паспорт със снимка на основните европейски езици',
      'service.passport.desc': 'Заверка на превода: 1000 RUB в Иркутск и 1300 RUB в Москва.',

      'service.page.title': 'Една преводаческа страница (1800 знака с интервали) на основните европейски езици',
      'service.page.desc': 'Заверка на превода: 1000 RUB в Иркутск и 1300 RUB в Москва.',

      'service.standard.title': 'Превод на стандартни документи на основните европейски езици',
      'service.standard.desc': 'Заверка на превода: 1000 RUB в Иркутск и 1300 RUB в Москва.',

      'price.700': '700 RUB',

      'service.link.docs': 'Превод на документи →',
      'service.link.passport': 'Превод на паспорт →',
      'service.link.certificates': 'Превод на удостоверения →',
      'service.link.notary': 'Нотариална заверка →',
      'service.link.transcription': 'Аудио и видео транскрипция →',

      'cookies.text': 'Използваме бисквитки, за да подобрим сайта. За подробности вижте нашата Политика за поверителност. Продължавайки да използвате сайта, вие се съгласявате с използването на бисквитки.',
      'cookies.more': 'Научете повече',
      'cookies.close': 'Затворете долния панел',

      'scroll.down': 'Превъртете надолу',

      'form.title': 'Задайте ни въпрос',
      'form.name': 'Име',
      'form.phone': 'Телефон',
      'form.email': 'Имейл',
      'form.message': 'Съобщение',
      'form.fileSelect': 'Изберете файлове',
      'form.fileNotSelected': 'Няма избран файл',
      'form.fileSelected': 'Избрани файлове:',
      'form.fileLimit': 'До 5 файла, максимум 10 MB всеки. Формати: PDF, DOC, DOCX, JPG, JPEG, PNG.',
      'form.submit': 'Изпрати',
      'form.success': 'Вашата заявка беше изпратена успешно!',
      'form.error': 'Възникна грешка при изпращането на формуляра.',

      'contacts.title': 'Контакти',
      'contacts.text': 'Достъпни сме всеки ден от 09:00 до 23:00 и отговаряме и извън работно време. Пишете ни!',

      'cta.writeWhatsapp': 'Пишете ни в WhatsApp',
      'cta.writeTelegram': 'Пишете ни в Telegram',
      'cta.writeEmail': 'Изпратете ни имейл',
      'cta.writeViber': 'Пишете ни във Viber',
      'cta.writeWechat': 'Пишете ни в WeChat',

      'privacy.button': 'Политика за поверителност',
      'pay.button': 'Платете услугите с карта директно на сайта',

      'requisites.hideBtn': 'Покажи данните на фирмата +',
      'requisites.showBtn': 'Скрий данните на фирмата ×',
      'requisites.title': 'Данни на фирмата',
      'requisites.organization': 'Организация',
      'requisites.account': 'Сметка',
      'requisites.bankName': 'Име на банката',
      'requisites.companyName': 'Преводаческа агенция Littera',

      'pay.products': 'Артикули',
      'pay.productName': 'Превод от/на чужд език',
      'pay.buyer': 'Данни на клиента',
      'pay.pay': 'Плати',

      'privacy.title': 'Политика за поверителност на преводаческа агенция Littera',
      'privacy.text': 'Давам съгласието си за обработване на личните ми данни от преводаческа агенция Littera.'
    },

    el: {
      'hero.title': 'Μεταφραστικό γραφείο Littera',
      'hero.subtitle': 'Μεταφράσεις από και προς όλες τις γλώσσες του κόσμου',
      'hero.text': 'Για περισσότερα από 23 χρόνια προσφέρουμε μεταφράσεις υψηλής ποιότητας από και προς γλώσσες όλου του κόσμου, με δυνατότητα συμβολαιογραφικής επικύρωσης.',

      'cta.writeMax': 'Γράψτε μας στο MAX',
      'cta.leaveRequest': 'Υποβολή αιτήματος',

      'nav.about': 'Σχετικά με εμάς',
      'nav.advantages': 'Πλεονεκτήματα',
      'nav.reviews': 'Κριτικές',
      'nav.transcription': 'Απομαγνητοφώνηση ήχου',
      'nav.requisites': 'Στοιχεία εταιρείας',
      'nav.contacts': 'Επικοινωνία',

      'lang.label': 'Γλώσσα',

      'about.title': 'Σχετικά με εμάς',
      'about.lead': 'Το μεταφραστικό γραφείο Littera δραστηριοποιείται στην αγορά γλωσσικών υπηρεσιών για περισσότερα από 23 χρόνια',
      'about.text': 'Επικοινωνήστε μαζί μας για λεπτομερή ενημέρωση σχετικά με μεταφράσεις, επικυρώσεις και νομιμοποίηση εγγράφων.',

      'adv.title': '3 λόγοι για να μας επιλέξετε',
      'adv.1.title': 'Γρήγορα',
      'adv.1.text': 'Μεταφράσεις σε λίγες ώρες',
      'adv.2.title': 'Διαθέσιμοι ανά πάσα στιγμή',
      'adv.2.text': 'Μπορείτε να επικοινωνήσετε μαζί μας οποιαδήποτε στιγμή',
      'adv.3.title': 'Απλά',
      'adv.3.text': 'Στείλτε μας φωτογραφία του εγγράφου σας μέσω email ή messenger. Αρκεί για να ξεκινήσουμε.',

      'services.title': 'Οι υπηρεσίες μας',
      'services.detail.title': 'Περισσότερα για τις μεταφραστικές υπηρεσίες της Littera',

      'service.passport.title': 'Μετάφραση σελίδας διαβατηρίου με φωτογραφία στις κύριες ευρωπαϊκές γλώσσες',
      'service.passport.desc': 'Επικύρωση μετάφρασης: 1.000 RUB στο Ιρκούτσκ και 1.300 RUB στη Μόσχα.',

      'service.page.title': 'Μία σελίδα μετάφρασης (1.800 χαρακτήρες με κενά) στις κύριες ευρωπαϊκές γλώσσες',
      'service.page.desc': 'Επικύρωση μετάφρασης: 1.000 RUB στο Ιρκούτσκ και 1.300 RUB στη Μόσχα.',

      'service.standard.title': 'Μετάφραση τυπικών εγγράφων στις κύριες ευρωπαϊκές γλώσσες',
      'service.standard.desc': 'Επικύρωση μετάφρασης: 1.000 RUB στο Ιρκούτσκ και 1.300 RUB στη Μόσχα.',

      'price.700': '700 RUB',

      'service.link.docs': 'Μετάφραση εγγράφων →',
      'service.link.passport': 'Μετάφραση διαβατηρίου →',
      'service.link.certificates': 'Μετάφραση πιστοποιητικών →',
      'service.link.notary': 'Συμβολαιογραφική επικύρωση →',
      'service.link.transcription': 'Απομαγνητοφώνηση ήχου και βίντεο →',

      'cookies.text': 'Χρησιμοποιούμε cookies για να βελτιώσουμε τον ιστότοπο. Για λεπτομέρειες, δείτε την Πολιτική Απορρήτου μας. Συνεχίζοντας να χρησιμοποιείτε τον ιστότοπο, συμφωνείτε με τη χρήση cookies.',
      'cookies.more': 'Μάθετε περισσότερα',
      'cookies.close': 'Κλείσιμο κάτω πίνακα',

      'scroll.down': 'Μετακίνηση προς τα κάτω',

      'form.title': 'Στείλτε μας την ερώτησή σας',
      'form.name': 'Όνομα',
      'form.phone': 'Τηλέφωνο',
      'form.email': 'Email',
      'form.message': 'Μήνυμα',
      'form.fileSelect': 'Επιλογή αρχείων',
      'form.fileNotSelected': 'Δεν έχει επιλεγεί αρχείο',
      'form.fileSelected': 'Επιλεγμένα αρχεία:',
      'form.fileLimit': 'Έως 5 αρχεία, μέγιστο 10 MB το καθένα. Μορφές: PDF, DOC, DOCX, JPG, JPEG, PNG.',
      'form.submit': 'Αποστολή',
      'form.success': 'Το αίτημά σας στάλθηκε με επιτυχία!',
      'form.error': 'Παρουσιάστηκε σφάλμα κατά την αποστολή της φόρμας.',

      'contacts.title': 'Επικοινωνία',
      'contacts.text': 'Είμαστε διαθέσιμοι καθημερινά από τις 09:00 έως τις 23:00 και απαντάμε και εκτός ωραρίου. Γράψτε μας!',

      'cta.writeWhatsapp': 'Γράψτε μας στο WhatsApp',
      'cta.writeTelegram': 'Γράψτε μας στο Telegram',
      'cta.writeEmail': 'Στείλτε μας email',
      'cta.writeViber': 'Γράψτε μας στο Viber',
      'cta.writeWechat': 'Γράψτε μας στο WeChat',

      'privacy.button': 'Πολιτική Απορρήτου',
      'pay.button': 'Πληρώστε τις υπηρεσίες με κάρτα απευθείας στον ιστότοπο',

      'requisites.hideBtn': 'Εμφάνιση στοιχείων εταιρείας +',
      'requisites.showBtn': 'Απόκρυψη στοιχείων εταιρείας ×',
      'requisites.title': 'Στοιχεία εταιρείας',
      'requisites.organization': 'Οργανισμός',
      'requisites.account': 'Λογαριασμός',
      'requisites.bankName': 'Όνομα τράπεζας',
      'requisites.companyName': 'Μεταφραστικό γραφείο Littera',

      'pay.products': 'Είδη',
      'pay.productName': 'Μετάφραση από/προς ξένη γλώσσα',
      'pay.buyer': 'Στοιχεία πελάτη',
      'pay.pay': 'Πληρωμή',

      'privacy.title': 'Πολιτική Απορρήτου του μεταφραστικού γραφείου Littera',
      'privacy.text': 'Συγκατατίθεμαι στην επεξεργασία των προσωπικών μου δεδομένων από το μεταφραστικό γραφείο Littera.'
    },

    tr: {
      'hero.title': 'Littera Tercüme Bürosu',
      'hero.subtitle': 'Dünyanın her dilinden ve her diline çeviri',
      'hero.text': '23 yılı aşkın süredir, noter onayı imkânıyla birlikte dünyanın her dilinden ve her diline yüksek kaliteli çeviriler sunuyoruz.',

      'cta.writeMax': 'MAX üzerinden bize yazın',
      'cta.leaveRequest': 'Talep gönderin',

      'nav.about': 'Hakkımızda',
      'nav.advantages': 'Avantajlar',
      'nav.reviews': 'Yorumlar',
      'nav.transcription': 'Ses transkripsiyonu',
      'nav.requisites': 'Şirket bilgileri',
      'nav.contacts': 'İletişim',

      'lang.label': 'Dil',

      'about.title': 'Hakkımızda',
      'about.lead': 'Littera Tercüme Bürosu 23 yılı aşkın süredir dil hizmetleri pazarında faaliyet göstermektedir',
      'about.text': 'Çeviri, onay ve belge yasallaştırma gereklilikleri hakkında ayrıntılı bilgi için bizimle iletişime geçin.',

      'adv.title': 'Bizi seçmeniz için 3 neden',
      'adv.1.title': 'Hızlı',
      'adv.1.text': 'Birkaç saat içinde çeviriler',
      'adv.2.title': 'Her an ulaşılabilir',
      'adv.2.text': 'Bize istediğiniz zaman ulaşabilirsiniz',
      'adv.3.title': 'Basit',
      'adv.3.text': 'Belgenizin fotoğrafını e-posta veya mesajlaşma uygulamasıyla gönderin. Başlamak için bu yeterli.',

      'services.title': 'Hizmetlerimiz',
      'services.detail.title': 'Littera çeviri hizmetleri hakkında daha fazla bilgi',

      'service.passport.title': 'Fotoğraflı pasaport sayfasının başlıca Avrupa dillerine çevirisi',
      'service.passport.desc': 'Çevirinin onaylanması: Irkutsk’ta 1.000 RUB, Moskova’da 1.300 RUB.',

      'service.page.title': 'Başlıca Avrupa dillerine bir çeviri sayfası (boşluklar dahil 1.800 karakter)',
      'service.page.desc': 'Çevirinin onaylanması: Irkutsk’ta 1.000 RUB, Moskova’da 1.300 RUB.',

      'service.standard.title': 'Standart belgelerin başlıca Avrupa dillerine çevirisi',
      'service.standard.desc': 'Çevirinin onaylanması: Irkutsk’ta 1.000 RUB, Moskova’da 1.300 RUB.',

      'price.700': '700 RUB',

      'service.link.docs': 'Belge çevirisi →',
      'service.link.passport': 'Pasaport çevirisi →',
      'service.link.certificates': 'Sertifika çevirisi →',
      'service.link.notary': 'Noter onayı →',
      'service.link.transcription': 'Ses ve video transkripsiyonu →',

      'cookies.text': 'Web sitesini geliştirmek için çerezler kullanıyoruz. Ayrıntılar için Gizlilik Politikamıza bakın. Siteyi kullanmaya devam ederek çerez kullanımını kabul etmiş olursunuz.',
      'cookies.more': 'Daha fazla bilgi',
      'cookies.close': 'Alt paneli kapat',

      'scroll.down': 'Aşağı kaydır',

      'form.title': 'Sorunuzu bize iletin',
      'form.name': 'Ad',
      'form.phone': 'Telefon',
      'form.email': 'E-posta',
      'form.message': 'Mesaj',
      'form.fileSelect': 'Dosya seç',
      'form.fileNotSelected': 'Dosya seçilmedi',
      'form.fileSelected': 'Seçilen dosyalar:',
      'form.fileLimit': 'En fazla 5 dosya, her biri en fazla 10 MB. Formatlar: PDF, DOC, DOCX, JPG, JPEG, PNG.',
      'form.submit': 'Gönder',
      'form.success': 'Talebiniz başarıyla gönderildi!',
      'form.error': 'Form gönderilirken bir hata oluştu.',

      'contacts.title': 'İletişim',
      'contacts.text': 'Her gün 09:00–23:00 arası hizmetinizdeyiz ve mesai dışında da yanıt veriyoruz. Bize yazın!',

      'cta.writeWhatsapp': 'WhatsApp’tan bize yazın',
      'cta.writeTelegram': 'Telegram’dan bize yazın',
      'cta.writeEmail': 'Bize e-posta gönderin',
      'cta.writeViber': 'Viber’dan bize yazın',
      'cta.writeWechat': 'WeChat’ten bize yazın',

      'privacy.button': 'Gizlilik Politikası',
      'pay.button': 'Hizmetler için doğrudan sitede kartla ödeyin',

      'requisites.hideBtn': 'Şirket bilgilerini göster +',
      'requisites.showBtn': 'Şirket bilgilerini gizle ×',
      'requisites.title': 'Şirket bilgileri',
      'requisites.organization': 'Kuruluş',
      'requisites.account': 'Hesap',
      'requisites.bankName': 'Banka adı',
      'requisites.companyName': 'Littera Tercüme Bürosu',

      'pay.products': 'Ürünler',
      'pay.productName': 'Yabancı dilden/dile çeviri',
      'pay.buyer': 'Müşteri bilgileri',
      'pay.pay': 'Öde',

      'privacy.title': 'Littera Tercüme Bürosu Gizlilik Politikası',
      'privacy.text': 'Kişisel verilerimin Littera Tercüme Bürosu tarafından işlenmesine onay veriyorum.'
    },

    zh: {
      'hero.title': 'Littera 翻译局',
      'hero.subtitle': '面向世界各语言的翻译服务',
      'hero.text': '23 年多以来，我们提供高质量的多语种翻译服务，并可办理公证认证。',

      'cta.writeMax': '在 MAX 上联系我们',
      'cta.leaveRequest': '提交申请',

      'nav.about': '关于我们',
      'nav.advantages': '优势',
      'nav.reviews': '客户评价',
      'nav.transcription': '音频转写',
      'nav.requisites': '公司信息',
      'nav.contacts': '联系方式',

      'lang.label': '语言',

      'about.title': '关于我们',
      'about.lead': 'Littera 翻译局在语言服务市场已有 23 年以上的经验',
      'about.text': '请联系我们，获取有关翻译、公证认证及文件合法化的详细咨询。',

      'adv.title': '选择我们的 3 个理由',
      'adv.1.title': '高效',
      'adv.1.text': '数小时内完成翻译',
      'adv.2.title': '随时在线',
      'adv.2.text': '您可以随时联系我们',
      'adv.3.title': '简单',
      'adv.3.text': '通过电子邮件或即时通讯发送文件照片即可，足以开始办理。',

      'services.title': '我们的服务',
      'services.detail.title': '了解更多 Littera 翻译服务',

      'service.passport.title': '带照片护照页翻译为主要欧洲语言',
      'service.passport.desc': '翻译公证：伊尔库茨克 1000 卢布，莫斯科 1300 卢布。',

      'service.page.title': '一页翻译（含空格 1800 字符）译为主要欧洲语言',
      'service.page.desc': '翻译公证：伊尔库茨克 1000 卢布，莫斯科 1300 卢布。',

      'service.standard.title': '标准文件翻译为主要欧洲语言',
      'service.standard.desc': '翻译公证：伊尔库茨克 1000 卢布，莫斯科 1300 卢布。',

      'price.700': '700 卢布',

      'service.link.docs': '文件翻译 →',
      'service.link.passport': '护照翻译 →',
      'service.link.certificates': '证明翻译 →',
      'service.link.notary': '公证认证 →',
      'service.link.transcription': '音频和视频转写 →',

      'cookies.text': '我们使用 Cookie 来改善网站。详情请参阅我们的隐私政策。继续使用本网站即表示您同意使用 Cookie。',
      'cookies.more': '了解更多',
      'cookies.close': '关闭底部面板',

      'scroll.down': '向下滚动',

      'form.title': '向我们提问',
      'form.name': '姓名',
      'form.phone': '电话',
      'form.email': '电子邮件',
      'form.message': '留言',
      'form.fileSelect': '选择文件',
      'form.fileNotSelected': '未选择文件',
      'form.fileSelected': '已选择文件：',
      'form.fileLimit': '最多 5 个文件，每个不超过 10 MB。格式：PDF、DOC、DOCX、JPG、JPEG、PNG。',
      'form.submit': '发送',
      'form.success': '您的申请已成功发送！',
      'form.error': '发送表单时发生错误。',

      'contacts.title': '联系方式',
      'contacts.text': '我们每天 09:00 至 23:00 为您服务，非工作时间也会回复。欢迎联系我们！',

      'cta.writeWhatsapp': '通过 WhatsApp 联系我们',
      'cta.writeTelegram': '通过 Telegram 联系我们',
      'cta.writeEmail': '给我们发送电子邮件',
      'cta.writeViber': '通过 Viber 联系我们',
      'cta.writeWechat': '通过微信联系我们',

      'privacy.button': '隐私政策',
      'pay.button': '直接在网站上使用银行卡支付服务费用',

      'requisites.hideBtn': '显示公司信息 +',
      'requisites.showBtn': '隐藏公司信息 ×',
      'requisites.title': '公司信息',
      'requisites.organization': '组织',
      'requisites.account': '账户',
      'requisites.bankName': '银行名称',
      'requisites.companyName': 'Littera 翻译局',

      'pay.products': '商品',
      'pay.productName': '外语互译',
      'pay.buyer': '客户信息',
      'pay.pay': '支付',

      'privacy.title': 'Littera 翻译局隐私政策',
      'privacy.text': '我同意 Littera 翻译局处理我的个人数据。'
    },

    ja: {
      'hero.title': 'Littera 翻訳事務所',
      'hero.subtitle': '世界のあらゆる言語への翻訳・からの翻訳',
      'hero.text': '23 年以上にわたり、公証認証の可能性を含め、世界の言語への高品質な翻訳サービスを提供しています。',

      'cta.writeMax': 'MAX でお問い合わせ',
      'cta.leaveRequest': 'お申し込み',

      'nav.about': '会社概要',
      'nav.advantages': '強み',
      'nav.reviews': 'お客様の声',
      'nav.transcription': '音声文字起こし',
      'nav.requisites': '会社情報',
      'nav.contacts': 'お問い合わせ',

      'lang.label': '言語',

      'about.title': '会社概要',
      'about.lead': 'Littera 翻訳事務所は 23 年以上にわたり言語サービス市場で事業を展開しています',
      'about.text': '翻訳、認証、書類の合法化に関する詳細なご相談はお問い合わせください。',

      'adv.title': '選ばれる 3 つの理由',
      'adv.1.title': '迅速',
      'adv.1.text': '数時間以内に翻訳',
      'adv.2.title': 'いつでも対応',
      'adv.2.text': 'いつでもお問い合わせいただけます',
      'adv.3.title': '簡単',
      'adv.3.text': '書類の写真をメールまたはメッセンジャーでお送りください。それだけで始められます。',

      'services.title': 'サービス一覧',
      'services.detail.title': 'Littera の翻訳サービスについて',

      'service.passport.title': '写真付きパスポートページの主要ヨーロッパ言語への翻訳',
      'service.passport.desc': '翻訳の公証認証：イルクーツク 1,000 ルーブル、モスクワ 1,300 ルーブル。',

      'service.page.title': '主要ヨーロッパ言語への 1 ページ翻訳（スペース込み 1,800 文字）',
      'service.page.desc': '翻訳の公証認証：イルクーツク 1,000 ルーブル、モスクワ 1,300 ルーブル。',

      'service.standard.title': '標準書類の主要ヨーロッパ言語への翻訳',
      'service.standard.desc': '翻訳の公証認証：イルクーツク 1,000 ルーブル、モスクワ 1,300 ルーブル。',

      'price.700': '700 ルーブル',

      'service.link.docs': '書類翻訳 →',
      'service.link.passport': 'パスポート翻訳 →',
      'service.link.certificates': '証明書翻訳 →',
      'service.link.notary': '公証認証 →',
      'service.link.transcription': '音声・動画の文字起こし →',

      'cookies.text': '当サイトでは Cookie を使用しています。詳細はプライバシーポリシーをご覧ください。引き続きサイトをご利用いただくことで、Cookie の使用に同意したものとみなされます。',
      'cookies.more': '詳細を見る',
      'cookies.close': '下部パネルを閉じる',

      'scroll.down': '下にスクロール',

      'form.title': 'ご質問をお送りください',
      'form.name': 'お名前',
      'form.phone': '電話番号',
      'form.email': 'メールアドレス',
      'form.message': 'メッセージ',
      'form.fileSelect': 'ファイルを選択',
      'form.fileNotSelected': 'ファイルが選択されていません',
      'form.fileSelected': '選択したファイル：',
      'form.fileLimit': '最大 5 ファイル、各 10 MB まで。形式：PDF、DOC、DOCX、JPG、JPEG、PNG。',
      'form.submit': '送信',
      'form.success': 'お申し込みが正常に送信されました！',
      'form.error': 'フォームの送信中にエラーが発生しました。',

      'contacts.title': 'お問い合わせ',
      'contacts.text': '毎日 09:00 から 23:00 まで対応しております。営業時間外も返信いたします。お気軽にご連絡ください！',

      'cta.writeWhatsapp': 'WhatsApp でお問い合わせ',
      'cta.writeTelegram': 'Telegram でお問い合わせ',
      'cta.writeEmail': 'メールを送信',
      'cta.writeViber': 'Viber でお問い合わせ',
      'cta.writeWechat': 'WeChat でお問い合わせ',

      'privacy.button': 'プライバシーポリシー',
      'pay.button': 'サイト上でカード決済',

      'requisites.hideBtn': '会社情報を表示 +',
      'requisites.showBtn': '会社情報を隠す ×',
      'requisites.title': '会社情報',
      'requisites.organization': '組織',
      'requisites.account': '口座',
      'requisites.bankName': '銀行名',
      'requisites.companyName': 'Littera 翻訳事務所',

      'pay.products': '商品',
      'pay.productName': '外国語への/からの翻訳',
      'pay.buyer': 'お客様情報',
      'pay.pay': '支払う',

      'privacy.title': 'Littera 翻訳事務所のプライバシーポリシー',
      'privacy.text': 'Littera 翻訳事務所による個人データの処理に同意します。'
    },

    ko: {
      'hero.title': 'Littera 번역 사무소',
      'hero.subtitle': '세계 모든 언어로의 번역 및 번역',
      'hero.text': '23년 이상 세계 각국 언어로 고품질 번역 서비스를 제공하며 공증 인증도 가능합니다.',

      'cta.writeMax': 'MAX로 문의하기',
      'cta.leaveRequest': '요청 보내기',

      'nav.about': '회사 소개',
      'nav.advantages': '장점',
      'nav.reviews': '고객 후기',
      'nav.transcription': '오디오 전사',
      'nav.requisites': '회사 정보',
      'nav.contacts': '연락처',

      'lang.label': '언어',

      'about.title': '회사 소개',
      'about.lead': 'Littera 번역 사무소는 23년 이상 언어 서비스 시장에서 활동해 왔습니다',
      'about.text': '번역, 인증 및 문서 합법화 요건에 대한 자세한 상담을 원하시면 문의해 주세요.',

      'adv.title': '저희를 선택해야 하는 3가지 이유',
      'adv.1.title': '신속',
      'adv.1.text': '몇 시간 내 번역',
      'adv.2.title': '언제나 연락 가능',
      'adv.2.text': '언제든지 연락하실 수 있습니다',
      'adv.3.title': '간편',
      'adv.3.text': '문서 사진을 이메일이나 메신저로 보내주세요. 시작하기에 충분합니다.',

      'services.title': '서비스 목록',
      'services.detail.title': 'Littera 번역 서비스 자세히 보기',

      'service.passport.title': '사진이 있는 여권 페이지의 주요 유럽 언어 번역',
      'service.passport.desc': '번역 공증: 이르쿠츠크 1,000 RUB, 모스크바 1,300 RUB.',

      'service.page.title': '주요 유럽 언어로 1페이지 번역(공백 포함 1,800자)',
      'service.page.desc': '번역 공증: 이르쿠츠크 1,000 RUB, 모스크바 1,300 RUB.',

      'service.standard.title': '표준 문서의 주요 유럽 언어 번역',
      'service.standard.desc': '번역 공증: 이르쿠츠크 1,000 RUB, 모스크바 1,300 RUB.',

      'price.700': '700 RUB',

      'service.link.docs': '문서 번역 →',
      'service.link.passport': '여권 번역 →',
      'service.link.certificates': '증명서 번역 →',
      'service.link.notary': '공증 인증 →',
      'service.link.transcription': '오디오 및 비디오 전사 →',

      'cookies.text': '당사는 웹사이트 개선을 위해 쿠키를 사용합니다. 자세한 내용은 개인정보 처리방침을 참조하세요. 사이트를 계속 이용하시면 쿠키 사용에 동의하는 것으로 간주됩니다.',
      'cookies.more': '자세히 보기',
      'cookies.close': '하단 패널 닫기',

      'scroll.down': '아래로 스크롤',

      'form.title': '질문을 보내주세요',
      'form.name': '이름',
      'form.phone': '전화번호',
      'form.email': '이메일',
      'form.message': '메시지',
      'form.fileSelect': '파일 선택',
      'form.fileNotSelected': '선택된 파일 없음',
      'form.fileSelected': '선택한 파일:',
      'form.fileLimit': '최대 5개 파일, 각 10MB 이하. 형식: PDF, DOC, DOCX, JPG, JPEG, PNG.',
      'form.submit': '보내기',
      'form.success': '요청이 성공적으로 전송되었습니다!',
      'form.error': '양식 전송 중 오류가 발생했습니다.',

      'contacts.title': '연락처',
      'contacts.text': '매일 09:00부터 23:00까지 상담 가능하며 업무 시간 외에도 답변드립니다. 문의해 주세요!',

      'cta.writeWhatsapp': 'WhatsApp으로 문의하기',
      'cta.writeTelegram': 'Telegram으로 문의하기',
      'cta.writeEmail': '이메일 보내기',
      'cta.writeViber': 'Viber로 문의하기',
      'cta.writeWechat': 'WeChat으로 문의하기',

      'privacy.button': '개인정보 처리방침',
      'pay.button': '웹사이트에서 카드로 서비스 결제',

      'requisites.hideBtn': '회사 정보 표시 +',
      'requisites.showBtn': '회사 정보 숨기기 ×',
      'requisites.title': '회사 정보',
      'requisites.organization': '조직',
      'requisites.account': '계좌',
      'requisites.bankName': '은행명',
      'requisites.companyName': 'Littera 번역 사무소',

      'pay.products': '상품',
      'pay.productName': '외국어로/외국어에서 번역',
      'pay.buyer': '고객 정보',
      'pay.pay': '결제',

      'privacy.title': 'Littera 번역 사무소 개인정보 처리방침',
      'privacy.text': 'Littera 번역 사무소의 개인정보 처리에 동의합니다.'
    },

    ar: {
      'hero.title': 'مكتب الترجمة Littera',
      'hero.subtitle': 'ترجمات من وإلى جميع لغات العالم',
      'hero.text': 'منذ أكثر من 23 عامًا نقدم ترجمات عالية الجودة من وإلى لغات العالم كافة مع إمكانية التصديق الرسمي.',

      'cta.writeMax': 'راسلونا على MAX',
      'cta.leaveRequest': 'إرسال طلب',

      'nav.about': 'من نحن',
      'nav.advantages': 'المزايا',
      'nav.reviews': 'التقييمات',
      'nav.transcription': 'نسخ الصوت',
      'nav.requisites': 'بيانات الشركة',
      'nav.contacts': 'جهات الاتصال',

      'lang.label': 'اللغة',

      'about.title': 'من نحن',
      'about.lead': 'يعمل مكتب الترجمة Littera في سوق الخدمات اللغوية منذ أكثر من 23 عامًا',
      'about.text': 'تواصلوا معنا للحصول على استشارة مفصلة حول الترجمة والتصديق وتوثيق المستندات.',

      'adv.title': '3 أسباب لاختيارنا',
      'adv.1.title': 'سرعة',
      'adv.1.text': 'ترجمات خلال ساعات قليلة',
      'adv.2.title': 'متاحون على مدار الساعة',
      'adv.2.text': 'يمكنكم التواصل معنا في أي وقت',
      'adv.3.title': 'بساطة',
      'adv.3.text': 'أرسلوا لنا صورة المستند عبر البريد الإلكتروني أو المراسلة. هذا يكفي للبدء.',

      'services.title': 'خدماتنا',
      'services.detail.title': 'المزيد حول خدمات الترجمة من Littera',

      'service.passport.title': 'ترجمة صفحة جواز السفر مع الصورة إلى اللغات الأوروبية الرئيسية',
      'service.passport.desc': 'التصديق على الترجمة: 1000 روبل في إيركوتسك و1300 روبل في موسكو.',

      'service.page.title': 'صفحة ترجمة واحدة (1800 حرف مع المسافات) إلى اللغات الأوروبية الرئيسية',
      'service.page.desc': 'التصديق على الترجمة: 1000 روبل في إيركوتسك و1300 روبل في موسكو.',

      'service.standard.title': 'ترجمة المستندات القياسية إلى اللغات الأوروبية الرئيسية',
      'service.standard.desc': 'التصديق على الترجمة: 1000 روبل في إيركوتسك و1300 روبل في موسكو.',

      'price.700': '700 روبل',

      'service.link.docs': 'ترجمة المستندات →',
      'service.link.passport': 'ترجمة جواز السفر →',
      'service.link.certificates': 'ترجمة الشهادات →',
      'service.link.notary': 'التصديق الرسمي →',
      'service.link.transcription': 'نسخ الصوت والفيديو →',

      'cookies.text': 'نستخدم ملفات تعريف الارتباط لتحسين الموقع. لمزيد من التفاصيل، راجعوا سياسة الخصوصية لدينا. باستمراركم في استخدام الموقع، فإنكم توافقون على استخدام ملفات تعريف الارتباط.',
      'cookies.more': 'اعرف المزيد',
      'cookies.close': 'إغلاق اللوحة السفلية',

      'scroll.down': 'التمرير لأسفل',

      'form.title': 'أرسلوا لنا سؤالكم',
      'form.name': 'الاسم',
      'form.phone': 'الهاتف',
      'form.email': 'البريد الإلكتروني',
      'form.message': 'الرسالة',
      'form.fileSelect': 'اختيار الملفات',
      'form.fileNotSelected': 'لم يتم اختيار أي ملف',
      'form.fileSelected': 'الملفات المحددة:',
      'form.fileLimit': 'حتى 5 ملفات، بحد أقصى 10 ميغابايت لكل ملف. الصيغ: PDF، DOC، DOCX، JPG، JPEG، PNG.',
      'form.submit': 'إرسال',
      'form.success': 'تم إرسال طلبكم بنجاح!',
      'form.error': 'حدث خطأ أثناء إرسال النموذج.',

      'contacts.title': 'جهات الاتصال',
      'contacts.text': 'نحن متاحون يوميًا من 09:00 حتى 23:00 ونرد أيضًا خارج ساعات العمل. راسلونا!',

      'cta.writeWhatsapp': 'راسلونا على WhatsApp',
      'cta.writeTelegram': 'راسلونا على Telegram',
      'cta.writeEmail': 'أرسلوا لنا بريدًا إلكترونيًا',
      'cta.writeViber': 'راسلونا على Viber',
      'cta.writeWechat': 'راسلونا على WeChat',

      'privacy.button': 'سياسة الخصوصية',
      'pay.button': 'ادفعوا مقابل الخدمات بالبطاقة مباشرة على الموقع',

      'requisites.hideBtn': 'إظهار بيانات الشركة +',
      'requisites.showBtn': 'إخفاء بيانات الشركة ×',
      'requisites.title': 'بيانات الشركة',
      'requisites.organization': 'المنظمة',
      'requisites.account': 'الحساب',
      'requisites.bankName': 'اسم البنك',
      'requisites.companyName': 'مكتب الترجمة Littera',

      'pay.products': 'العناصر',
      'pay.productName': 'ترجمة من/إلى لغة أجنبية',
      'pay.buyer': 'بيانات العميل',
      'pay.pay': 'دفع',

      'privacy.title': 'سياسة الخصوصية لمكتب الترجمة Littera',
      'privacy.text': 'أوافق على معالجة بياناتي الشخصية من قبل مكتب الترجمة Littera.'
    },

    hr: {
      'hero.title': 'Prevoditeljski ured Littera',
      'hero.subtitle': 'Prijevodi s i na sve jezike svijeta',
      'hero.text': 'Više od 23 godine nudimo visokokvalitetne prijevode s i na jezike cijeloga svijeta uz mogućnost javnobilježničke ovjere.',

      'cta.writeMax': 'Pišite nam na MAX',
      'cta.leaveRequest': 'Pošaljite upit',

      'nav.about': 'O nama',
      'nav.advantages': 'Prednosti',
      'nav.reviews': 'Recenzije',
      'nav.transcription': 'Transkripcija zvuka',
      'nav.requisites': 'Podaci tvrtke',
      'nav.contacts': 'Kontakt',

      'lang.label': 'Jezik',

      'about.title': 'O nama',
      'about.lead': 'Prevoditeljski ured Littera djeluje na tržištu jezičnih usluga više od 23 godine',
      'about.text': 'Kontaktirajte nas za detaljne savjete o prijevodu, ovjeri i legalizaciji dokumenata.',

      'adv.title': '3 razloga zašto odabrati nas',
      'adv.1.title': 'Brzo',
      'adv.1.text': 'Prijevodi u roku od nekoliko sati',
      'adv.2.title': 'Dostupni u svako doba',
      'adv.2.text': 'Možete nas kontaktirati u bilo kojem trenutku',
      'adv.3.title': 'Jednostavno',
      'adv.3.text': 'Pošaljite nam fotografiju dokumenta e-poštom ili putem messengera. To je dovoljno za početak.',

      'services.title': 'Naše usluge',
      'services.detail.title': 'Više o prevoditeljskim uslugama Littera',

      'service.passport.title': 'Prijevod stranice putovnice sa fotografijom na glavne europske jezike',
      'service.passport.desc': 'Ovjera prijevoda: 1000 RUB u Irkutsku i 1300 RUB u Moskvi.',

      'service.page.title': 'Jedna stranica prijevoda (1800 znakova s razmacima) na glavne europske jezike',
      'service.page.desc': 'Ovjera prijevoda: 1000 RUB u Irkutsku i 1300 RUB u Moskvi.',

      'service.standard.title': 'Prijevod standardnih dokumenata na glavne europske jezike',
      'service.standard.desc': 'Ovjera prijevoda: 1000 RUB u Irkutsku i 1300 RUB u Moskvi.',

      'price.700': '700 RUB',

      'service.link.docs': 'Prijevod dokumenata →',
      'service.link.passport': 'Prijevod putovnice →',
      'service.link.certificates': 'Prijevod certifikata →',
      'service.link.notary': 'Javnobilježnička ovjera →',
      'service.link.transcription': 'Transkripcija zvuka i videa →',

      'cookies.text': 'Koristimo kolačiće za poboljšanje web stranice. Za detalje pogledajte našu Pravila privatnosti. Nastavkom korištenja ove web stranice pristajete na upotrebu kolačića.',
      'cookies.more': 'Saznajte više',
      'cookies.close': 'Zatvori donju ploču',

      'scroll.down': 'Pomakni se prema dolje',

      'form.title': 'Pošaljite nam svoje pitanje',
      'form.name': 'Ime',
      'form.phone': 'Telefon',
      'form.email': 'E-pošta',
      'form.message': 'Poruka',
      'form.fileSelect': 'Odaberi datoteke',
      'form.fileNotSelected': 'Nije odabrana datoteka',
      'form.fileSelected': 'Odabrane datoteke:',
      'form.fileLimit': 'Do 5 datoteka, najviše 10 MB svaka. Formati: PDF, DOC, DOCX, JPG, JPEG, PNG.',
      'form.submit': 'Pošalji',
      'form.success': 'Vaš upit je uspješno poslan!',
      'form.error': 'Došlo je do pogreške prilikom slanja obrasca.',

      'contacts.title': 'Kontakt',
      'contacts.text': 'Dostupni smo svakodnevno od 09:00 do 23:00 i odgovaramo i izvan radnog vremena. Pišite nam!',

      'cta.writeWhatsapp': 'Pišite nam na WhatsApp',
      'cta.writeTelegram': 'Pišite nam na Telegram',
      'cta.writeEmail': 'Pošaljite nam e-poštu',
      'cta.writeViber': 'Pišite nam na Viber',
      'cta.writeWechat': 'Pišite nam na WeChat',

      'privacy.button': 'Pravila privatnosti',
      'pay.button': 'Platite usluge karticom izravno na web stranici',

      'requisites.hideBtn': 'Prikaži podatke tvrtke +',
      'requisites.showBtn': 'Sakrij podatke tvrtke ×',
      'requisites.title': 'Podaci tvrtke',
      'requisites.organization': 'Organizacija',
      'requisites.account': 'Račun',
      'requisites.bankName': 'Naziv banke',
      'requisites.companyName': 'Prevoditeljski ured Littera',

      'pay.products': 'Artikli',
      'pay.productName': 'Prijevod s/na strani jezik',
      'pay.buyer': 'Podaci klijenta',
      'pay.pay': 'Plati',

      'privacy.title': 'Pravila privatnosti prevoditeljskog ureda Littera',
      'privacy.text': 'Dajem suglasnost za obradu mojih osobnih podataka od strane prevoditeljskog ureda Littera.'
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

  /* Хранилище оригинальных текстов для узлов (WeakMap по самому узлу). */
  var originalNodeText = new WeakMap();
  var originalAttrs = new WeakMap();

  function getValue(key) {
    if (currentLang === 'ru') {
      return null;
    }
    return (DICT[currentLang] && DICT[currentLang][key]) || null;
  }

  /* Замена текста в элементах data-i18n с учётом вложенной разметки.
     Оригинал сохраняется у каждого текстового узла; если ключ отсутствует —
     восстанавливается оригинал, а не перезаписывается чужим текстом. */
  function applyKeyedText(root) {
    if (!root || !root.querySelectorAll) {
      return;
    }

    root.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      var translated = getValue(key);
      var isOriginal = (currentLang === 'ru') || !translated;
      var value = isOriginal ? null : translated;

      // Собираем текстовые узлы, которые не принадлежат вложенным data-no-translate
      var textNodes = [];
      (function walk(node) {
        if (!node) { return; }
        for (var i = 0; i < node.childNodes.length; i++) {
          var child = node.childNodes[i];
          if (child.nodeType === 3) {
            textNodes.push(child);
          } else if (child.nodeType === 1) {
            if (child.hasAttribute && child.hasAttribute('data-no-translate')) {
              continue;
            }
            walk(child);
          }
        }
      })(el);

      if (isOriginal) {
        // Восстанавливаем сохранённые оригиналы
        textNodes.forEach(function (tn) {
          if (originalNodeText.has(tn)) {
            tn.nodeValue = originalNodeText.get(tn);
          }
        });
        return;
      }

      // Переводим: первый текстовый узел получает значение, остальные — пустые
      var first = true;
      textNodes.forEach(function (tn) {
        if (!originalNodeText.has(tn)) {
          originalNodeText.set(tn, tn.nodeValue);
        }
        if (first) {
          tn.nodeValue = value;
          first = false;
        } else {
          tn.nodeValue = '';
        }
      });

      // Если в элементе вообще нет текстовых узлов (например, только бренд-span),
      // добавляем текстовый узел перед первым дочерним элементом.
      if (!textNodes.length) {
        var textNode = document.createTextNode(value);
        el.insertBefore(textNode, el.firstChild);
        originalNodeText.set(textNode, '');
      }
    });
  }

  function applyAttributes(root) {
    if (!root || !root.querySelectorAll) {
      return;
    }

    var attrs = ['placeholder', 'aria-label', 'title', 'alt'];
    var selector = '[data-i18n-placeholder], [data-i18n-title], [data-i18n-aria-label], [data-i18n-alt]';
    var nodes = root.querySelectorAll(selector);

    nodes.forEach(function (el) {
      attrs.forEach(function (attr) {
        var key = el.getAttribute('data-i18n-' + attr);
        if (!key) { return; }

        var store = originalAttrs.get(el) || {};
        if (!(attr in store)) {
          store[attr] = el.getAttribute(attr) || '';
        }
        originalAttrs.set(el, store);

        var translated = getValue(key);
        if (currentLang === 'ru' || !translated) {
          el.setAttribute(attr, store[attr]);
        } else {
          el.setAttribute(attr, translated);
        }
      });
    });
  }

  function carryLanguage(root) {
    (root || document).querySelectorAll('a[href]').forEach(function (a) {
      var href = a.getAttribute('href');
      if (!href || href.charAt(0) === '#' ||
          /^(mailto:|tel:|javascript:|https?:|data:|viber:|weixin:)/i.test(href)) {
        return;
      }
      try {
        var u = new URL(href, window.location.href);
        if (u.origin !== window.location.origin) { return; }

        if (currentLang === 'ru') {
          u.searchParams.delete(PARAM_KEY);
        } else {
          u.searchParams.set(PARAM_KEY, currentLang);
        }
        a.setAttribute('href', u.pathname + u.search + u.hash);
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

    document.querySelectorAll('.littera-lang-dropdown a[data-lang]').forEach(function (a) {
      a.setAttribute('aria-current', a.getAttribute('data-lang') === currentLang ? 'true' : 'false');
    });
  }

  function chooseLanguage(next) {
    currentLang = validLang(next);
    try { localStorage.setItem(STORAGE_KEY, currentLang); } catch (e) {}

    var url = new URL(window.location.href);
    if (currentLang === 'ru') {
      url.searchParams.delete(PARAM_KEY);
    } else {
      url.searchParams.set(PARAM_KEY, currentLang);
    }
    window.history.replaceState({}, '', url.pathname + url.search + url.hash);

    render(document);

    document.dispatchEvent(new CustomEvent('littera:languagechange', {
      detail: { lang: currentLang }
    }));
  }

  function init() {
    render(document);

    document.addEventListener('click', function (event) {
      var link = event.target.closest('.littera-lang-dropdown a[data-lang]');
      if (!link) { return; }
      event.preventDefault();
      chooseLanguage(link.getAttribute('data-lang'));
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
      observer.observe(document.body, { childList: true, subtree: true });
    }
  }

  /* Публичное API. */
  window.LitteraI18n = {
    getLanguage: function () { return currentLang; },

    setLanguage: chooseLanguage,

    refresh: function () { render(document); },

    languages: LANGS.slice(),

    /* Вернуть строку по ключу (с учётом текущего языка). */
    t: function (key) {
      if (currentLang === 'ru') {
        return null;
      }
      return getValue(key);
    },

    /* Локализованная подпись для выбранных файлов. */
    formatFileCount: function (n) {
      var base = getValue('form.fileSelected');
      if (!base) {
        return null;
      }
      return base + ' ' + String(n);
    }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();