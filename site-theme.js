/* E.Y.L.O.N marketing site — theme-aware animated backdrop.
   Four palettes mirror the app: Obsidian, Aurora, Sakura, CRT. No external assets. */
(function () {
    const THEMES = [
        { id: 'obsidian', label: 'Obsidian', color: '#f5b642' },
        { id: 'aurora', label: 'Aurora', color: '#a78bfa' },
        { id: 'sakura', label: 'Sakura', color: '#ff8fc7' },
        { id: 'crt', label: 'CRT', color: '#39ff5a' },
    ];
    const STORE = 'eylon_site_theme';
    const root = document.documentElement;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const readTheme = () => {
        try {
            const saved = localStorage.getItem(STORE);
            if (THEMES.some((theme) => theme.id === saved)) return saved;
        } catch { /* private mode */ }
        return 'obsidian';
    };

    const applyTheme = (id) => {
        if (!THEMES.some((theme) => theme.id === id)) return;
        root.setAttribute('data-site-theme', id);
        try { localStorage.setItem(STORE, id); } catch { /* private mode */ }
        document.querySelectorAll('.site-theme-dock button[data-theme]').forEach((button) => {
            button.setAttribute('aria-pressed', String(button.dataset.theme === id));
        });
        document.querySelectorAll('[data-site-theme-card]').forEach((card) => {
            card.classList.toggle('is-theme-active', card.dataset.siteThemeCard === id);
            card.setAttribute('aria-pressed', String(card.dataset.siteThemeCard === id));
        });
    };

    applyTheme(readTheme());
    window.__eylonApplySiteTheme = applyTheme;

    const css = (name) => getComputedStyle(root).getPropertyValue(name).trim();

    const dock = document.createElement('div');
    dock.className = 'site-theme-dock';
    dock.setAttribute('role', 'group');
    dock.setAttribute('aria-label', 'Website theme');
    const label = document.createElement('span');
    label.className = 'site-theme-label';
    label.textContent = 'THEME';
    dock.appendChild(label);
    THEMES.forEach((theme) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.dataset.theme = theme.id;
        button.title = `${theme.label} theme`;
        button.setAttribute('aria-label', `${theme.label} theme`);
        button.style.setProperty('--swatch', theme.color);
        button.setAttribute('aria-pressed', String(theme.id === root.getAttribute('data-site-theme')));
        button.addEventListener('click', () => applyTheme(theme.id));
        dock.appendChild(button);
    });
    document.body.appendChild(dock);

    const canvas = document.createElement('canvas');
    canvas.id = 'site-theme-canvas';
    canvas.setAttribute('aria-hidden', 'true');
    document.body.prepend(canvas);
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const stars = Array.from({ length: 110 }, (_, i) => ({
        x: ((i * 73) % 997) / 997,
        y: ((i * 191) % 991) / 991,
        size: 0.5 + ((i * 13) % 15) / 10,
        phase: (i * 29) % 100,
    }));
    const petals = Array.from({ length: 34 }, (_, i) => ({
        x: ((i * 137) % 1000) / 1000,
        y: ((i * 241) % 1000) / 1000,
        size: 2 + ((i * 7) % 5),
        speed: 0.012 + ((i * 3) % 9) / 1000,
        sway: (i * 17) % 100,
    }));

    let width = 0;
    let height = 0;
    let dpr = 1;

    const resize = () => {
        dpr = Math.min(window.devicePixelRatio || 1, 1.5);
        width = window.innerWidth;
        height = window.innerHeight;
        canvas.width = Math.floor(width * dpr);
        canvas.height = Math.floor(height * dpr);
        canvas.style.width = `${width}px`;
        canvas.style.height = `${height}px`;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawStars = (t, alpha = 0.6) => {
        stars.forEach((star) => {
            const twinkle = 0.35 + 0.65 * Math.abs(Math.sin(t * 0.00055 + star.phase));
            ctx.globalAlpha = alpha * twinkle;
            ctx.fillStyle = '#dce8ff';
            ctx.fillRect(star.x * width, star.y * height, star.size, star.size);
        });
        ctx.globalAlpha = 1;
    };

    const drawRings = (t, color, centerX, centerY) => {
        ctx.save();
        ctx.translate(centerX, centerY);
        ctx.rotate(t * 0.00002);
        for (let i = 1; i <= 4; i += 1) {
            const radius = i * Math.min(width, height) * 0.14;
            ctx.beginPath();
            ctx.ellipse(0, 0, radius, radius * 0.72, 0, 0, Math.PI * 2);
            ctx.strokeStyle = color;
            ctx.globalAlpha = 0.10 + i * 0.025;
            ctx.lineWidth = 1;
            ctx.stroke();
        }
        ctx.restore();
        ctx.globalAlpha = 1;
    };

    const drawGlobe = (t, color, centerX, centerY) => {
        const radius = Math.min(width, height) * 0.31;
        ctx.save();
        ctx.translate(centerX, centerY);
        ctx.strokeStyle = color;
        ctx.globalAlpha = 0.28;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(0, 0, radius, 0, Math.PI * 2);
        ctx.stroke();
        for (let lon = -2; lon <= 2; lon += 1) {
            ctx.beginPath();
            ctx.ellipse(0, 0, Math.max(1, radius * (1 - Math.abs(lon) * 0.24)), radius, 0, 0, Math.PI * 2);
            ctx.stroke();
        }
        for (let lat = -2; lat <= 2; lat += 1) {
            const y = (lat / 3) * radius;
            const rx = Math.sqrt(Math.max(0, radius * radius - y * y));
            ctx.beginPath();
            ctx.ellipse(0, y, rx, Math.max(1, radius * 0.08), 0, 0, Math.PI * 2);
            ctx.stroke();
        }
        ctx.globalAlpha = 0.12;
        ctx.beginPath();
        ctx.arc(0, 0, radius * 0.96, 0, Math.PI * 2);
        ctx.fillStyle = color;
        ctx.fill();
        ctx.restore();
        ctx.globalAlpha = 1;
    };

    const draw = (now) => {
        const theme = root.getAttribute('data-site-theme') || 'obsidian';
        const bg = css('--site-bg') || '#05080f';
        const bg2 = css('--site-bg-2') || bg;
        const accent = css('--site-accent') || '#f5b642';
        const accent2 = css('--site-accent-2') || accent;

        ctx.clearRect(0, 0, width, height);
        const base = ctx.createLinearGradient(0, 0, 0, height);
        base.addColorStop(0, bg2);
        base.addColorStop(0.55, bg);
        base.addColorStop(1, '#02050a');
        ctx.fillStyle = base;
        ctx.fillRect(0, 0, width, height);

        const halo = ctx.createRadialGradient(width * 0.55, height * 0.1, 10, width * 0.55, height * 0.1, Math.max(width, height) * 0.8);
        halo.addColorStop(0, accent + '24');
        halo.addColorStop(0.5, accent + '0a');
        halo.addColorStop(1, 'transparent');
        ctx.fillStyle = halo;
        ctx.fillRect(0, 0, width, height);

        if (theme === 'obsidian') {
            drawStars(now, 0.65);
            drawRings(now, accent, width * 0.7, height * 0.45);
            drawGlobe(now, accent2, width * 0.7, height * 0.45);
        } else if (theme === 'aurora') {
            drawStars(now, 0.55);
            ctx.save();
            for (let band = 0; band < 3; band += 1) {
                const y = height * (0.18 + band * 0.15) + Math.sin(now * 0.00015 + band) * 34;
                const grad = ctx.createLinearGradient(0, y - 80, width, y + 90);
                grad.addColorStop(0, 'transparent');
                grad.addColorStop(0.35, (band % 2 ? accent2 : accent) + '20');
                grad.addColorStop(0.65, (band % 2 ? accent : accent2) + '12');
                grad.addColorStop(1, 'transparent');
                ctx.fillStyle = grad;
                ctx.beginPath();
                ctx.moveTo(0, y);
                ctx.bezierCurveTo(width * 0.25, y - 120, width * 0.65, y + 80, width, y - 30);
                ctx.lineTo(width, y + 190);
                ctx.bezierCurveTo(width * 0.65, y + 260, width * 0.25, y + 90, 0, y + 180);
                ctx.closePath();
                ctx.fill();
            }
            ctx.restore();
            drawRings(now, accent2, width * 0.78, height * 0.25);
        } else if (theme === 'sakura') {
            drawStars(now, 0.25);
            petals.forEach((petal) => {
                const y = ((petal.y + now * 0.000012 * petal.speed * 100) % 1.1) * height - 20;
                const x = (petal.x + Math.sin(now * 0.00018 + petal.sway) * 0.02) * width;
                ctx.save();
                ctx.translate(x, y);
                ctx.rotate(now * 0.0003 + petal.sway);
                ctx.fillStyle = accent + '55';
                ctx.beginPath();
                ctx.ellipse(0, 0, petal.size * 1.7, petal.size * 0.7, 0, 0, Math.PI * 2);
                ctx.fill();
                ctx.restore();
            });
            drawGlobe(now, accent2, width * 0.78, height * 0.3);
        } else if (theme === 'crt') {
            ctx.strokeStyle = accent + '12';
            ctx.lineWidth = 1;
            for (let x = 0; x < width; x += 38) {
                ctx.beginPath();
                ctx.moveTo(x, 0);
                ctx.lineTo(x, height);
                ctx.stroke();
            }
            for (let y = 0; y < height; y += 38) {
                ctx.beginPath();
                ctx.moveTo(0, y);
                ctx.lineTo(width, y);
                ctx.stroke();
            }
            drawStars(now, 0.18);
            drawGlobe(now, accent, width * 0.72, height * 0.45);
        }
    };

    let frame = 0;
    let last = 0;
    const tick = (now) => {
        if (reduceMotion) {
            draw(0);
            return;
        }
        frame = requestAnimationFrame(tick);
        if (now - last < 33) return;
        last = now;
        draw(now);
    };

    resize();
    if (reduceMotion) {
        draw(0);
    } else {
        frame = requestAnimationFrame(tick);
    }
    window.addEventListener('resize', () => {
        resize();
        if (reduceMotion) draw(0);
    });
    window.addEventListener('beforeunload', () => cancelAnimationFrame(frame));
})();

/* Attention layer — reveal, counters, pointer light and a reading-progress line. */
(function () {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(pointer: fine)').matches;

    const progress = document.createElement('div');
    progress.className = 'site-scroll-progress';
    document.body.appendChild(progress);

    const glow = finePointer && !reduced ? document.createElement('div') : null;
    if (glow) {
        glow.className = 'site-cursor-glow';
        document.body.appendChild(glow);
        let gx = window.innerWidth / 2;
        let gy = window.innerHeight / 2;
        let gFrame = 0;
        window.addEventListener('pointermove', (event) => {
            gx = event.clientX;
            gy = event.clientY;
            if (gFrame) return;
            gFrame = requestAnimationFrame(() => {
                glow.style.transform = `translate3d(${gx}px, ${gy}px, 0)`;
                gFrame = 0;
            });
        }, { passive: true });
    }

    const updateProgress = () => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        progress.style.width = `${max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0}%`;
    };
    window.addEventListener('scroll', updateProgress, { passive: true });
    updateProgress();

    // Pointer parallax on the hero artwork.
    const hero = document.querySelector('.hero');
    const visual = document.querySelector('.hero-visual');
    if (hero && visual && finePointer && !reduced) {
        hero.addEventListener('pointermove', (event) => {
            const rect = hero.getBoundingClientRect();
            const dx = (event.clientX - (rect.left + rect.width / 2)) / rect.width;
            const dy = (event.clientY - (rect.top + rect.height / 2)) / rect.height;
            visual.style.setProperty('--hero-px', `${Math.max(-10, Math.min(10, dx * 18))}px`);
            visual.style.setProperty('--hero-py', `${Math.max(-8, Math.min(8, dy * 12))}px`);
        }, { passive: true });
        hero.addEventListener('pointerleave', () => {
            visual.style.setProperty('--hero-px', '0px');
            visual.style.setProperty('--hero-py', '0px');
        });
    }

    if (reduced) return;

    // Scroll reveal. JS-added class only, so content is never hidden without JS.
    const selectors = [
        '.section-head', '.site-stats', '.shot', '.feature', '.channel', '.card',
        '.privacy', '.who > div', '.alloc', '.wait-cta', '.faq details'
    ];
    const targets = [...document.querySelectorAll(selectors.join(','))];
    targets.forEach((element, index) => {
        element.classList.add('site-reveal');
        element.style.setProperty('--reveal-delay', `${(index % 4) * 60}ms`);
    });

    const reveal = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                reveal.unobserve(entry.target);
            }
        });
    }, { threshold: 0.08, rootMargin: '0px 0px -24px 0px' });
    targets.forEach((element) => reveal.observe(element));

    // Count-up proof numbers.
    const counters = [...document.querySelectorAll('[data-count]')];
    const animateCount = (element) => {
        const target = Number(element.dataset.count);
        const suffix = element.dataset.suffix || '';
        if (!Number.isFinite(target) || target <= 0) {
            element.textContent = `${target.toLocaleString()}${suffix}`;
            return;
        }
        const started = performance.now();
        const duration = 900 + Math.min(500, target / 8);
        const step = (now) => {
            const progressValue = Math.min(1, (now - started) / duration);
            const eased = 1 - Math.pow(1 - progressValue, 3);
            element.textContent = `${Math.round(target * eased).toLocaleString()}${suffix}`;
            if (progressValue < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
    };
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                animateCount(entry.target);
                counterObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    counters.forEach((element) => counterObserver.observe(element));
})();

/* Theme preview cards: clicking the card recolors the site instead of opening the lightbox. */
document.querySelectorAll('[data-site-theme-card]').forEach((card) => {
    card.addEventListener('click', (event) => {
        event.preventDefault();
        event.stopImmediatePropagation();
        const theme = card.dataset.siteThemeCard;
        if (theme && window.__eylonApplySiteTheme) window.__eylonApplySiteTheme(theme);
    }, true);
});

/* If the waitlist endpoint is still blank, show an honest preview banner instead of a
   button that silently fails. Set ENDPOINT in waitlist.html, rebuild site/, and it disappears. */
if (window.EYLON_WAITLIST_ENDPOINT === '' && document.querySelector('.wrap .nav')) {
    const banner = document.createElement('div');
    banner.className = 'site-preview-banner';
    const label = document.createElement('span');
    label.innerHTML = '<b>THEME LAB PREVIEW</b> // email signup is being connected.';
    const link = document.createElement('a');
    link.href = 'https://github.com/GodwinKat/eylon-showcase';
    link.target = '_blank';
    link.rel = 'noopener';
    link.textContent = 'Watch the GitHub repo for the waitlist →';
    banner.appendChild(label);
    banner.appendChild(link);
    const nav = document.querySelector('.wrap .nav');
    nav.insertAdjacentElement('afterend', banner);

    const submit = document.getElementById('submit');
    if (submit) {
        submit.disabled = true;
        submit.textContent = 'WAITLIST OPENS SOON';
    }
    const status = document.getElementById('status');
    if (status) {
        status.textContent = 'Email capture is not live yet — use the GitHub link above to follow the launch.';
        status.className = 'status';
    }
}
