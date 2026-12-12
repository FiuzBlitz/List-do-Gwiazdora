# Gwiazdor OS 🎄

Retro (Windows 95) świąteczny pulpit w przeglądarce: ekran ładowania, pixel-artowa wioska, animowane sanie z Gwiazdorem i wielookienkowy system aplikacji.

## Aplikacje
- **Kosz** — plik `nic ciekawego.txt` z „nic ciekawego” w środku.
- **Ten Komputer** — specyfikacja Reniferus 2000.
- **List Aleksa 2026.exe** — lista prezentów w stylu retro, szczegóły i powiększanie zdjęć.
- **Mapa Świata** — pixel-artowa mapa z trasą wg NORAD Tracks Santa, start na linii zmiany daty i przystanek w Poznaniu 24 XII, 21:00–24:00.
- **Tajne.txt** — hasło (podpowiedź w aplikacji).
- **Kalendarz** — aktualna data i odliczanie do Wigilii.
- **Ustawienia** — cztery motywy tapety.

Dodatkowo: kliknięcie w Gwiazdora upuszcza prezent, a `sanie.svg` ma animowane renifery.

## Uruchomienie lokalne
Wystarczy otworzyć `index.html` w przeglądarce (działa też z `file://`), albo uruchomić serwer:

```bash
python -m http.server 8000
# http://localhost:8000
```

## Publikacja na GitHub Pages
1. Wrzuć całą zawartość folderu do repozytorium (gałąź `main`).
2. **Settings → Pages → Build and deployment → Deploy from a branch → `main` / `(root)`**.
3. Strona będzie pod `https://<użytkownik>.github.io/<repo>/`.

Plik `.nojekyll` wyłącza przetwarzanie przez Jekyll, więc wszystkie pliki (w tym folder `zdjęcia List`) są serwowane bez zmian. Ścieżki w projekcie są względne, więc strona działa też w podkatalogu repozytorium.

> Uwaga: GitHub Pages rozróżnia wielkość liter w nazwach plików — przy zmianie nazw zdjęć trzeba zachować dokładną wielkość liter z `retro-list-data.js`.

## Źródła trasy
- [NORAD Tracks Santa](https://www.noradsanta.org/) — start na linii zmiany daty, lot na zachód, przystanki w kolejności: Pacyfik Południowy, Nowa Zelandia, Australia, Japonia, Azja, Afryka, Europa, Kanada, USA, Meksyk, Ameryka Środkowa i Południowa; w większości krajów Gwiazdor jest między 21:00 a północą 24 grudnia.
- Mapa świata: kontury lądów z [Natural Earth 110m](https://www.naturalearthdata.com/).

## Pliki
- `index.html` — pulpit, ekran ładowania, warstwy okien i modali.
- `style.css` — wygląd Windows 95, tapety, animacje, responsywność.
- `script.js` — system okien, aplikacje, modale, motywy.
- `retro-list.css`, `retro-list-data.js` — wspólna lista prezentów (pulpit i strona samodzielna).
- `mikołaj_retro.html` — samodzielna wersja listy.
- `tapeta.svg`, `sanie.svg`, `mapa.svg` — grafiki pixel-art.
- `plan.md` — pełny plan i stan realizacji.
