/* ==========================================================================
   PORTFOLIO CASE STUDY SHARED CONTROLLER (ZERO INLINE JS)
   Unifies: Reading Time, Sticky TOC, Scan Mode, Universal Lightbox,
            Instagram Carousel (Triunfante), TV Display Player (FGV TV),
            Wordmark Blueprint Showcase (Taliparts Brand),
            and SEO 4-Tokens Simulator (Taliparts Content).
   Author: Tarcisio Bispo de Araujo
   ========================================================================== */
(function () {
    'use strict';

    /* 1. GLOBAL SCAN MODE TOGGLE (Leitura Dinâmica) */
    window.toggleScanMode = function () {
        var body = document.body;
        var isScan = body.classList.toggle('scan-mode');
        var btn = document.getElementById('scanModeToggle');
        var status = document.getElementById('scanModeStatus');
        if (btn) btn.setAttribute('aria-pressed', isScan ? 'true' : 'false');
        if (status) status.textContent = isScan ? 'ON' : 'OFF';
        if (typeof window.updateReadingTime === 'function') {
            window.updateReadingTime();
        }
    };

    /* 2. GLOBAL PERSONA UI SPEC TOGGLE */
    window.toggleAllSpecs = function () {
        var body = document.body;
        var isActive = body.classList.toggle('show-all-specs');
        var btn = document.getElementById('globalSpecBtn');
        var label = document.getElementById('globalSpecBtnText');
        if (btn) btn.classList.toggle('active', isActive);
        if (label) {
            label.textContent = isActive
                ? 'Ocultar Inspeção de UI Spec (4/4)'
                : 'Inspecionar Todos os Tokens de UI Spec (4/4)';
        }
    };

    document.addEventListener('DOMContentLoaded', function () {
        /* Bind Scan Mode button if not using inline onclick */
        var scanBtn = document.getElementById('scanModeToggle');
        if (scanBtn && !scanBtn.getAttribute('onclick')) {
            scanBtn.addEventListener('click', window.toggleScanMode);
        }

        var specBtn = document.getElementById('globalSpecBtn');
        if (specBtn && !specBtn.getAttribute('onclick')) {
            specBtn.addEventListener('click', window.toggleAllSpecs);
        }

        /* 3. DYNAMIC READING TIME CALCULATION (230 WPM, surface narrative only — never inflated by modals/accordions) */
        var READING_WPM = 230;
        var EXCLUDED_SELECTOR = 'svg, table, style, script, noscript, details > :not(summary), .ui-spec-drawer, .data-modal-overlay, #execExpandedContainer, .tp-u-24, .sku-carousel-slide:not(.active), [hidden], [aria-hidden="true"]';

        window.updateReadingTime = function () {
            var article = document.querySelector('.case-content');
            var badges = document.querySelectorAll('.reading-time');
            if (!article || !badges.length) return;

            var clone = article.cloneNode(true);
            clone.querySelectorAll(EXCLUDED_SELECTOR).forEach(function (el) {
                el.remove();
            });

            if (document.body.classList.contains('scan-mode')) {
                var liveNodes = article.querySelectorAll('*');
                var cloneNodes = clone.querySelectorAll('*');
                if (liveNodes.length === cloneNodes.length) {
                    for (var i = cloneNodes.length - 1; i >= 0; i--) {
                        if (window.getComputedStyle(liveNodes[i]).display === 'none') {
                            cloneNodes[i].remove();
                        }
                    }
                } else {
                    clone.querySelectorAll('.scan-hide, .deep-dive, .accordion-content').forEach(function (el) {
                        el.remove();
                    });
                }
            }

            var text = clone.textContent || '';
            var words = (text.trim().match(/\S+/g) || []).length;
            var minutes = Math.max(1, Math.round(words / READING_WPM));
            var label = minutes + ' min';

            badges.forEach(function (badge) {
                badge.textContent = label;
            });
        };

        window.updateReadingTime();

        var caseArticle = document.querySelector('.case-content');
        if (caseArticle) {
            caseArticle.querySelectorAll('details').forEach(function (det) {
                det.addEventListener('toggle', window.updateReadingTime);
            });
        }

        /* 4. STICKY TOC AUTO-CLOSE */
        var indexWidget = document.getElementById('indexWidget');
        if (indexWidget) {
            document.querySelectorAll('.index-list a, #index-list a').forEach(function (link) {
                link.addEventListener('click', function () {
                    setTimeout(function () {
                        indexWidget.open = false;
                    }, 10);
                });
            });
            window.addEventListener('hashchange', function () {
                indexWidget.open = false;
            });
        }

        /* 5. UNIVERSAL LIGHTBOX (Supports <img>, <picture>, data-full, and <svg> clones) */
        var lightbox = document.getElementById('lightbox') || document.getElementById('lightboxOverlay');
        var lightboxImg = document.getElementById('lightbox-img') || document.getElementById('lightboxImage');
        var lightboxCaption = document.getElementById('lightbox-caption');
        var closeBtn = document.querySelector('.lightbox-close') || document.getElementById('lightboxClose');
        var lightboxContent = lightbox ? lightbox.querySelector('.lightbox-content') : null;

        function pickSrcFromPicture(img) {
            try {
                var pic = img.closest('picture');
                if (!pic) return null;
                var selectors = [
                    'source[data-generated="true"]',
                    'source[type="image/avif"]',
                    'source[type="image/webp"]',
                    'source[srcset]'
                ];
                for (var s = 0; s < selectors.length; s++) {
                    var nodes = pic.querySelectorAll(selectors[s]);
                    if (!nodes || !nodes.length) continue;
                    for (var n = 0; n < nodes.length; n++) {
                        var ss = nodes[n].getAttribute('srcset');
                        if (!ss) continue;
                        var parts = ss.split(',').map(function (p) { return p.trim(); }).filter(Boolean);
                        var bestUrl = null;
                        var bestW = 0;
                        parts.forEach(function (p) {
                            var m = p.match(/^(\S+)(?:\s+(\d+)w)?$/);
                            if (m) {
                                var url = m[1];
                                var w = parseInt(m[2] || '0', 10);
                                if (w >= bestW) {
                                    bestW = w;
                                    bestUrl = url;
                                }
                            }
                        });
                        if (bestUrl) return bestUrl;
                    }
                }
            } catch (e) {}
            return null;
        }

        var lastFocusedElement = null;

        function closeLightbox() {
            if (!lightbox) return;
            lightbox.classList.remove('active');
            lightbox.setAttribute('aria-hidden', 'true');
            document.body.style.overflow = '';
            if (lightboxContent) {
                var oldSvg = lightboxContent.querySelector('.lightbox-svg-clone');
                if (oldSvg) oldSvg.remove();
            }
            if (lightboxImg) {
                lightboxImg.style.display = '';
            }
            if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
                lastFocusedElement.focus();
                lastFocusedElement = null;
            }
        }

        if (lightbox) {
            lightbox.setAttribute('aria-hidden', 'true');
            document.querySelectorAll('.zoomable-image, .lightbox-trigger').forEach(function (el) {
                if (el.tagName !== 'BUTTON' && el.tagName !== 'A') {
                    if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '0');
                    if (!el.hasAttribute('role')) el.setAttribute('role', 'button');
                    if (!el.hasAttribute('aria-label')) {
                        var altLabel = el.getAttribute('alt') || 'Ampliar imagem';
                        el.setAttribute('aria-label', 'Ampliar: ' + altLabel);
                    }
                    el.addEventListener('keydown', function (e) {
                        if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            el.click();
                        }
                    });
                }

                el.addEventListener('click', function (e) {
                    var parentSlide = el.closest('.ig-slide');
                    if (parentSlide && !parentSlide.classList.contains('active')) {
                        return;
                    }
                    e.stopPropagation();
                    lastFocusedElement = el;

                    var fig = el.closest('figure');
                    var figcaption = fig ? fig.querySelector('figcaption') : null;
                    var captionText = el.getAttribute('data-caption') || (figcaption ? figcaption.textContent : el.getAttribute('alt') || '');

                    if (lightboxContent) {
                        var prevSvg = lightboxContent.querySelector('.lightbox-svg-clone');
                        if (prevSvg) prevSvg.remove();
                    }

                    if (el.tagName && el.tagName.toLowerCase() === 'svg' && lightboxContent) {
                        if (lightboxImg) lightboxImg.style.display = 'none';
                        var clone = el.cloneNode(true);
                        clone.classList.remove('zoomable-image', 'lightbox-trigger');
                        clone.classList.add('lightbox-svg-clone');
                        if (lightboxCaption) {
                            lightboxContent.insertBefore(clone, lightboxCaption);
                        } else {
                            lightboxContent.appendChild(clone);
                        }
                    } else if (lightboxImg) {
                        lightboxImg.style.display = 'block';
                        var fullSrc = el.getAttribute('data-full') || el.getAttribute('data-src') || pickSrcFromPicture(el) || el.currentSrc || el.src;
                        lightboxImg.src = fullSrc;
                        lightboxImg.alt = el.alt || 'Visualização ampliada';
                    }

                    if (lightboxCaption) {
                        lightboxCaption.textContent = captionText;
                    }
                    lightbox.classList.add('active');
                    lightbox.setAttribute('aria-hidden', 'false');
                    document.body.style.overflow = 'hidden';
                    if (closeBtn) closeBtn.focus();
                });
            });

            if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
            lightbox.addEventListener('click', function (e) {
                if (e.target === lightbox) closeLightbox();
            });
            document.addEventListener('keydown', function (e) {
                if (!lightbox.classList.contains('active')) return;
                if (e.key === 'Escape') {
                    closeLightbox();
                } else if (e.key === 'Tab') {
                    var focusables = Array.from(lightbox.querySelectorAll('button, [href], [tabindex]:not([tabindex="-1"])')).filter(function (n) {
                        return !n.disabled && n.offsetParent !== null;
                    });
                    if (focusables.length === 0) return;
                    var first = focusables[0];
                    var last = focusables[focusables.length - 1];
                    if (e.shiftKey && document.activeElement === first) {
                        e.preventDefault();
                        last.focus();
                    } else if (!e.shiftKey && document.activeElement === last) {
                        e.preventDefault();
                        first.focus();
                    }
                }
            });
        }

        /* 6. INSTAGRAM CAROUSEL (.ig-carousel in Triunfante) */
        document.querySelectorAll('.ig-carousel').forEach(function (carousel) {
            var track = carousel.querySelector('.ig-track');
            var slides = Array.from(carousel.querySelectorAll('.ig-slide'));
            var prevBtn = carousel.querySelector('.ig-prev');
            var nextBtn = carousel.querySelector('.ig-next');
            var dotsWrap = carousel.querySelector('.ig-dots');
            if (!track || !slides.length) return;

            if (!carousel.hasAttribute('tabindex')) {
                carousel.setAttribute('tabindex', '0');
            }

            var currentIndex = 0;

            function updateDots(idx) {
                if (!dotsWrap) return;
                var dots = dotsWrap.querySelectorAll('button');
                dots.forEach(function (d, i) {
                    var isActive = i === idx;
                    d.classList.toggle('active', isActive);
                    d.setAttribute('aria-selected', isActive ? 'true' : 'false');
                });
            }

            function goToSlide(idx) {
                currentIndex = (idx + slides.length) % slides.length;
                slides.forEach(function (s, i) {
                    var isActive = i === currentIndex;
                    s.classList.toggle('active', isActive);
                    s.setAttribute('aria-hidden', isActive ? 'false' : 'true');
                });
                updateDots(currentIndex);
            }

            if (dotsWrap) {
                dotsWrap.innerHTML = '';
                slides.forEach(function (_, idx) {
                    var dot = document.createElement('button');
                    dot.type = 'button';
                    dot.setAttribute('role', 'tab');
                    dot.setAttribute('aria-label', 'Slide ' + (idx + 1) + ' de ' + slides.length);
                    dot.setAttribute('aria-selected', idx === 0 ? 'true' : 'false');
                    if (idx === 0) dot.classList.add('active');
                    dot.addEventListener('click', function (e) {
                        e.preventDefault();
                        e.stopPropagation();
                        goToSlide(idx);
                    });
                    dotsWrap.appendChild(dot);
                });
            }

            goToSlide(0);

            if (prevBtn) {
                prevBtn.addEventListener('click', function (e) {
                    e.preventDefault();
                    e.stopPropagation();
                    goToSlide(currentIndex - 1);
                });
            }
            if (nextBtn) {
                nextBtn.addEventListener('click', function (e) {
                    e.preventDefault();
                    e.stopPropagation();
                    goToSlide(currentIndex + 1);
                });
            }

            carousel.addEventListener('keydown', function (e) {
                if (lightbox && lightbox.classList.contains('active')) return;
                if (e.key === 'ArrowLeft') {
                    e.preventDefault();
                    e.stopPropagation();
                    goToSlide(currentIndex - 1);
                } else if (e.key === 'ArrowRight') {
                    e.preventDefault();
                    e.stopPropagation();
                    goToSlide(currentIndex + 1);
                } else if (e.key === 'Home') {
                    e.preventDefault();
                    e.stopPropagation();
                    goToSlide(0);
                } else if (e.key === 'End') {
                    e.preventDefault();
                    e.stopPropagation();
                    goToSlide(slides.length - 1);
                }
            });

            var touchStartX = null;
            track.addEventListener('touchstart', function (e) {
                if (e.touches && e.touches.length === 1) {
                    touchStartX = e.touches[0].clientX;
                }
            }, { passive: true });

            track.addEventListener('touchend', function (e) {
                if (touchStartX === null || !e.changedTouches || !e.changedTouches.length) return;
                var dx = e.changedTouches[0].clientX - touchStartX;
                touchStartX = null;
                if (Math.abs(dx) >= 40) {
                    goToSlide(dx < 0 ? currentIndex + 1 : currentIndex - 1);
                }
            }, { passive: true });
        });

        /* 7. TV DISPLAY PLAYER (#tvWallStage in DIREITO GV TV) */
        var tvStage = document.getElementById('tvWallStage');
        if (tvStage) {
            var currentTvIndex = 0;
            var tvSlides = tvStage.querySelectorAll('.tv-slide');
            var tvThumbs = tvStage.querySelectorAll('.tv-thumb-item');
            var tvTitle = document.getElementById('tvSlideTitle');
            var tvCounter = document.getElementById('tvCounter');
            var tvPlayPauseBtn = document.getElementById('tvPlayPauseBtn');
            var playPauseText = document.getElementById('playPauseText');
            var playPauseIcon = document.getElementById('playPauseIcon');
            var prevTvBtn = document.getElementById('tvPrevBtn');
            var nextTvBtn = document.getElementById('tvNextBtn');
            var tvInterval = null;
            var isTvPlaying = true;
            var PAUSE_ICON_MARKUP = '<rect x="6" y="4" width="4" height="16"></rect><rect x="14" y="4" width="4" height="16"></rect>';
            var PLAY_ICON_MARKUP = '<polygon points="5 3 19 12 5 21 5 3"></polygon>';

            function updateTvDisplay(index) {
                if (!tvSlides.length) return;
                tvSlides.forEach(function (s) { s.classList.remove('active'); });
                tvThumbs.forEach(function (t) { t.classList.remove('active'); });

                currentTvIndex = (index + tvSlides.length) % tvSlides.length;
                tvSlides[currentTvIndex].classList.add('active');
                if (tvThumbs[currentTvIndex]) {
                    var activeThumb = tvThumbs[currentTvIndex];
                    activeThumb.classList.add('active');
                    var strip = document.getElementById('tvThumbsStrip');
                    if (strip && strip.scrollWidth > strip.clientWidth) {
                        var targetScrollLeft = activeThumb.offsetLeft - (strip.clientWidth / 2) + (activeThumb.clientWidth / 2);
                        strip.scrollTo({ left: Math.max(0, targetScrollLeft), behavior: 'smooth' });
                    }
                }

                var title = tvSlides[currentTvIndex].getAttribute('data-title');
                if (tvTitle) tvTitle.textContent = title;
                if (tvCounter) tvCounter.textContent = (currentTvIndex + 1) + ' / ' + tvSlides.length;
            }

            function nextTvSlide() { updateTvDisplay(currentTvIndex + 1); }
            function prevTvSlide() { updateTvDisplay(currentTvIndex - 1); }

            function resetTvTimerIfPlaying() {
                if (isTvPlaying) {
                    if (tvInterval) clearInterval(tvInterval);
                    tvInterval = setInterval(nextTvSlide, 6000);
                }
            }

            function startTvTimer() {
                if (tvInterval) clearInterval(tvInterval);
                tvInterval = setInterval(nextTvSlide, 6000);
                isTvPlaying = true;
                if (playPauseText) playPauseText.textContent = 'Pausar';
                if (playPauseIcon) playPauseIcon.innerHTML = PAUSE_ICON_MARKUP;
            }

            function stopTvTimer() {
                if (tvInterval) clearInterval(tvInterval);
                tvInterval = null;
                isTvPlaying = false;
                if (playPauseText) playPauseText.textContent = 'Iniciar';
                if (playPauseIcon) playPauseIcon.innerHTML = PLAY_ICON_MARKUP;
            }

            function toggleTvPlayPause() {
                if (isTvPlaying) stopTvTimer();
                else startTvTimer();
            }

            if (prevTvBtn) prevTvBtn.addEventListener('click', function () {
                prevTvSlide();
                resetTvTimerIfPlaying();
            });
            if (nextTvBtn) nextTvBtn.addEventListener('click', function () {
                nextTvSlide();
                resetTvTimerIfPlaying();
            });
            if (tvPlayPauseBtn) tvPlayPauseBtn.addEventListener('click', toggleTvPlayPause);

            tvThumbs.forEach(function (thumb, idx) {
                thumb.addEventListener('click', function () {
                    updateTvDisplay(idx);
                    resetTvTimerIfPlaying();
                });
            });

            startTvTimer();
        }

        /* 8. WORDMARK BLUEPRINT & THEME CONTROLLER (Taliparts Brand) */
        var wmCanvas = document.getElementById('wordmark-canvas');
        var wmPaths = document.getElementById('wordmarkPaths');
        var themeBtns = document.querySelectorAll('.wordmark-theme-btn');
        var gridBtn = document.getElementById('toggleBlueprintBtn');
        var gridLayer = document.getElementById('blueprintGridLayer');

        if (wmCanvas && themeBtns.length) {
            themeBtns.forEach(function (btn) {
                btn.addEventListener('click', function () {
                    themeBtns.forEach(function (b) { b.classList.remove('active'); });
                    this.classList.add('active');
                    var fill = this.getAttribute('data-fill');
                    var bg = this.getAttribute('data-bg');
                    var border = this.getAttribute('data-border');
                    wmCanvas.style.backgroundColor = bg;
                    wmCanvas.style.borderColor = border;
                    if (wmPaths) wmPaths.setAttribute('fill', fill);
                });
            });
        }

        if (gridBtn && gridLayer) {
            gridBtn.addEventListener('click', function () {
                var isHidden = gridLayer.classList.toggle('is-hidden');
                var isVisible = !isHidden;
                this.classList.toggle('active', isVisible);
                var span = this.querySelector('span');
                if (span) {
                    span.textContent = isVisible
                        ? 'Ocultar Malha Construtiva'
                        : 'Exibir Malha Construtiva (4,44:1)';
                }
            });
        }

        /* 9. SEO 4-TOKENS PRESET SIMULATOR (Taliparts Content) */
        var seoTokensRender = document.getElementById('seoTokensRender');
        var seoCharCounter = document.getElementById('seoCharCounter');
        var seoPresetBtns = document.querySelectorAll('.seo-preset-btn[data-preset]');

        if (seoTokensRender && seoPresetBtns.length) {
            var seoPresets = [
                {
                    tokens: [
                        { text: 'Central Multimídia', cls: 'seo-pill--peca' },
                        { text: '2-DIN', cls: 'seo-pill--espec' },
                        { text: 'Lelong LE-6312 7"', cls: 'seo-pill--func' },
                        { text: 'CarPlay Bluetooth', cls: 'seo-pill--padrao' }
                    ]
                },
                {
                    tokens: [
                        { text: 'Rádio Automotivo', cls: 'seo-pill--peca' },
                        { text: '1-DIN LE-6303', cls: 'seo-pill--espec' },
                        { text: 'Bluetooth USB SD', cls: 'seo-pill--func' },
                        { text: 'Auxiliar FM', cls: 'seo-pill--padrao' }
                    ]
                },
                {
                    tokens: [
                        { text: 'Retrovisor Moto', cls: 'seo-pill--peca' },
                        { text: 'F800 Haste Aço', cls: 'seo-pill--espec' },
                        { text: 'Lente Convexa', cls: 'seo-pill--func' },
                        { text: 'Rosca M10 Honda', cls: 'seo-pill--padrao' }
                    ]
                }
            ];

            function renderSeoPreset(idx) {
                var item = seoPresets[idx];
                if (!item) return;
                var fullTitle = item.tokens.map(function (t) { return t.text; }).join(' ');
                seoTokensRender.innerHTML = item.tokens.map(function (t) {
                    return '<span class="seo-pill ' + t.cls + '">' + t.text + '</span>';
                }).join(' ');
                if (seoCharCounter) {
                    seoCharCounter.textContent = fullTitle.length + ' / 60 caracteres (100% Indexado sem corte Mobile)';
                }
            }

            seoPresetBtns.forEach(function (btn) {
                btn.addEventListener('click', function () {
                    seoPresetBtns.forEach(function (b) { b.classList.remove('active'); });
                    this.classList.add('active');
                    var idx = parseInt(this.getAttribute('data-preset'), 10);
                    renderSeoPreset(idx);
                });
            });
        }
    });
})();
