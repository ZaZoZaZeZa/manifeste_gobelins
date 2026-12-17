import { translations } from "./translations.js";
function setLanguage(lang) {
    localStorage.setItem('preferredLanguage', lang);
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-key]').forEach(element => {
        const key = element.getAttribute('data-key');
        const translation = translations[lang][key];

        if (translation) {
            element.innerHTML = translation;
        } else {
            console.log("pas de traduction trouvée pour", element )
        }
    });
}

document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.lang-switcher button').forEach(button => {
        button.addEventListener('click', () => {
            const lang = button.getAttribute('data-lang');
            setLanguage(lang);
        });
    });
    const savedLang = localStorage.getItem('preferredLanguage');
    const browserLang = navigator.language.slice(0, 2);
    const defaultLang = savedLang || (translations[browserLang] ? browserLang : 'fr');

    setLanguage(defaultLang);
});

const eye = document.querySelector('.eye');

document.addEventListener('mousemove', (e) => {
  const r = eye.getBoundingClientRect();
  const x = (e.clientX - (r.left + r.width / 2)) / 10;
  const y = (e.clientY - (r.top + r.height / 2)) / 10;

  eye.style.setProperty('--x', `${x}px`);
  eye.style.setProperty('--y', `${y}px`);
});