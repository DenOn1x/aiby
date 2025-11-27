/**
 * Intersection Observer Utility
 * Handles scroll-based animations
 */

export function initIntersectionObserver() {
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

