// CSS Variables Utility
function initCssVariables() {
    function setCssVariables() {
        const vh = window.innerHeight * 0.01;
        const headerHeight = document.querySelector('.header')?.clientHeight || 64;

        document.documentElement.style.setProperty('--vh', `${vh}px`);
        document.documentElement.style.setProperty('--header-height', `${headerHeight}px`);
    }

    window.addEventListener('load', setCssVariables);
    window.addEventListener('resize', setCssVariables);
}

// Intersection Observer Utility
function initIntersectionObserver() {
    const animatedElements = document.querySelectorAll('.animated');

    if (animatedElements.length === 0) return;

    const options = {
        rootMargin: '0px',
        threshold: 0.1,
    };

    const callback = (entries) => {
        entries.forEach((entry) => {
            if (entry.intersectionRatio >= 0.1) {
                entry.target.classList.add('is-animated');
            }
        });
    };

    const observer = new IntersectionObserver(callback, options);

    animatedElements.forEach((element) => {
        observer.observe(element);
    });
}

import { initSubscription } from './components/subscription.js';

document.addEventListener('DOMContentLoaded', () => {
    initCssVariables();
    initIntersectionObserver();

    initSubscription();
});
