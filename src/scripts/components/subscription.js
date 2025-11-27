const SUPPORTED_LANGUAGES = ['en', 'ru', 'es', 'fr', 'de', 'it', 'pt'];
const DEFAULT_LANGUAGE = 'en';

/**
 * @returns {string}
 */
function getLanguage() {
    const urlParams = new URLSearchParams(window.location.search);
    const hasLangParam = urlParams.has('lang');
    const langParam = urlParams.get('lang');

    if (hasLangParam) {
        if (langParam) {
            const normalizedLang = langParam.toLowerCase().trim();
            const twoLetterCode = normalizedLang.split('-')[0].substring(0, 2);

            if (twoLetterCode.length === 2 && SUPPORTED_LANGUAGES.includes(twoLetterCode)) {
                return twoLetterCode;
            }
        }
        return DEFAULT_LANGUAGE;
    }

    const systemLang = navigator.language || navigator.userLanguage || '';

    if (systemLang) {
        const langCode = systemLang.split('-')[0].toLowerCase().substring(0, 2);

        if (langCode.length === 2 && SUPPORTED_LANGUAGES.includes(langCode)) {
            return langCode;
        }
    }

    return DEFAULT_LANGUAGE;
}

/**
 * @param {string} lang
 * @returns {Promise<Object>}
 */
async function loadTranslations(lang) {
    try {
        const possiblePaths = [
            'data/languages.json',
            '/data/languages.json',
            './data/languages.json',
        ];

        let response;
        for (const path of possiblePaths) {
            try {
                response = await fetch(path);
                if (response && response.ok) break;
            } catch (e) {
                continue;
            }
        }

        if (!response || !response.ok) {
            throw new Error('Failed to load translations');
        }

        const translations = await response.json();
        return translations[lang] || translations[DEFAULT_LANGUAGE] || {};
    } catch (error) {
        console.error('Error loading translations:', error);
        return {};
    }
}

/**
 * @param {Object} translations
 */
function applyTranslations(translations) {
    const elements = document.querySelectorAll('[data-i18n]');

    elements.forEach((element) => {
        const key = element.getAttribute('data-i18n');
        if (translations[key]) {
            const translation = translations[key];
            const bracketMatch = translation.match(/^(.+?)\s*\((.+?)\)$/);

            if (bracketMatch) {
                element.innerHTML = bracketMatch[1].trim();
            } else {
                element.innerHTML = translation;
            }
        }
    });
}

/**
 * @param {string} lang
 */
function setLanguageAttribute(lang) {
    document.documentElement.setAttribute('data-lang', lang);
    document.documentElement.setAttribute('lang', lang);

    const subscriptionEl = document.querySelector('[data-subscription]');
    if (subscriptionEl) {
        subscriptionEl.setAttribute('data-lang', lang);
    }
}


class Subscription {
    constructor() {
        this.element = document.querySelector('[data-subscription]');
        this.closeBtn = document.querySelector('[data-subscription-close]');
        this.options = document.querySelectorAll('[data-subscription-option]');
        this.currentLang = DEFAULT_LANGUAGE;
        this.translations = {};

        if (!this.element) {
            return;
        }

        this.init();
    }

    async init() {
        document.documentElement.classList.add('subscription-page');
        document.body.classList.add('subscription-page');

        this.currentLang = getLanguage();

        setLanguageAttribute(this.currentLang);

        this.translations = await loadTranslations(this.currentLang);
        applyTranslations(this.translations);

        this.bindEvents();

        const weeklyOption = document.querySelector('[data-option="weekly"]');
        if (weeklyOption && document.querySelector('[data-option="yearly"]')?.classList.contains('subscription__option--active')) {
            weeklyOption.classList.add('subscription__weekly--bordered');
        }

        this.show();
    }

    bindEvents() {
        if (this.closeBtn) {
            this.closeBtn.addEventListener('click', () => this.hide());
        }

        this.options.forEach((option) => {
            option.addEventListener('click', (e) => {
                e.preventDefault();
                this.selectOption(option);
            });
        });

        const badge = document.querySelector('[data-badge-variant]');
        if (badge) {
            badge.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                this.toggleBadge(badge);
            });
        }
    }

    toggleBadge(badge) {
        const currentVariant = badge.getAttribute('data-badge-variant');
        const newVariant = currentVariant === 'purple' ? 'white' : 'purple';

        badge.setAttribute('data-badge-variant', newVariant);
        badge.classList.remove('subscription__badge--purple', 'subscription__badge--white');
        badge.classList.add(`subscription__badge--${newVariant}`);
    }

    selectOption(option) {
        const optionType = option.getAttribute('data-option');

        this.options.forEach((opt) => {
            opt.classList.remove('subscription__option--active');
        });

        option.classList.add('subscription__option--active');

        const yearlyOption = document.querySelector('[data-option="yearly"]');
        const weeklyOption = document.querySelector('[data-option="weekly"]');

        if (yearlyOption && weeklyOption) {
            if (yearlyOption.classList.contains('subscription__option--active')) {
                weeklyOption.classList.add('subscription__weekly--bordered');
            } else {
                weeklyOption.classList.remove('subscription__weekly--bordered');
            }
        }
    }

    show() {
        if (this.element) {
            this.element.classList.remove('subscription--hidden');
            document.body.style.overflow = 'hidden';
        }
    }

    hide() {
        if (this.element) {
            this.element.classList.add('subscription--hidden');
            document.body.style.overflow = '';
        }
    }

    toggle() {
        if (this.element && this.element.classList.contains('subscription--hidden')) {
            this.show();
        } else {
            this.hide();
        }
    }
}

let subscriptionInstance = null;

function initSubscription() {
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => {
            subscriptionInstance = new Subscription();
        });
    } else {
        subscriptionInstance = new Subscription();
    }
}

export {Subscription, initSubscription};


