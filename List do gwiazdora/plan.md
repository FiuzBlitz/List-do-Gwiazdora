# Plan: Gwiazdor OS — świąteczny system operacyjny

## 1. Wizja projektu
Strona ma działać jak mały, świąteczny system operacyjny w stylu retro Windows 95/XP.

Docelowy przepływ:
1. Po uruchomieniu strony przez chwilę widoczny jest ekran ładowania **„Importing Gwiazdor OS”**.
2. Następnie użytkownik trafia na pulpit z pixelową, świąteczną tapetą: nocna wioska, gwiazdy, księżyc, śnieg i animowane sanie Gwiazdora krążące nad dachami.
3. Na pulpicie znajdują się ikony aplikacji i plików.
4. Ikony otwierają okna, które można aktywować, przeciągać, minimalizować, przywracać i zamykać.
5. Na dole działa pasek zadań z menu Start, zegarem i przyciskami otwartych aplikacji.

Projekt jest rozwijany jako czysty HTML/CSS/JavaScript bez frameworka.

## 2. Zasady pracy
- Nie dodawać frameworka ani build-stepu bez wyraźnej potrzeby.
- Cały interfejs ma być po polsku.
- **W projekcie nie ma muzyki ani żadnego dźwięku.** Nie dodawać audio, przycisków głośnika ani odtwarzaczy.
- Każde okno i każdy modal muszą mieć możliwość zamknięcia.
- Ważne jest działanie z klawiatury: widoczny fokus, Enter/Spacja na przyciskach, Escape zamyka menu lub aktywny modal.
- Zachować responsywność: minimum 390×844 oraz 1440×900.
- Nowe funkcje powinny być rozdzielane na osobne pliki, gdy `script.js` zacznie się nadmiernie rozrastać.
- `mikołaj_retro.html` jest źródłem treści, opisu i zdjęć listu; nie należy go usuwać bez powodu.

## 3. Architektura plików
Obecnie:
- `index.html` — szkielet pulpitu: ekran ładowania, tapeta (`tapeta.svg`), animacja sań, warstwa okien, warstwa pełnoekranowych modali listy, taskbar.
- `style.css` — wygląd Windows 95/XP, okna, ikony, tapety i motywy, animacja sań, śnieg, responsywność.
- `script.js` — ekran ładowania, zegar, ikony, menu Start, system okien, aplikacje, modale szczegółów prezentów, powiększanie zdjęć, zmiana tapety.
- `retro-list.css` — wspólny arkusz retro-listy (nagłówek, list tekstowy, siatka kafelków, marquee, modal, powiększenie). Używany przez aplikację listy i przez `mikołaj_retro.html`.
- `retro-list-data.js` — wspólne dane prezentów (`window.RETRO_GIFTS`): nazwy, ikony, opisy, linki i zdjęcia.
- `mapa.svg` — dokładna pixel-artowa mapa świata (siatka 128×64 bloków z danych Natural Earth, animowana trasa wg NORAD: start na linii zmiany daty, przystanek w Poznaniu); używana w aplikacji Mapa Świata.
- `.nojekyll` + `README.md` — gotowość pod GitHub Pages (wyłączenie Jekylla, instrukcja publikacji, opis projektu).
- `mikołaj_retro.html` — samodzielna, wyśrodkowana wersja retro-listy korzystająca z `retro-list.css` i `retro-list-data.js`; zawiera śnieg, modal, powiększenie i obsługę klawiatury.
- `tapeta.svg` — pixel-artowa tapeta: nocne niebo, gwiazdy, księżyc, góry, wioska, śnieg.
- `sanie.svg` — pixel-artowe sanie Gwiazdora z reniferem, animowane w CSS wokół wioski.
- `zdjęcia List/` — zdjęcia prezentów używane przez listę.

Planowany podział, jeśli `script.js` będzie dalej rósł:
- `js/app-data.js` — treści aplikacji, lista prezentów, hasła.
- `js/window-manager.js` — otwieranie, aktywowanie, przeciąganie, minimalizowanie i zamykanie okien.
- `js/desktop.js` — ikony, tapeta, menu Start, zegar.
- `js/main.js` — inicjalizacja i ekran ładowania.

## 4. Ekran ładowania
- Tytuł: **„Importing Gwiazdor OS”**.
- Wygląd: klasyczne okno instalatora/systemu, spójne z resztą retro UI.
- Pasek postępu dochodzi do 100% i automatycznie przechodzi do pulpitu.
- Brak dźwięku i muzyki na tym etapie.
- Ekran nie może blokować strony na stałe.

## 5. Pulpit i tapeta
Wymagania i stan:
- Pixel-artowa, świąteczna tapeta z pliku `tapeta.svg`: nocne niebo, gwiazdy, księżyc, góry, zaśnieżona wioska.
- Sanie Gwiazdora (`sanie.svg`) przelatują nad wioską po zapętlonej trasie; ruch jest wyłączany przez `prefers-reduced-motion`.
- Kliknięcie Gwiazdora upuszcza prezent, który spada i gaśnie; animacja zatrzymuje się na czas najechania kursorem, żeby łatwiej trafić. Działa też z klawiatury (Enter/Spacja).
- Delikatny padający śnieg (`#snow-layer`).
- Tapeta jest tłem i nie przeszkadza w czytaniu ikon.
- Ikony w lewym górnym rogu w jednej kolumnie, zgodnie z klasycznym układem pulpitu.
- Na dole pasek zadań w stylu Windows 95/XP.

Motywy tapety (Ustawienia):
- **Wioska Gwiazdora** — domyślny, pełna tapeta SVG + sanie + śnieg.
- **Windows 95** — gładki turkus, bez tapety, sań i śniegu.
- **Świąteczny śnieg** — tapeta rozjaśniona, mocniejszy śnieg.
- **Noc polarna** — tapeta przyciemniona z przesunięciem barw, słabszy śnieg.

## 6. System okien i pasek zadań
Wymagane zachowania:
- Typografia: **Verdana 14 px** w UI (fallback Tahoma/Segoe UI/Arial) — zachowuje retro charakter, ale jest czytelniejsza w małych oknach; treść pisma i Notatnika używa **Lucida Console 13,5–14 px**.
- Kliknięcie ikony na pulpicie lub w menu Start otwiera okno aplikacji.
- Aktywne okno jest na wierzchu i ma wyróżniony pasek tytułu.
- Kliknięcie okna przenosi je na wierzch.
- Przeciąganie za pasek tytułu przesuwa okno, bez wychodzenia poza ekran.
- Nowe okno jest pozycjonowane tak, aby mieściło się w widoku (także na 390×844) i nie nachodziło na pasek zadań.
- Zmiana rozmiaru okna przeglądarki przycina pozycje okien do widoku.
- Przycisk `_` minimalizuje okno do paska zadań.
- Kliknięcie przycisku aplikacji na pasku zadań przywraca zminimalizowane okno lub aktywuje już widoczne.
- Przycisk `X` zamyka okno i usuwa jego przycisk z paska zadań.
- Można mieć otwarte wiele różnych okien jednocześnie.
- Menu Start otwiera się i zamyka; kliknięcie poza menu je zamyka; Escape również.
- Okna i modale nie mogą „uciekać” poza widoczny obszar ani blokować interfejsu.

## 7. Ikony i aplikacje na pulpicie

### 7.1 Kosz
- Ikona: Kosz.
- Po otwarciu okno pokazuje plik `nic ciekawego.txt` jako klikalną ikonę pliku.
- Dopiero kliknięcie pliku otwiera osobne okno „Notatnik” z treścią.
- Dokładna treść pliku:
  > Mówiłem że tu nic ciekawego nie ma :)

### 7.2 Ten Komputer
Po otwarciu pokazuje humorystyczną specyfikację. Wymagane elementy:
- „Komputer zasilany energią elfów lub niewolników — zależy kogo zapytać.”
- Procesor: **Reniferus 2000**.
- RAM: **2 Gazyliony GB**.
- Dysk: **256 MB — skończyły się środki Gwiazdorowe**.
- Karta graficzna: **Kiedyś się pojawi (trzeba Norwegom sprzedać jeszcze trochę kup niedźwiedzi i się pojawi)**.
- Użytkownik: **admin**.

### 7.3 List Aleksa 2026.exe
- Odtwarza doświadczenie i styl `mikołaj_retro.html` wewnątrz okna systemu.
- Korzysta z tych samych klas `.rl-*` i tych samych danych (`RETRO_GIFTS`), więc aplikacja i strona samodzielna pozostają spójne.
- Nagłówek „LISTA DLA GWIAZDORA”, list od Aleksa w polu tekstowym tylko do odczytu, siatka kafelków, stopka z marquee.
- Kafelki: **Etui do telefonu, Powerbank, Kabel do telefonu, Kabel do golarki, Mandarynki, Śnieg**.
- Kliknięcie kafelka otwiera okno szczegółów (`#desktop-gift-modal`) z opisem i zdjęciami.
- Zdjęcia w szczegółach są równe, wyśrodkowane i widoczne w całości (`object-fit: contain`), niezależnie od proporcji pliku.
- Kliknięcie zdjęcia otwiera powiększenie (`#desktop-zoom`) ponad oknami i paskiem zadań.
- Modal szczegółów i powiększenie mają własne przyciski zamykania; zamknięcie powiększenia nie zamyka szczegółów. Escape zamyka najpierw powiększenie, potem szczegóły.
- Warstwy modali są poza oknem aplikacji (w `#overlay-layer`), dzięki czemu nie są przycinane przez okno i nie chowają się pod taskbarem.
- Linki do produktów otwierają się w nowej karcie z `rel="noopener noreferrer"`.

### 7.4 Mapa świata
- Dokładniejsza pixel-artowa mapa świata z pliku `mapa.svg` (kontury lądów z danych Natural Earth, 128×64 bloków).
- Podświetlone pustynie (Sahara, Arabia, Australia, Kalahari) i obszary lodowe (Grenlandia, Antarktyda).
- Punkt startowy trasy wg **NORAD Tracks Santa**: **linia zmiany daty na Pacyfiku** (nie Laponia) z podpisem „START · LINIA ZMIANY DATY / Pacyfik · 24 XII”; biegun północny zostaje jako baza.
- Przystanek w **Poznaniu** z pulsującym znacznikiem i terminem **24 XII · 21:00–24:00** (NORAD: w większości krajów Gwiazdor jest między 21:00 a północą).
- Animowana trasa sań (przerywana linia + wędrujący znacznik) zgodna z kolejnością NORAD: Pacyfik Południowy → Nowa Zelandia → Australia → Japonia → Azja → Afryka → Europa (Poznań) → Kanada → USA → Meksyk → Ameryka Środkowa i Południowa.
- Podpisy i źródło: baza Biegun Północny, start na linii zmiany daty, przystanek Poznań, link do `noradsanta.org` i informacja o starcie śledzenia 24 XII o 12:00 czasu polskiego (4:00 MST).
- Mapa generowana jest z siatki bloków 128×64 (komórka 6 px), dzięki czemu wygląda pikselowo.

### 7.5 Tajne.txt
- Plik początkowo zablokowany.
- Formularz hasła z przyciskiem **„Dalej”**.
- Poprawne hasło: **Gareth Bale**.
- Podpowiedź: **Mój ulubiony piłkarz w 2018 roku. Ten zawodnik miał kitkę.** — ukryta domyślnie, odsłaniana dopiero przyciskiem **„Podpowiedź”** (ponowne kliknięcie ją ukrywa).
- Błędne hasło: komunikat **„Podane hasło jest niepoprawne”** oraz wyraźny sygnał błędu: okno się trzęsie, pasek tytułu i tło robią się czerwone, pole hasła dostaje czerwoną ramkę, wpisana treść jest czyszczona, a fokus wraca do pola. Komunikat znika po rozpoczęciu pisania.
- Poprawne hasło odsłania treść:
  > Nie wiem jak ci się udało odgadnąć to hasło. Tu jeszcze nic nie ma będzie w przyszłym roku

### 7.6 Kalendarz
- Pokazuje grudzień właściwego roku (dynamicznie, nie na sztywno).
- Wyświetla dzisiejszą datę po polsku, np. „Dzisiaj: sobota, 12 grudnia 2026”.
- Dzisiejszy dzień jest wyróżniony niebieską ramką, a 24 grudnia (Wigilia) czerwoną.
- Odlicza dni do Wigilii („Do Wigilii zostało 12 dni”) z poprawną odmianą i komunikatem „Dziś jest Wigilia! 🎄” w dniu 24 grudnia.
- Tydzień zaczyna się w poniedziałek.
- Brak przesunięcia dni wynikającego z liczby pustych komórek.

### 7.7 Ustawienia
- Pozwalają zmienić tapetę/motyw pulpitu.
- Zmiana działa natychmiast.
- Cztery motywy: Wioska Gwiazdora (domyślny), Windows 95, Świąteczny śnieg, Noc polarna.

### 7.8 Dodatkowe ikony funkcyjne
Oryginalny plan pozwalał dodać 2–3 dodatkowe funkcje. Obecnie są:
- **Kalendarz**.
- **Ustawienia**.

Opcjonalnie można dodać trzecią aplikację, np.:
- **Pogoda z Bieguna** — temperatura, śnieg, dowcipny komunikat.
- **Pomoc** — krótka instrukcja obsługi systemu.
- **Wiadomości z Bieguna** — zabawne nagłówki.

## 8. Stan realizacji

### Zrobione
- [x] Ekran ładowania „Importing Gwiazdor OS” z paskiem postępu.
- [x] Styl retro Windows 95/XP: okna, pasek tytułu, przyciski, taskbar.
- [x] Pixel-artowa tapeta `tapeta.svg` z nocną wioską.
- [x] Pixel-artowe sanie `sanie.svg` animowane wokół wioski (z obsługą `prefers-reduced-motion`).
- [x] Padający śnieg i gwiazdy.
- [x] Menu Start z listą aplikacji.
- [x] Otwieranie okien z ikon i menu Start.
- [x] Wiele okien jednocześnie, aktywowanie i system warstw.
- [x] Minimalizowanie, przywracanie i zamykanie okien.
- [x] Pozycjonowanie okien mieszczące się w widoku + przycinanie przy zmianie rozmiaru.
- [x] Zegar na pasku zadań.
- [x] Ikony: Kosz, Ten Komputer, List Aleksa 2026.exe, Mapa Świata, Tajne.txt, Kalendarz, Ustawienia.
- [x] Kosz pokazuje klikalny plik `nic ciekawego.txt`, który otwiera okno Notatnika z treścią.
- [x] Specyfikacja komputera z użytkownikiem `admin` i komunikaty Tajne.txt dopasowane do planu.
- [x] Renifer w `sanie.svg` przebiera nogami, Gwiazdor macha, sanie delikatnie kołyszą się w locie.
- [x] Pixel-artowa mapa świata `mapa.svg` z trasą wg NORAD (start na linii zmiany daty) i przystankiem w Poznaniu (24 XII, 21:00–24:00).
- [x] Zgodność sprawdzona w WebKit (Safari): desktop 1440×900, iPhone 13 390×664, otwieranie z `file://`; zero błędów konsoli.
- [x] Kliknięcie Gwiazdora upuszcza spadający prezent; Gwiazdor zatrzymuje się pod kursorem, żeby łatwiej w niego trafić.
- [x] Marka systemu to „Gwiazdor OS” w całym projekcie (pulpit, marquee, plan).
- [x] Wspólny retro-arkusz `retro-list.css` i wspólne dane `retro-list-data.js`.
- [x] Lista Aleksa 2026.exe w stylu `mikołaj_retro.html` (nagłówek, list, kafelki, marquee).
- [x] Szczegóły prezentu i powiększanie zdjęć w warstwie pełnoekranowej, nad taskbarem.
- [x] `mikołaj_retro.html` działa samodzielnie na wspólnym `retro-list.css` i danych.
- [x] Kalendarz z aktualną datą, wyróżnionym dzisiejszym dniem i odliczaniem do Wigilii.
- [x] Czytelniejsza typografia (Verdana 14 px), dopasowane rozmiary etykiet ikon i treści.
- [x] Tajne.txt: podpowiedź dopiero po kliknięciu przycisku, czerwony błysk, trzęsące się okno i czyszczenie pola po błędnym haśle.
- [x] Cztery motywy tapety w Ustawieniach, w tym powrót do domyślnej wioski.
- [x] Usunięta muzyka i cały kod audio.
- [x] Wsparcie klawiatury i widoczny fokus; Escape zamyka menu/modal/powiększenie.
- [x] Sprawdzone 390×844 i 1440×900 — brak poziomego przewijania.

### Do poprawy / dokończenia
- [ ] Dodać pełne uwięzienie fokusu w modalach (focus trap).
- [ ] Opcjonalnie dodać trzecią aplikację funkcyjną (Pogoda/Pomoc).
- [ ] Rozważyć rozbicie `script.js` na mniejsze pliki, jeśli będzie rósł.

### Zgodność z macOS i iPhone
- Sprawdzone w silniku **WebKit** (ten sam silnik co Safari) na desktopie 1440×900 i w emulacji **iPhone 13** (390×664) oraz przy otwieraniu z `file://`.
- Wymiary pulpitu i modali używają `100dvh`, więc pasek zadań nie chowa się pod paskami Safari na iPhonie.
- Przeciąganie okien ma `touch-action: none` na pasku tytułu, a przycisk sań `touch-action: manipulation`.
- Ikony pulpitu mają zresetowany natywny wygląd przycisku (`appearance: none`), dzięki czemu w Safari są przezroczyste i białe, jak w Chrome.
- Wszystkie zasoby są względne (bez ścieżek Windows), nazwy plików ze zdjęciami zgadzają się co do wielkości liter.
- Czcionki: Verdana jest dostępna na macOS; treści monospace schodzą do Consolas/Courier New.

## 9. Kryteria akceptacji
- Po odświeżeniu strony widać ekran ładowania, który sam przechodzi do pulpitu.
- W projekcie nie ma muzyki ani żadnego dźwięku.
- Każda ikona otwiera swoje okno.
- Okno można zamknąć, zminimalizować i przywrócić.
- Kilka okien może być otwartych równocześnie.
- Menu Start otwiera się, zamyka i nie zasłania interfejsu na stałe.
- Lista prezentów otwiera szczegóły i zdjęcia; oba podglądy da się zamknąć, a powiększenie jest nad paskiem zadań.
- Tajne.txt przyjmuje „Gareth Bale” i pokazuje dokładnie wymagane komunikaty.
- Strona działa na telefonie i desktopie bez wychodzenia elementów poza ekran.
- Wszystkie ważne przyciski są dostępne z klawiatury.

## 10. Instrukcja dla następnej sesji
1. Otwórz `index.html` (najlepiej przez lokalny serwer HTTP, np. `python -m http.server`) i sprawdź ekran ładowania → pulpit.
2. Sprawdź tapetę, animację sań i śnieg; przetestuj cztery motywy w Ustawieniach.
3. Przetestuj menu Start, otwieranie okien, minimalizowanie, przywracanie i zamykanie.
4. Sprawdź listę Aleksa 2026.exe: list, kafelki, szczegóły, powiększenie, Escape.
5. Otwórz `mikołaj_retro.html` bezpośrednio i sprawdź wersję samodzielną.
6. Sprawdź widok mobilny 390×844 i desktop 1440×900.
7. W razie zmian w CSS sprawdź też WebKit/Safari (np. Playwright `webkit`) i iPhone 13.
8. Aktualizuj sekcję „Stan realizacji” po każdym ukończonym punkcie.

## 11. Podsumowanie różnic względem oryginalnego planu
- Muzyka została całkowicie usunięta — w kodzie nie ma audio ani przełącznika głośnika.
- Tapeta jest pełną pixel-artową ilustracją (`tapeta.svg`), a nie roboczym tłem.
- Sanie to osobny pixel-artowy asset (`sanie.svg`) animowany wokół wioski.
- Lista prezentów używa wspólnego retro-arkusza i wspólnych danych, dzięki czemu aplikacja i `mikołaj_retro.html` wyglądają identycznie.
- Mapa świata to pełna pixel-artowa grafika (`mapa.svg`) z animowaną trasą wg NORAD (start na linii zmiany daty) i przystankiem w Poznaniu (24 XII, 21:00–24:00), a nie napis z emoji.
- System okien, modale i motywy są funkcjonalne i przetestowane na telefonie oraz desktopie.
