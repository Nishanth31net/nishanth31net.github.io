// Restore original portfolio functionality
(() => {
    const root = document.documentElement;
    const toggle = document.querySelector("#theme");

    function updateTheme() {
        const light = root.dataset.theme === "light";

        toggle?.setAttribute("aria-pressed", String(light));
        toggle?.setAttribute(
            "aria-label",
            `Switch to ${light ? "dark" : "light"} theme`
        );

        document.querySelector('meta[name="theme-color"]')
            ?.setAttribute("content", light ? "#e9e7f5" : "#080d18");
    }

    updateTheme();

    toggle?.addEventListener("click", () => {
        root.dataset.theme =
            root.dataset.theme === "light" ? "dark" : "light";

        try {
            localStorage.setItem("nt-theme", root.dataset.theme);
        } catch (_) {}

        updateTheme();
    });

    // Mobile navigation
    const menu = document.querySelector("#menu");
    const nav = document.querySelector("#navlinks");

    function closeMenu() {
        nav?.classList.remove("open");
        menu?.setAttribute("aria-expanded", "false");
        menu?.setAttribute("aria-label", "Open navigation");
    }

    menu?.addEventListener("click", () => {
        if (!nav) return;

        const opened = nav.classList.toggle("open");
        menu.setAttribute("aria-expanded", String(opened));
        menu.setAttribute(
            "aria-label",
            opened ? "Close navigation" : "Open navigation"
        );
    });

    nav?.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", event => {
        if (event.key === "Escape" && nav?.classList.contains("open")) {
            closeMenu();
            menu?.focus();
        }
    });

    // Dynamic footer year
    const year = document.querySelector("#year");

    if (year) {
        year.textContent = new Date().getFullYear();
    }

    // Original section reveal
    if (
        "IntersectionObserver" in window &&
        !matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.08 });

        document.querySelectorAll(".section-head").forEach(element => {
            if (element.getBoundingClientRect().top > innerHeight) {
                element.classList.add("reveal-ready");
                observer.observe(element);
            }
        });
    }
})();/* Nishanth portfolio — optional motion add-on.
   Paste this entire block after existing js/main.js code. */
;(() => {
    'use strict';

    function initPortfolioMotion() {
        const root = document.documentElement;
        if (root.dataset.ntMotion === 'ready') return;
        root.dataset.ntMotion = 'ready';

        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
        const cards = document.querySelectorAll(
            '.stat, .about-card, .education, .skill, .timeline-card, ' +
            '.project, .certificate, .activity, .resume-card, .contact'
        );
        const timeline = document.querySelector('.timeline');
        const heroVisual = document.querySelector('.hero-visual');

        const activeCounters = new Set();

        function animateStat(card) {
            if (reduced.matches) return;
            const strong = card.querySelector('strong');
            if (!strong || strong.dataset.ntCounted) return;
            const valueNode = Array.from(strong.childNodes).find(node =>
                node.nodeType === Node.TEXT_NODE && /\d/.test(node.textContent)
            );
            if (!valueNode) return;
            const original = valueNode.textContent;
            const value = original.trim();
            // Count only numbers already present, never a graduation year.
            if (!/^\d{1,3}(\.\d{1,2})?$/.test(value)) return;
            const end = Number(value);
            if (!Number.isFinite(end)) return;
            strong.dataset.ntCounted = 'true';

            const decimals = value.includes('.') ? value.split('.')[1].length : 0;
            const leadingZero = /^0\d+$/.test(value);
            const duration = 850;
            const accessible = document.createElement('span');
            accessible.className = 'nt-counter-original';
            accessible.textContent = original;
            const visual = document.createElement('span');
            visual.className = 'nt-counter-number';
            visual.setAttribute('aria-hidden', 'true');
            const format = number => {
                const result = number.toFixed(decimals);
                return leadingZero ? result.padStart(value.length, '0') : result;
            };
            visual.textContent = format(0);
            valueNode.replaceWith(accessible, visual);

            let frameId = 0;
            let start = null;
            let finished = false;
            function finish() {
                if (finished) return;
                finished = true;
                cancelAnimationFrame(frameId);
                accessible.replaceWith(document.createTextNode(original));
                visual.remove();
                activeCounters.delete(finish);
            }
            function tick(now) {
                if (reduced.matches) return finish();
                if (start === null) start = now;
                const progress = Math.min((now - start) / duration, 1);
                if (progress === 1) return finish();
                visual.textContent = format(end * (1 - Math.pow(1 - progress, 3)));
                frameId = requestAnimationFrame(tick);
            }
            activeCounters.add(finish);
            frameId = requestAnimationFrame(tick);
        }

        // Reveal only once. Filtered/hidden certificates are left to the
        // existing gallery logic, and observe normally when they reappear.
        if ('IntersectionObserver' in window && !reduced.matches) {
            let batch = 0;
            const observer = new IntersectionObserver(entries => {
                batch = 0;
                entries.forEach(entry => {
                    if (!entry.isIntersecting || entry.target.hidden) return;
                    const el = entry.target;
                    observer.unobserve(el);
                    if (el.matches('.timeline')) {
                        el.classList.add('nt-timeline-visible');
                        return;
                    }
                    if (el.classList.contains('stat')) animateStat(el);
                    el.style.setProperty('--nt-reveal-delay', Math.min(batch++, 4) * 55 + 'ms');
                    el.classList.add('nt-reveal-in');
                    el.addEventListener('animationend', () => {
                        el.classList.remove('nt-reveal-in');
                        el.style.removeProperty('--nt-reveal-delay');
                    }, { once: true });
                });
            }, { threshold: 0.06 });
            cards.forEach(card => observer.observe(card));
            if (timeline) {
                timeline.classList.add('nt-timeline');
                observer.observe(timeline);
            }
            if (heroVisual) {
                const orbitObserver = new IntersectionObserver(entries => {
                    heroVisual.classList.toggle('nt-orbits-paused', !entries[0].isIntersecting);
                });
                orbitObserver.observe(heroVisual);
            }
        }

        // Do not animate initial page paint; keep the saved theme behaviour.
        requestAnimationFrame(() => {
            requestAnimationFrame(() => root.classList.add('nt-theme-motion'));
        });

        const progress = document.createElement('div');
        progress.className = 'nt-reading-progress';
        progress.setAttribute('aria-hidden', 'true');
        document.body.append(progress);

        const navLinks = Array.from(document.querySelectorAll('#navlinks a'));
        const pageName = (url) => url.pathname.split('/').pop() || 'index.html';
        const current = new URL(location.href);
        const page = pageName(current);
        const sections = Array.from(document.querySelectorAll('main section[id]'));
        let currentLink = null;

        function activate(link) {
            if (currentLink === link) return;
            navLinks.forEach(a => {
                a.classList.toggle('nt-nav-active', a === link);
                if (a === link) a.setAttribute('aria-current', page === 'index.html' ? 'location' : 'page');
                else a.removeAttribute('aria-current');
            });
            currentLink = link;
        }

        function updateNav() {
            if (page !== 'index.html') {
                const link = navLinks.find(a => {
                    const url = new URL(a.href, current);
                    return pageName(url) === page ||
                        (page === 'projects.html' && url.hash === '#projects');
                });
                activate(link || null);
                return;
            }
            const offset = (document.querySelector('.header')?.offsetHeight || 76) + 75;
            let id = '';
            for (const section of sections) {
                if (section.getBoundingClientRect().top <= offset) id = section.id;
            }
            const available = root.scrollHeight - window.innerHeight;
            if (available > 0 && window.scrollY >= available - 3 && document.querySelector('#contact')) {
                id = 'contact';
            }
            const link = navLinks.find(a => {
                const url = new URL(a.href, current);
                return (pageName(url) === 'index.html' && url.hash === '#' + id) ||
                    (id === 'certificates' && pageName(url) === 'certificates.html');
            });
            activate(link || null);
        }

        let pending = false;
        function updateScroll() {
            pending = false;
            const max = root.scrollHeight - window.innerHeight;
            const percent = max > 0 ? Math.max(0, Math.min(window.scrollY / max, 1)) : 0;
            progress.style.setProperty('--nt-scroll', String(percent));
            updateNav();
        }
        function scheduleScroll() {
            if (!pending) {
                pending = true;
                requestAnimationFrame(updateScroll);
            }
        }
        window.addEventListener('scroll', scheduleScroll, { passive: true });
        window.addEventListener('resize', scheduleScroll);
        window.addEventListener('load', scheduleScroll, { once: true });
        window.addEventListener('hashchange', scheduleScroll);
        document.querySelector('#search')?.addEventListener('input', scheduleScroll);
        document.querySelector('#category')?.addEventListener('change', scheduleScroll);
        if ('ResizeObserver' in window) {
            new ResizeObserver(scheduleScroll).observe(document.body);
        }
        if (typeof reduced.addEventListener === 'function') {
            reduced.addEventListener('change', () => {
                if (reduced.matches) activeCounters.forEach(finish => finish());
            });
        }
        scheduleScroll();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initPortfolioMotion, { once: true });
    } else {
        initPortfolioMotion();
    }
})();
/* Six additional portfolio effects.
   Paste this whole block at the END of js/main.js.
   Keep the previous code (including all nine earlier animations). */
;(() => {
    'use strict';

    function initPremiumMotion() {
        const root = document.documentElement;
        if (root.dataset.ntPremiumMotion === 'ready') return;
        root.dataset.ntPremiumMotion = 'ready';

        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
        const hover = window.matchMedia('(hover: hover) and (pointer: fine)');
        const canMove = event => hover.matches && !reduced.matches && event.pointerType !== 'touch';

        // Run at most one pointer-update per element per animation frame.
        function trackPointer(element, update, reset) {
            let frame = 0;
            let latest = null;
            function clear() {
                if (frame) cancelAnimationFrame(frame);
                frame = 0;
                latest = null;
                reset();
            }
            element.addEventListener('pointermove', event => {
                if (!canMove(event)) return;
                latest = { x: event.clientX, y: event.clientY };
                if (frame) return;
                frame = requestAnimationFrame(() => {
                    frame = 0;
                    if (!latest || reduced.matches || !hover.matches) return;
                    const rect = element.getBoundingClientRect();
                    if (rect.width && rect.height) update(latest, rect);
                });
            }, { passive: true });
            element.addEventListener('pointerleave', clear);
            element.addEventListener('pointercancel', clear);
            reduced.addEventListener?.('change', clear);
            hover.addEventListener?.('change', clear);
        }

        // 1. Spotlight only on existing skill, project and certificate cards.
        document.querySelectorAll('.skill, .project, .certificate').forEach(card => {
            card.classList.add('nt-pointer-spotlight');
            trackPointer(card, (point, rect) => {
                const x = Math.max(0, Math.min(rect.width, point.x - rect.left));
                const y = Math.max(0, Math.min(rect.height, point.y - rect.top));
                card.style.setProperty('--nt-spot-x', x.toFixed(1) + 'px');
                card.style.setProperty('--nt-spot-y', y.toFixed(1) + 'px');
                card.classList.add('nt-pointer-active');
            }, () => {
                card.classList.remove('nt-pointer-active');
                card.style.removeProperty('--nt-spot-x');
                card.style.removeProperty('--nt-spot-y');
            });
        });

        // 2. NT monogram follows the pointer, with restrained +/- 7deg tilt.
        const visual = document.querySelector('.hero-visual');
        if (visual?.querySelector('.monogram')) {
            visual.classList.add('nt-parallax');
            trackPointer(visual, (point, rect) => {
                const vx = Math.max(-1, Math.min(1, (point.x - rect.left) / rect.width * 2 - 1));
                const vy = Math.max(-1, Math.min(1, (point.y - rect.top) / rect.height * 2 - 1));
                visual.style.setProperty('--nt-tilt-x', (-vy * 7).toFixed(2) + 'deg');
                visual.style.setProperty('--nt-tilt-y', (vx * 7).toFixed(2) + 'deg');
            }, () => {
                visual.style.removeProperty('--nt-tilt-x');
                visual.style.removeProperty('--nt-tilt-y');
            });
        }

        // 3. Only existing featured project cards receive the animated edge.
        document.querySelectorAll('.project.featured').forEach(card => {
            card.classList.add('nt-gradient-edge');
        });

        // 4. Animate original theme icons; do not replace the theme handler.
        const theme = document.querySelector('#theme');
        if (theme?.querySelector('.sun') && theme.querySelector('.moon')) {
            theme.classList.add('nt-theme-morph');
        }

        // 5. Reveal the heading's accent underline once.
        const headings = document.querySelectorAll('.section-head');
        if ('IntersectionObserver' in window && !reduced.matches) {
            const observer = new IntersectionObserver(entries => {
                for (const item of entries) {
                    if (!item.isIntersecting) continue;
                    item.target.classList.add('nt-title-visible');
                    observer.unobserve(item.target);
                }
            }, { threshold: 0.12 });
            headings.forEach(heading => {
                if (!heading.querySelector('h2')) return;
                heading.classList.add('nt-title-motion');
                observer.observe(heading);
            });
            reduced.addEventListener?.('change', () => {
                if (!reduced.matches) return;
                observer.disconnect();
                headings.forEach(heading => heading.classList.add('nt-title-visible'));
            });
        } else {
            headings.forEach(heading => {
                if (heading.querySelector('h2')) {
                    heading.classList.add('nt-title-motion', 'nt-title-visible');
                }
            });
        }

        // 6. Real back-to-top button with a decorative scroll progress ring.
        // Keep the original horizontal progress bar from the earlier update.
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'nt-backtop';
        button.setAttribute('aria-label', 'Back to top');
        button.title = 'Back to top';
        button.tabIndex = -1;
        button.setAttribute('aria-hidden', 'true');

        const svgNS = 'http://www.w3.org/2000/svg';
        const svg = document.createElementNS(svgNS, 'svg');
        svg.setAttribute('viewBox', '0 0 48 48');
        svg.setAttribute('aria-hidden', 'true');
        svg.setAttribute('focusable', 'false');
        function circle(className) {
            const circle = document.createElementNS(svgNS, 'circle');
            circle.setAttribute('cx', '24');
            circle.setAttribute('cy', '24');
            circle.setAttribute('r', '18');
            circle.setAttribute('class', className);
            return circle;
        }
        svg.append(circle('nt-backtop-track'), circle('nt-backtop-ring'));
        const arrow = document.createElementNS(svgNS, 'path');
        arrow.setAttribute('d', 'M24 33V15m-7 7 7-7 7 7');
        arrow.setAttribute('class', 'nt-backtop-arrow');
        svg.append(arrow);
        button.append(svg);
        document.body.append(button);

        let buttonVisible = false;
        let queued = false;
        function updateButton() {
            queued = false;
            const distance = Math.max(0, root.scrollHeight - window.innerHeight);
            const offset = Math.max(0, window.scrollY);
            const progress = distance ? Math.min(1, offset / distance) : 0;
            button.style.setProperty('--nt-ring-offset', String(113.097 * (1 - progress)));
            const visible = distance > 0 && offset > 440;
            if (visible !== buttonVisible) {
                // Don't hide a currently focused control without a focus target.
                if (!visible && document.activeElement === button) focusPageStart();
                buttonVisible = visible;
                button.classList.toggle('nt-backtop-visible', visible);
                button.tabIndex = visible ? 0 : -1;
                if (visible) button.removeAttribute('aria-hidden');
                else button.setAttribute('aria-hidden', 'true');
            }
        }
        function scheduleButton() {
            if (queued) return;
            queued = true;
            requestAnimationFrame(updateButton);
        }
        function focusPageStart() {
            const target = document.querySelector('#home h1') ||
                document.querySelector('main h1') || document.querySelector('#main, main');
            if (!target) return;
            const added = !target.hasAttribute('tabindex');
            if (added) {
                target.setAttribute('tabindex', '-1');
                target.addEventListener('blur', () => target.removeAttribute('tabindex'), { once: true });
            }
            target.focus({ preventScroll: true });
        }
        button.addEventListener('click', () => {
            focusPageStart();
            window.scrollTo({ top: 0, behavior: reduced.matches ? 'instant' : 'smooth' });
        });
        window.addEventListener('scroll', scheduleButton, { passive: true });
        window.addEventListener('resize', scheduleButton);
        window.addEventListener('load', scheduleButton, { once: true });
        if ('ResizeObserver' in window) new ResizeObserver(scheduleButton).observe(document.body);
        scheduleButton();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initPremiumMotion, { once: true });
    } else {
        initPremiumMotion();
    }
})();
// NT four effects v1 — append once to js/main.js
;(() => {
    function addCopyEmail() {
        const row = document.querySelector('#contact .actions');
        if (!row || row.querySelector('.nt4-copy')) return;
        let address = '';
        for (const link of row.querySelectorAll('a[href]')) {
            try {
                const url = new URL(link.href, document.baseURI);
                const value = url.protocol === 'mailto:' ? decodeURIComponent(url.pathname)
                    : url.hostname === 'mail.google.com' ? url.searchParams.get('to') : '';
                if (value && /^[^\s,;@]+@[^\s,;@]+\.[^\s,;@]+$/.test(value.trim())) {
                    address = value.trim();
                    break;
                }
            } catch { /* Ignore malformed links. */ }
        }
        if (!address) return;
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'nt4-copy';
        const ns = 'http://www.w3.org/2000/svg';
        const svg = document.createElementNS(ns, 'svg');
        svg.setAttribute('viewBox','0 0 24 24');
        svg.setAttribute('aria-hidden','true');
        svg.setAttribute('fill','none');
        svg.setAttribute('stroke','currentColor');
        svg.setAttribute('stroke-width','1.8');
        svg.setAttribute('stroke-linecap','round');
        svg.setAttribute('stroke-linejoin','round');
        const path = document.createElementNS(ns, 'path');
        const copy = 'M9 9H21V21H9ZM15 6V3H3V15H6';
        path.setAttribute('d',copy);
        svg.append(path);
        button.append(svg,'Copy Email');
        const status = document.createElement('div');
        status.className = 'nt4-copy-status';
        status.setAttribute('role','status');
        status.setAttribute('aria-live','polite');
        row.append(button);
        row.after(status);
        let timer;
        function reset() {
            button.removeAttribute('data-done');
            path.setAttribute('d',copy);
            status.textContent = '';
        }
        button.addEventListener('click', async () => {
            clearTimeout(timer);
            reset();
            try {
                await navigator.clipboard.writeText(address);
                path.setAttribute('d','M4 12L10 18L20 6');
                button.setAttribute('data-done','');
                status.textContent = 'Email copied!';
                timer = setTimeout(reset, 2200);
            } catch {
                status.textContent = 'Select and copy this email: ' + address;
            }
        });
    }
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', addCopyEmail, { once: true });
    } else addCopyEmail();
})();
// NT smooth wheel scrolling — append once at the bottom of js/main.js
;(() => {
  const root = document.documentElement;
  if (root.dataset.ntWheel) return;
  root.dataset.ntWheel = 'ready';
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const mouse = matchMedia('(any-pointer: fine)');
  const limit = () => Math.max(0, root.scrollHeight - innerHeight);
  let target = 0, position = 0, frame = 0, last = 0;
  function stop() {
    cancelAnimationFrame(frame);
    frame = 0;
  }
  function step(now) {
    frame = 0;
    if (reduced.matches || Math.abs(scrollY - position) > 2) return;
    const dt = Math.max(1, Math.min(64, now - last));
    last = now;
    target = Math.min(limit(), target);
    position += (target - position) * (1 - Math.exp(-dt / 115));
    if (Math.abs(target - position) < 0.75) position = target;
    window.scrollTo({top: position, behavior: 'instant'});
    if (position !== target) frame = requestAnimationFrame(step);
  }
  window.addEventListener('wheel', event => {
    if (reduced.matches || !mouse.matches || event.defaultPrevented ||
        !event.cancelable || event.ctrlKey || event.metaKey || event.shiftKey ||
        event.altKey || !event.deltaY || Math.abs(event.deltaX) > Math.abs(event.deltaY) ||
        document.querySelector('dialog[open]')) { stop(); return; }
    for (let el = event.target; el instanceof Element && el !== document.body && el !== root; el = el.parentElement) {
      if (el.matches('input, select, textarea, [contenteditable]') ||
          (el.scrollHeight > el.clientHeight && /auto|scroll/.test(getComputedStyle(el).overflowY))) {
        stop(); return;
      }
    }
    const dy = event.deltaY * (event.deltaMode === 1 ? 18 : event.deltaMode === 2 ? innerHeight : 1);
    const max = limit();
    if (!max || (scrollY <= 0 && dy < 0) || (scrollY >= max && dy > 0)) {
      stop(); return;
    }
    event.preventDefault();
    if (!frame || Math.sign(dy) !== Math.sign(target - scrollY)) {
      position = target = scrollY;
      last = performance.now();
    }
    target = Math.max(0, Math.min(max, target + dy));
    if (!frame) frame = requestAnimationFrame(step);
  }, {passive: false});
  for (const name of ['pointerdown','touchstart','keydown','hashchange','resize','pagehide','blur']) {
    window.addEventListener(name, stop, {passive: true, capture: true});
  }
  reduced.addEventListener?.('change', stop);
})();
