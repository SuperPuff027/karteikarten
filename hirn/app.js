/* Hirn App – Karteikarten zur Anatomie des Gehirns.
 * Karten aus karten.js (window.KARTEN), Lernstand im localStorage dieses Geräts.
 */
(function () {
  'use strict';

  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} },
  };

  // ---------- Karten aufbereiten ----------
  const chapters = [];          // [{name, cards: [...]}]
  (window.KARTEN.cards || []).forEach(c => {
    if (c.chapter) { chapters.push({ name: c.chapter, cards: [] }); return; }
    if (!chapters.length) chapters.push({ name: 'Allgemein', cards: [] });
    const ch = chapters[chapters.length - 1];
    ch.cards.push({ id: c.term, front: c.term, back: c.def });
    if (c.more) {
      const label = c.moreLabel || 'Vertiefung';
      ch.cards.push({ id: c.term + '|' + label, front: c.term + ': ' + label, back: c.more, extra: true });
    }
  });
  const allCards = chapters.flatMap(ch => ch.cards);

  // Lernstand: { id: 0 (nicht gewusst) | 1 (unsicher) | 2..5 (gewusst, steigend) }
  let level = store.get('hirn.level', {});
  let prefs = Object.assign({ reverse: false, extra: true }, store.get('hirn.prefs', {}));
  const save = () => { store.set('hirn.level', level); store.set('hirn.prefs', prefs); };

  const known = id => (level[id] || 0) >= 2;
  const progress = cards => cards.length ? cards.filter(c => known(c.id)).length / cards.length : 0;

  // ---------- Text-Formatierung ----------
  const esc = s => s.replace(/[&<>"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));
  const inline = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  function format(text) {
    return text.split(/\n\s*\n/).map(block => {
      const lines = block.split('\n');
      let html = '', list = false;
      lines.forEach(l => {
        if (/^- /.test(l)) { if (!list) { html += '<ul>'; list = true; } html += '<li>' + inline(l.slice(2)) + '</li>'; }
        else { if (list) { html += '</ul>'; list = false; } html += '<p>' + inline(l) + '</p>'; }
      });
      return html + (list ? '</ul>' : '');
    }).join('');
  }

  // ---------- Zustand ----------
  const app = document.getElementById('app');
  let session = null;   // { title, queue, idx, flipped, done: {0,1,2} }

  function shuffle(a) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

  function start(title, cards) {
    let pool = cards.filter(c => prefs.extra || !c.extra);
    // Schwache Karten zuerst; gut gewusste Karten nur noch teilweise
    const open = pool.filter(c => !known(c.id));
    const good = shuffle(pool.filter(c => known(c.id))).filter(c => Math.random() < [1, 1, 0.6, 0.4, 0.25, 0.15][level[c.id]]);
    let queue = shuffle(open).sort((a, b) => (level[a.id] || 0) - (level[b.id] || 0)).concat(good);
    if (!queue.length) queue = shuffle(pool.slice());
    session = { title, queue, idx: 0, flipped: false, done: [0, 0, 0] };
    render();
  }

  function grade(g) {   // 0 nicht gewusst, 1 unsicher, 2 gewusst
    const c = session.queue[session.idx];
    const cur = level[c.id] || 0;
    level[c.id] = g === 2 ? Math.min(Math.max(cur, 1) + 1, 5) : g;
    session.done[g]++;
    if (g === 0) session.queue.push(c);   // nicht gewusst: am Ende nochmal
    save();
    session.idx++;
    session.flipped = false;
    render();
  }

  // ---------- Ansichten ----------
  function bar(p) { return '<div class="bar"><span style="width:' + Math.round(p * 100) + '%"></span></div>'; }

  function renderHome() {
    const row = (i, name, cards) => {
      const p = progress(cards);
      return '<button class="row" data-start="' + i + '">' +
        '<div class="row-main"><div class="row-title">' + esc(name.replace(/^\d+\s/, '')) + '</div>' +
        '<div class="row-sub">' + cards.length + ' Karten · ' + Math.round(p * 100) + ' % gewusst</div>' + bar(p) + '</div>' +
        '<span class="chev">›</span></button>';
    };
    app.innerHTML =
      '<main class="home">' +
      '<header><h1>Hirn App</h1><p class="lead">Anatomie des Gehirns im Medianschnitt – Lage und Funktion.</p></header>' +
      '<section class="list">' + row('all', 'Alle Begriffe', allCards) + '</section>' +
      '<h2>Ordner</h2>' +
      '<section class="list">' + chapters.map((ch, i) => row(i, ch.name, ch.cards)).join('') + '</section>' +
      '<h2>Einstellungen</h2>' +
      '<section class="list">' +
        '<label class="row toggle"><span>Rückwärts lernen<small>Erklärung → Begriff</small></span><input type="checkbox" id="rev"' + (prefs.reverse ? ' checked' : '') + '></label>' +
        '<label class="row toggle"><span>Vertiefungskarten<small>Hormone, Aufbau, Klinik …</small></span><input type="checkbox" id="extra"' + (prefs.extra ? ' checked' : '') + '></label>' +
        '<button class="row danger" id="reset">Lernstand zurücksetzen</button>' +
      '</section>' +
      installHint() +
      '</main>';

    app.querySelectorAll('[data-start]').forEach(b => b.onclick = () => {
      const k = b.dataset.start;
      if (k === 'all') start('Alle Begriffe', allCards);
      else start(chapters[k].name.replace(/^\d+\s/, ''), chapters[k].cards);
    });
    document.getElementById('rev').onchange = e => { prefs.reverse = e.target.checked; save(); };
    document.getElementById('extra').onchange = e => { prefs.extra = e.target.checked; save(); };
    document.getElementById('reset').onclick = () => {
      if (confirm('Lernstand wirklich zurücksetzen?')) { level = {}; save(); render(); }
    };
  }

  function installHint() {
    const standalone = navigator.standalone || matchMedia('(display-mode: standalone)').matches;
    if (standalone) return '';
    return '<p class="hint">Als App installieren: in Safari unten auf <strong>Teilen</strong> tippen → <strong>Zum Home-Bildschirm</strong>. Danach startet die Hirn App im Vollbild und funktioniert auch offline.</p>';
  }

  function renderStudy() {
    const s = session;
    if (s.idx >= s.queue.length) return renderDone();
    const c = s.queue[s.idx];
    const q = prefs.reverse ? c.back : c.front;
    const a = prefs.reverse ? c.front : c.back;
    const qIsTerm = !prefs.reverse;
    app.innerHTML =
      '<main class="study">' +
      '<div class="top"><button class="close" id="close" aria-label="Beenden">✕</button>' +
      '<div class="top-title">' + esc(s.title) + '</div><div class="count">' + (s.idx + 1) + ' / ' + s.queue.length + '</div></div>' +
      bar(s.idx / s.queue.length) +
      '<div class="stage"><div class="card' + (s.flipped ? ' flipped' : '') + '" id="card">' +
        '<div class="face front"><div class="face-inner ' + (qIsTerm ? 'term' : 'text') + '">' + (qIsTerm ? esc(q) : format(q)) + '</div><div class="tap">Tippen zum Umdrehen</div></div>' +
        '<div class="face back"><div class="face-inner ' + (qIsTerm ? 'text' : 'term') + '">' +
          (qIsTerm ? '<div class="back-title">' + esc(c.front) + '</div>' + format(a) : esc(a)) + '</div></div>' +
      '</div></div>' +
      '<div class="grades' + (s.flipped ? '' : ' hidden') + '">' +
        '<button class="g g0" data-g="0">Nicht gewusst</button>' +
        '<button class="g g1" data-g="1">Unsicher</button>' +
        '<button class="g g2" data-g="2">Gewusst</button>' +
      '</div>' +
      '</main>';
    document.getElementById('card').onclick = () => { s.flipped = !s.flipped; render(); };
    document.getElementById('close').onclick = () => { session = null; render(); };
    app.querySelectorAll('[data-g]').forEach(b => b.onclick = () => grade(+b.dataset.g));
  }

  function renderDone() {
    const d = session.done;
    app.innerHTML =
      '<main class="done"><h1>Geschafft</h1>' +
      '<div class="stats"><div><b>' + d[2] + '</b>Gewusst</div><div><b>' + d[1] + '</b>Unsicher</div><div><b>' + d[0] + '</b>Nicht gewusst</div></div>' +
      '<button class="primary" id="home">Zur Übersicht</button></main>';
    document.getElementById('home').onclick = () => { session = null; render(); };
  }

  function render() { session ? renderStudy() : renderHome(); window.scrollTo(0, 0); }

  // Tastatur (iPad mit Tastatur / PC)
  addEventListener('keydown', e => {
    if (!session || session.idx >= session.queue.length) return;
    if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); session.flipped = !session.flipped; render(); }
    else if (session.flipped && ['1', '2', '3'].includes(e.key)) grade(+e.key - 1);
    else if (e.key === 'Escape') { session = null; render(); }
  });

  render();
})();
