/**
 * CSS Variables Utility
 * Manages dynamic CSS custom properties
 */

export function initCssVariables() {
    function setCssVariables() {
        const vh = window.innerHeight * 0.01;
        const headerHeight = document.querySelector('.header')?.clientHeight || 64;

        document.documentElement.style.setProperty('--vh', `${vh}px`);
        document.documentElement.style.setProperty('--header-height', `${headerHeight}px`);
    }

    window.addEventListener('load', setCssVariables);
    window.addEventListener('resize', setCssVariables);
}

