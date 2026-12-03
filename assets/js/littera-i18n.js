// littera-i18n.js
const translations = {
  ru: {
    heroTitle: "Littera — ваш языковой партнер",
    heroDesc: "Современные методики изучения иностранных языков.",
    btnOrder: "Оставить заявку"
  },
  en: {
    heroTitle: "Littera — your language partner",
    heroDesc: "Modern methods of learning foreign languages.",
    btnOrder: "Send a request"
  }
};

class LitteraI18n {
  constructor(defaultLang = 'ru') {
    this.currentLang = localStorage.getItem('littera_lang') || defaultLang;
    this.init();
  }

  init() {
    document.addEventListener('DOMContentLoaded', () => {
      this.updateDOM();
      this.bindEvents();
    });
  }

  setLanguage(lang) {
    if (translations[lang]) {
      this.currentLang = lang;
      localStorage.setItem('littera_lang', lang);
      this.updateDOM();
    }
  }

  updateDOM() {
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (translations[this.currentLang][key]) {
        el.textContent = translations[this.currentLang][key];
      }
    });
  }

  bindEvents() {
    document.querySelectorAll('[data-lang-switch]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const lang = e.target.getAttribute('data-lang-switch');
        this.setLanguage(lang);
      });
    });
  }
}

window.i18n = new LitteraI18n();
