// Közös oldal-sablon: <head>, Bootstrap navbar, lábléc és szkriptek.
// Minden oldal csak a saját tartalmát tartalmazza (views/pages/*.html),
// így a menüt és a láblécet egyetlen helyen kell karbantartani.

const BOOTSTRAP_VERSION = '5.3.3';
const SITE_NAME = 'Advent Üdülő Balatonlelle';
const BOOKING_URL = 'https://jelentkezes.adventudulo.hu/turnusok';

// Menüszerkezet – ebből épül a navbar és a lábléc linklistája is
const NAV = [
  { slug: 'koszonto', label: 'Köszöntő' },
  {
    label: 'Turnusok 2026',
    children: [
      { slug: 'turnusok-2026', label: 'Turnusok 2026' },
      { slug: 'arak-es-kedvezmenyek', label: 'Árak és kedvezmények' },
      { slug: 'szallastipusok', label: 'Szállástípusok' },
      { slug: 'szakacsaink', label: 'Szakácsaink' },
      { slug: 'etelek', label: 'Ételek' },
      { slug: 'jelentkezes', label: 'Jelentkezés táborokba' },
      { slug: 'galeria', label: 'Galéria' }
    ]
  },
  {
    label: 'Programok',
    children: [
      { slug: 'programok', label: 'Feltöltődés' },
      { slug: 'kerekparturak', label: 'Kerékpártúrák' },
      { slug: 'programajanlo', label: 'Programajánló' },
      { slug: 'balatonkupa', label: 'Balaton Kupa' }
    ]
  },
  { slug: 'tortenet', label: 'Történet' },
  { slug: 'karrier', label: 'Karrier' },
  { slug: 'blog', label: 'Blog' },
  { slug: 'kapcsolat', label: 'Kapcsolat' }
];

const LANGUAGES = [
  ['hu', '🇭🇺 Magyar'],
  ['en', '🇬🇧 English'],
  ['de', '🇩🇪 Deutsch'],
  ['fr', '🇫🇷 Français'],
  ['es', '🇪🇸 Español'],
  ['it', '🇮🇹 Italiano'],
  ['ro', '🇷🇴 Română']
];

const escapeHtml = (s) => String(s)
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;').replace(/'/g, '&#39;');

const href = (slug) => (slug === 'index' ? '/' : `/${slug}`);

function navLink(item, current) {
  const active = item.slug === current;
  return `<li class="nav-item">
          <a class="nav-link${active ? ' active' : ''}" href="${href(item.slug)}"${active ? ' aria-current="page"' : ''}>${item.label}</a>
        </li>`;
}

function navDropdown(item, current, idx) {
  const groupActive = item.children.some((c) => c.slug === current);
  const links = item.children.map((c) => {
    const active = c.slug === current;
    return `<li><a class="dropdown-item${active ? ' active' : ''}" href="${href(c.slug)}"${active ? ' aria-current="page"' : ''}>${c.label}</a></li>`;
  }).join('\n            ');
  return `<li class="nav-item dropdown">
          <a class="nav-link dropdown-toggle${groupActive ? ' active' : ''}" href="#" id="navDrop${idx}" role="button" data-bs-toggle="dropdown" aria-expanded="false">${item.label}</a>
          <ul class="dropdown-menu" aria-labelledby="navDrop${idx}">
            ${links}
          </ul>
        </li>`;
}

function navbar(current) {
  const items = NAV.map((item, i) => (item.children ? navDropdown(item, current, i) : navLink(item, current)))
    .join('\n        ');
  const langs = LANGUAGES.map(([code, label]) =>
    `<li><button class="dropdown-item" type="button" data-lang="${code}">${label}</button></li>`).join('\n              ');

  return `<nav class="navbar navbar-expand-lg navbar-light fixed-top py-3">
  <div class="container">
    <a class="navbar-brand d-flex align-items-center fw-bold fs-5" href="/">
      <img src="/kepek/logo.png" alt="Adventista logó" class="navbar-logo me-3">
      <div class="brand-text">
        <div class="brand-line-1">Hetednapi Adventista Egyház</div>
        <div class="brand-line-2">Üdülő és Konferenciaközpont</div>
        <div class="brand-line-3">Balatonlelle</div>
      </div>
    </a>

    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav"
            aria-controls="navbarNav" aria-expanded="false" aria-label="Menü megnyitása">
      <span class="navbar-toggler-icon"></span>
    </button>

    <div class="collapse navbar-collapse" id="navbarNav">
      <ul class="navbar-nav ms-auto align-items-lg-center">
        ${items}
        <li class="nav-item dropdown ms-lg-2">
          <button class="btn btn-sm lang-btn dropdown-toggle my-2 my-lg-0" type="button" data-bs-toggle="dropdown" aria-expanded="false">
            🌐 Nyelv
          </button>
          <ul class="dropdown-menu dropdown-menu-end">
              ${langs}
          </ul>
        </li>
        <li class="nav-item">
          <a class="nav-link btn btn-highlight ms-lg-3 px-4" href="${BOOKING_URL}">Foglalás</a>
        </li>
      </ul>
    </div>
  </div>
</nav>`;
}

function footer() {
  const year = new Date().getFullYear();
  const quick = [
    ['turnusok-2026', 'Turnusok 2026'],
    ['arak-es-kedvezmenyek', 'Árak és kedvezmények'],
    ['szallastipusok', 'Szállástípusok'],
    ['programok', 'Programok'],
    ['galeria', 'Galéria'],
    ['kapcsolat', 'Kapcsolat']
  ].map(([slug, label]) => `<li class="mb-1"><a href="${href(slug)}" class="link-light link-opacity-75 link-opacity-100-hover text-decoration-none">${label}</a></li>`)
    .join('\n          ');

  return `<footer class="site-footer text-white pt-5 pb-4">
  <div class="container">
    <div class="row g-4 text-start">
      <div class="col-lg-5">
        <h5 class="fw-bold mb-3">Advent Üdülő és Konferenciaközpont</h5>
        <p class="text-white-50 mb-0">Tavasztól késő őszig kikapcsolódás, közösség és élmények Balatonlellén –
          egyénileg, családdal vagy csoportosan.</p>
      </div>
      <div class="col-6 col-lg-3">
        <h6 class="text-uppercase fw-semibold mb-3">Gyors linkek</h6>
        <ul class="list-unstyled mb-0">
          ${quick}
        </ul>
      </div>
      <div class="col-6 col-lg-4">
        <h6 class="text-uppercase fw-semibold mb-3">Elérhetőség</h6>
        <ul class="list-unstyled text-white-50 mb-0">
          <li class="mb-1">8636 Balatonlelle, Határ u. 3.</li>
          <li class="mb-1"><a href="mailto:adventudulo@adventista.hu" class="link-light link-opacity-75 text-decoration-none">adventudulo@adventista.hu</a></li>
          <li class="mb-1"><a href="tel:+36305959610" class="link-light link-opacity-75 text-decoration-none">+36 30 595-9610</a></li>
        </ul>
      </div>
    </div>
    <hr class="border-secondary my-4">
    <div class="d-flex flex-column flex-md-row justify-content-between gap-2 small text-white-50">
      <span>© ${year} Advent Üdülő és Konferenciaközpont | Balatonlelle</span>
      <span>
        <a href="/file/adatkezelesi_tajekoztato_bibliataborok.hu_.pdf" class="link-light link-opacity-50 text-decoration-none me-3">Adatkezelés</a>
        <a href="/file/adventudulojoaszf.pdf" class="link-light link-opacity-50 text-decoration-none">ÁSZF</a>
      </span>
    </div>
  </div>
</footer>`;
}

/**
 * Teljes HTML oldal összeállítása.
 * @param {object} page  { slug, title, styles: string[], body: string, scripts: string[] }
 */
function render(page) {
  const fullTitle = page.slug === 'index' ? page.title : `${page.title} | ${SITE_NAME}`;
  return `<!DOCTYPE html>
<html lang="hu">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtml(fullTitle)}</title>
  <meta name="description" content="Hetednapi Adventista Egyház Üdülő és Konferenciaközpont – Balatonlelle. Táborok, szállás, programok 2026.">
  <link rel="icon" href="/kepek/logo.png">

  <link href="https://cdn.jsdelivr.net/npm/bootstrap@${BOOTSTRAP_VERSION}/dist/css/bootstrap.min.css" rel="stylesheet">
  <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&family=Inter:wght@300;400;500;600&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="/css/style.css">
  ${page.styles.join('\n  ')}
</head>
<body data-page="${page.slug}">

<div id="google_translate_element" class="d-none"></div>

${navbar(page.slug)}

<main>
${page.body}
</main>

${footer()}

<script src="https://cdn.jsdelivr.net/npm/bootstrap@${BOOTSTRAP_VERSION}/dist/js/bootstrap.bundle.min.js"></script>
<script src="/js/main.js"></script>
<script src="https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit"></script>
${page.scripts.join('\n')}
</body>
</html>
`;
}

module.exports = { render, NAV, escapeHtml };
