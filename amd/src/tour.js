// This file is part of Moodle - http://moodle.org/
//
// Moodle is free software: you can redistribute it and/or modify
// it under the terms of the GNU General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// Moodle is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
// GNU General Public License for more details.
//
// You should have received a copy of the GNU General Public License
// along with Moodle.  If not, see <http://www.gnu.org/licenses/>.

/**
 * Runtime tour enhancer for User Tour Styler.
 *
 * @module     local_tourstyler/tour
 * @copyright  2026 AbdelrhmanBoghdady support@learn-ix.com
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

let closeListenerBound = false;

export const init = (cfg = {}) => {
    const defaultIconClass = cfg.headericon || 'fa fa-star';
    const defaultTitleAnim = cfg.titleanim || 'typing';
    const typingSpeed = parseInt(cfg.typingspeed, 10) || 35;
    const colorMode = cfg.colormode || 'auto';
    const defaultSpotlight = cfg.spotlightcolor || '#6366f1';
    const stepOverrides = cfg.stepOverrides || {};
    let observer = null;

    const observerConfig = {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ['style', 'class', 'data-bs-theme'],
    };

    /**
     * Start observing DOM changes on document body.
     */
    const startObserving = () => {
        if (observer && document.body) {
            observer.observe(document.body, observerConfig);
        }
    };

    /**
     * Normalize text for comparison.
     *
     * @param {string} str
     * @return {string}
     */
    const normalizeText = (str) => {
        const tmp = document.createElement('textarea');
        tmp.innerHTML = str || '';
        return tmp.value.replace(/\s+/g, ' ').trim().toLowerCase();
    };

    /**
     * Sanitize FontAwesome icon class string.
     *
     * @param {string} iconClass
     * @return {string}
     */
    const sanitizeIconClass = (iconClass) => {
        const cleaned = String(iconClass || '').replace(/[^a-zA-Z0-9\-\s_]/g, '').trim();
        return cleaned || 'fa fa-star';
    };

    /**
     * Find override configuration by title.
     *
     * @param {string} titleText
     * @return {Object|null}
     */
    const findOverrideByTitle = (titleText) => {
        const clean = normalizeText(titleText);
        if (!clean) {
            return null;
        }
        for (const key of Object.keys(stepOverrides)) {
            const ov = stepOverrides[key];
            if (ov && ov.title && normalizeText(ov.title) === clean) {
                return ov;
            }
        }
        return null;
    };

    /**
     * Check if dark mode is active.
     *
     * @return {boolean}
     */
    const isDarkActive = () => {
        if (colorMode === 'dark') {
            return true;
        }
        if (colorMode === 'light') {
            return false;
        }
        const html = document.documentElement;
        const body = document.body;
        const hasDarkClass = html.getAttribute('data-bs-theme') === 'dark' ||
            html.classList.contains('dark') ||
            (body && (body.getAttribute('data-bs-theme') === 'dark' ||
                body.classList.contains('dark-mode')));
        if (hasDarkClass) {
            return true;
        }
        return window.matchMedia &&
            window.matchMedia('(prefers-color-scheme: dark)').matches;
    };

    /**
     * Upgrade default Moodle tour step DOM structure with custom classes and elements.
     *
     * @param {HTMLElement} step
     */
    const upgradeStepStructure = (step) => {
        step.classList.add('lx-tour-step');

        const arrow = step.querySelector('[data-role="arrow"]');
        if (arrow) {
            arrow.classList.add('lx-tour-arrow');
        }

        const dialog = step.querySelector('.modal-dialog');
        if (dialog) {
            dialog.classList.add('lx-tour-dialog');
        }

        const card = step.querySelector('.modal-content');
        if (card) {
            card.classList.add('lx-tour-card');
            if (!card.querySelector('.lx-tour-accent')) {
                const accent = document.createElement('div');
                accent.className = 'lx-tour-accent';
                accent.setAttribute('aria-hidden', 'true');
                card.prepend(accent);
            }
        }

        const header = step.querySelector('.modal-header');
        if (header) {
            header.classList.add('lx-tour-header');
            const titleEl = header.querySelector('[data-placeholder="title"], .modal-title');
            if (titleEl) {
                titleEl.classList.add('lx-tour-title');
                if (!header.querySelector('.lx-tour-title-wrap')) {
                    const titleWrap = document.createElement('div');
                    titleWrap.className = 'lx-tour-title-wrap';
                    const iconWrap = document.createElement('span');
                    iconWrap.className = 'lx-tour-icon';
                    iconWrap.setAttribute('aria-hidden', 'true');
                    titleEl.parentNode.insertBefore(titleWrap, titleEl);
                    titleWrap.appendChild(iconWrap);
                    titleWrap.appendChild(titleEl);
                }
            }

            const closeBtn = header.querySelector(
                'button.btn-close, button.close, button[data-role="end"]'
            );
            if (closeBtn && !closeBtn.classList.contains('lx-tour-close')) {
                closeBtn.classList.remove('btn-close', 'close');
                closeBtn.classList.add('lx-tour-close');
                if (!closeBtn.hasAttribute('data-role')) {
                    closeBtn.setAttribute('data-lx-action', 'close');
                }
                const closeIcon = document.createElement('i');
                closeIcon.className = 'fa fa-times';
                closeIcon.setAttribute('aria-hidden', 'true');
                closeBtn.replaceChildren(closeIcon);
            }
        }

        const body = step.querySelector('.modal-body');
        if (body) {
            body.classList.add('lx-tour-body');
        }

        const footer = step.querySelector('.modal-footer');
        if (footer) {
            footer.classList.add('lx-tour-footer');
            const nextBtn = footer.querySelector('[data-role="next"]');
            if (nextBtn) {
                nextBtn.classList.remove('btn-primary', 'btn-secondary');
                nextBtn.classList.add('btn', 'lx-tour-btn', 'lx-tour-btn-primary', 'lx-tour-btn-next');
            }
            const endBtn = footer.querySelector('[data-role="end"]');
            if (endBtn) {
                endBtn.classList.remove('btn-primary', 'btn-secondary');
                endBtn.classList.add('btn', 'lx-tour-btn', 'lx-tour-btn-end');
            }
            const prevBtn = footer.querySelector('[data-role="previous"]');
            if (prevBtn) {
                prevBtn.classList.remove('btn-primary', 'btn-secondary');
                prevBtn.classList.add('btn', 'lx-tour-btn', 'lx-tour-btn-end');
            }
        }
    };

    /**
     * Run typewriter effect on title element.
     *
     * @param {HTMLElement} el
     */
    const runTypewriter = (el) => {
        const fullText = (el.dataset.lxOriginalTitle ||
            el.textContent || '').trim();
        if (!fullText || el.dataset.lxTypedText === fullText ||
            el.dataset.lxTyping === '1') {
            return;
        }
        el.dataset.lxOriginalTitle = fullText;
        el.dataset.lxTypedText = fullText;
        el.dataset.lxTyping = '1';
        el.textContent = '';
        el.classList.add('lx-typing-cursor');
        let i = 0;
        const timer = setInterval(() => {
            i++;
            el.textContent = fullText.slice(0, i);
            if (i >= fullText.length) {
                clearInterval(timer);
                el.classList.remove('lx-typing-cursor');
                el.dataset.lxTyping = '0';
            }
        }, typingSpeed);
    };

    /**
     * Clear active target highlights.
     */
    const clearTargetHighlights = () => {
        document.querySelectorAll('.lx-tour-target-active').forEach((el) => {
            el.classList.remove('lx-tour-target-active');
        });
    };

    /**
     * Highlight closest target element.
     */
    const highlightClosestTarget = () => {
        const bg = document.querySelector(
            'div[data-flexitour="step-background"]'
        );
        if (!bg || bg.style.display === 'none') {
            clearTargetHighlights();
            return;
        }
        const rect = bg.getBoundingClientRect();
        if (rect.width <= 0 || rect.height <= 0) {
            return;
        }
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const stack = document.elementsFromPoint(cx, cy);
        clearTargetHighlights();
        for (const candidate of stack) {
            const isIgnored = !candidate ||
                candidate === document.body ||
                candidate === document.documentElement ||
                candidate.getAttribute('data-flexitour') ||
                candidate.closest('[data-role="flexitour-step"]');
            if (isIgnored) {
                continue;
            }
            const cRect = candidate.getBoundingClientRect();
            if (
                Math.abs(cRect.width - rect.width) <= 45 &&
                Math.abs(cRect.height - rect.height) <= 45
            ) {
                candidate.classList.add('lx-tour-target-active');
                break;
            }
        }
    };

    /**
     * Apply custom CSS variables to step.
     *
     * @param {HTMLElement} step
     * @param {Object} ov
     */
    const applyStepVariables = (step, ov) => {
        const setOrRemove = (prop, val) => {
            if (val) {
                step.style.setProperty(prop, val);
            } else {
                step.style.removeProperty(prop);
            }
        };
        setOrRemove('--lx-tour-primary', ov.primarycolor);
        setOrRemove('--lx-tour-header-bg', ov.headerbg);
        setOrRemove('--lx-tour-dark-header-bg', ov.headerbg);
        setOrRemove('--lx-tour-title-color', ov.titlecolor);
        document.documentElement.style.setProperty(
            '--lx-spotlight-color',
            ov.spotlightcolor || defaultSpotlight
        );
    };

    /**
     * Apply title and body animations to step.
     *
     * @param {HTMLElement} step
     * @param {HTMLElement|null} titleEl
     * @param {Object} ov
     */
    const applyStepAnimations = (step, titleEl, ov) => {
        const effectiveAnim = ov.titleanim || defaultTitleAnim;
        const titleMap = {
            fade_up: 'lxTourFadeUp 0.45s ease both',
            blur_in: 'lxTourBlurIn 0.5s ease both',
            none: 'none',
        };
        if (titleEl) {
            if (effectiveAnim === 'typing') {
                runTypewriter(titleEl);
            } else if (titleMap[effectiveAnim]) {
                titleEl.style.animation = titleMap[effectiveAnim];
            }
        }

        const bodyEl = step.querySelector('.lx-tour-body');
        const bodyMap = {
            fade_up: 'lxTourFadeUp 0.45s ease 0.14s both',
            blur_in: 'lxTourBlurIn 0.52s ease 0.14s both',
            slide_in: 'lxTourSlideIn 0.45s ease 0.14s both',
            none: 'none',
        };
        if (bodyEl && ov.bodyanim && bodyMap[ov.bodyanim]) {
            bodyEl.style.animation = bodyMap[ov.bodyanim];
        }
    };

    /**
     * Enhance single tour step element.
     *
     * @param {HTMLElement} step
     * @param {boolean} dark
     */
    const enhanceSingleStep = (step, dark) => {
        upgradeStepStructure(step);
        step.classList.toggle('lx-mode-dark', dark);

        const titleEl = step.querySelector('.lx-tour-title');
        const rawTitle = titleEl ?
            (titleEl.dataset.lxOriginalTitle ||
                titleEl.textContent || '').trim() : '';
        const ov = findOverrideByTitle(rawTitle) || {};
        const effectiveIcon = sanitizeIconClass(ov.icon || defaultIconClass);

        applyStepVariables(step, ov);

        const iconWrap = step.querySelector('.lx-tour-icon');
        if (iconWrap && iconWrap.dataset.lxIconApplied !== effectiveIcon) {
            const iconEl = document.createElement('i');
            iconEl.className = effectiveIcon;
            iconEl.setAttribute('aria-hidden', 'true');
            iconWrap.replaceChildren(iconEl);
            iconWrap.dataset.lxIconApplied = effectiveIcon;
        }

        applyStepAnimations(step, titleEl, ov);

        const nextBtn = step.querySelector('.lx-tour-btn-next');
        if (nextBtn && !nextBtn.querySelector('.lx-step-badge')) {
            const txt = nextBtn.textContent || '';
            const match = txt.match(/\((\d+)\s*\/\s*(\d+)\)/);
            if (match) {
                const label = txt.replace(match[0], '').trim();
                const labelSpan = document.createElement('span');
                labelSpan.textContent = label;
                const badgeSpan = document.createElement('span');
                badgeSpan.className = 'lx-step-badge';
                badgeSpan.textContent = `${match[1]} / ${match[2]}`;
                nextBtn.replaceChildren(labelSpan, badgeSpan);
            }
        }

        highlightClosestTarget();
    };

    /**
     * Enhance all active tour steps.
     */
    const enhanceTourSteps = () => {
        if (observer) {
            observer.disconnect();
        }
        try {
            const dark = isDarkActive();
            const steps = document.querySelectorAll(
                '[data-role="flexitour-step"]'
            );

            if (document.body) {
                document.body.classList.toggle(
                    'lx-tour-dark-active',
                    dark && steps.length > 0
                );
            }

            if (steps.length === 0) {
                clearTargetHighlights();
                document.documentElement.style.setProperty(
                    '--lx-spotlight-color',
                    defaultSpotlight
                );
                return;
            }

            steps.forEach((step) => enhanceSingleStep(step, dark));
        } finally {
            startObserving();
        }
    };

    if (!closeListenerBound) {
        closeListenerBound = true;
        document.addEventListener('click', (e) => {
            const closeBtn = e.target.closest('[data-lx-action="close"]');
            if (closeBtn && closeBtn.getAttribute('data-role') !== 'end') {
                const step = closeBtn.closest(
                    '[data-role="flexitour-step"]'
                );
                const endBtn = step ? step.querySelector(
                    '.lx-tour-footer [data-role="end"]'
                ) : null;
                if (endBtn) {
                    endBtn.click();
                }
            }
        }, true);
    }

    observer = new MutationObserver(enhanceTourSteps);
    enhanceTourSteps();

    if (window.matchMedia) {
        window.matchMedia('(prefers-color-scheme: dark)').addEventListener(
            'change',
            enhanceTourSteps
        );
    }
};