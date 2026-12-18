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


const a1 = document.querySelector(".notation");

const annotation = RoughNotation.annotate(a1, {
    type: "circle",
    color: "#C6F432",
    strokeWidth: 15,
    padding: [45, 100],
    animationDuration: 1555
});

annotation.show();

const a2 = document.querySelector(".a2");

const annotation2 = RoughNotation.annotate(a2, {
    type: "underline",
    color: "#E6007E",
    strokeWidth: 20,
    padding: [10, 100],
    animationDuration: 1555
});

const observer2 = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) {
        annotation2.show();
        observer2.disconnect();
    }
}, { threshold: 0.8 });

observer2.observe(a2);
