document.addEventListener('DOMContentLoaded', () => {
    const defaultLang = 'ru';
    const currentLang = localStorage.getItem('lang') || defaultLang;
    
    const translations = {
        ru: {
            "title": "Заголовок сайта",
            "send": "Отправить"
        },
        en: {
            "title": "Site Title",
            "send": "Send"
        }
    };

    function setLanguage(lang) {
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (translations[lang] && translations[lang][key]) {
                el.textContent = translations[lang][key];
            }
        });
        localStorage.setItem('lang', lang);
    }

    setLanguage(currentLang);

    window.switchLanguage = setLanguage;
});
