/* Gwiazdor OS — spadające prezenty z sań i licznik prezentów w kominie (bez audio). */
(() => {
    'use strict';

    const STORAGE_KEY = 'gwiazdor-gifts-in-chimney';

    // Współrzędne wylotów kominów w układzie tapeta.svg (viewBox 1200×800).
    const CHIMNEYS = [
        { x: 173, y: 569 }, // Dom 1
        { x: 433, y: 605 }, // Dom 2
        { x: 760, y: 612 }, // Dom 3
        { x: 990, y: 590 }  // Dom 5
    ];
    const GIFT_GLYPHS = ['🎁', '🎁', '🎁', '🎀', '📦'];
    const GIFT_SIZE = 30;

    let wallpaper = null;
    let santa = null;
    let count = 0;
    let isEnabled = () => true;
    let announce = () => {};
    let onChange = () => {};
    let save = () => {};

    function make(tag, className, text) {
        const node = document.createElement(tag);
        if (className) node.className = className;
        if (text !== undefined && text !== null) node.textContent = text;
        return node;
    }

    function prefersReducedMotion() {
        return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }

    // Tapeta jest rysowana przez object-fit: cover z wyrównaniem do dołu.
    function designToWallpaper(px, py, wRect) {
        const scale = Math.max(wRect.width / 1200, wRect.height / 800);
        const offX = (wRect.width - 1200 * scale) / 2;
        const offY = wRect.height - 800 * scale;
        return { x: offX + px * scale, y: offY + py * scale };
    }

    function getSantaStartPoint(wRect) {
        const sRect = santa.getBoundingClientRect();
        if (!sRect.width || !sRect.height) {
            return { x: wRect.width * 0.5, y: wRect.height * 0.2 };
        }
        // Prezent startuje z górnej części sań (okolicy worka), a nie ze środka przycisku.
        return {
            x: sRect.left - wRect.left + sRect.width * 0.16,
            y: sRect.top - wRect.top + sRect.height * 0.08
        };
    }

    function dropGift() {
        if (!wallpaper || !santa || !isEnabled()) return;
        const wRect = wallpaper.getBoundingClientRect();
        if (wRect.width === 0 || wRect.height === 0) return;

        const start = getSantaStartPoint(wRect);
        const mapped = CHIMNEYS.map((c) => designToWallpaper(c.x, c.y, wRect));
        const visible = mapped.filter((p) => p.x >= 16 && p.x <= wRect.width - 16 && p.y >= 24 && p.y <= wRect.height - 16);
        const pool = visible.length ? visible : mapped;
        const target = pool[Math.floor(Math.random() * pool.length)];

        const giftEl = make('div', 'falling-gift', GIFT_GLYPHS[Math.floor(Math.random() * GIFT_GLYPHS.length)]);
        giftEl.setAttribute('aria-hidden', 'true');
        giftEl.style.left = '0px';
        giftEl.style.top = '0px';
        wallpaper.append(giftEl);

        const reduced = prefersReducedMotion();
        const duration = reduced ? 1 : 900 + Math.random() * 400;
        const spin = (Math.random() < 0.5 ? -1 : 1) * (360 + Math.random() * 180);
        const sway = 14 + Math.random() * 14;
        const dx = target.x - start.x;
        const dy = target.y - start.y;
        let elapsed = 0;
        let last = performance.now();
        let paused = false;

        // Najedź kursorem na spadający prezent, żeby zatrzymać go w locie.
        giftEl.addEventListener('pointerenter', () => { paused = true; });
        giftEl.addEventListener('pointerleave', () => { paused = false; });

        const place = (t) => {
            const easeX = 1 - Math.pow(1 - t, 1.5);
            const x = start.x + dx * easeX + Math.sin(t * Math.PI * 3) * sway * (1 - t);
            const y = start.y + dy * (t * t);
            const half = GIFT_SIZE / 2;
            giftEl.style.transform = `translate(${(x - half).toFixed(1)}px, ${(y - half).toFixed(1)}px) rotate(${(t * spin).toFixed(1)}deg)`;
        };
        place(0);

        const finish = () => {
            giftEl.remove();
            landGift(target);
        };

        const frame = (now) => {
            const dt = Math.min(now - last, 80);
            last = now;
            if (!paused) elapsed += dt;
            const t = duration <= 1 ? 1 : Math.min(elapsed / duration, 1);
            place(t);
            if (t >= 1) finish();
            else requestAnimationFrame(frame);
        };
        requestAnimationFrame(frame);
        announce('Prezent spada do komina…');
    }

    function landGift(target) {
        count += 1;
        save(count);
        onChange(count, true);
        announce(`Prezent wpadł do komina. Prezenty w kominie: ${count}.`);

        const reduced = prefersReducedMotion();

        // Kłęby dymu z komina
        for (let i = 0; i < 6; i += 1) {
            const puff = make('div', 'chimney-puff');
            const size = 6 + Math.random() * 8;
            puff.style.width = `${size}px`;
            puff.style.height = `${size}px`;
            puff.style.left = `${target.x - size / 2 + (Math.random() * 12 - 6)}px`;
            puff.style.top = `${target.y - size / 2}px`;
            puff.style.setProperty('--dx', `${Math.round(-16 + Math.random() * 32)}px`);
            puff.style.animationDelay = reduced ? '0s' : `${i * 45}ms`;
            puff.style.background = i % 2 === 0 ? '#eef6fc' : '#c9dbe8';
            wallpaper.append(puff);
            window.setTimeout(() => puff.remove(), reduced ? 40 : 1200);
        }

        // Unoszące się "+1 🎁"
        const spark = make('div', 'chimney-spark', '+1 🎁');
        spark.setAttribute('aria-hidden', 'true');
        spark.style.left = `${target.x - 18}px`;
        spark.style.top = `${target.y - 20}px`;
        wallpaper.append(spark);
        window.setTimeout(() => spark.remove(), reduced ? 50 : 1050);
    }

    function init(options) {
        wallpaper = options.wallpaper;
        santa = options.santa;
        if (options.isEnabled) isEnabled = options.isEnabled;
        if (options.announce) announce = options.announce;
        if (options.onChange) onChange = options.onChange;
        if (options.save) save = options.save;

        const loaded = parseInt(options.load ? options.load() : '0', 10);
        count = Number.isFinite(loaded) && loaded > 0 ? loaded : 0;
        onChange(count, false);

        if (santa) {
            santa.addEventListener('click', (event) => {
                event.preventDefault();
                dropGift();
            });
        }
        return count;
    }

    window.GwiazdorGifts = {
        STORAGE_KEY,
        init,
        drop: dropGift,
        getCount: () => count
    };
})();
