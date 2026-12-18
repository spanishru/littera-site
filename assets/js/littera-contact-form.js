(function () {
  'use strict';

  var MAX_FILES = 5;
  var MAX_SIZE = 10 * 1024 * 1024;
  var ALLOWED = /\.(pdf|doc|docx|jpg|jpeg|png)$/i;
  var MESSAGES = {
    ru: {remove:'Удалить', selected:'Выбрано файлов: {n}', none:'Файл не выбран', count:'Можно прикрепить не более 5 файлов.', size:'Размер каждого файла не должен превышать 10 МБ.', type:'Недопустимый формат файла. Разрешены PDF, DOC, DOCX, JPG, JPEG и PNG.', phone:'Проверьте номер телефона.', email:'Введите корректный адрес электронной почты.', required:'Поле обязательно для заполнения.', success:'Форма успешно отправлена!', error:'Не удалось отправить форму. Проверьте данные и попробуйте ещё раз.'},
    en: {remove:'Remove', selected:'Files selected: {n}', none:'No file selected', count:'You can attach no more than 5 files.', size:'Each file must not exceed 10 MB.', type:'Unsupported file type. Allowed: PDF, DOC, DOCX, JPG, JPEG and PNG.', phone:'Please check the phone number.', email:'Enter a valid email address.', required:'This field is required.', success:'Your form has been submitted successfully!', error:'The form could not be submitted. Please check the details and try again.'},
    de: {remove:'Entfernen', selected:'Ausgewählte Dateien: {n}', none:'Keine Datei ausgewählt', count:'Sie können höchstens 5 Dateien anhängen.', size:'Jede Datei darf höchstens 10 MB groß sein.', type:'Nicht unterstütztes Dateiformat. Erlaubt sind PDF, DOC, DOCX, JPG, JPEG und PNG.', phone:'Bitte überprüfen Sie die Telefonnummer.', email:'Geben Sie eine gültige E-Mail-Adresse ein.', required:'Dieses Feld ist erforderlich.', success:'Das Formular wurde erfolgreich gesendet!', error:'Das Formular konnte nicht gesendet werden. Bitte prüfen Sie Ihre Angaben.'},
    sk: {remove:'Odstrániť', selected:'Vybrané súbory: {n}', none:'Nie je vybraný žiadny súbor', count:'Môžete priložiť najviac 5 súborov.', size:'Každý súbor môže mať najviac 10 MB.', type:'Nepodporovaný formát. Povolené: PDF, DOC, DOCX, JPG, JPEG a PNG.', phone:'Skontrolujte telefónne číslo.', email:'Zadajte platnú e-mailovú adresu.', required:'Toto pole je povinné.', success:'Formulár bol úspešne odoslaný!', error:'Formulár sa nepodarilo odoslať. Skontrolujte údaje a skúste znova.'},
    cs: {remove:'Odstranit', selected:'Vybrané soubory: {n}', none:'Není vybrán žádný soubor', count:'Můžete přiložit nejvýše 5 souborů.', size:'Každý soubor může mít maximálně 10 MB.', type:'Nepodporovaný formát. Povolené: PDF, DOC, DOCX, JPG, JPEG a PNG.', phone:'Zkontrolujte telefonní číslo.', email:'Zadejte platnou e-mailovou adresu.', required:'Toto pole je povinné.', success:'Formulář byl úspěšně odeslán!', error:'Formulář se nepodařilo odeslat. Zkontrolujte údaje a zkuste to znovu.'},
    pl: {remove:'Usuń', selected:'Wybrane pliki: {n}', none:'Nie wybrano pliku', count:'Można załączyć maksymalnie 5 plików.', size:'Każdy plik może mieć maksymalnie 10 MB.', type:'Nieobsługiwany format. Dozwolone: PDF, DOC, DOCX, JPG, JPEG i PNG.', phone:'Sprawdź numer telefonu.', email:'Wprowadź prawidłowy adres e-mail.', required:'To pole jest wymagane.', success:'Formularz został wysłany pomyślnie!', error:'Nie udało się wysłać formularza. Sprawdź dane i spróbuj ponownie.'},
    fr: {remove:'Supprimer', selected:'Fichiers sélectionnés : {n}', none:'Aucun fichier sélectionné', count:'Vous pouvez joindre 5 fichiers au maximum.', size:'Chaque fichier ne doit pas dépasser 10 Mo.', type:'Format non pris en charge. Formats autorisés : PDF, DOC, DOCX, JPG, JPEG et PNG.', phone:'Vérifiez le numéro de téléphone.', email:'Saisissez une adresse e-mail valide.', required:'Ce champ est obligatoire.', success:'Le formulaire a été envoyé avec succès !', error:'Impossible d’envoyer le formulaire. Vérifiez les informations et réessayez.'},
    es: {remove:'Eliminar', selected:'Archivos seleccionados: {n}', none:'No se ha seleccionado ningún archivo', count:'Puede adjuntar un máximo de 5 archivos.', size:'Cada archivo no debe superar los 10 MB.', type:'Formato no admitido. Permitidos: PDF, DOC, DOCX, JPG, JPEG y PNG.', phone:'Compruebe el número de teléfono.', email:'Introduzca una dirección de correo electrónico válida.', required:'Este campo es obligatorio.', success:'¡El formulario se ha enviado correctamente!', error:'No se pudo enviar el formulario. Compruebe los datos e inténtelo de nuevo.'},
    it: {remove:'Rimuovi', selected:'File selezionati: {n}', none:'Nessun file selezionato', count:'È possibile allegare al massimo 5 file.', size:'Ogni file non deve superare 10 MB.', type:'Formato non supportato. Formati consentiti: PDF, DOC, DOCX, JPG, JPEG e PNG.', phone:'Controlla il numero di telefono.', email:'Inserisci un indirizzo e-mail valido.', required:'Questo campo è obbligatorio.', success:'Il modulo è stato inviato correttamente!', error:'Impossibile inviare il modulo. Controlla i dati e riprova.'},
    zh: {remove:'删除', selected:'已选择文件：{n}', none:'未选择文件', count:'最多可附加 5 个文件。', size:'每个文件不得超过 10 MB。', type:'不支持的文件格式。允许 PDF、DOC、DOCX、JPG、JPEG 和 PNG。', phone:'请检查电话号码。', email:'请输入有效的电子邮件地址。', required:'此字段为必填项。', success:'表单已成功提交！', error:'表单提交失败。请检查信息后重试。'},
    pt: {remove:'Remover', selected:'Ficheiros selecionados: {n}', none:'Nenhum ficheiro selecionado', count:'Pode anexar no máximo 5 ficheiros.', size:'Cada ficheiro não pode exceder 10 MB.', type:'Formato não suportado. Permitidos: PDF, DOC, DOCX, JPG, JPEG e PNG.', phone:'Verifique o número de telefone.', email:'Introduza um endereço de e-mail válido.', required:'Este campo é obrigatório.', success:'O formulário foi enviado com sucesso!', error:'Não foi possível enviar o formulário. Verifique os dados e tente novamente.'},
    nl: {remove:'Verwijderen', selected:'Geselecteerde bestanden: {n}', none:'Geen bestand geselecteerd', count:'U kunt maximaal 5 bestanden bijvoegen.', size:'Elk bestand mag maximaal 10 MB groot zijn.', type:'Niet-ondersteund bestandsformaat. Toegestaan: PDF, DOC, DOCX, JPG, JPEG en PNG.', phone:'Controleer het telefoonnummer.', email:'Voer een geldig e-mailadres in.', required:'Dit veld is verplicht.', success:'Het formulier is succesvol verzonden!', error:'Het formulier kon niet worden verzonden. Controleer de gegevens en probeer het opnieuw.'},
    ro: {remove:'Șterge', selected:'Fișiere selectate: {n}', none:'Niciun fișier selectat', count:'Puteți atașa cel mult 5 fișiere.', size:'Fiecare fișier nu poate depăși 10 MB.', type:'Format neacceptat. Sunt permise: PDF, DOC, DOCX, JPG, JPEG și PNG.', phone:'Verificați numărul de telefon.', email:'Introduceți o adresă de e-mail validă.', required:'Acest câmp este obligatoriu.', success:'Formularul a fost trimis cu succes!', error:'Formularul nu a putut fi trimis. Verificați datele și încercați din nou.'},
    hu: {remove:'Eltávolítás', selected:'Kiválasztott fájlok: {n}', none:'Nincs kiválasztott fájl', count:'Legfeljebb 5 fájl csatolható.', size:'Egy fájl mérete legfeljebb 10 MB lehet.', type:'Nem támogatott fájlformátum. Engedélyezett: PDF, DOC, DOCX, JPG, JPEG és PNG.', phone:'Ellenőrizze a telefonszámot.', email:'Adjon meg érvényes e-mail-címet.', required:'A mező kitöltése kötelező.', success:'Az űrlap sikeresen elküldve!', error:'Az űrlapot nem sikerült elküldeni. Ellenőrizze az adatokat, majd próbálja újra.'},
    bg: {remove:'Премахване', selected:'Избрани файлове: {n}', none:'Няма избран файл', count:'Можете да прикачите най-много 5 файла.', size:'Всеки файл трябва да е до 10 MB.', type:'Неподдържан формат. Разрешени са PDF, DOC, DOCX, JPG, JPEG и PNG.', phone:'Проверете телефонния номер.', email:'Въведете валиден имейл адрес.', required:'Това поле е задължително.', success:'Формулярът е изпратен успешно!', error:'Формулярът не беше изпратен. Проверете данните и опитайте отново.'},
    el: {remove:'Αφαίρεση', selected:'Επιλεγμένα αρχεία: {n}', none:'Δεν έχει επιλεγεί αρχείο', count:'Μπορείτε να επισυνάψετε έως 5 αρχεία.', size:'Κάθε αρχείο δεν πρέπει να υπερβαίνει τα 10 MB.', type:'Μη υποστηριζόμενη μορφή. Επιτρέπονται PDF, DOC, DOCX, JPG, JPEG και PNG.', phone:'Ελέγξτε τον αριθμό τηλεφώνου.', email:'Εισαγάγετε έγκυρη διεύθυνση email.', required:'Αυτό το πεδίο είναι υποχρεωτικό.', success:'Η φόρμα υποβλήθηκε με επιτυχία!', error:'Δεν ήταν δυνατή η υποβολή της φόρμας. Ελέγξτε τα στοιχεία και δοκιμάστε ξανά.'},
    tr: {remove:'Kaldır', selected:'Seçilen dosyalar: {n}', none:'Dosya seçilmedi', count:'En fazla 5 dosya ekleyebilirsiniz.', size:'Her dosya en fazla 10 MB olmalıdır.', type:'Desteklenmeyen dosya türü. İzin verilenler: PDF, DOC, DOCX, JPG, JPEG ve PNG.', phone:'Telefon numarasını kontrol edin.', email:'Geçerli bir e-posta adresi girin.', required:'Bu alan zorunludur.', success:'Form başarıyla gönderildi!', error:'Form gönderilemedi. Bilgileri kontrol edip tekrar deneyin.'},
    ja: {remove:'削除', selected:'選択したファイル：{n}', none:'ファイルが選択されていません', count:'添付できるファイルは最大5件です。', size:'各ファイルは10 MB以下にしてください。', type:'対応していないファイル形式です。PDF、DOC、DOCX、JPG、JPEG、PNGを使用できます。', phone:'電話番号を確認してください。', email:'有効なメールアドレスを入力してください。', required:'この項目は必須です。', success:'フォームが正常に送信されました！', error:'フォームを送信できませんでした。入力内容を確認して再試行してください。'},
    ko: {remove:'삭제', selected:'선택한 파일: {n}', none:'선택된 파일이 없습니다', count:'최대 5개 파일을 첨부할 수 있습니다.', size:'각 파일은 10MB를 초과할 수 없습니다.', type:'지원하지 않는 파일 형식입니다. PDF, DOC, DOCX, JPG, JPEG, PNG만 허용됩니다.', phone:'전화번호를 확인해 주세요.', email:'올바른 이메일 주소를 입력해 주세요.', required:'필수 입력 항목입니다.', success:'양식이 성공적으로 전송되었습니다!', error:'양식을 전송하지 못했습니다. 입력 내용을 확인하고 다시 시도해 주세요.'},
    ar: {remove:'إزالة', selected:'الملفات المحددة: {n}', none:'لم يتم اختيار ملف', count:'يمكنك إرفاق 5 ملفات كحد أقصى.', size:'يجب ألا يتجاوز حجم كل ملف 10 ميغابايت.', type:'نوع الملف غير مدعوم. المسموح: PDF وDOC وDOCX وJPG وJPEG وPNG.', phone:'يرجى التحقق من رقم الهاتف.', email:'أدخل عنوان بريد إلكتروني صالحًا.', required:'هذا الحقل مطلوب.', success:'تم إرسال النموذج بنجاح!', error:'تعذر إرسال النموذج. تحقق من البيانات وحاول مرة أخرى.'},
    sv: {remove:'Ta bort', selected:'Valda filer: {n}', none:'Ingen fil har valts', count:'Du kan bifoga högst 5 filer.', size:'Varje fil får vara högst 10 MB.', type:'Filformatet stöds inte. Tillåtna format: PDF, DOC, DOCX, JPG, JPEG och PNG.', phone:'Kontrollera telefonnumret.', email:'Ange en giltig e-postadress.', required:'Det här fältet är obligatoriskt.', success:'Formuläret har skickats!', error:'Det gick inte att skicka formuläret. Kontrollera uppgifterna och försök igen.'},
    da: {remove:'Fjern', selected:'Valgte filer: {n}', none:'Ingen fil valgt', count:'Du kan vedhæfte højst 5 filer.', size:'Hver fil må højst være 10 MB.', type:'Filformatet understøttes ikke. Tilladt: PDF, DOC, DOCX, JPG, JPEG og PNG.', phone:'Kontrollér telefonnummeret.', email:'Indtast en gyldig e-mailadresse.', required:'Dette felt er obligatorisk.', success:'Formularen er sendt!', error:'Formularen kunne ikke sendes. Kontrollér oplysningerne, og prøv igen.'},
    no: {remove:'Fjern', selected:'Valgte filer: {n}', none:'Ingen fil valgt', count:'Du kan legge ved maksimalt 5 filer.', size:'Hver fil kan være maksimalt 10 MB.', type:'Filformatet støttes ikke. Tillatt: PDF, DOC, DOCX, JPG, JPEG og PNG.', phone:'Kontroller telefonnummeret.', email:'Skriv inn en gyldig e-postadresse.', required:'Dette feltet er obligatorisk.', success:'Skjemaet er sendt!', error:'Skjemaet kunne ikke sendes. Kontroller opplysningene og prøv igjen.'},
    fi: {remove:'Poista', selected:'Valitut tiedostot: {n}', none:'Tiedostoa ei ole valittu', count:'Voit liittää enintään 5 tiedostoa.', size:'Yksittäinen tiedosto saa olla enintään 10 Mt.', type:'Tiedostomuotoa ei tueta. Sallitut muodot: PDF, DOC, DOCX, JPG, JPEG ja PNG.', phone:'Tarkista puhelinnumero.', email:'Anna kelvollinen sähköpostiosoite.', required:'Tämä kenttä on pakollinen.', success:'Lomake on lähetetty onnistuneesti!', error:'Lomakkeen lähettäminen epäonnistui. Tarkista tiedot ja yritä uudelleen.'},
    hr: {remove:'Ukloni', selected:'Odabrane datoteke: {n}', none:'Nijedna datoteka nije odabrana', count:'Možete priložiti najviše 5 datoteka.', size:'Svaka datoteka smije imati najviše 10 MB.', type:'Nepodržan format. Dopušteni su PDF, DOC, DOCX, JPG, JPEG i PNG.', phone:'Provjerite telefonski broj.', email:'Unesite valjanu adresu e-pošte.', required:'Ovo polje je obavezno.', success:'Obrazac je uspješno poslan!', error:'Obrazac nije moguće poslati. Provjerite podatke i pokušajte ponovno.'}
  };

  function init() {
    var form = document.querySelector('form[name="littera-contact"]');
    if (!form) return;

    // Единая точка назначения формы: обычный POST на действующий PHP-обработчик InfinityFree.
    // Не используем fetch/XHR: браузер отправляет multipart/form-data нативно, включая вложения.
    form.action = 'https://forms.bplittera.ru/send.php';
    form.method = 'POST';
    form.enctype = 'multipart/form-data';

    var input = form.querySelector('input[name="attachments[]"]');
    var list = document.createElement('ul');
    list.className = 'littera-file-list';
    var status = form.querySelector('[data-status-success]');
    var errorBox = form.querySelector('#contact-error-message');
    var submit = form.querySelector('button[type="submit"]');
    var lang = function () {
      var value = (document.documentElement.lang || 'ru').toLowerCase();
      return MESSAGES[value] ? value : 'en';
    };
    var msg = function (key) { return MESSAGES[lang()][key]; };
    var selectedFiles = [];
    var isSubmitting = false;
    var supportsFileListAssignment = false;
    try {
      var testTransfer = new DataTransfer();
      supportsFileListAssignment = !!testTransfer && !!testTransfer.items;
    } catch (transferError) {
      supportsFileListAssignment = false;
    }
    var params = new URLSearchParams(window.location.search);
    var result = params.get('form');

    if (input) input.insertAdjacentElement('afterend', list);
    if (status) status.setAttribute('aria-live', 'polite');
    if (errorBox) errorBox.setAttribute('aria-live', 'assertive');

    function clearStatus() {
      if (status) status.style.display = 'none';
      if (errorBox) errorBox.style.display = 'none';
    }
    function showError(text) {
      clearStatus();
      if (errorBox) {
        errorBox.textContent = text;
        errorBox.style.display = 'block';
      } else {
        window.alert(text);
      }
    }
    function syncInput() {
      if (!input || !supportsFileListAssignment) return false;
      try {
        var transfer = new DataTransfer();
        selectedFiles.forEach(function (file) { transfer.items.add(file); });
        input.files = transfer.files;
        return true;
      } catch (transferError) {
        // Не прерываем нативную отправку формы в мобильных браузерах,
        // где программная запись в input.files может быть недоступна.
        supportsFileListAssignment = false;
        return false;
      }
    }
    function renderFiles() {
      list.textContent = '';
      selectedFiles.forEach(function (file, index) {
        var item = document.createElement('li');
        var name = document.createElement('span');
        name.className = 'littera-file-name';
        name.textContent = file.name + ' (' + (file.size / 1024 / 1024).toFixed(2) + ' MB)';
        item.appendChild(name);
        if (supportsFileListAssignment) {
          var remove = document.createElement('button');
          remove.type = 'button';
          remove.className = 'littera-file-remove';
          remove.textContent = msg('remove');
          remove.addEventListener('click', function () {
            selectedFiles.splice(index, 1);
            syncInput();
            renderFiles();
            clearStatus();
          });
          item.appendChild(remove);
        }
        list.appendChild(item);
      });
      var display = document.getElementById('file-name-display');
      if (display) display.textContent = selectedFiles.length ? msg('selected').replace('{n}', selectedFiles.length) : msg('none');
      list.style.display = selectedFiles.length ? 'block' : 'none';
    }

    function refreshLocalizedState() {
      renderFiles();
      if (result === 'success' && status) {
        status.textContent = msg('success');
        status.style.display = 'block';
      } else if (result === 'error' && errorBox) {
        errorBox.textContent = msg('error');
        errorBox.style.display = 'block';
      }
    }
    if (window.LitteraI18n && typeof window.LitteraI18n.setLang === 'function') {
      var originalSetLang = window.LitteraI18n.setLang;
      window.LitteraI18n.setLang = function (nextLang) {
        originalSetLang(nextLang);
        refreshLocalizedState();
      };
    }

    if (input) {
      input.addEventListener('change', function () {
        clearStatus();
        var incoming = Array.prototype.slice.call(input.files || []);
        var merged = supportsFileListAssignment ? selectedFiles.slice() : [];
        for (var i = 0; i < incoming.length; i++) {
          var file = incoming[i];
          if (!ALLOWED.test(file.name)) { showError(msg('type')); continue; }
          if (file.size > MAX_SIZE) { showError(msg('size')); continue; }
          if (merged.length >= MAX_FILES) { showError(msg('count')); break; }
          merged.push(file);
        }
        selectedFiles = merged;
        if (supportsFileListAssignment && !syncInput()) {
          // На мобильных браузерах, где присваивание input.files недоступно,
          // сохраняем фактический выбор самого браузера без ложного списка объединённых файлов.
          selectedFiles = incoming;
        }
        renderFiles();
      });
    }

    form.addEventListener('submit', function (event) {
      if (isSubmitting) {
        event.preventDefault();
        return;
      }
      clearStatus();
      var required = ['name', 'phone', 'email', 'message'];
      for (var i = 0; i < required.length; i++) {
        var field = form.elements[required[i]];
        if (field && !String(field.value || '').trim()) {
          event.preventDefault();
          field.setCustomValidity(msg('required'));
          field.reportValidity();
          field.addEventListener('input', function clearValidity() {
            this.setCustomValidity('');
            this.removeEventListener('input', clearValidity);
          });
          return;
        }
      }
      var email = form.elements.email;
      if (email && !email.checkValidity()) {
        event.preventDefault();
        email.setCustomValidity(msg('email'));
        email.reportValidity();
        email.addEventListener('input', function clearEmail() {
          this.setCustomValidity('');
          this.removeEventListener('input', clearEmail);
        });
        return;
      }
      var phone = form.elements.phone;
      if (phone && !/[0-9]{5,}/.test(phone.value.replace(/\D/g, ''))) {
        event.preventDefault();
        phone.setCustomValidity(msg('phone'));
        phone.reportValidity();
        phone.addEventListener('input', function clearPhone() {
          this.setCustomValidity('');
          this.removeEventListener('input', clearPhone);
        });
        return;
      }
      var consent = form.elements.personal_data_consent;
      if (consent && !consent.checked) {
        event.preventDefault();
        consent.setCustomValidity('Необходимо согласиться с Политикой конфиденциальности для отправки заявки.');
        consent.reportValidity();
        consent.addEventListener('change', function clearConsent() {
          consent.setCustomValidity('');
          consent.removeEventListener('change', clearConsent);
        });
        return;
      }
      var filesToCheck = (input && supportsFileListAssignment) ? selectedFiles.slice() : (input ? Array.prototype.slice.call(input.files || []) : selectedFiles.slice());
      if (filesToCheck.length > MAX_FILES) {
        event.preventDefault();
        showError(msg('count'));
        return;
      }
      for (var j = 0; j < filesToCheck.length; j++) {
        if (!ALLOWED.test(filesToCheck[j].name)) {
          event.preventDefault();
          showError(msg('type'));
          return;
        }
        if (filesToCheck[j].size > MAX_SIZE) {
          event.preventDefault();
          showError(msg('size'));
          return;
        }
      }
      var langInput = form.querySelector('[data-i18n-lang]');
      if (langInput) langInput.value = lang();
      isSubmitting = true;
      if (submit) {
        submit.disabled = true;
        submit.setAttribute('aria-busy', 'true');
      }
    });

    // Возврат из BFCache не должен оставлять форму заблокированной.
    window.addEventListener('pageshow', function () {
      isSubmitting = false;
      if (submit) {
        submit.disabled = false;
        submit.removeAttribute('aria-busy');
      }
    });

    if (result === 'success' && status) {
      status.textContent = msg('success');
      status.style.display = 'block';
    } else if (result === 'error') {
      showError(msg('error'));
    }
    renderFiles();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
