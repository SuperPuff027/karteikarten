/* Service Worker: macht die App installierbar und offline nutzbar.
 * Strategie „Netzwerk zuerst“: Online kommen immer die neuesten Karten,
 * offline wird die zuletzt geladene Version aus dem Cache verwendet.
 */
const CACHE = 'karteikarten-v60';
const CDN = 'cdnjs.cloudflare.com';
const SHELL = [
  './', 'index.html', 'style.css', 'app.js', 'decks.js', 'decks/schaltungstheorie.js', 'decks/computertechnik.js', 'decks/lineare-algebra.js', 'decks/analysis.js', 'decks/digitaltechnik.js', 'zusammenfassungen.js', 'manifest.webmanifest',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png', 'icons/favicon-32.png',
];

const KATEX_CSS = 'https://cdnjs.cloudflare.com/ajax/libs/KaTeX/0.16.9/katex.min.css';
const KATEX_JS = 'https://cdnjs.cloudflare.com/ajax/libs/KaTeX/0.16.9/katex.min.js';

// Einzelne Dateien nachladen, ohne dass eine fehlende Datei die Installation abbricht
const tryAdd = (c, urls) => Promise.allSettled(urls.map(u =>
  fetch(new Request(u, { cache: 'reload' })).then(r => { if (r.ok) return c.put(u, r); })));

// Alle Abbildungen der Karten (img: 'schaltbilder/….svg') direkt aus den Kartendateien suchen,
// damit neue Schaltbilder automatisch offline verfügbar sind – ohne Liste, die man pflegen müsste
async function precacheExtras(c) {
  const decks = SHELL.filter(u => /^decks(\/.*)?\.js$/.test(u));
  const imgs = new Set();
  for (const u of decks) {
    const r = await c.match(u);
    if (!r) continue;
    for (const m of (await r.text()).matchAll(/['"`]((?:\.\/)?schaltbilder\/[^'"`\s)]+\.(?:svg|png|webp|jpe?g))['"`]/g)) imgs.add(m[1]);
  }
  await tryAdd(c, [...imgs]);
  // KaTeX samt aller Schriften, damit Formeln auch ohne Netz richtig aussehen
  await tryAdd(c, [KATEX_JS, KATEX_CSS]);
  const css = await c.match(KATEX_CSS);
  if (css) {
    const fonts = [...(await css.text()).matchAll(/url\((fonts\/[^)]+\.woff2)\)/g)].map(m => new URL(m[1], KATEX_CSS).href);
    await tryAdd(c, [...new Set(fonts)]);
  }
}

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE)
      .then(c => c.addAll(SHELL.map(u => new Request(u, { cache: 'reload' }))).then(() => precacheExtras(c)))
      .then(() => self.skipWaiting())
  );
});

// Die App schickt beim Öffnen einer Zusammenfassung alle Seiten-URLs, damit sie danach komplett offline lesbar ist
self.addEventListener('message', e => {
  const d = e.data;
  if (!d || d.type !== 'cache' || !Array.isArray(d.urls)) return;
  const urls = d.urls.map(u => new URL(u, location).href).filter(u => u.startsWith(location.origin));
  e.waitUntil(caches.open(CACHE).then(async c => {
    const missing = [];
    for (const u of urls) if (!(await c.match(u))) missing.push(u);
    return tryAdd(c, missing);
  }));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  const url = new URL(req.url);
  if (req.method !== 'GET') return;

  // KaTeX (Skript, CSS, Schriften) vom CDN: versioniert, daher Cache zuerst → Formeln auch offline
  if (url.host === CDN) {
    e.respondWith(
      caches.match(req).then(hit => hit || fetch(req).then(res => {
        const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy));
        return res;
      }))
    );
    return;
  }
  if (url.origin !== location.origin) return;
  // Die Hirn App (Unterordner hirn/) ist eine eigene App mit eigenem Service Worker
  if (url.pathname.includes('/hirn/')) return;

  // Cache-Schlüssel ohne ?v=… (die App hängt einen Zeitstempel an, um immer frisch zu laden)
  const key = req.mode === 'navigate' ? new URL('./', location).href : url.origin + url.pathname;

  e.respondWith(
    // no-cache: beim Server nachfragen (ETag), damit nie eine veraltete Datei aus dem HTTP-Cache kommt
    fetch(req, { cache: 'no-cache' })
      .then(res => {
        if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(key, copy)); }
        return res;
      })
      .catch(() => caches.match(key).then(r => r || caches.match('index.html')))
  );
});
