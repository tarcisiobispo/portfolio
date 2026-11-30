/**
 * Shared IntersectionObserver reveal utility for the portfolio.
 * Motion is additive and never required for content visibility.
 */
(function () {
    'use strict';

    document.addEventListener('DOMContentLoaded', function () {
        var reducedMotion = window.matchMedia &&
            window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        var elements = document.querySelectorAll('.reveal, .portfolio-reveal');

        if (reducedMotion || !('IntersectionObserver' in window) || !elements.length) {
            elements.forEach(function (element) {
                element.classList.add('is-visible');
            });
            return;
        }

        document.documentElement.classList.add('motion-ready');

        var observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (!entry.isIntersecting) return;
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            });
        }, {
            rootMargin: '0px 0px -8% 0px',
            threshold: 0.12
        });

        elements.forEach(function (element) {
            observer.observe(element);
        });
    });
})();
