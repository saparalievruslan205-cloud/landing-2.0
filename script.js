/**
 * BuildGroup / СтройГрупп - Landing Page JavaScript
 */

document.addEventListener('DOMContentLoaded', () => {
    // Initialize Language Selection
    initLanguage();

    // Initialize Mobile Hamburger Menu
    initMobileMenu();

    // Initialize Scroll Animations
    initScrollAnimations();
});

/**
 * Language Switcher System
 */
function initLanguage() {
    // Get saved language or default to 'ru'
    const savedLang = localStorage.getItem('selectedLanguage') || 'ru';
    
    // Apply language
    switchLang(savedLang);
}

function switchLang(lang) {
    // Save to localStorage
    localStorage.setItem('selectedLanguage', lang);

    // Update HTML lang attribute
    document.documentElement.lang = lang;

    // Get all translatable elements
    const translatableElements = document.querySelectorAll('[data-ru]');
    
    translatableElements.forEach(el => {
        const text = el.getAttribute(`data-${lang}`);
        if (text !== null) {
            // If the translation contains HTML formatting (like <br>), use innerHTML, otherwise use textContent
            if (text.includes('<br>') || text.includes('<span') || text.includes('&rarr;')) {
                el.innerHTML = text;
            } else {
                el.textContent = text;
            }
        }
    });

    // Update active class on language buttons
    const ruBtn = document.getElementById('lang-ru');
    const enBtn = document.getElementById('lang-en');
    
    if (ruBtn && enBtn) {
        if (lang === 'ru') {
            ruBtn.classList.add('active');
            enBtn.classList.remove('active');
        } else {
            enBtn.classList.add('active');
            ruBtn.classList.remove('active');
        }
    }

    // Обновляем текст кнопки expand если она существует
    const expandBtn = document.getElementById('expandBtn');
    if (expandBtn) {
        const isExpanded = expandBtn.getAttribute('data-expanded') === 'true';
        const btnSpan = expandBtn.querySelector('[data-ru]');
        if (isExpanded) {
            btnSpan.textContent = lang === 'ru' ? 'Скрыть проекты' : 'Show Less';
        } else {
            btnSpan.textContent = lang === 'ru' ? 'Показать все проекты' : 'Show All Projects';
        }
    }
}

/**
 * Toggle extra projects visibility
 */
function toggleProjects() {
    const hiddenCards = document.querySelectorAll('.project-card.hidden-card');
    const arrow = document.getElementById('expandArrow');
    const btn = document.getElementById('expandBtn');
    const btnText = btn.querySelector('[data-ru]');
    const isExpanded = btn.getAttribute('data-expanded') === 'true';
    const currentLang = localStorage.getItem('selectedLanguage') || 'ru';

    if (!isExpanded) {
        // РАСКРЫВАЕМ
        hiddenCards.forEach(card => {
            card.classList.remove('hiding');
            card.style.display = 'block';
            // Небольшая задержка чтобы display:block применился до анимации
            requestAnimationFrame(() => {
                requestAnimationFrame(() => {
                    card.classList.add('revealed');
                });
            });
        });

        arrow.classList.add('rotated');
        btn.setAttribute('data-expanded', 'true');
        // Обновляем текст кнопки
        btnText.setAttribute('data-ru', 'Скрыть проекты');
        btnText.setAttribute('data-en', 'Show Less');
        btnText.textContent = currentLang === 'ru' ? 'Скрыть проекты' : 'Show Less';

        // Плавный скролл к новым карточкам
        setTimeout(() => {
            hiddenCards[0].scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }, 100);

    } else {
        // СХЛОПЫВАЕМ
        hiddenCards.forEach(card => {
            card.classList.remove('revealed');
            card.classList.add('hiding');
            card.addEventListener('animationend', () => {
                card.style.display = 'none';
                card.classList.remove('hiding');
            }, { once: true });
        });

        arrow.classList.remove('rotated');
        btn.setAttribute('data-expanded', 'false');
        // Возвращаем исходный текст
        btnText.setAttribute('data-ru', 'Показать все проекты');
        btnText.setAttribute('data-en', 'Show All Projects');
        btnText.textContent = currentLang === 'ru' ? 'Показать все проекты' : 'Show All Projects';

        // Скролл обратно к началу секции проектов
        setTimeout(() => {
            document.getElementById('projects').scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 200);
    }
}

/**
 * Mobile Navigation Menu
 */
function initMobileMenu() {
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    const links = document.querySelectorAll('.nav-links a');

    if (menuToggle && navLinks) {
        // Toggle menu on click
        menuToggle.addEventListener('click', () => {
            menuToggle.classList.toggle('open');
            navLinks.classList.toggle('open');
        });

        // Close menu when a link is clicked
        links.forEach(link => {
            link.addEventListener('click', () => {
                menuToggle.classList.remove('open');
                navLinks.classList.remove('open');
            });
        });
    }
}

/**
 * Scroll Reveal Animations (IntersectionObserver)
 */
function initScrollAnimations() {
    const animatedElements = document.querySelectorAll('.scroll-animate');

    if ('IntersectionObserver' in window) {
        const observerOptions = {
            root: null, // viewport
            threshold: 0.15, // trigger when 15% of element is visible
            rootMargin: '0px'
        };

        const observer = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animated');
                    // Stop observing once animated
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        animatedElements.forEach(el => {
            observer.observe(el);
        });
    } else {
        // Fallback for older browsers
        animatedElements.forEach(el => {
            el.classList.add('animated');
        });
    }
}
