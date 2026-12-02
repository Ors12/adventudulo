// Oldal-tartalmak betöltése a views/pages/*.html fájlokból.
// Fájlformátum:
//   <!--
//   title: Oldal címe
//   -->
//   <style>…</style>      (opcionális – a <head>-be kerül)
//   …oldal tartalma…
//   <script>…</script>    (opcionális – a Bootstrap és a main.js után fut)

const fs = require('fs');
const path = require('path');

const PAGES_DIR = path.join(__dirname, 'pages');
const SLUG_RE = /^[a-z0-9-]+$/;
const cache = new Map();

function parsePage(slug, raw) {
  let title = slug;
  let body = raw.replace(/^\s*<!--([\s\S]*?)-->/, (_, meta) => {
    const m = meta.match(/^\s*title:\s*(.+)$/m);
    if (m) title = m[1].trim();
    return '';
  });

  const styles = [];
  body = body.replace(/<style[^>]*>[\s\S]*?<\/style>/g, (s) => { styles.push(s); return ''; });
  const scripts = [];
  body = body.replace(/<script[^>]*>[\s\S]*?<\/script>/g, (s) => { scripts.push(s); return ''; });

  return { slug, title, styles, scripts, body: body.trim() };
}

/** Az oldal adatai, vagy null, ha nincs ilyen oldal. */
function getPage(slug) {
  if (!SLUG_RE.test(slug)) return null;
  if (process.env.NODE_ENV === 'production' && cache.has(slug)) return cache.get(slug);

  const file = path.join(PAGES_DIR, `${slug}.html`);
  if (!fs.existsSync(file)) return null;
  const page = parsePage(slug, fs.readFileSync(file, 'utf8'));
  cache.set(slug, page);
  return page;
}

function listSlugs() {
  return fs.readdirSync(PAGES_DIR)
    .filter((f) => f.endsWith('.html'))
    .map((f) => f.slice(0, -5));
}

module.exports = { getPage, listSlugs, parsePage };
