# Advent Üdülő Balatonlelle – weboldal

A Hetednapi Adventista Egyház Üdülő és Konferenciaközpontjának weboldala.
**Frontend:** Bootstrap 5.3, Hotelier-stílusú téma (HTML Codex Hotelier template kinézete alapján) · **Backend:** Node.js + Express

## Indítás

```bash
npm install
npm start        # http://localhost:3000
npm run dev      # automatikus újraindítás mentéskor
```

Node.js 18 vagy újabb szükséges.

## Felépítés

```
server.js              Express szerver: oldalak, régi .html címek átirányítása, API
views/
  layout.js            KÖZÖS SABLON – <head>, navbar (menü), nyelvválasztó, lábléc
  pages.js             oldal-tartalmak betöltése
  pages/*.html         az egyes oldalak saját tartalma (csak a navbar és a lábléc közti rész)
public/
  css/style.css        saját stílusok (a Bootstrap fölött)
  css/theme-hotelier.css  Hotelier-téma (színek, fejléc, kártyák, lábléc) – utolsóként töltődik
  js/main.js           közös JS: fordító, görgetéses animációk, kapcsolati űrlap
  kepek/  file/        képek, letölthető PDF-ek
data/messages.json     beérkezett üzenetek (automatikusan jön létre, nincs gitben)
```

### Új oldal hozzáadása

1. Hozz létre egy `views/pages/uj-oldal.html` fájlt:
   ```html
   <!--
   title: Új oldal
   -->
   <section class="container py-5">…</section>
   ```
   Az oldalon lévő `<style>` a `<head>`-be, a `<script>` a Bootstrap után kerül.
2. Ha a menüben is kell, vedd fel a `views/layout.js` → `NAV` listába.

Az oldal ezután a `/uj-oldal` címen érhető el.

## URL-ek

| Oldal | Cím |
|---|---|
| Kezdőlap | `/` |
| Árak és kedvezmények | `/arak-es-kedvezmenyek` |
| Szakácsaink | `/szakacsaink` |
| Galéria | `/galeria` |
| Karrier | `/karrier` |
| … többi | `/<fájlnév>` |

A régi címek (`kapcsolat.html`, `chef.html`, `árak és kedvezmények.html` stb.) 301-gyel átirányítanak az újakra.

## API

| Végpont | Leírás |
|---|---|
| `POST /api/contact` | Kapcsolati űrlap. Mezők: `name`, `email`, `phone`, `topic`, `message`, `privacy` (true). Validálás, spam-csapda, IP-alapú korlát (5 üzenet / 10 perc). |
| `GET /api/health` | Állapot-ellenőrzés |

Az üzenetek a `data/messages.json` fájlba mentődnek. Vercelen csak a `/tmp` írható (ideiglenes), ezért éles üzemben
érdemes e-mail küldést (pl. Nodemailer / Resend) vagy adatbázist bekötni.

## Vercel

A `server.js` exportálja az Express appot, így a repó Vercelre importálható (Framework: *Other*), külön beállítás nélkül.
