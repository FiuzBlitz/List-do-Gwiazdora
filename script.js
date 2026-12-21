document.addEventListener('DOMContentLoaded', () => {
    const loadingScreen = document.getElementById('loading-screen');
    const desktop = document.getElementById('desktop');
    const wallpaper = document.getElementById('wallpaper');
    const loaderBar = document.getElementById('loader-bar');
    const clockElement = document.getElementById('clock');
    const iconGrid = document.getElementById('icon-grid');
    const windowLayer = document.getElementById('window-layer');
    const taskbarApps = document.getElementById('taskbar-apps');
    const startButton = document.getElementById('start-button');
    const startMenu = document.getElementById('start-menu');
    const status = document.getElementById('desktop-status');
    const giftCounterEl = document.getElementById('gift-counter');
    const giftCountEl = document.getElementById('gift-count');
    const giftModal = document.getElementById('desktop-gift-modal');
    const giftZoom = document.getElementById('desktop-zoom');
    const santaFlight = document.getElementById('santa-flight');

    const gifts = window.RETRO_GIFTS || [];
    const STORAGE_GIFTS = 'gwiazdor-gifts-in-chimney';
    const YEAR_SUMMARY_PARAGRAPHS = [
        'ten rok był dość dobry udało mi się skończyć szkołe średnią, o mały włos a udałoby się z wyróżnieniem. Dostałem się na studia a nawet znalazłem dziewczynę Hahah.',
        'Miałem swój pierwszy samodzielny wyjaz za granicę, i dobre wakacje, szkoda że nie były one tak ciepłe jak poprzednio, ale wszystkiego nie można mieć. ',
        'Dostałem się na studia i to o dziwo nawet dość gładko poszło.',
        'Jestem trochę zły na siebie bo nie jestem tak dobry jak myślałem że będę przychodząc na studia.I denerwuje sam siebie, ale to czasami. ',
        'Po za tymi sprawami to muszę powiedzieć że ten rok był dość mało monotonny ale jednak nie różnił się tak bardzo, był na pewno lepszy od poprzedniego.',
        'Cel na pierwszą połowę przyszłego roku to zdać pierwszą sesje, chociaż nie będzie łatwo, zwłaszcza z geografii fizycznej. ',
        'Zdać prawo jazdy na motocykl dopóki jeszcze numer PKK mi nie wygasł oraz może trochę poćwiczyć. ',
        'Reszta się jakoś ułoży, musi. Zawszę się układała :)'
    ];

    function readGiftCount() {
        try {
            const stored = Number.parseInt(window.localStorage.getItem(STORAGE_GIFTS) || '0', 10);
            return Number.isFinite(stored) && stored > 0 ? stored : 0;
        } catch (error) {
            return 0;
        }
    }

    function saveGiftCount(value) {
        try {
            window.localStorage.setItem(STORAGE_GIFTS, String(value));
        } catch (error) {
            // Brak dostępu do localStorage — licznik działa tylko do odświeżenia.
        }
    }

    let giftCount = readGiftCount();

    function updateGiftCounters(pop = false) {
        document.querySelectorAll('.js-live-gifts').forEach(node => {
            node.textContent = String(giftCount);
        });
        if (giftCountEl) giftCountEl.textContent = String(giftCount);
        if (giftCounterEl) {
            giftCounterEl.setAttribute('aria-label', `Prezenty, które wpadły do komina: ${giftCount}`);
            giftCounterEl.title = `Prezenty, które wpadły do komina: ${giftCount}`;
            if (pop) {
                giftCounterEl.classList.remove('pop');
                void giftCounterEl.offsetWidth;
                giftCounterEl.classList.add('pop');
            }
        }
    }

    const apps = [
        { id: 'trash', name: 'Kosz', icon: '🗑️', content: trashContent },
        { id: 'summary', name: 'Podsumowanie roku', icon: '🎆', width: 'min(560px, calc(100vw - 24px))', height: 'min(740px, calc(100vh - 70px))', content: summaryContent },
        { id: 'computer', name: 'Ten Komputer', icon: '🖥️', width: 'min(460px, calc(100vw - 24px))', height: 'min(430px, calc(100vh - 70px))', content: () => `<h2>Właściwości Gwiazdor OS</h2>
            <p>Komputer zasilany energią elfów lub niewolników — zależy kogo zapytać.</p>
            <dl>
                <dt>Procesor</dt><dd>Reniferus 2000</dd>
                <dt>RAM</dt><dd>2 Gazyliony GB</dd>
                <dt>Dysk</dt><dd>256 MB — skończyły się środki Gwiazdorowe</dd>
                <dt>Karta graficzna</dt><dd>Kiedyś się pojawi (trzeba Norwegom sprzedać jeszcze trochę kup niedźwiedzi i się pojawi)</dd>
                <dt>System</dt><dd>Gwiazdor OS 95</dd>
                <dt>Użytkownik</dt><dd>admin</dd>
            </dl>` },
        { id: 'letter', name: 'List Aleksa 2026.exe', icon: '💌', width: 'min(730px, calc(100vw - 24px))', height: 'min(640px, calc(100vh - 70px))', content: letterContent },
        { id: 'map', name: 'Mapa Świata', icon: '🌍', width: 'min(760px, calc(100vw - 24px))', height: 'min(660px, calc(100vh - 70px))', content: mapContent },
        { id: 'secret', name: 'Tajne.txt', icon: '🔒', content: secretContent },
        { id: 'calendar', name: 'Kalendarz', icon: '📅', content: calendarContent },
        { id: 'settings', name: 'Ustawienia', icon: '⚙️', content: settingsContent },
        { id: 'ekawego', name: 'nic ciekawego.txt', icon: '📄', hidden: true, width: 'min(470px, calc(100vw - 24px))', height: 'min(330px, calc(100vh - 70px))', content: ekawegoContent }
    ];

    const windows = new Map();
    let nextZIndex = 60;
    let activeWindowId = null;
    let windowNumber = 0;
    let giftOverlayInstance = null;
    let zoomOverlayInstance = null;

    function letterContent() {
        const cards = gifts.map((gift, index) => `
            <button class="rl-tile" type="button" data-gift-index="${index}">
                <span class="rl-tile-icon" aria-hidden="true">${gift.icon}</span>
                <span class="rl-tile-label">${gift.name}</span>
            </button>`).join('');
        return `<div class="retro-list retro-list-embed">
            <h2 class="rl-heading">LISTA DLA GWIAZDORA</h2>
            <div class="rl-field">
                <label class="rl-label" for="letter-text">List od Aleksa:</label>
                <textarea class="rl-letter" id="letter-text" readonly rows="7">Drogi Gwiazdorze!

W tym roku nie byłem zbytnio grzeczny, ale starałem się być miły i wyrozumiały. Nie liczę na wiele, ale mam nadzieję, że odwiedzisz nas w tym roku, nawet jeśli nikt Cię nie zobaczy. Poniżej przesyłam listę moich propozycji prezentów.


Aleks</textarea>
            </div>
            <div class="rl-field">
                <span class="rl-label">Moje prezenty:</span>
                <div class="rl-grid">${cards}</div>
            </div>
            <div class="rl-footer"><div class="rl-marquee"><span>*** SYSTEM OPERACYJNY GWIAZDOR OS ***</span><span aria-hidden="true">*** SYSTEM OPERACYJNY GWIAZDOR OS ***</span></div></div>
        </div>`;
    }

    function trashContent() {
        return `<h2>Kosz</h2>
            <div class="file-list" role="group" aria-label="Pliki w koszu">
                <button type="button" class="file-item" data-open-app="ekawego" aria-label="Otwórz nic ciekawego.txt">
                    <span class="file-icon" aria-hidden="true">📄</span>
                    <span class="file-name">nic ciekawego.txt</span>
                </button>
            </div>
            <p class="file-hint">Kliknij plik, aby zobaczyć jego treść.</p>`;
    }

    function ekawegoContent() {
        return `<div class="notepad">
            <div class="notepad-menubar" aria-hidden="true"><span>Plik</span><span>Edycja</span><span>Szukaj</span><span>Pomoc</span></div>
            <div class="notepad-page" role="document" aria-label="Treść pliku nic ciekawego.txt">Mówiłem że tu nic ciekawego nie ma :)</div>
        </div>`;
    }

    function mapContent() {
        return `<h2>Trasa Gwiazdora</h2>
            <figure class="pixel-map">
                <img src="mapa.svg" alt="Pixel-artowa mapa świata z trasą sań Gwiazdora wg NORAD: start na linii zmiany daty, przystanek w Poznaniu 24 grudnia">
            </figure>
            <p class="map-status"><span aria-hidden="true">🛰️</span> NORAD Tracks Santa · u nas: Poznań, 24 XII, 21:00–24:00</p>
            <p class="map-note">Start: linia zmiany daty (Pacyfik), lot na zachód. Kolejność wg NORAD: Pacyfik Południowy → Nowa Zelandia → Australia → Japonia → Azja → Afryka → Europa → Kanada → USA → Meksyk → Ameryka Środkowa i Południowa.</p>
            <p class="map-source">Źródło: <a href="https://www.noradsanta.org/" target="_blank" rel="noopener noreferrer">NORAD Tracks Santa</a> · śledzenie od 24 XII, 12:00 czasu polskiego.</p>`;
    }

    function secretContent() {
        return `<h2>Plik poufny</h2>
            <p>Wpisz hasło, aby otworzyć tajny plik.</p>
            <form class="secret-form">
                <label for="secret-password">Hasło:</label>
                <input id="secret-password" name="password" type="password" autocomplete="off" required>
                <button type="submit">Dalej</button>
            </form>
            <div class="secret-hint-box">
                <button type="button" class="secret-hint-button" aria-expanded="false" aria-controls="secret-hint">Podpowiedź</button>
                <p class="secret-hint hidden" id="secret-hint">Mój ulubiony piłkarz w 2018 roku. Ten zawodnik miał kitkę.</p>
            </div>
            <p class="secret-result" role="status" aria-live="polite"></p>`;
    }

    function countdownText(days) {
        if (days === 0) return 'Dziś jest Wigilia! 🎄';
        if (days === 1) return 'Do Wigilii został 1 dzień';
        const lastDigit = days % 10;
        const lastTwo = days % 100;
        if (lastDigit >= 2 && lastDigit <= 4 && (lastTwo < 12 || lastTwo > 14)) return `Do Wigilii zostały ${days} dni`;
        return `Do Wigilii zostało ${days} dni`;
    }

    function calendarContent() {
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        let targetYear = today.getFullYear();
        let target = new Date(targetYear, 11, 24);
        if (today > target) {
            targetYear += 1;
            target = new Date(targetYear, 11, 24);
        }

        const weekdays = ['Pn', 'Wt', 'Śr', 'Cz', 'Pt', 'So', 'Nd'];
        const offset = (new Date(targetYear, 11, 1).getDay() + 6) % 7;
        const cells = [];
        for (let i = 0; i < offset; i += 1) cells.push('<span class="calendar-blank" aria-hidden="true"></span>');
        for (let day = 1; day <= 31; day += 1) {
            const isToday = today.getFullYear() === targetYear && today.getMonth() === 11 && today.getDate() === day;
            const isEve = day === 24;
            const classes = ['calendar-day', isEve ? 'calendar-highlight' : '', isToday ? 'calendar-today' : ''].filter(Boolean).join(' ');
            const label = [isEve ? '24 grudnia, Wigilia' : `${day} grudnia`, isToday ? 'dzisiaj' : ''].filter(Boolean).join(', ');
            cells.push(`<span class="${classes}" aria-label="${label}"${isToday ? ' aria-current="date"' : ''}>${isEve ? '🎄' : day}</span>`);
        }

        const daysLeft = Math.round((target - today) / 86400000);
        const formatted = new Intl.DateTimeFormat('pl-PL', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(today);

        return `<h2>Grudzień ${targetYear}</h2>
            <p class="calendar-today-line">Dzisiaj: ${formatted}</p>
            <div class="calendar-grid">${weekdays.map(day => `<strong>${day}</strong>`).join('')}${cells.join('')}</div>
            <p class="calendar-countdown">${countdownText(daysLeft)}</p>`;
    }

    function settingsContent() {
        return `<h2>Ustawienia pulpitu</h2><p>Wybierz tapetę:</p><div class="settings-options">
            <button type="button" data-wallpaper="">Wioska Gwiazdora</button>
            <button type="button" data-wallpaper="classic">Windows 95</button>
            <button type="button" data-wallpaper="snow">Świąteczny śnieg</button>
            <button type="button" data-wallpaper="night">Noc polarna</button>
            </div><p class="settings-hint">Zmiana tapety działa od razu.</p>`;
    }

    function summaryContent() {
        const year = new Date().getFullYear();
        const paragraphs = YEAR_SUMMARY_PARAGRAPHS.map(text => `<p>${text}</p>`).join('');
        return `<h2 class="app-heading">Podsumowanie roku ${year}</h2>
            <div class="year-summary">${paragraphs}</div>
            <div class="year-summary-stats">
                <div class="year-stat">
                    <strong class="js-live-gifts">${giftCount}</strong>
                    <span>Prezenty w kominie</span>
                </div>
                <div class="year-stat">
                    <strong>${year}</strong>
                    <span>Rok podsumowany</span>
                </div>
            </div>
            <p class="app-note">Licznik prezentów w kominie rośnie, gdy prezent z sań trafi do komina.</p>`;
    }

    function buildDesktop() {
        apps.filter(app => !app.hidden).forEach(app => {
            const icon = document.createElement('button');
            icon.type = 'button';
            icon.className = 'icon';
            icon.dataset.appId = app.id;
            icon.setAttribute('aria-label', `Otwórz ${app.name}`);
            icon.innerHTML = `<span class="icon-img" aria-hidden="true">${app.icon}</span><span class="icon-label">${app.name}</span>`;
            icon.addEventListener('click', () => openApp(app.id));
            iconGrid.appendChild(icon);
        });

        apps.filter(app => !app.hidden).forEach(app => {
            const item = document.createElement('button');
            item.type = 'button';
            item.className = 'start-menu-item';
            item.setAttribute('role', 'menuitem');
            item.innerHTML = `<span aria-hidden="true">${app.icon}</span>${app.name}`;
            item.addEventListener('click', () => {
                closeStartMenu();
                openApp(app.id);
            });
            startMenu.appendChild(item);
        });
    }

    function openApp(appId) {
        const app = apps.find(candidate => candidate.id === appId);
        if (!app) return;

        let instance = [...windows.values()].find(entry => entry.app.id === appId);
        if (instance) {
            if (instance.minimized) restoreWindow(instance.id);
            else activateWindow(instance.id);
            return;
        }

        instance = createWindow(app);
        windows.set(instance.id, instance);
        windowLayer.appendChild(instance.element);
        taskbarApps.appendChild(instance.taskbarButton);
        positionWindow(instance);
        activateWindow(instance.id);
        if (app.id === 'letter') instance.element.querySelector('.rl-tile')?.focus({ preventScroll: true });
    }

    function createWindow(app) {
        const id = `${app.id}-${++windowNumber}`;
        const element = document.createElement('section');
        element.className = 'window';
        element.dataset.windowId = id;
        element.setAttribute('role', 'dialog');
        element.setAttribute('aria-label', app.name);
        element.style.width = app.width || 'min(440px, calc(100vw - 24px))';
        element.style.height = app.height || 'min(390px, calc(100vh - 70px))';

        const header = document.createElement('header');
        header.className = 'window-header';
        const title = document.createElement('span');
        title.className = 'window-title';
        title.textContent = app.name;
        const controls = document.createElement('div');
        controls.className = 'window-controls';
        const minimize = createWindowButton('_', `Minimalizuj ${app.name}`, () => minimizeWindow(id));
        minimize.classList.add('window-minimize-btn');
        const close = createWindowButton('×', `Zamknij ${app.name}`, () => closeWindow(id));
        close.classList.add('window-close-btn');
        controls.append(minimize, close);
        header.append(title, controls);

        const content = document.createElement('div');
        content.className = 'window-content';
        content.innerHTML = app.content();
        element.append(header, content);

        const taskbarButton = document.createElement('button');
        taskbarButton.type = 'button';
        taskbarButton.className = 'taskbar-app';
        taskbarButton.setAttribute('aria-label', `Przywróć lub aktywuj ${app.name}`);
        taskbarButton.innerHTML = `<span aria-hidden="true">${app.icon}</span> ${app.name}`;
        taskbarButton.addEventListener('click', () => {
            const current = windows.get(id);
            if (!current) return;
            if (current.minimized) restoreWindow(id);
            else if (activeWindowId === id) minimizeWindow(id);
            else activateWindow(id);
        });

        const instance = { id, app, element, taskbarButton, minimized: false };
        element.addEventListener('pointerdown', () => activateWindow(id));
        element.addEventListener('click', event => handleWindowContentClick(instance, event));
        element.addEventListener('submit', event => handleWindowSubmit(instance, event));
        element.addEventListener('input', event => {
            if (!event.target.matches('#secret-password')) return;
            const result = element.querySelector('.secret-result');
            if (result) {
                result.textContent = '';
                result.classList.remove('secret-error-text', 'secret-success');
            }
            event.target.classList.remove('secret-invalid');
            element.classList.remove('secret-error');
        });
        enableDragging(instance, header);
        return instance;
    }

    function createWindowButton(text, label, action) {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'window-btn';
        button.textContent = text;
        button.setAttribute('aria-label', label);
        button.addEventListener('click', action);
        return button;
    }

    function positionWindow(instance) {
        const element = instance.element;
        const width = element.offsetWidth || 320;
        const height = element.offsetHeight || 240;
        const step = Math.min((windows.size - 1) * 26, 104);
        const margin = window.innerWidth <= 520 ? 6 : 8;
        const maxLeft = Math.max(margin, window.innerWidth - width - margin);
        const maxTop = Math.max(margin, window.innerHeight - height - 52);
        element.style.left = `${Math.min(Math.max(margin, 96 + step), maxLeft)}px`;
        element.style.top = `${Math.min(48 + step, maxTop)}px`;
    }

    function clampWindowsToViewport() {
        windows.forEach(instance => {
            const element = instance.element;
            const maxLeft = Math.max(0, window.innerWidth - element.offsetWidth);
            const maxTop = Math.max(0, window.innerHeight - element.offsetHeight - 46);
            element.style.left = `${Math.min(parseFloat(element.style.left) || 0, maxLeft)}px`;
            element.style.top = `${Math.min(parseFloat(element.style.top) || 0, maxTop)}px`;
        });
    }

    function activateWindow(id) {
        const instance = windows.get(id);
        if (!instance || instance.minimized) return;
        activeWindowId = id;
        instance.element.style.zIndex = String(++nextZIndex);
        document.querySelectorAll('.taskbar-app').forEach(button => button.classList.remove('active'));
        instance.taskbarButton.classList.add('active');
    }

    function minimizeWindow(id) {
        const instance = windows.get(id);
        if (!instance) return;
        instance.minimized = true;
        instance.element.classList.add('window-minimized');
        instance.element.setAttribute('aria-hidden', 'true');
        instance.taskbarButton.classList.remove('active');
        if (activeWindowId === id) activeWindowId = null;
        status.textContent = `Zminimalizowano: ${instance.app.name}`;
    }

    function restoreWindow(id) {
        const instance = windows.get(id);
        if (!instance) return;
        instance.minimized = false;
        instance.element.classList.remove('window-minimized');
        instance.element.removeAttribute('aria-hidden');
        activateWindow(id);
        status.textContent = `Przywrócono: ${instance.app.name}`;
    }

    function closeWindow(id) {
        const instance = windows.get(id);
        if (!instance) return;
        if (instance.app.id === 'letter') {
            giftModal.classList.add('hidden');
            giftZoom.classList.add('hidden');
            giftOverlayInstance = null;
            zoomOverlayInstance = null;
        }
        instance.element.remove();
        instance.taskbarButton.remove();
        windows.delete(id);
        if (activeWindowId === id) {
            activeWindowId = null;
            const remaining = [...windows.values()].filter(entry => !entry.minimized).pop();
            if (remaining) activateWindow(remaining.id);
        }
        status.textContent = `Zamknięto: ${instance.app.name}`;
        document.querySelector(`[data-app-id="${instance.app.id}"]`)?.focus({ preventScroll: true });
    }

    function enableDragging(instance, handle) {
        let drag = null;
        handle.addEventListener('pointerdown', event => {
            if (event.target.closest('button')) return;
            activateWindow(instance.id);
            const rect = instance.element.getBoundingClientRect();
            drag = { pointerId: event.pointerId, offsetX: event.clientX - rect.left, offsetY: event.clientY - rect.top };
            handle.setPointerCapture(event.pointerId);
            event.preventDefault();
        });

        handle.addEventListener('pointermove', event => {
            if (!drag || drag.pointerId !== event.pointerId) return;
            const maxLeft = Math.max(0, window.innerWidth - instance.element.offsetWidth);
            const maxTop = Math.max(0, window.innerHeight - 52);
            const left = Math.max(0, Math.min(event.clientX - drag.offsetX, maxLeft));
            const top = Math.max(0, Math.min(event.clientY - drag.offsetY, maxTop));
            instance.element.style.left = `${left}px`;
            instance.element.style.top = `${top}px`;
        });

        const stopDragging = event => {
            if (drag?.pointerId === event.pointerId) drag = null;
        };
        handle.addEventListener('pointerup', stopDragging);
        handle.addEventListener('pointercancel', stopDragging);
    }

    function handleWindowContentClick(instance, event) {
        const appOpener = event.target.closest('[data-open-app]');
        if (appOpener) {
            openApp(appOpener.dataset.openApp);
            return;
        }
        const giftTile = event.target.closest('[data-gift-index]');
        if (giftTile) {
            openGiftDetails(instance, Number(giftTile.dataset.giftIndex));
            return;
        }
        const wallpaperButton = event.target.closest('[data-wallpaper]');
        if (wallpaperButton) {
            const theme = wallpaperButton.dataset.wallpaper;
            if (theme) desktop.dataset.wallpaper = theme;
            else delete desktop.dataset.wallpaper;
            status.textContent = `Zmieniono tapetę: ${wallpaperButton.textContent}`;
            return;
        }
        const hintButton = event.target.closest('.secret-hint-button');
        if (hintButton) {
            const hint = instance.element.querySelector('#secret-hint');
            if (!hint) return;
            const willShow = hint.classList.contains('hidden');
            hint.classList.toggle('hidden', !willShow);
            hintButton.setAttribute('aria-expanded', String(willShow));
            hintButton.textContent = willShow ? 'Ukryj podpowiedź' : 'Podpowiedź';
            status.textContent = willShow ? 'Podpowiedź odsłonięta.' : 'Podpowiedź ukryta.';
        }
    }

    function openGiftDetails(instance, index) {
        const gift = gifts[index];
        if (!gift) return;
        giftOverlayInstance = instance;
        giftModal.querySelector('#desktop-gift-modal-title').textContent = gift.name;
        giftModal.querySelector('.rl-modal-icon').textContent = gift.icon;
        giftModal.querySelector('.rl-modal-name').textContent = gift.name;
        giftModal.querySelector('.rl-modal-desc').innerHTML = gift.description || '';

        const images = giftModal.querySelector('.rl-modal-images');
        images.replaceChildren();
        (gift.images || []).forEach((src, imageIndex) => {
            const image = document.createElement('img');
            image.className = 'rl-image';
            image.src = src;
            image.alt = `${gift.name} — zdjęcie ${imageIndex + 1}`;
            image.tabIndex = 0;
            image.addEventListener('click', () => openImageViewer(instance, image.src, image.alt));
            image.addEventListener('keydown', keyEvent => {
                if (keyEvent.key === 'Enter' || keyEvent.key === ' ') {
                    keyEvent.preventDefault();
                    openImageViewer(instance, image.src, image.alt);
                }
            });
            images.appendChild(image);
        });

        giftModal.classList.remove('hidden');
        giftModal.querySelector('.rl-modal-close').focus();
    }

    function closeGiftDetails(instance) {
        const target = instance || giftOverlayInstance;
        giftModal.classList.add('hidden');
        giftOverlayInstance = null;
        target?.element.querySelector('.rl-tile')?.focus();
    }

    function openImageViewer(instance, src, alt) {
        zoomOverlayInstance = instance;
        const image = giftZoom.querySelector('.rl-zoom-img');
        image.src = src;
        image.alt = alt || 'Powiększone zdjęcie prezentu';
        giftZoom.classList.remove('hidden');
        giftZoom.querySelector('.rl-zoom-close').focus();
    }

    function closeImageViewer() {
        if (giftZoom.classList.contains('hidden')) return;
        giftZoom.classList.add('hidden');
        const target = zoomOverlayInstance;
        zoomOverlayInstance = null;
        if (!giftModal.classList.contains('hidden')) giftModal.querySelector('.rl-modal-close')?.focus();
        else target?.element.querySelector('.rl-tile')?.focus();
    }

    function handleWindowSubmit(instance, event) {
        if (!event.target.matches('.secret-form')) return;
        event.preventDefault();
        const input = event.target.querySelector('#secret-password');
        const password = new FormData(event.target).get('password').trim();
        const result = instance.element.querySelector('.secret-result');
        const isCorrect = password.toLocaleLowerCase('pl-PL') === 'gareth bale';

        if (isCorrect) {
            result.textContent = 'Nie wiem jak ci się udało odgadnąć to hasło. Tu jeszcze nic nie ma będzie w przyszłym roku';
            result.classList.remove('secret-error-text');
            result.classList.add('secret-success');
            input.classList.remove('secret-invalid');
            instance.element.classList.remove('secret-error');
            return;
        }

        result.textContent = 'Podane hasło jest niepoprawne';
        result.classList.remove('secret-success');
        result.classList.add('secret-error-text');
        input.classList.add('secret-invalid');
        input.value = '';
        input.focus();

        // Ponowne uruchomienie animacji przy każdym błędnym haśle.
        instance.element.classList.remove('secret-error');
        void instance.element.offsetWidth;
        instance.element.classList.add('secret-error');
        window.setTimeout(() => instance.element.classList.remove('secret-error'), 650);

        status.textContent = 'Błędne hasło — spróbuj ponownie.';
    }

    function openStartMenu() {
        startMenu.classList.remove('hidden');
        startButton.setAttribute('aria-expanded', 'true');
    }

    function closeStartMenu() {
        startMenu.classList.add('hidden');
        startButton.setAttribute('aria-expanded', 'false');
    }

    function toggleStartMenu() {
        if (startMenu.classList.contains('hidden')) openStartMenu();
        else closeStartMenu();
    }

    function showDesktop() {
        loadingScreen.classList.add('hidden');
        desktop.classList.remove('hidden');
        buildDesktop();
        initGifts();
        updateClock();
        window.setInterval(updateClock, 1000);
    }

    function initGifts() {
        if (!window.GwiazdorGifts) return;
        window.GwiazdorGifts.init({
            wallpaper,
            santa: santaFlight,
            isEnabled: () => desktop.dataset.wallpaper !== 'classic',
            announce: message => { status.textContent = message; },
            onChange: (count, pop) => {
                giftCount = count;
                updateGiftCounters(pop);
            },
            load: () => readGiftCount(),
            save: value => saveGiftCount(value)
        });
    }

    function updateClock() {
        const now = new Date();
        clockElement.textContent = now.toLocaleTimeString('pl-PL', { hour: '2-digit', minute: '2-digit' });
        clockElement.dateTime = now.toISOString();
    }

    startButton.addEventListener('click', toggleStartMenu);
    giftModal.querySelector('.rl-modal-close').addEventListener('click', () => closeGiftDetails());
    giftZoom.querySelector('.rl-zoom-close').addEventListener('click', closeImageViewer);
    giftZoom.addEventListener('click', event => {
        if (event.target === giftZoom) closeImageViewer();
    });
    startMenu.addEventListener('keydown', event => {
        if (event.key === 'Escape') {
            closeStartMenu();
            startButton.focus();
        }
    });
    document.addEventListener('click', event => {
        if (!startMenu.contains(event.target) && !startButton.contains(event.target)) closeStartMenu();
    });
    document.addEventListener('keydown', event => {
        if (event.key === 'Escape') {
            if (!giftZoom.classList.contains('hidden')) closeImageViewer();
            else if (!giftModal.classList.contains('hidden')) closeGiftDetails();
            else closeStartMenu();
        }
    });
    window.addEventListener('resize', clampWindowsToViewport);

    let progress = 0;
    const loadingInterval = window.setInterval(() => {
        progress = Math.min(progress + Math.random() * 5, 100);
        loaderBar.style.width = `${progress}%`;
        if (progress >= 100) {
            window.clearInterval(loadingInterval);
            showDesktop();
        }
    }, 100);
});
