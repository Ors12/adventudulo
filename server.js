const express = require('express');
const path = require('path');
const fs = require('fs/promises');

const { render } = require('./views/layout');
const { getPage } = require('./views/pages');

const app = express();
const PORT = process.env.PORT || 3000;
const DATA_DIR = path.join(__dirname, 'data');
// Vercelen csak a /tmp írható (ideiglenes) – élesben e-mail küldés vagy adatbázis ajánlott
const MESSAGES_FILE = process.env.VERCEL
  ? path.join('/tmp', 'messages.json')
  : path.join(DATA_DIR, 'messages.json');

app.disable('x-powered-by');
app.use((req, res, next) => {
  res.set({
    'X-Content-Type-Options': 'nosniff',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    'X-Frame-Options': 'SAMEORIGIN'
  });
  next();
});
app.use(express.json({ limit: '20kb' }));
app.use(express.static(path.join(__dirname, 'public'), {
  maxAge: process.env.NODE_ENV === 'production' ? '7d' : 0
}));

// ---- Régi .html címek átirányítása az új, "szép" URL-ekre ----
const LEGACY = {
  index: '/',
  chef: '/szakacsaink',
  galleria: '/galeria',
  munkalehetoseg: '/karrier',
  'árak és kedvezmények': '/arak-es-kedvezmenyek'
};
app.get(/^\/(.+)\.html$/, (req, res, next) => {
  const name = decodeURIComponent(req.params[0]).normalize('NFC');
  const target = LEGACY[name] || (getPage(name) ? `/${name}` : null);
  if (!target) return next();
  res.redirect(301, target);
});

// ---- Segédfüggvények ----
const clean = (v, max = 500) => String(v ?? '').trim().slice(0, max);
const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
const isPhone = (v) => /^[+\d][\d\s\-()/]{6,19}$/.test(v);
const TOPICS = ['altalanos', 'foglalas', 'csoport', 'munka'];

async function readJson(file, fallback) {
  try {
    return JSON.parse(await fs.readFile(file, 'utf8'));
  } catch {
    return fallback;
  }
}

// Egyszerű IP-alapú korlát: 5 üzenet / 10 perc
const hits = new Map();
function rateLimited(ip) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < 10 * 60 * 1000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
}

// ---- API: kapcsolatfelvétel ----
app.post('/api/contact', async (req, res) => {
  const body = req.body || {};
  // spam-csapda: a rejtett "website" mezőt ember nem tölti ki
  if (clean(body.website)) return res.json({ ok: true });
  if (rateLimited(req.ip)) {
    return res.status(429).json({ error: 'Túl sok üzenet rövid idő alatt. Kérjük, próbáld később.' });
  }

  const msg = {
    name: clean(body.name, 100),
    email: clean(body.email, 150),
    phone: clean(body.phone, 30),
    topic: TOPICS.includes(body.topic) ? body.topic : 'altalanos',
    message: clean(body.message, 2000)
  };

  const errors = [];
  if (msg.name.length < 2) errors.push('Add meg a neved.');
  if (!isEmail(msg.email)) errors.push('Érvénytelen e-mail cím.');
  if (msg.phone && !isPhone(msg.phone)) errors.push('Érvénytelen telefonszám.');
  if (msg.message.length < 10) errors.push('Az üzenet legalább 10 karakter legyen.');
  if (body.privacy !== true) errors.push('Az adatkezelési tájékoztató elfogadása kötelező.');
  if (errors.length) return res.status(400).json({ error: errors.join(' ') });

  try {
    const messages = await readJson(MESSAGES_FILE, []);
    messages.push({ id: Date.now().toString(36), ...msg, createdAt: new Date().toISOString() });
    await fs.mkdir(path.dirname(MESSAGES_FILE), { recursive: true });
    await fs.writeFile(MESSAGES_FILE, JSON.stringify(messages, null, 2));
    res.status(201).json({ ok: true });
  } catch (err) {
    console.error('Üzenet mentése sikertelen:', err);
    res.status(500).json({ error: 'Szerverhiba – kérjük, írj e-mailt az adventudulo@adventista.hu címre.' });
  }
});

app.get('/api/health', (req, res) => res.json({ ok: true }));

// ---- Oldalak (közös Bootstrap sablonnal) ----
function sendPage(res, slug, status = 200) {
  const page = getPage(slug);
  if (!page) return false;
  res.status(status).type('html').send(render(page));
  return true;
}

app.get('/', (req, res) => sendPage(res, 'index'));
app.get('/:slug', (req, res, next) => {
  if (req.params.slug === 'index') return res.redirect(301, '/');
  if (req.params.slug === '404') return next();
  if (!sendPage(res, req.params.slug)) next();
});

// ---- 404 ----
app.use((req, res) => {
  if (req.path.startsWith('/api/')) return res.status(404).json({ error: 'Nincs ilyen végpont.' });
  sendPage(res, '404', 404);
});

// Vercel serverless futtatáshoz az appot exportáljuk; helyben elindítjuk a szervert
if (require.main === module) {
  app.listen(PORT, () => console.log(`Advent Üdülő: http://localhost:${PORT}`));
}

module.exports = app;
