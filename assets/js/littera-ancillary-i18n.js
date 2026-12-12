/* Additional localization for static labels and YooKassa's rendered customer form.
   Does not alter payment amount, merchant ID, receipt values, or form destination. */
(function () {
  'use strict';
  var D = {
    ru:{emailLabel:'Email:',officialChat:'Официальный чат',wechatId:'WeChat ID:',scrollTop:'Наверх',scrollBottom:'Вниз',products:'Товары',customer:'О покупателе',pay:'Заплатить',email:'Email',phone:'Телефон',productName:'Перевод с/на иностранный язык'},
    en:{emailLabel:'Email:',officialChat:'Official chat',wechatId:'WeChat ID:',scrollTop:'Back to top',scrollBottom:'Scroll to bottom',products:'Items',customer:'Customer information',pay:'Pay',email:'Email',phone:'Phone',productName:'Translation to/from a foreign language'},
    de:{emailLabel:'E-Mail:',officialChat:'Offizieller Chat',wechatId:'WeChat-ID:',scrollTop:'Nach oben',scrollBottom:'Nach unten',products:'Artikel',customer:'Angaben zum Käufer',pay:'Bezahlen',email:'E-Mail',phone:'Telefon',productName:'Übersetzung aus/in eine fremde Sprache'},
    sk:{emailLabel:'E-mail:',officialChat:'Oficiálny chat',wechatId:'WeChat ID:',scrollTop:'Späť hore',scrollBottom:'Prejsť nadol',products:'Položky',customer:'Údaje o kupujúcom',pay:'Zaplatiť',email:'E-mail',phone:'Telefón',productName:'Preklad z/do cudzieho jazyka'},
    cs:{emailLabel:'E-mail:',officialChat:'Oficiální chat',wechatId:'WeChat ID:',scrollTop:'Zpět nahoru',scrollBottom:'Přejít dolů',products:'Položky',customer:'Údaje o kupujícím',pay:'Zaplatit',email:'E-mail',phone:'Telefon',productName:'Překlad z/do cizího jazyka'},
    pl:{emailLabel:'E-mail:',officialChat:'Oficjalny czat',wechatId:'WeChat ID:',scrollTop:'Wróć na górę',scrollBottom:'Przewiń na dół',products:'Produkty',customer:'Dane kupującego',pay:'Zapłać',email:'E-mail',phone:'Telefon',productName:'Tłumaczenie z/na język obcy'},
    fr:{emailLabel:'E-mail :',officialChat:'Chat officiel',wechatId:'Identifiant WeChat :',scrollTop:'Haut de page',scrollBottom:'Bas de page',products:'Articles',customer:'Informations sur l’acheteur',pay:'Payer',email:'E-mail',phone:'Téléphone',productName:'Traduction depuis/vers une langue étrangère'},
    es:{emailLabel:'Correo electrónico:',officialChat:'Chat oficial',wechatId:'ID de WeChat:',scrollTop:'Volver arriba',scrollBottom:'Ir abajo',products:'Productos',customer:'Datos del comprador',pay:'Pagar',email:'Correo electrónico',phone:'Teléfono',productName:'Traducción desde/hacia un idioma extranjero'},
    it:{emailLabel:'E-mail:',officialChat:'Chat ufficiale',wechatId:'ID WeChat:',scrollTop:'Torna in alto',scrollBottom:'Vai in basso',products:'Prodotti',customer:'Dati dell’acquirente',pay:'Paga',email:'E-mail',phone:'Telefono',productName:'Traduzione da/per una lingua straniera'},
    zh:{emailLabel:'电子邮箱：',officialChat:'官方聊天',wechatId:'微信号：',scrollTop:'返回顶部',scrollBottom:'滚动到底部',products:'商品',customer:'买家信息',pay:'支付',email:'电子邮箱',phone:'电话',productName:'外语互译'},
    pt:{emailLabel:'E-mail:',officialChat:'Chat oficial',wechatId:'ID do WeChat:',scrollTop:'Voltar ao topo',scrollBottom:'Ir para baixo',products:'Produtos',customer:'Dados do comprador',pay:'Pagar',email:'E-mail',phone:'Telefone',productName:'Tradução de/para uma língua estrangeira'},
    nl:{emailLabel:'E-mail:',officialChat:'Officiële chat',wechatId:'WeChat-ID:',scrollTop:'Terug naar boven',scrollBottom:'Naar beneden',products:'Producten',customer:'Klantgegevens',pay:'Betalen',email:'E-mail',phone:'Telefoon',productName:'Vertaling van/naar een vreemde taal'},
    ro:{emailLabel:'E-mail:',officialChat:'Chat oficial',wechatId:'ID WeChat:',scrollTop:'Înapoi sus',scrollBottom:'Derulează în jos',products:'Produse',customer:'Datele cumpărătorului',pay:'Plătește',email:'E-mail',phone:'Telefon',productName:'Traducere din/într-o limbă străină'},
    hu:{emailLabel:'E-mail:',officialChat:'Hivatalos csevegés',wechatId:'WeChat-azonosító:',scrollTop:'Vissza a tetejére',scrollBottom:'Görgetés lefelé',products:'Termékek',customer:'Vásárlói adatok',pay:'Fizetés',email:'E-mail',phone:'Telefon',productName:'Fordítás idegen nyelvről/nyelvre'},
    bg:{emailLabel:'Имейл:',officialChat:'Официален чат',wechatId:'WeChat ID:',scrollTop:'Нагоре',scrollBottom:'Надолу',products:'Продукти',customer:'Данни за купувача',pay:'Плати',email:'Имейл',phone:'Телефон',productName:'Превод от/на чужд език'},
    el:{emailLabel:'Email:',officialChat:'Επίσημη συνομιλία',wechatId:'ID WeChat:',scrollTop:'Επιστροφή στην κορυφή',scrollBottom:'Κύλιση προς τα κάτω',products:'Προϊόντα',customer:'Στοιχεία αγοραστή',pay:'Πληρωμή',email:'Email',phone:'Τηλέφωνο',productName:'Μετάφραση από/προς ξένη γλώσσα'},
    tr:{emailLabel:'E-posta:',officialChat:'Resmî sohbet',wechatId:'WeChat Kimliği:',scrollTop:'Başa dön',scrollBottom:'Aşağı kaydır',products:'Ürünler',customer:'Alıcı bilgileri',pay:'Öde',email:'E-posta',phone:'Telefon',productName:'Yabancı dilden/yabancı dile çeviri'},
    ja:{emailLabel:'メール：',officialChat:'公式チャット',wechatId:'WeChat ID：',scrollTop:'ページ上部へ',scrollBottom:'下へスクロール',products:'商品',customer:'購入者情報',pay:'支払う',email:'メール',phone:'電話番号',productName:'外国語の翻訳'},
    ko:{emailLabel:'이메일:',officialChat:'공식 채팅',wechatId:'WeChat ID:',scrollTop:'맨 위로',scrollBottom:'아래로 이동',products:'상품',customer:'구매자 정보',pay:'결제하기',email:'이메일',phone:'전화번호',productName:'외국어 번역'},
    ar:{emailLabel:'البريد الإلكتروني:',officialChat:'المحادثة الرسمية',wechatId:'معرّف WeChat:',scrollTop:'العودة إلى الأعلى',scrollBottom:'الانتقال إلى الأسفل',products:'المنتجات',customer:'بيانات المشتري',pay:'ادفع',email:'البريد الإلكتروني',phone:'الهاتف',productName:'ترجمة من/إلى لغة أجنبية'},
    sv:{emailLabel:'E-post:',officialChat:'Officiell chatt',wechatId:'WeChat-ID:',scrollTop:'Till toppen',scrollBottom:'Till botten',products:'Produkter',customer:'Köparuppgifter',pay:'Betala',email:'E-post',phone:'Telefon',productName:'Översättning till/från ett främmande språk'},
    da:{emailLabel:'E-mail:',officialChat:'Officiel chat',wechatId:'WeChat-id:',scrollTop:'Til toppen',scrollBottom:'Til bunden',products:'Produkter',customer:'Køberoplysninger',pay:'Betal',email:'E-mail',phone:'Telefon',productName:'Oversættelse fra/til et fremmedsprog'},
    no:{emailLabel:'E-post:',officialChat:'Offisiell chat',wechatId:'WeChat-ID:',scrollTop:'Til toppen',scrollBottom:'Til bunnen',products:'Produkter',customer:'Kjøperopplysninger',pay:'Betal',email:'E-post',phone:'Telefon',productName:'Oversettelse fra/til et fremmedspråk'},
    fi:{emailLabel:'Sähköposti:',officialChat:'Virallinen chat',wechatId:'WeChat-tunnus:',scrollTop:'Takaisin ylös',scrollBottom:'Vieritä alas',products:'Tuotteet',customer:'Ostajan tiedot',pay:'Maksa',email:'Sähköposti',phone:'Puhelin',productName:'Käännös vieraalle kielelle/vieraalta kieleltä'},
    hr:{emailLabel:'E-pošta:',officialChat:'Službeni chat',wechatId:'WeChat ID:',scrollTop:'Povratak na vrh',scrollBottom:'Pomakni se prema dolje',products:'Proizvodi',customer:'Podaci o kupcu',pay:'Plati',email:'E-pošta',phone:'Telefon',productName:'Prijevod s/na strani jezik'}
  };
  function lang(){var l=(document.documentElement.lang||'ru').toLowerCase();return D[l]?l:'ru';}
  function apply(){
    var d=D[lang()];
    document.querySelectorAll('[data-littera-label]').forEach(function(el){var k=el.getAttribute('data-littera-label');if(d[k])el.textContent=d[k];});
    document.querySelectorAll('[data-littera-title]').forEach(function(el){var k=el.getAttribute('data-littera-title');if(d[k])el.setAttribute('title',d[k]);});
    document.querySelectorAll('[data-littera-payment]').forEach(function(el){var k=el.getAttribute('data-littera-payment');if(!d[k])return;if(k==='pay'){var target=el.querySelector('.ym-text-crop')||el;if(target.textContent!==d[k])target.textContent=d[k];if(el.getAttribute('data-text')!==d[k])el.setAttribute('data-text',d[k]);if(el.getAttribute('aria-label')!==d[k])el.setAttribute('aria-label',d[k]);}else if(el.textContent!==d[k])el.textContent=d[k];});
    document.querySelectorAll('[data-littera-payment-placeholder]').forEach(function(el){var k=el.getAttribute('data-littera-payment-placeholder');if(d[k]){if(el.getAttribute('placeholder')!==d[k])el.setAttribute('placeholder',d[k]);if(el.getAttribute('aria-label')!==d[k])el.setAttribute('aria-label',d[k]);}});
  }
  function start(){
    apply();
    if(window.LitteraI18n&&typeof window.LitteraI18n.setLang==='function'){
      var original=window.LitteraI18n.setLang;
      window.LitteraI18n.setLang=function(next){original(next);apply();};
    }
    var payment=document.getElementById('payment');
    if(payment&&window.MutationObserver){var observer=new MutationObserver(function(){apply();});observer.observe(payment,{childList:true,subtree:true,attributes:true,attributeFilter:['placeholder']});}
    document.addEventListener('DOMContentLoaded',apply);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
