/* =========================================================
   Advent Üdülő – közös szkriptek (minden oldalon betöltődik)
   ========================================================= */

/* ---------- Google fordító ---------- */
function googleTranslateElementInit() {
  new google.translate.TranslateElement({
    pageLanguage: 'hu',
    includedLanguages: 'en,de,fr,es,it,ro,sk,pl,nl,sv,no,fi,cs,hr,sl,pt,el,tr,ru,uk,ja,ko,zh-CN,ar'
  }, 'google_translate_element');
}

function changeLang(lang) {
  // magyar: fordítás törlése
  if (lang === 'hu') {
    document.cookie = 'googtrans=;path=/;domain=' + location.hostname + ';expires=Thu, 01 Jan 1970 00:00:00 GMT';
    document.cookie = 'googtrans=;path=/;expires=Thu, 01 Jan 1970 00:00:00 GMT';
    location.reload();
    return;
  }
  // más nyelv: a rejtett Google-választó beállítása, ha már betöltődött
  let tries = 0;
  const timer = setInterval(function () {
    const select = document.querySelector('.goog-te-combo');
    if (select) {
      select.value = lang;
      select.dispatchEvent(new Event('change'));
      clearInterval(timer);
    } else if (++tries > 40) {
      clearInterval(timer);
    }
  }, 300);
}

document.addEventListener('click', function (e) {
  const btn = e.target.closest('[data-lang]');
  if (btn) {
    showCurrentLang(btn.dataset.lang);
    changeLang(btn.dataset.lang);
  }
});

// A nyelvválasztó gombon a kiválasztott nyelv zászlója látszik
function showCurrentLang(lang) {
  const item = document.querySelector('[data-lang="' + lang + '"]');
  const current = document.querySelector('.lang-current');
  if (!item || !current) return;
  current.querySelector('.lang-flag').src = '/kepek/zaszlok/' + item.dataset.flag + '.svg';
  current.querySelector('.lang-code').textContent = lang.toUpperCase();
  document.querySelectorAll('[data-lang]').forEach(function (el) {
    el.classList.toggle('active-lang', el === item);
  });
}

document.addEventListener('DOMContentLoaded', function () {
  // a Google fordító sütije pl. "/hu/en" – ebből olvassuk vissza az aktív nyelvet
  const m = document.cookie.match(/(?:^|;\s*)googtrans=\/[^/]*\/([^;]+)/);
  showCurrentLang(m ? decodeURIComponent(m[1]) : 'hu');
});

/* ---------- Görgetéses animációk (.reveal, .reveal-left/right/zoom, .sport-item) ---------- */
function reveal() {
  const limit = window.innerHeight - 120;
  document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-zoom').forEach(function (el) {
    if (el.getBoundingClientRect().top < limit) el.classList.add('active');
  });

  document.querySelectorAll('.sport-item:not(.visible)').forEach(function (card, i) {
    if (card.getBoundingClientRect().top < window.innerHeight - 100) {
      setTimeout(function () { card.classList.add('visible'); }, i * 150);
    }
  });
}
window.addEventListener('scroll', reveal, { passive: true });
window.addEventListener('load', reveal);
document.addEventListener('DOMContentLoaded', reveal);

/* ---------- Fejléc összecsukása + "vissza a tetejére" gomb ---------- */
function onScrollUi() {
  const header = document.querySelector('.ht-header');
  if (header) header.classList.toggle('scrolled', window.scrollY > 60);
  const toTop = document.querySelector('.back-to-top');
  if (toTop) toTop.classList.toggle('show', window.scrollY > 300);
}
document.addEventListener('scroll', onScrollUi, { passive: true });
document.addEventListener('DOMContentLoaded', onScrollUi);
document.addEventListener('click', function (e) {
  if (e.target.closest('.back-to-top')) {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
});

/* ---------- Kapcsolati űrlap → POST /api/contact ---------- */
document.addEventListener('DOMContentLoaded', function () {
  const form = document.getElementById('contactForm');
  if (!form) return;

  const alertBox = document.getElementById('contactAlert');
  const button = form.querySelector('button[type="submit"]');
  const spinner = button.querySelector('.spinner-border');

  function showAlert(type, text) {
    alertBox.className = 'alert alert-' + type;
    alertBox.textContent = text;
  }

  form.addEventListener('submit', async function (e) {
    e.preventDefault();
    form.classList.add('was-validated');
    if (!form.checkValidity()) return;

    const data = Object.fromEntries(new FormData(form).entries());
    data.privacy = form.privacy.checked;

    button.disabled = true;
    spinner.classList.remove('d-none');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      const json = await res.json().catch(function () { return {}; });
      if (!res.ok) throw new Error(json.error || 'Hiba történt a küldés során.');

      showAlert('success', 'Köszönjük az üzenetet! Hamarosan válaszolunk.');
      form.reset();
      form.classList.remove('was-validated');
    } catch (err) {
      showAlert('danger', err.message || 'Nem sikerült elküldeni az üzenetet. Kérjük, próbáld újra, vagy írj e-mailt.');
    } finally {
      button.disabled = false;
      spinner.classList.add('d-none');
    }
  });
});
