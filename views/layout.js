// Közös oldal-sablon: <head>, Bootstrap navbar, lábléc és szkriptek.
// Minden oldal csak a saját tartalmát tartalmazza (views/pages/*.html),
// így a menüt és a láblécet egyetlen helyen kell karbantartani.

const BOOTSTRAP_VERSION = '5.3.3';
const SITE_NAME = 'Advent Üdülő Balatonlelle';
const BOOKING_URL = 'https://jelentkezes.adventudulo.hu/turnusok';
const CONTACT = {
  address: '8636 Balatonlelle, Határ u. 3.',
  email: 'adventudulo@adventista.hu',
  phone: '+36 30 595-9610',
  phoneHref: '+36305959610'
};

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
  // [Google-nyelvkód, zászló fájl, megnevezés]
  ['hu', 'hu', 'Magyar'],
  ['en', 'gb', 'English'],
  ['de', 'de', 'Deutsch'],
  ['fr', 'fr', 'Français'],
  ['es', 'es', 'Español'],
  ['it', 'it', 'Italiano'],
  ['ro', 'ro', 'Română']
];

const flag = (file, label) => `<img src="/kepek/zaszlok/${file}.svg" alt="" class="lang-flag" width="24" height="16" aria-hidden="true">`;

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
    .join('\n            ');
  const langs = LANGUAGES.map(([code, file, label]) =>
    `<li><button class="dropdown-item d-flex align-items-center gap-2" type="button" data-lang="${code}" data-flag="${file}">${flag(file)}<span>${label}</span></button></li>`).join('\n                  ');

  return `<header class="ht-header sticky-top">
  <div class="container-fluid bg-dark px-0">
    <div class="row gx-0">
      <div class="col-xl-3 d-none d-xl-flex">
        <a href="/" class="ht-brand w-100 h-100 d-flex align-items-center justify-content-center px-3">
          <img src="/kepek/logo.png" alt="Adventista logó">
          <span>
            <span class="ht-brand-name d-block">Advent Üdülő</span>
            <span class="ht-brand-sub d-block">Balatonlelle</span>
          </span>
        </a>
      </div>
      <div class="col-xl-9">
        <div class="ht-topbar row gx-0 d-none d-xl-flex">
          <div class="col-lg-8 px-4 d-flex align-items-center small">
            <a href="mailto:${CONTACT.email}" class="me-4"><i class="bi bi-envelope-fill me-2"></i>${CONTACT.email}</a>
            <a href="tel:${CONTACT.phoneHref}"><i class="bi bi-telephone-fill me-2"></i>${CONTACT.phone}</a>
          </div>
          <div class="col-lg-4 px-4 d-flex align-items-center justify-content-end small">
            <span><i class="bi bi-geo-alt-fill me-2"></i>${CONTACT.address}</span>
          </div>
        </div>
        <nav class="ht-navbar navbar navbar-expand-xl navbar-dark p-3 p-xl-0">
          <a href="/" class="ht-brand d-flex d-xl-none align-items-center">
            <img src="/kepek/logo.png" alt="Adventista logó">
            <span class="ht-brand-name">Advent Üdülő</span>
          </a>
          <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav"
                  aria-controls="navbarNav" aria-expanded="false" aria-label="Menü megnyitása">
            <span class="navbar-toggler-icon"></span>
          </button>
          <div class="collapse navbar-collapse justify-content-between ps-xl-4" id="navbarNav">
            <ul class="navbar-nav align-items-xl-center">
            ${items}
            </ul>
            <div class="d-flex align-items-center gap-2 pb-3 pb-xl-0">
              <div class="dropdown">
                <button class="btn btn-sm lang-btn dropdown-toggle d-flex align-items-center" type="button" data-bs-toggle="dropdown" data-bs-display="static" aria-expanded="false" aria-label="Nyelv választása">
                  <span class="lang-current notranslate" translate="no">${flag('hu')}<span class="lang-code">HU</span></span>
                </button>
                <ul class="dropdown-menu dropdown-menu-start dropdown-menu-xl-end notranslate" translate="no">
                  ${langs}
                </ul>
              </div>
              <a href="${BOOKING_URL}" class="btn btn-primary rounded-0 py-xl-4 px-xl-4 ms-xl-2">Foglalás<i class="bi bi-arrow-right ms-2"></i></a>
            </div>
          </div>
        </nav>
      </div>
    </div>
  </div>
</header>`;
}

function footer(withCta) {
  const year = new Date().getFullYear();
  const link = ([slug, label]) => `<a class="btn btn-link" href="${href(slug)}">${label}</a>`;
  const col1 = [
    ['koszonto', 'Köszöntő'], ['tortenet', 'Történet'], ['szakacsaink', 'Szakácsaink'],
    ['karrier', 'Karrier'], ['blog', 'Blog'], ['kapcsolat', 'Kapcsolat']
  ].map(link).join('\n            ');
  const col2 = [
    ['turnusok-2026', 'Turnusok 2026'], ['arak-es-kedvezmenyek', 'Árak és kedvezmények'],
    ['szallastipusok', 'Szállástípusok'], ['programok', 'Programok'],
    ['kerekparturak', 'Kerékpártúrák'], ['galeria', 'Galéria']
  ].map(link).join('\n            ');

  return `<footer class="ht-footer text-light pt-5${withCta ? ' has-cta' : ''}">
  <div class="container pb-5">
    <div class="row g-5">
      <div class="col-md-6 col-lg-4">
        <div class="ht-footer-brand">
          <a href="/" class="text-decoration-none"><h4 class="mb-2">Advent Üdülő</h4></a>
          <p class="mb-0">Hetednapi Adventista Egyház Üdülő és Konferenciaközpont. Tavasztól késő őszig kikapcsolódás,
            közösség és élmények Balatonlellén – egyénileg, családdal vagy csoportosan.</p>
        </div>
      </div>
      <div class="col-md-6 col-lg-3 ht-contact">
        <h6 class="mb-4">Elérhetőség</h6>
        <p class="mb-2"><i class="bi bi-geo-alt-fill"></i>${CONTACT.address}</p>
        <p class="mb-2"><i class="bi bi-telephone-fill"></i><a href="tel:${CONTACT.phoneHref}">${CONTACT.phone}</a></p>
        <p class="mb-2"><i class="bi bi-envelope-fill"></i><a href="mailto:${CONTACT.email}">${CONTACT.email}</a></p>
        <p class="mb-0"><i class="bi bi-whatsapp"></i>EN/DE: <a href="https://wa.me/36306686508">+36 30 668 6508</a></p>
      </div>
      <div class="col-lg-5 col-md-12">
        <div class="row gy-4 g-4">
          <div class="col-6">
            <h6 class="mb-4">Üdülő</h6>
            ${col1}
          </div>
          <div class="col-6">
            <h6 class="mb-4">Szállás és programok</h6>
            ${col2}
          </div>
        </div>
      </div>
    </div>
  </div>
  <div class="container">
    <div class="copyright py-4">
      <div class="row g-2">
        <div class="col-md-6 text-center text-md-start">
          © ${year} <a href="/">Advent Üdülő és Konferenciaközpont</a>, Balatonlelle.
          <span class="d-block d-sm-inline">Dizájn: <a href="https://htmlcodex.com" target="_blank" rel="noopener">HTML Codex</a> Hotelier alapján</span>
        </div>
        <div class="col-md-6 text-center text-md-end footer-menu">
          <a href="/file/adatkezelesi_tajekoztato_bibliataborok.hu_.pdf">Adatkezelés</a><a href="/file/adventudulojoaszf.pdf">ÁSZF</a><a href="/file/Kozponti-Haziorvosi-Ugyeleti-Szolgalat.pdf">Orvosi ügyelet</a>
        </div>
      </div>
    </div>
  </div>
</footer>

<a href="#" class="btn btn-lg btn-primary btn-lg-square back-to-top" aria-label="Vissza a tetejére"><i class="bi bi-arrow-up"></i></a>`;
}

// Oldalfejléc alá kerülő útvonal (Kezdőlap / Csoport / Oldal)
function breadcrumb(slug, title) {
  let group = null;
  let label = title;
  for (const item of NAV) {
    if (item.children) {
      const child = item.children.find((c) => c.slug === slug);
      if (child) { group = item.label; label = child.label; }
    } else if (item.slug === slug) {
      label = item.label;
    }
  }
  return `<nav class="ht-breadcrumb" aria-label="breadcrumb">
        <ol class="breadcrumb">
            <li class="breadcrumb-item"><a href="/">Kezdőlap</a></li>
            ${group ? `<li class="breadcrumb-item">${group}</li>` : ''}
            <li class="breadcrumb-item active" aria-current="page">${escapeHtml(label)}</li>
        </ol>
    </nav>`;
}

// Az oldal első hero szekciójának végére beszúrja az útvonalat
function withBreadcrumb(page) {
  if (page.slug === 'index') return page.body;
  const m = page.body.match(/<section class="(?:hero|hero-small)[^"]*"[\s\S]*?<\/section>/);
  if (!m) return page.body;
  const injected = m[0].replace(/<\/section>$/, `    ${breadcrumb(page.slug, page.title)}\n</section>`);
  return page.body.replace(m[0], injected);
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
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Heebo:wght@400;500;600&family=Montserrat:wght@500;600;700&display=swap" rel="stylesheet">
  <link href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css" rel="stylesheet">
  <link rel="stylesheet" href="/css/style.css">
  ${page.styles.join('\n  ')}
  <link rel="stylesheet" href="/css/theme-hotelier.css">
</head>
<body data-page="${page.slug}">

<div id="google_translate_element" class="d-none"></div>

${navbar(page.slug)}

<main>
${withBreadcrumb(page)}
</main>

${footer(/class="[^"]*ht-cta/.test(page.body))}

<script src="https://cdn.jsdelivr.net/npm/bootstrap@${BOOTSTRAP_VERSION}/dist/js/bootstrap.bundle.min.js"></script>
<script src="/js/main.js"></script>
<script src="https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit"></script>
${page.scripts.join('\n')}
</body>
</html>
`;
}

module.exports = { render, NAV, escapeHtml };
