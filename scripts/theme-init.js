/* ==========================================================================
   PORTFOLIO THEME INITIALIZATION (ANTI-FLICKER SYNCHRONOUS LOADER)
   Author: Tarcisio Bispo de Araujo
   ========================================================================== */
(function () {
    try {
        var t = localStorage.getItem('theme');
        if (!t && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
            t = 'dark';
        }
        document.documentElement.setAttribute('data-theme', t || 'light');
    } catch (e) {}
})();
