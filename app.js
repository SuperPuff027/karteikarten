/* Karteikarten – App-Logik
 * Lernsets kommen aus decks.js (window.DECKS) plus eigene Ordner/Karten aus localStorage.
 */
(function () {
  'use strict';

  // ---------- Speicher ----------
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} },
  };

  const COLORS = ['sage', 'rose', 'sky', 'sand', 'lilac', 'mint', 'peach', 'stone'];

  let userFolders = store.get('kk.folders', []);     // [{id, name, color}]
  let ownCards = store.get('kk.cards', {});          // {folderId: [{term, def, more, moreLabel}]}
  let prefs = Object.assign({ reverse: false, shuffle: true, extended: true, smart: true, images: true }, store.get('kk.prefs', {}));
  // Lernstand pro Karte: { s: 'known'|'unsure'|'wrong', lvl: 0..5, t: Zeitstempel }
  let stats = store.get('kk.stats', {});
  // Eigene Änderungen an eingebauten Karten: { editKey: {term, def, more, moreLabel, calc, ex} }
  let edits = store.get('kk.edits', {});

  const state = { view: 'home', folderId: null, newFolder: false, newCard: false, study: null,
    cardIdx: 0, cardSide: 0, cardFlipped: false, editing: false, listScroll: 0, search: '', searchReturn: null };

  const save = () => { store.set('kk.folders', userFolders); store.set('kk.cards', ownCards); store.set('kk.prefs', prefs); store.set('kk.stats', stats); store.set('kk.edits', edits); };
  const EDIT_FIELDS = ['term', 'use', 'def', 'more', 'moreLabel', 'calc', 'ex'];

  // ---------- Lernstand ----------
  const statKey = (folderId, term, label) => folderId + '|' + term + '|' + (label || '');
  const GRADES = {
    wrong:  { label: 'Nicht gewusst', dot: 'var(--g-wrong)' },
    unsure: { label: 'Unsicher',      dot: 'var(--g-unsure)' },
    known:  { label: 'Gewusst',       dot: 'var(--g-known)' },
  };
  // Wahrscheinlichkeit, dass eine Karte im Durchgang abgefragt wird
  function weight(st) {
    if (!st || st.s === 'wrong') return 1;
    if (st.s === 'unsure') return 0.9;
    return [1, 0.5, 0.3, 0.2, 0.15, 0.1][Math.min(st.lvl, 5)];
  }
  // Reihenfolge: Nicht gewusst → Unsicher → Neu → Gewusst
  const rank = st => !st ? 2 : st.s === 'wrong' ? 0 : st.s === 'unsure' ? 1 : 3;
  function grade(key, g) {
    const prev = stats[key] || { lvl: 0 };
    const lvl = g === 'known' ? Math.min(prev.lvl + 1, 5) : g === 'unsure' ? Math.max(prev.lvl - 1, 0) : 0;
    stats[key] = { s: g, lvl, t: Date.now() };
    save();
  }
  // Lernstand-Schlüssel: Kapitel teilen sich den Lernstand mit ihrem Hauptordner
  const sid = f => f.statId || f.id;

  // Alle Lernkarten eines Ordners (Definition, Vertiefung, Berechnung, Schaltbild); all = Optionen ignorieren
  // Lernkarten, die aus einer Karte entstehen (Definition, Vertiefung, Berechnung, Schaltbild)
  function itemsOf(c, all) {
    const out = [];
    if (c.img) {
      if (all || prefs.images) out.push({ term: c.term, img: c.img, text: c.def || '', label: 'Schaltbild' });
      return out;
    }
    if (c.def) out.push({ term: c.term, text: c.def, ex: c.ex, label: null, ask: c.ask, kind: c.kind, topic: c.topic });
    if (c.more && (all || prefs.extended)) out.push({ term: c.term, text: c.more, label: c.moreLabel || 'Methode' });
    // Rechenweg-Karte: Vorderseite „Begriff: Berechnung“, Rückseite die Schritte
    if (c.calc) out.push({ term: c.term, text: c.calc, ex: c.calcEx, label: 'Berechnung' });
    return out;
  }
  function studyItems(f, all) {
    const id = sid(f), out = [];
    for (const c of cardsOf(f)) out.push(...itemsOf(c, all));
    out.forEach((it, i) => { it.key = statKey(id, it.term, it.label); it.pos = i; });
    return out;
  }
  // Lernstand mitnehmen, wenn Begriff oder Bezeichnung der Vertiefung geändert werden
  function moveStats(id, a, b) {
    const pairs = [[null, null], ['Berechnung', 'Berechnung'], ['Schaltbild', 'Schaltbild'], [a.moreLabel || 'Methode', b.moreLabel || 'Methode']];
    for (const [la, lb] of pairs) {
      const ok = statKey(id, a.term, la), nk = statKey(id, b.term, lb);
      if (ok !== nk && stats[ok] && !stats[nk]) { stats[nk] = stats[ok]; delete stats[ok]; }
    }
  }
  const statItems = f => studyItems(f).map(it => it.key);
  function summary(f) {
    const r = { wrong: 0, unsure: 0, known: 0, neu: 0 };
    for (const k of statItems(f)) { const st = stats[k]; st ? r[st.s]++ : r.neu++; }
    return r;
  }

  // ---------- Daten ----------
  // Lernset aus decks.js: Einträge { chapter: '…' } teilen die Karten in Kapitel-Unterordner
  function parseDeck(d, i) {
    const id = d.id || 'deck-' + i, color = d.color || COLORS[i % COLORS.length];
    const cards = [], chapters = [], seen = {};
    for (const orig of d.cards || []) {
      if (orig.chapter) { chapters.push({ name: orig.chapter, group: orig.group || '', folder: orig.folder || '', cards: [] }); continue; }
      // Schlüssel für eigene Änderungen: Lernset + ursprünglicher Begriff (+ Nummer bei gleichen Begriffen)
      const base = id + '|' + orig.term + '|' + (orig.img ? 'img' : '');
      const editKey = base + '|' + (seen[base] = (seen[base] || 0) + 1);
      const c = Object.assign({}, orig, edits[editKey] || {}, { orig, editKey, edited: !!edits[editKey] });
      cards.push(c);
      if (chapters.length) chapters[chapters.length - 1].cards.push(c);
    }
    const chs = chapters.map((ch, k) => ({
      id: id + '::' + k, name: ch.name, group: ch.group, folder: ch.folder, color, cards: ch.cards, builtin: true,
      parentId: id, statId: id, isChapter: true,
    }));
    // Kapitel mit { folder: '…' } liegen in einem eigenen Unterordner (z. B. „Sätze“), der wieder Kapitel enthält
    const subfolders = [];
    for (const ch of chs) {
      if (!ch.folder) continue;
      let sf = subfolders.find(s => s.name === ch.folder);
      if (!sf) subfolders.push(sf = {
        id: id + '::f:' + ch.folder, name: ch.folder, color, cards: [], builtin: true,
        parentId: id, statId: id, isChapter: true, isSub: true, chapters: [],
      });
      ch.parentId = sf.id;
      sf.chapters.push(ch);
      sf.cards = sf.cards.concat(ch.cards);
    }
    return { id, name: d.name, color, cards, builtin: true, description: d.description || '', chapters: chs, subfolders };
  }
  function folders() {
    const builtin = (window.DECKS || []).map(parseDeck);
    return builtin.concat(userFolders.map(f => Object.assign({ cards: [], builtin: false, chapters: [], subfolders: [] }, f)));
  }
  function folderById(id) {
    for (const f of folders()) {
      if (f.id === id) return f;
      const ch = f.chapters.find(c => c.id === id) || (f.subfolders || []).find(s => s.id === id);
      if (ch) return ch;
    }
    return null;
  }
  function cardsOf(f) {
    const own = f.isChapter ? [] : (ownCards[f.id] || []);
    return f.cards.map(c => Object.assign({}, c, { own: false }))
      .concat(own.map((c, i) => Object.assign({}, c, { own: true, ownIndex: i })));
  }
  function countText(f) {
    const cs = cardsOf(f);
    const terms = cs.filter(c => !c.img && c.def).length, more = cs.filter(c => c.more).length, imgs = cs.filter(c => c.img).length;
    const calcs = cs.filter(c => c.calc).length;
    const satz = (f.isSub ? f.name : f.folder) === 'Sätze';
    const parts = [terms + (satz ? (terms === 1 ? ' Satz' : ' Sätze') : (terms === 1 ? ' Begriff' : ' Begriffe'))];
    if (more) parts.push(more + ' Vertiefung' + (more === 1 ? '' : 'en'));
    if (calcs) parts.push(calcs + ' Berechnung' + (calcs === 1 ? '' : 'en'));
    if (imgs) parts.push(imgs + ' Schaltbild' + (imgs === 1 ? '' : 'er'));
    const own = (f.chapters || []).filter(ch => f.isSub || !ch.folder).length;
    if (own) parts.push(own + ' Kapitel');
    if (f.subfolders && f.subfolders.length) parts.push(f.subfolders.map(s => s.chapters.length ? s.name : '').filter(Boolean).join(', '));
    return parts.join(' · ');
  }

  // ---------- Hilfen ----------
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const uid = () => 'f' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);

  // Inline-Formatierung: `code`, $Formel$, $$Formel$$ (LaTeX via KaTeX), **fett**
  function fmt(s) {
    const keep = [];
    const hold = html => '\u0000' + (keep.push(html) - 1) + '\u0000';
    let t = String(s == null ? '' : s)
      .replace(/`([^`]+)`/g, (m, c) => hold('<code>' + esc(c) + '</code>'))
      .replace(/\$\$([^$]+?)\$\$|\$([^$\n]+?)\$/g, (m, d, i) => hold(tex(d != null ? d : i, d != null)));
    t = esc(t).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
    return t.replace(/\u0000(\d+)\u0000/g, (m, n) => keep[+n]);
  }
  function tex(src, display) {
    if (window.katex) {
      try { return katex.renderToString(src, { displayMode: display, throwOnError: false, output: 'html' }); } catch (e) {}
    }
    return '<code>' + esc(src) + '</code>'; // Fallback, falls KaTeX nicht geladen ist
  }

  // Minimal-Formatierung: Absätze, "- " Listen, "1. " nummerierte Listen, **fett**
  function rich(text) {
    const inline = fmt;
    const blocks = String(text || '').trim().split(/\n\s*\n/);
    const bullet = /^\s*[-•]\s+/, number = /^\s*(\d+)[.)]\s+/, enumMark = /^\s*(\((?:[IVX]+|[a-z]|\d+)\))\s+/;
    const kindOf = l => bullet.test(l) ? 'ul' : number.test(l) ? 'ol' : enumMark.test(l) ? 'enum' : null;
    return blocks.map(b => {
      // aufeinanderfolgende "- "- bzw. "1. "-Zeilen werden zu einer Liste, der Rest zu Absätzen
      let html = '', para = [], list = [], kind = null;
      const flushP = () => { if (para.length) html += '<p>' + para.map(inline).join('<br>') + '</p>'; para = []; };
      const flushL = () => {
        if (!list.length) return;
        if (kind === 'enum') {
          // (I), (II), … bzw. (a), (b), …: jede Nummer mit ihrer Gleichung in eigener Zeile, Marken bündig
          html += '<ul class="enum">' + list.map(l => { const m = l.match(enumMark); return `<li><span class="mark">${esc(m[1])}</span><span>${inline(l.slice(m[0].length))}</span></li>`; }).join('') + '</ul>';
          list = []; kind = null; return;
        }
        const start = kind === 'ol' ? +list[0].match(number)[1] : 1;
        html += `<${kind}${start !== 1 ? ` start="${start}"` : ''}>` + list.map(l => {
          const body = l.replace(kind === 'ol' ? number : bullet, '');
          // Punkt beginnt mit abgesetzter Formel → Aufzählungszeichen oben statt mittig neben der Formel
          return (/^\$\$/.test(body) ? '<li class="mathitem">' : '<li>') + inline(body) + '</li>';
        }).join('') + `</${kind}>`;
        list = []; kind = null;
      };
      for (const l of b.split('\n')) {
        const k = kindOf(l);
        if (k) { flushP(); if (kind && k !== kind) flushL(); kind = k; list.push(l); } else { flushL(); para.push(l); }
      }
      flushP(); flushL();
      return html;
    }).join('');
  }
  const lengthClass = t => { const n = String(t || '').length; return n > 420 ? 'xlong' : n > 160 ? 'long' : ''; };

  const icon = {
    back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
    moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/></svg>',
    chev: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"><path d="M9 6l6 6-6 6"/></svg>',
    next: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg>',
    up: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"><path d="M6 15l6-6 6 6"/></svg>',
    pencil: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h4L19 9a2.1 2.1 0 0 0-4-4L4 16v4z"/><path d="M13.5 6.5l4 4"/></svg>',
  };

  // ---------- Theme ----------
  function currentTheme() {
    const t = document.documentElement.getAttribute('data-theme');
    if (t) return t;
    return matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  function toggleTheme() {
    const next = currentTheme() === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    store.set('kk.theme', next);
    updateMetaColor();
    // Lese-Ansicht nicht neu aufbauen (Scrollposition, aufgeklapptes Inhaltsverzeichnis bleiben)
    if (state.view === 'summary') app.querySelectorAll('[data-action="theme"]').forEach(b => { b.innerHTML = next === 'dark' ? icon.sun : icon.moon; });
    else render();
  }
  function updateMetaColor() {
    const m = document.querySelector('meta[name="theme-color"]');
    if (m) m.content = getComputedStyle(document.body).backgroundColor;
  }

  // ---------- Ansichten ----------
  const app = document.getElementById('app');

  function render() {
    document.body.classList.toggle('studying', state.view === 'study' || (state.view === 'card' && !state.editing));
    if (state.view === 'home') app.innerHTML = viewHome();
    else if (state.view === 'folder') app.innerHTML = viewFolder();
    else if (state.view === 'study') app.innerHTML = viewStudy();
    else if (state.view === 'card') app.innerHTML = viewCard();
    else if (state.view === 'summary') app.innerHTML = viewSummary();
    else if (state.view === 'sumfolder') app.innerHTML = viewSumFolder();
    const auto = app.querySelector('[autofocus]');
    if (auto) auto.focus();
    fitCards();
  }

  // Lange Texte verkleinern, bis sie auf die Karte passen (Scrollen nur als letzter Ausweg)
  function fitCards() {
    app.querySelectorAll('.face .content').forEach(c => {
      const t = c.firstElementChild; if (!t || t.classList.contains('figure')) return;
      // verfügbarer Platz = Karte minus Innenabstand (nicht die Höhe des Textfelds selbst,
      // sonst würden Formeln mit Brüchen, die etwas über die Zeile ragen, unnötig verkleinert)
      const face = c.parentElement, fs = getComputedStyle(face);
      const avail = face.clientHeight - parseFloat(fs.paddingTop) - parseFloat(fs.paddingBottom);
      t.style.fontSize = '';
      c.style.overflowY = 'visible';
      let size = parseFloat(getComputedStyle(t).fontSize);
      while (t.scrollHeight > avail && size > 11) {
        size -= 0.5; t.style.fontSize = size + 'px';
      }
      c.style.overflowY = t.scrollHeight > avail ? 'auto' : 'visible';
      // Formeln brechen nie um (CSS nowrap). Ist eine breiter als ihre Zeile, wird sie
      // schrittweise verkleinert (höchstens auf 70 %); abgesetzte Formeln scrollen danach notfalls quer
      t.querySelectorAll('.katex-display, .katex').forEach(k => {
        const display = k.classList.contains('katex-display');
        if (!display && k.closest('.katex-display')) return;
        k.style.fontSize = '';
        const box = display ? k : k.parentElement.closest('p, li, .text, .cap');
        if (!box) return;
        const room = () => display ? k.clientWidth : box.clientWidth;
        const need = () => display ? k.scrollWidth : k.getBoundingClientRect().width;
        const base = display ? 1 : 1.05;
        let f = 1;
        while (need() > room() + 1 && f > 0.7) {
          f = Math.max(0.7, Math.min(f - 0.02, f * room() / need()));
          k.style.fontSize = (base * f) + 'em';
        }
      });
    });
  }
  let resizeTimer;
  addEventListener('resize', () => { clearTimeout(resizeTimer); resizeTimer = setTimeout(fitCards, 100); });
  // KaTeX-Schriften laden erst beim ersten Formel-Rendern nach → danach neu einpassen
  if (document.fonts) document.fonts.addEventListener('loadingdone', () => { clearTimeout(resizeTimer); resizeTimer = setTimeout(fitCards, 50); });

  function themeBtn() {
    return `<button class="icon-btn" data-action="theme" aria-label="Hell/Dunkel">${currentTheme() === 'dark' ? icon.sun : icon.moon}</button>`;
  }

  function folderRow(f) {
    return `<button class="row" data-action="open" data-id="${esc(f.id)}">
      <span class="dot" style="background:var(--d-${f.color})"></span>
      <span class="grow"><div class="title">${esc(f.name)}</div><div class="sub">${countText(f)}</div></span>
      <span class="chev">${icon.chev}</span>
    </button>`;
  }

  function viewHome() {
    const all = folders();
    const builtin = all.filter(f => f.builtin), mine = all.filter(f => !f.builtin);
    return `<div class="menu">
      <div class="topbar"><h1>Karteikarten</h1>${themeBtn()}</div>

      <div class="section-label">Lernsets aus Skripten</div>
      <div class="list">${builtin.length ? builtin.map(folderRow).join('') : '<div class="empty">Noch keine Skripte eingespielt.</div>'}</div>

      ${summaries().length ? `<div class="section-label">Zusammenfassungen</div>
      <div class="list">${summaries().map(summaryRow).join('')}</div>` : ''}

      <div class="section-label">Eigene Ordner</div>
      <div class="list">${mine.length ? mine.map(folderRow).join('') : '<div class="empty">Noch keine eigenen Ordner.</div>'}</div>

      <div style="margin-top:14px">${state.newFolder ? newFolderForm() : '<button class="btn block" data-action="new-folder">+ Neuer Ordner</button>'}</div>

      ${installBlock()}
    </div>`;
  }

  // ---------- Zusammenfassungen (zum Durchlesen) ----------
  const summaries = () => window.SUMMARIES || [];
  // Ein Eintrag mit „docs“ ist ein Ordner mit mehreren Zusammenfassungen
  const sumDocs = () => summaries().flatMap(z => z.docs ? z.docs.map(d => ({ ...d, parent: z.id, color: d.color || z.color })) : [z]);
  const summaryById = id => sumDocs().find(z => z.id === id) || null;
  const sumFolderById = id => summaries().find(z => z.id === id && z.docs) || null;
  function summaryUp() {
    const z = summaryById(state.summaryId);
    if (z && z.parent) { state.sumFolderId = z.parent; state.view = 'sumfolder'; }
    else state.view = 'home';
    render(); scrollTo(0, 0);
  }
  let readPos = store.get('kk.read', {});               // {summaryId: zuletzt gelesene Seite}
  const pageSrc = (z, n) => z.dir + 's' + String(n).padStart(2, '0') + '.webp';

  function summaryRow(z) {
    if (z.docs) return `<button class="row" data-action="open-sumfolder" data-id="${esc(z.id)}">
      <span class="dot" style="background:var(--d-${z.color})"></span>
      <span class="grow"><div class="title">${esc(z.name)}</div><div class="sub">${z.docs.length} Dokumente · ${z.docs.reduce((s, d) => s + d.pages, 0)} Seiten</div></span>
      <span class="chev">${icon.chev}</span>
    </button>`;
    const last = readPos[z.id];
    return `<button class="row" data-action="open-summary" data-id="${esc(z.id)}">
      <span class="dot" style="background:var(--d-${z.color})"></span>
      <span class="grow"><div class="title">${esc(z.name)}</div><div class="sub">${z.pages} Seiten${last > 1 ? ` · gelesen bis S. ${last}` : ''}</div></span>
      <span class="chev">${icon.chev}</span>
    </button>`;
  }

  function viewSumFolder() {
    const z = sumFolderById(state.sumFolderId);
    if (!z) { state.view = 'home'; return viewHome(); }
    return `<div class="menu">
      <div class="topbar">
        <div class="left"><button class="icon-btn" data-action="up" aria-label="Zurück">${icon.back}</button>
        <h1>${esc(z.name)}</h1></div>${themeBtn()}
      </div>
      ${z.description ? `<p class="muted" style="margin:-14px 4px 0">${esc(z.description)}</p>` : ''}
      <div class="section-label">Dokumente</div>
      <div class="list">${z.docs.map(d => summaryRow({ ...d, color: d.color || z.color })).join('')}</div>
    </div>`;
  }

  function viewSummary() {
    const z = summaryById(state.summaryId);
    if (!z) { state.view = 'home'; return viewHome(); }
    const last = readPos[z.id];
    // Inhaltsverzeichnis: Kapitel (Ebene 0) aufklappbar, darin die Abschnitte
    const chapters = [];
    for (const [lvl, page, title] of z.toc) {
      if (lvl === 0 || !chapters.length) chapters.push({ page, title, items: [] });
      else chapters[chapters.length - 1].items.push({ lvl, page, title });
    }
    const link = (page, title, cls) => `<button class="toc-link ${cls}" data-action="goto-page" data-page="${page}">
        <span>${esc(title)}</span><span class="toc-page">${page}</span></button>`;
    const toc = chapters.map(ch => `<details class="toc-chapter">
        <summary><span>${esc(ch.title)}</span><span class="toc-page">${ch.page}</span></summary>
        ${link(ch.page, 'Kapitelanfang', 'lvl1')}
        ${ch.items.map(it => link(it.page, it.title, 'lvl' + it.lvl)).join('')}
      </details>`).join('');
    // alle Seiten im Hintergrund für offline speichern (sonst nur die schon angesehenen)
    if (navigator.serviceWorker && navigator.serviceWorker.controller && navigator.onLine)
      navigator.serviceWorker.controller.postMessage({ type: 'cache', urls: [z.pdf, ...Array.from({ length: z.pages }, (_, i) => pageSrc(z, i + 1))] });
    const pages = Array.from({ length: z.pages }, (_, i) => i + 1).map(n =>
      `<img class="sum-page" id="seite-${n}" data-page="${n}" src="${pageSrc(z, n)}" width="${z.width}" height="${z.height}" alt="Seite ${n}" loading="${n <= 2 ? 'eager' : 'lazy'}" decoding="async">`).join('');
    return `<div class="menu">
      <div class="topbar">
        <div class="left"><button class="icon-btn" data-action="up" aria-label="Zurück">${icon.back}</button>
        <h1>${esc(z.name)}</h1></div>${themeBtn()}
      </div>
      <p class="muted" style="margin:-14px 4px 0">${esc(z.description)}</p>

      <div class="stack" style="margin-top:18px">
        ${last > 1 ? `<button class="btn primary block" data-action="goto-page" data-page="${last}">Weiterlesen ab Seite ${last}</button>` : ''}
        <a class="btn block" href="${esc(z.pdf)}" target="_blank" rel="noopener">Als PDF öffnen</a>
        <a class="btn block" href="${esc(z.pdf)}" download="${esc(z.pdf.split('/').pop())}" data-action="download-pdf">PDF herunterladen</a>
      </div>

      <div class="section-label">Inhalt</div>
      <div class="list toc">${toc}</div>

      <div class="section-label">Zusammenfassung · ${z.pages} Seiten</div>
    </div>
    <div class="sum-pages">${pages}</div>
    <button class="icon-btn to-top" data-action="to-top" aria-label="Nach oben zum Inhalt">${icon.up}</button>`;
  }

  // Als App auf dem iPhone/iPad gibt es keinen Download-Ordner im Browser: dort das Teilen-Menü öffnen („In Dateien sichern“).
  // Überall sonst lädt der Link mit download-Attribut die Datei ganz normal herunter.
  async function sharePdf(url, name) {
    try {
      const blob = await (await fetch(url)).blob();
      const file = new File([blob], name, { type: 'application/pdf' });
      if (!navigator.canShare({ files: [file] })) throw new Error('Teilen nicht möglich');
      await navigator.share({ files: [file] });
    } catch (err) {
      if (err.name !== 'AbortError') window.open(url, '_blank');
    }
  }

  // zuletzt gelesene Seite merken (die Seite, die gerade die Bildschirmmitte füllt)
  let readTimer;
  addEventListener('scroll', () => {
    if (state.view !== 'summary') return;
    clearTimeout(readTimer);
    readTimer = setTimeout(() => {
      const mid = innerHeight / 2;
      const img = [...app.querySelectorAll('.sum-page')].find(el => { const r = el.getBoundingClientRect(); return r.top <= mid && r.bottom >= mid; });
      const top = app.querySelector('.to-top');
      const first = app.querySelector('.sum-page');
      if (top && first) top.classList.toggle('show', first.getBoundingClientRect().top < 0);
      if (img) { readPos[state.summaryId] = +img.dataset.page; store.set('kk.read', readPos); }
    }, 150);
  }, { passive: true });

  function gotoPage(n) {
    const el = document.getElementById('seite-' + n);
    if (el) el.scrollIntoView({ block: 'start' });
  }

  // ---------- Installation auf dem Home-Bildschirm ----------
  let installPrompt = null;
  const isStandalone = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  const isIOS = () => /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const isAndroid = () => /android/i.test(navigator.userAgent);

  addEventListener('beforeinstallprompt', e => { e.preventDefault(); installPrompt = e; if (state.view === 'home') render(); });
  addEventListener('appinstalled', () => { installPrompt = null; state.installHelp = false; if (state.view === 'home') render(); });

  function installBlock() {
    if (isStandalone()) return '';
    let help = '';
    if (state.installHelp) {
      const steps = isIOS()
        ? ['In <strong>Safari</strong> öffnen (ab iOS 16.4 geht auch Chrome).', 'Auf das <strong>Teilen-Symbol</strong> tippen (Quadrat mit Pfeil nach oben).', '<strong>„Zum Home-Bildschirm“</strong> wählen, dann <strong>„Hinzufügen“</strong>.']
        : isAndroid()
          ? ['Oben rechts das <strong>Browser-Menü (⋮)</strong> öffnen.', '<strong>„App installieren“</strong> bzw. <strong>„Zum Startbildschirm hinzufügen“</strong> wählen.', 'Mit <strong>„Installieren“</strong> bestätigen.']
          : ['In Chrome oder Edge in der Adressleiste auf das <strong>Installieren-Symbol</strong> klicken.', 'Oder im Browser-Menü <strong>„App installieren“</strong> wählen.', 'Am Handy: Link öffnen und dort zum Home-Bildschirm hinzufügen.'];
      help = `<div class="form install-help">
        <ol>${steps.map(s => `<li>${s}</li>`).join('')}</ol>
        <div class="actions"><button class="btn ghost" data-action="install-close">Schließen</button></div>
      </div>`;
    }
    return `<div class="section-label">App</div>
      ${help || '<button class="btn block" data-action="install">Auf Home-Bildschirm installieren</button>'}`;
  }

  async function install() {
    if (installPrompt) {
      installPrompt.prompt();
      try { await installPrompt.userChoice; } catch (e) {}
      installPrompt = null; render();
    } else {
      state.installHelp = true; render();
    }
  }

  function newFolderForm() {
    const sel = state.newFolderColor || COLORS[userFolders.length % COLORS.length];
    return `<form class="form" data-form="folder">
      <label>Name<input name="name" placeholder="z. B. Biologie" autofocus required maxlength="60"></label>
      <label>Farbe<div class="swatches">${COLORS.map(c => `<button type="button" class="swatch ${c === sel ? 'on' : ''}" data-action="pick-color" data-color="${c}" style="background:var(--c-${c})" aria-label="${c}"></button>`).join('')}</div></label>
      <div class="actions"><button type="button" class="btn ghost" data-action="cancel-folder">Abbrechen</button><button class="btn primary">Erstellen</button></div>
    </form>`;
  }

  // Kapitel nach ihrer Gruppe (z. B. „Skript“, „Syntax“) zusammenfassen; ohne Gruppe: „Kapitel“
  function chapterGroups(chs) {
    const groups = [];
    for (const ch of chs) {
      const name = ch.group || 'Kapitel';
      let g = groups.find(x => x.name === name);
      if (!g) groups.push(g = { name, chapters: [] });
      g.chapters.push(ch);
    }
    return groups;
  }

  function viewFolder() {
    const f = folderById(state.folderId);
    if (!f) { state.view = 'home'; return viewHome(); }
    const cs = cardsOf(f);
    const total = studyItems(f).length;
    const hasChapters = f.chapters && f.chapters.length;
    const subs = f.subfolders || [];
    const listChapters = hasChapters ? f.chapters.filter(ch => f.isSub || !ch.folder) : [];
    const hasImages = cs.some(c => c.img);
    const parent = f.parentId ? folderById(f.parentId) : null;
    const chapterRow = ch => `<button class="row" data-action="open" data-id="${esc(ch.id)}">
        <span class="grow"><div class="title">${esc(ch.name)}</div><div class="sub">${countText(ch)}</div></span>
        <span class="chev">${icon.chev}</span>
      </button>`;
    return `<div class="menu">
      <div class="topbar">
        <div class="left"><button class="icon-btn" data-action="up" aria-label="Zurück">${icon.back}</button>
        <h1>${esc(f.name)}</h1></div>${themeBtn()}
      </div>
      ${parent ? `<p class="muted" style="margin:-14px 4px 0">${f.isSub ? 'Ordner in' : 'Kapitel aus'} ${esc(parent.name)}</p>` : ''}
      ${f.description ? `<p class="muted" style="margin:-14px 4px 0">${esc(f.description)}</p>` : ''}

      <div class="search-box">
        <input type="search" class="search" data-search placeholder="Karten durchsuchen …" value="${esc(state.search)}"
          autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" enterkeyhint="search" aria-label="Karten durchsuchen">
      </div>
      <div id="search-results">${searchResults(f)}</div>

      <div id="folder-body"${state.search.trim() ? ' hidden' : ''}>
      <div class="section-label">Richtung</div>
      <div class="segment">
        <button class="${!prefs.reverse ? 'on' : ''}" data-action="pref" data-key="reverse" data-val="0">Begriff → Erklärung</button>
        <button class="${prefs.reverse ? 'on' : ''}" data-action="pref" data-key="reverse" data-val="1">Erklärung → Begriff</button>
      </div>

      <div class="section-label">Optionen</div>
      <div class="stack">
        <div class="segment">
          <button class="${prefs.shuffle ? 'on' : ''}" data-action="pref" data-key="shuffle" data-val="1">Gemischt</button>
          <button class="${!prefs.shuffle ? 'on' : ''}" data-action="pref" data-key="shuffle" data-val="0">Reihenfolge</button>
        </div>
        <div class="segment">
          <button class="${prefs.extended ? 'on' : ''}" data-action="pref" data-key="extended" data-val="1">Mit Vertiefungskarten</button>
          <button class="${!prefs.extended ? 'on' : ''}" data-action="pref" data-key="extended" data-val="0">Nur Definitionen</button>
        </div>
        <div class="segment">
          <button class="${prefs.smart ? 'on' : ''}" data-action="pref" data-key="smart" data-val="1">Schwache bevorzugen</button>
          <button class="${!prefs.smart ? 'on' : ''}" data-action="pref" data-key="smart" data-val="0">Alle Karten</button>
        </div>
        ${hasImages ? `<div class="segment">
          <button class="${prefs.images ? 'on' : ''}" data-action="pref" data-key="images" data-val="1">Mit Schaltbildern</button>
          <button class="${!prefs.images ? 'on' : ''}" data-action="pref" data-key="images" data-val="0">Ohne Schaltbilder</button>
        </div>` : ''}
      </div>

      ${total ? statsBlock(f) : ''}

      <div style="margin-top:22px"><button class="btn primary block" data-action="study" ${total ? '' : 'disabled'}>${hasChapters ? 'Alle Kapitel zusammen lernen' : 'Lernen'}</button></div>
      ${(n => n ? `<div style="margin-top:10px"><button class="btn block" data-action="study-weak">${weakLabel(n)}</button></div>` : '')(total ? weakItems(f).length : 0)}

      ${subs.length ? `<div class="section-label">Ordner</div>
      <div class="list">${subs.map(chapterRow).join('')}</div>` : ''}
      ${hasChapters ? chapterGroups(listChapters).map(g => `<div class="section-label">${esc(g.name)}</div>
      <div class="list">${g.chapters.map(chapterRow).join('')}</div>`).join('') : `
      <div class="section-label">Karten</div>
      <div class="list">${cs.length ? cs.map((c, i) => cardRow(f, c, `data-action="view-card" data-idx="${i}"`)).join('') : '<div class="empty">Dieser Ordner ist noch leer.</div>'}</div>`}

      ${f.isChapter || hasChapters ? '' : `<div style="margin-top:14px">${state.newCard ? newCardForm() : '<button class="btn block" data-action="new-card">+ Karte hinzufügen</button>'}</div>`}

      ${!f.builtin ? '<div style="margin-top:30px;text-align:center"><button class="btn ghost danger" data-action="del-folder">Ordner löschen</button></div>' : ''}
      </div>
    </div>`;
  }

  // Zeile in der Kartenliste (auch für Suchtreffer)
  function cardRow(f, c, attrs, where, snip) {
    return `<div class="row card-preview" ${attrs} role="button" tabindex="0">
          <span class="dot" style="background:${dotFor(stats[statKey(sid(f), c.term, c.img ? 'Schaltbild' : null)])}"></span>
          <span class="grow">${where ? `<div class="where">${esc(where)}</div>` : c.topic ? `<div class="where">${esc(c.topic)}</div>` : ''}<div class="title">${fmt(c.term)}${c.img ? '<span class="tag">Schaltbild</span>' : ''}${c.more ? `<span class="tag">+ ${esc(c.moreLabel || 'Methode')}</span>` : ''}${c.calc ? '<span class="tag">+ Berechnung</span>' : ''}${c.own ? '<span class="tag">eigene</span>' : ''}${c.edited ? '<span class="tag">bearbeitet</span>' : ''}</div>
          ${c.use ? `<div class="use">→ ${fmt(c.use)}</div>` : ''}
          ${snip ? `<div class="sub snip">${snip}</div>` : `<div class="sub">${fmt(String(c.def || c.calc || '').replace(/\n+- /g, ' · ').replace(/\n+/g, ' ').replace(/^- /, ''))}</div>`}</span>
          ${c.own && where === undefined ? `<button class="del" data-action="del-card" data-i="${c.ownIndex}" aria-label="Karte löschen">×</button>` : `<span class="chev">${icon.chev}</span>`}
        </div>`;
  }

  // ---------- Suche ----------
  // Groß-/Kleinschreibung, Akzente, ß/ss und LaTeX-Befehle spielen keine Rolle
  const GREEK = /\\(?:var)?(alpha|beta|gamma|delta|epsilon|zeta|eta|theta|iota|kappa|lambda|mu|nu|xi|pi|rho|sigma|tau|phi|chi|psi|omega)\b/gi;
  function plain(s) {
    return String(s == null ? '' : s)
      .replace(GREEK, ' $1 ').replace(/\\[a-zA-Z]+/g, ' ')
      .replace(/[$`*{}^_\\]/g, ' ');
  }
  function norm(s) {
    return plain(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ß/g, 'ss')
      .replace(/[^a-z0-9äöü]+/g, ' ').trim();
  }
  const compact = s => s.replace(/ /g, '');

  // Alle Karten des Ordners mit dem Ort, an dem sie sich öffnen lassen (bei Ordnern mit Kapiteln das Kapitel)
  function searchIndex(f) {
    const cs = cardsOf(f), where = {};
    if (f.chapters && f.chapters.length) {
      for (const ch of f.chapters) cardsOf(ch).forEach((c, i) => { where[c.editKey] = { fid: ch.id, idx: i, name: ch.name }; });
    }
    return cs.map((c, i) => {
      const w = (!c.own && where[c.editKey]) || { fid: f.id, idx: i, name: f.isChapter ? '' : (c.own && f.chapters.length ? 'eigene Karte' : '') };
      const term = norm(c.term);
      return {
        c, w, term, termC: compact(term), use: compact(norm(c.use)), topic: compact(norm(c.topic)),
        body: compact(norm([c.def, c.calc, c.more, c.ex].filter(Boolean).join(' '))),
      };
    });
  }
  function matchScore(e, q) {
    const qc = compact(q), words = q.split(' ');
    const has = h => h.includes(qc) || words.every(w => h.includes(w));
    if (e.termC === qc) return 0;
    if (e.termC.startsWith(qc)) return 1;
    if (e.term.split(' ').some(w => w.startsWith(words[0])) && has(e.termC)) return 2;
    if (has(e.termC)) return 3;
    if (has(e.use) || has(e.topic)) return 4;
    if (has(e.body)) return 5;
    return -1;
  }
  function findCards(index, q) {
    return index.map(e => ({ e, s: matchScore(e, q) })).filter(r => r.s >= 0)
      .sort((a, b) => a.s - b.s || a.e.termC.length - b.e.termC.length);
  }

  function looseHits(index, q) {
    const words = q.split(' ').filter(w => w.length >= 3);
    if (words.length < 2) return [];
    return index.map(e => {
      const tw = e.term.split(' ').filter(t => t.length >= 4);
      let n = 0;
      for (const w of words) {
        if (e.termC.includes(w) || tw.some(t => w.startsWith(t))) n += 2;
        else if (e.use.includes(w) || e.body.includes(w)) n += 1;
      }
      return { e, s: 10 - n, n };
    }).filter(r => r.n >= 2).sort((a, b) => b.n - a.n || a.e.termC.length - b.e.termC.length);
  }

  // Tippfehler-Abstand (Damerau-Levenshtein, Vertauschung zweier Nachbarn zählt 1).
  // pre: kleinster Abstand zu einem Anfangsstück von b (für halb getippte Wörter), full: zum ganzen b
  function editDist(a, b) {
    const m = a.length, n = b.length;
    let p2 = null, p1 = Array.from({ length: n + 1 }, (_, j) => j);
    for (let i = 1; i <= m; i++) {
      const cur = [i];
      for (let j = 1; j <= n; j++) {
        const cost = a[i - 1] === b[j - 1] ? 0 : 1;
        let v = Math.min(p1[j] + 1, cur[j - 1] + 1, p1[j - 1] + cost);
        if (p2 && i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) v = Math.min(v, p2[j - 2] + 1);
        cur.push(v);
      }
      p2 = p1; p1 = cur;
    }
    return { pre: Math.min(...p1.slice(Math.max(0, m - 3))), full: p1[n] };
  }
  // Wahrscheinlichste gemeinte Suche: Begriff, Wort oder Wortgruppe aus einem Kartentitel
  function suggest(index, q) {
    const qc = compact(q);
    if (qc.length < 4) return null;
    const max = qc.length <= 5 ? 1 : qc.length <= 9 ? 2 : 3;
    const nWords = q.split(' ').length;
    let best = null;
    const seen = new Set();
    const consider = (label) => {
      const key = compact(norm(label));
      if (key.length < 3 || seen.has(key)) return;
      seen.add(key);
      const d = editDist(qc, key);
      if (d.pre > max) return;
      const cand = { label, d: d.pre, full: d.full, diff: Math.abs(key.length - qc.length) };
      if (!best || cand.d < best.d || (cand.d === best.d && (cand.full < best.full || (cand.full === best.full && cand.diff < best.diff)))) best = cand;
    };
    for (const e of index) {
      // Wörter mit Position, damit der Vorschlag die Schreibweise des Titels behält (z. B. „Zweier-Komplement“)
      const t = plain(e.c.term).replace(/\s+/g, ' ').trim();
      const words = [...t.matchAll(/[^\s\-–\/(),.:;]+/g)].filter(m => norm(m[0]));
      for (let a = 0; a < words.length; a++) {
        for (let len = Math.max(1, nWords - 1); len <= Math.min(words.length - a, nWords + 1); len++) {
          const last = words[a + len - 1];
          consider(t.slice(words[a].index, last.index + last[0].length));
        }
      }
    }
    // Kein Titel ähnlich → einzelne Wörter aus dem Karteninhalt (z. B. „Wortleitng“ → „Wortleitung“)
    if (!best && nWords === 1) {
      for (const e of index) {
        const txt = plain([e.c.def, e.c.calc, e.c.more].filter(Boolean).join(' '));
        for (const m of txt.matchAll(/[A-Za-zÄÖÜäöüß][A-Za-zÄÖÜäöüß0-9-]{3,}/g)) consider(m[0].replace(/-+$/, ''));
      }
    }
    return best && best.d > 0 ? best.label : null;
  }

  // Ausschnitt aus dem Karteninhalt rund um das erste gefundene Suchwort, Fundstelle markiert
  function snippet(c, q) {
    const words = q.split(' ').filter(w => w.length >= 2);
    if (!words.length) return '';
    const qc = compact(q);
    for (const src of [c.def, c.calc, c.more, c.ex]) {
      if (!src) continue;
      const toks = plain(String(src).replace(/[_^]\{([^{}]*)\}/g, '$1').replace(/[_^]/g, '')).replace(/\n+- /g, ' · ').replace(/\s+/g, ' ').replace(/^- /, '').trim().split(' ');
      const nt = toks.map(t => compact(norm(t)));
      let at = nt.findIndex(t => t && (t.includes(qc) || words.some(w => t.includes(w))));
      if (at < 0) continue;
      const a = Math.max(0, at - 5), b = Math.min(toks.length, at + 9);
      const out = toks.slice(a, b).map((t, k) => {
        const n = nt[a + k];
        return n && (n.includes(qc) || words.some(w => n.includes(w))) ? `<mark>${esc(t)}</mark>` : esc(t);
      }).join(' ');
      return (a > 0 ? '… ' : '') + out + (b < toks.length ? ' …' : '');
    }
    return '';
  }

  function searchResults(f) {
    const q = norm(state.search);
    if (!q) return '';
    const index = searchIndex(f);
    let hits = findCards(index, q), hint = '', sq = q;
    // Kein Titel passt → vermutlich vertippt: Vorschlag anbieten und dessen Treffer zuerst zeigen
    if (!hits.length) {
      const sug = suggest(index, q);
      if (sug) {
        // Karten, die das Suchwort im Inhalt enthalten, bleiben vorne; Treffer des Vorschlags danach
        const sHits = findCards(index, norm(sug));
        const known = new Set(hits.map(h => h.e));
        hits = hits.concat(sHits.filter(h => !known.has(h.e)));
        sq = norm(sug);
        hint = `<button class="suggest" data-action="search-suggest" data-q="${esc(sug)}">Meintest du <strong>„${esc(sug)}“</strong>?</button>`;
      }
    }
    // Immer noch nichts → Karten, die wenigstens einige der Suchwörter enthalten
    if (!hits.length) hits = looseHits(index, q);
    const shown = hits.slice(0, 60);
    return `${hint}<div class="section-label">${hits.length ? hits.length + (hits.length === 1 ? ' Treffer' : ' Treffer') : 'Suche'}</div>
      <div class="list">${shown.length ? shown.map(({ e, s }) => cardRow(folderById(e.w.fid) || f, e.c,
        `data-action="search-open" data-fid="${esc(e.w.fid)}" data-idx="${e.w.idx}"`, e.w.name,
        s >= 5 && !(e.use.includes(compact(sq))) ? snippet(e.c, sq) || snippet(e.c, q) : '')).join('')
        : '<div class="empty">Keine Karte gefunden.</div>'}</div>`;
  }
  function updateSearch() {
    const f = folderById(state.folderId); if (!f) return;
    const box = app.querySelector('#search-results'), body = app.querySelector('#folder-body');
    if (box) box.innerHTML = searchResults(f);
    if (body) body.hidden = !!state.search.trim();
  }

  const dotFor = st => st ? GRADES[st.s].dot : 'transparent';

  function statsBlock(f) {
    const r = summary(f);
    const n = r.wrong + r.unsure + r.known + r.neu;
    const seg = (k, color) => r[k] ? `<i style="flex:${r[k]};background:${color}"></i>` : '';
    const item = (k, label, color) => `<span><span class="dot" style="background:${color}"></span>${r[k]} ${label}</span>`;
    return `<div class="section-label">Lernstand</div>
      <div class="list" style="padding:14px 16px">
        <div class="statbar">${seg('known', 'var(--g-known)')}${seg('unsure', 'var(--g-unsure)')}${seg('wrong', 'var(--g-wrong)')}${seg('neu', 'transparent')}</div>
        <div class="statlegend">
          ${item('known', 'gewusst', 'var(--g-known)')}${item('unsure', 'unsicher', 'var(--g-unsure)')}
          ${item('wrong', 'nicht gewusst', 'var(--g-wrong)')}${item('neu', 'neu', 'transparent')}
        </div>
        ${r.neu < n ? '<button class="linkbtn" data-action="reset-stats">Lernstand zurücksetzen</button>' : ''}
      </div>`;
  }

  function newCardForm() {
    return `<form class="form" data-form="card">
      <label>Begriff<input name="term" autofocus required></label>
      <label>Definition / kurze Erklärung<textarea name="def" rows="3" required></textarea></label>
      <label>Vertiefung (optional – erzeugt eine zweite Karte)<textarea name="more" rows="4"></textarea></label>
      <label>Bezeichnung der Vertiefung<input name="moreLabel" placeholder="Methode"></label>
      <div class="actions"><button type="button" class="btn ghost" data-action="cancel-card">Abbrechen</button><button class="btn primary">Speichern</button></div>
    </form>`;
  }

  // ---------- Lernen ----------
  // Karten, die zuletzt mit „Unsicher“ oder „Nicht gewusst“ bewertet wurden
  const weakItems = f => studyItems(f).filter(it => stats[it.key] && stats[it.key].s !== 'known');
  const weakLabel = n => `Nur Unsichere und Nicht gewusste (${n})`;

  function buildQueue(f, weak) {
    if (weak) {
      // nur schwache Karten, alle; Nicht gewusst vor Unsicher
      const items = weakItems(f);
      if (prefs.shuffle) for (let i = items.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [items[i], items[j]] = [items[j], items[i]]; }
      return items.sort((a, b) => rank(stats[a.key]) - rank(stats[b.key]) || (prefs.shuffle ? 0 : a.pos - b.pos));
    }
    let items = studyItems(f);

    if (prefs.smart) {
      // Gewusste Karten werden seltener gezogen, Unsichere/Nicht gewusste immer bzw. fast immer
      const picked = items.filter(it => Math.random() < weight(stats[it.key]));
      const min = Math.min(items.length, 5);
      if (picked.length < min) {
        const rest = items.filter(it => !picked.includes(it))
          .sort((a, b) => (stats[a.key] ? stats[a.key].lvl : 0) - (stats[b.key] ? stats[b.key].lvl : 0) || (stats[a.key] ? stats[a.key].t : 0) - (stats[b.key] ? stats[b.key].t : 0));
        picked.push(...rest.slice(0, min - picked.length));
      }
      items = picked;
    }
    if (prefs.shuffle) {
      for (let i = items.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [items[i], items[j]] = [items[j], items[i]]; }
    }
    // Schwache Karten zuerst (innerhalb der Gruppen bleibt gemischt bzw. Reihenfolge)
    if (prefs.smart) items.sort((a, b) => rank(stats[a.key]) - rank(stats[b.key]) || (prefs.shuffle ? 0 : a.pos - b.pos));
    return items;
  }

  function startStudy(weak) {
    const f = folderById(state.folderId);
    const queue = buildQueue(f, weak);
    if (!queue.length) return;
    state.study = { folder: f, weak: !!weak, queue, total: queue.length, flipped: false, again: 0, first: {}, count: { known: 0, unsure: 0, wrong: 0 } };
    state.view = 'study';
    render();
  }

  const answerButtons = () =>
    `<button class="btn grade" data-action="grade" data-g="wrong"><span class="dot" style="background:${GRADES.wrong.dot}"></span>Nicht gewusst</button>
     <button class="btn grade" data-action="grade" data-g="unsure"><span class="dot" style="background:${GRADES.unsure.dot}"></span>Unsicher</button>
     <button class="btn grade" data-action="grade" data-g="known"><span class="dot" style="background:${GRADES.known.dot}"></span>Gewusst</button>`;
  const flipButton = () => '<button class="btn ghost" data-action="flip">Umdrehen</button>';

  function face(side, item, color, reverse = prefs.reverse) {
    // side: 'front' | 'back'; Inhalt hängt von der Richtung ab
    const showTerm = (side === 'front') !== reverse;
    let inner;
    // kurzes Codebeispiel: immer auf der Rückseite (im umgekehrten Modus also beim Begriff)
    const ex = side === 'back' && item.ex ? `<pre class="ex"><code>${esc(item.ex)}</code></pre>` : '';
    if (showTerm) {
      // „ask“: was auf der Rückseite gefragt ist (z. B. Datentyp) – nur, wenn es nicht schon im Begriff steht
      const ask = !item.label && item.ask && !norm(item.term).includes(norm(item.ask)) ? `<span class="ask">(→ ${esc(item.ask)})</span>` : '';
      // „topic“: kleine graue Überschrift (Themengruppe, z. B. „Vereinfachung“)
      const topic = !item.label && item.topic ? `<span class="topic">${esc(item.topic)}</span>` : '';
      inner = `<div class="term">${topic}${fmt(item.term)}${item.label ? `<span style="font-weight:400;opacity:.55">: ${esc(item.label)}</span>` : ''}${ask}</div>`;
      if (ex) inner = `<div class="text">${inner}${ex}</div>`;
    } else if (item.img) {
      inner = `<div class="figure"><img src="${esc(item.img)}" alt="${esc(item.term)}">${item.text ? `<div class="cap">${rich(item.text)}</div>` : ''}</div>`;
    } else {
      inner = `<div class="text ${lengthClass(item.text)}">${rich(item.text)}${ex}</div>`;
    }
    // Sätze heißen „Satz“ / „Aussage“ statt „Begriff“ / „Definition“
    const [front, back] = item.kind === 'satz' ? ['Satz', 'Aussage'] : ['Begriff', 'Definition'];
    const corner = showTerm ? (item.label ? front + ' · ' + esc(item.label) : front) : (item.label ? esc(item.label) : back);
    return `<div class="face ${side}" style="background:var(--c-${color})">
      <span class="corner">${corner}</span>
      <div class="content">${inner}</div>
      ${side === 'front' ? '<span class="hint">Tippen zum Umdrehen</span>' : ''}
    </div>`;
  }

  function viewStudy() {
    const s = state.study;
    const done = s.total - s.queue.length;
    const bar = `<div class="study-bar">
      <button class="icon-btn" data-action="exit-study" aria-label="Beenden">${icon.close}</button>
      <div class="info">${esc(s.folder.name)} · ${prefs.reverse ? 'Erklärung → Begriff' : 'Begriff → Erklärung'}</div>
      <div class="progress"><i style="width:${s.total ? (done / s.total * 100) : 0}%"></i></div>
      <div class="muted" style="font-size:13px;min-width:52px;text-align:right">${done} / ${s.total}</div>
      ${themeBtn()}
    </div>`;

    if (!s.queue.length) {
      return `<div class="study">${bar}<div class="stage"><div class="done">
        <h2>Geschafft.</h2>
        <div class="muted">${s.total} Karten · ${s.count.known} gewusst · ${s.count.unsure} unsicher · ${s.count.wrong} nicht gewusst</div>
        <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center"><button class="btn" data-action="exit-study">Zum Ordner</button><button class="btn primary" data-action="${s.weak ? 'study-weak' : 'study'}" ${s.weak && !weakItems(s.folder).length ? 'disabled' : ''}>Nochmal lernen</button></div>
        ${!s.weak && weakItems(s.folder).length ? `<button class="btn" data-action="study-weak">${weakLabel(weakItems(s.folder).length)}</button>` : ''}
        ${s.weak && !weakItems(s.folder).length ? '<div class="muted">Keine unsicheren oder nicht gewussten Karten mehr.</div>' : ''}
      </div></div><div class="study-controls"></div></div>`;
    }

    const item = s.queue[0];
    const color = s.folder.color;
    return `<div class="study">${bar}
      <div class="stage">
        <div class="card ${s.flipped ? 'flipped' : ''}" data-action="flip" role="button" aria-label="Karte umdrehen">
          <div class="inner">${face('front', item, color)}${face('back', item, color)}</div>
        </div>
      </div>
      <div class="study-controls">${s.flipped ? answerButtons() : flipButton()}</div>
    </div>`;
  }

  // ---------- Einzelne Karte ansehen und bearbeiten ----------
  function currentCard() {
    const f = folderById(state.folderId);
    if (!f) return {};
    const cs = cardsOf(f);
    return { f, cs, c: cs[state.cardIdx] };
  }
  const sideName = it => it.label || 'Definition';

  function viewCard() {
    const { f, cs, c } = currentCard();
    if (!c) { state.view = f ? 'folder' : 'home'; state.editing = false; return f ? viewFolder() : viewHome(); }
    if (state.editing) return viewEdit(f, c);
    const items = itemsOf(c, true);
    if (!items.length) items.push({ term: c.term, text: '', label: null });
    const k = Math.min(state.cardSide, items.length - 1), item = items[k];
    const i = state.cardIdx;
    const sides = items.length > 1
      ? `<div class="segment">${items.map((it, j) => `<button class="${j === k ? 'on' : ''}" data-action="card-side" data-k="${j}">${esc(sideName(it))}</button>`).join('')}</div>`
      : '<button class="btn ghost" data-action="pv-flip">Umdrehen</button>';
    return `<div class="study">
      <div class="study-bar">
        <button class="icon-btn" data-action="card-back" aria-label="Zurück">${icon.back}</button>
        <div class="info">${esc(f.name)} · Karte ${i + 1} von ${cs.length}${c.edited ? ' · bearbeitet' : ''}</div>
        <button class="icon-btn" data-action="edit-card" aria-label="Karte bearbeiten">${icon.pencil}</button>
      </div>
      <div class="stage">
        <div class="card ${state.cardFlipped ? 'flipped' : ''}" data-action="pv-flip" role="button" aria-label="Karte umdrehen">
          <div class="inner">${face('front', item, f.color, false)}${face('back', item, f.color, false)}</div>
        </div>
      </div>
      <div class="study-controls card-controls">
        <button class="icon-btn" data-action="card-nav" data-d="-1" aria-label="Vorherige Karte" ${i === 0 ? 'disabled' : ''}>${icon.back}</button>
        <div class="sides">${sides}</div>
        <button class="icon-btn" data-action="card-nav" data-d="1" aria-label="Nächste Karte" ${i >= cs.length - 1 ? 'disabled' : ''}>${icon.next}</button>
      </div>
    </div>`;
  }

  function viewEdit(f, c) {
    const rows = v => Math.min(14, Math.max(3, String(v || '').split('\n').length + 1));
    const area = (name, label, v) => `<label>${label}<textarea name="${name}" rows="${rows(v)}">${esc(v || '')}</textarea></label>`;
    const fields = c.img
      ? `<label>Begriff<input name="term" value="${esc(c.term)}" required></label>
         ${area('def', 'Bildunterschrift', c.def)}`
      : `<label>Begriff (Vorderseite)<input name="term" value="${esc(c.term)}" required></label>
         <label>Wofür? (steht in der Kartenliste unter dem Begriff, optional)<input name="use" value="${esc(c.use || '')}" placeholder="z. B. Divergenz zeigen"></label>
         ${area('def', 'Definition / Erklärung (Rückseite)', c.def)}
         ${area('more', 'Vertiefung (optional – eigene Karte)', c.more)}
         <label>Bezeichnung der Vertiefung<input name="moreLabel" value="${esc(c.moreLabel || '')}" placeholder="Methode"></label>
         ${area('calc', 'Berechnung / Rechenweg (optional – eigene Karte)', c.calc)}
         ${area('ex', 'Codebeispiel (optional)', c.ex)}`;
    return `<div class="menu">
      <div class="topbar">
        <div class="left"><button class="icon-btn" data-action="cancel-edit" aria-label="Zurück">${icon.back}</button>
        <h1>Karte bearbeiten</h1></div>
      </div>
      <form class="form" data-form="edit">
        ${fields}
        <p class="muted form-hint">Formeln mit $…$, Listen mit „- “, „1. “ oder „(I) “ am Zeilenanfang, abgesetzte Formel mit $$…$$, **fett**.${c.own ? '' : ' Änderungen an Karten aus Skripten werden nur auf diesem Gerät gespeichert.'}</p>
        <div class="actions"><button type="button" class="btn ghost" data-action="cancel-edit">Abbrechen</button><button class="btn primary">Speichern</button></div>
      </form>
      ${c.edited ? '<div style="margin-top:14px;text-align:center"><button class="btn ghost" data-action="restore-card">Original wiederherstellen</button></div>' : ''}
      ${c.own ? '<div style="margin-top:14px;text-align:center"><button class="btn ghost danger" data-action="del-own-card">Karte löschen</button></div>' : ''}
    </div>`;
  }

  function saveEdit(data) {
    const { f, c } = currentCard(); if (!c) return;
    const upd = {};
    for (const k of EDIT_FIELDS) if (k in data) upd[k] = String(data[k]).replace(/\r\n/g, '\n').trim();
    if (!upd.term || (!c.img && !upd.def)) { alert(c.img ? 'Bitte einen Begriff eingeben.' : 'Begriff und Definition dürfen nicht leer sein.'); return; }
    if (c.own) {
      const list = ownCards[f.id] || [], card = Object.assign({}, list[c.ownIndex]);
      for (const k in upd) { if (upd[k]) card[k] = upd[k]; else delete card[k]; }
      list[c.ownIndex] = card; ownCards[f.id] = list;
    } else {
      // nur speichern, was sich vom Original unterscheidet; ohne Unterschied wird die Änderung entfernt
      const same = Object.keys(upd).every(k => upd[k] === String(c.orig[k] || '').trim());
      if (same) delete edits[c.editKey]; else edits[c.editKey] = upd;
    }
    moveStats(sid(f), c, upd);
    state.editing = false; save(); render();
  }

  function cardNav(d) {
    const { cs } = currentCard(); if (!cs) return;
    const i = state.cardIdx + d;
    if (i < 0 || i >= cs.length) return;
    state.cardIdx = i; state.cardSide = 0; state.cardFlipped = false; render();
  }
  function pvFlip() {
    state.cardFlipped = !state.cardFlipped;
    const card = app.querySelector('.card');
    if (card) card.classList.toggle('flipped', state.cardFlipped);
  }
  function backToFolder() {
    // aus der Suche geöffnet → zurück zum Ordner mit der Suche
    if (state.searchReturn) { state.folderId = state.searchReturn; state.searchReturn = null; }
    state.view = 'folder'; state.editing = false; render();
    scrollTo(0, state.listScroll || 0);
  }

  function flip() {
    const s = state.study; if (!s || !s.queue.length) return;
    s.flipped = !s.flipped;
    const card = app.querySelector('.card');
    if (card) card.classList.toggle('flipped', s.flipped);
    const ctr = app.querySelector('.study-controls');
    if (ctr) ctr.innerHTML = s.flipped ? answerButtons() : flipButton();
  }

  function answer(g) {
    const s = state.study; if (!s || !s.queue.length || !s.flipped) return;
    const item = s.queue.shift();
    // Für den Lernstand zählt die erste Antwort im Durchgang
    if (!s.first[item.key]) { s.first[item.key] = g; s.count[g]++; grade(item.key, g); }
    if (g !== 'known') {
      // Nicht gewusst kommt bald wieder, Unsicher etwas später
      s.again++;
      const pos = g === 'wrong' ? 2 + Math.floor(Math.random() * 3) : 5 + Math.floor(Math.random() * 4);
      s.queue.splice(Math.min(s.queue.length, pos), 0, item);
    }
    s.flipped = false;
    render(); // neue Karte startet ohne Animation auf der Vorderseite
  }

  // ---------- Ereignisse ----------
  document.addEventListener('click', e => {
    const el = e.target.closest('[data-action]');
    if (!el) return;
    const a = el.dataset.action;
    switch (a) {
      case 'theme': toggleTheme(); break;
      case 'open-summary': state.summaryId = el.dataset.id; state.view = 'summary'; render(); scrollTo(0, 0); break;
      case 'open-sumfolder': state.sumFolderId = el.dataset.id; state.view = 'sumfolder'; render(); scrollTo(0, 0); break;
      case 'goto-page': gotoPage(+el.dataset.page); break;
      case 'download-pdf':
        if (navigator.standalone && navigator.canShare) { e.preventDefault(); sharePdf(el.href, el.download); }
        break;
      case 'to-top': scrollTo({ top: 0, behavior: 'smooth' }); break;
      case 'install': install(); break;
      case 'install-close': state.installHelp = false; render(); break;
      case 'open': state.folderId = el.dataset.id; state.view = 'folder'; state.newCard = false; state.search = ''; state.searchReturn = null; render(); scrollTo(0, 0); break;
      case 'home': state.view = 'home'; render(); break;
      case 'up': {
        if (state.view === 'summary') { summaryUp(); break; }
        if (state.view === 'sumfolder') { state.view = 'home'; render(); scrollTo(0, 0); break; }
        const f = folderById(state.folderId);
        state.search = ''; state.searchReturn = null;
        if (f && f.parentId) { state.folderId = f.parentId; state.view = 'folder'; }
        else state.view = 'home';
        render(); scrollTo(0, 0);
        break;
      }
      case 'new-folder': state.newFolder = true; state.newFolderColor = null; render(); break;
      case 'cancel-folder': state.newFolder = false; render(); break;
      case 'pick-color':
        state.newFolderColor = el.dataset.color;
        app.querySelectorAll('.swatch').forEach(s => s.classList.toggle('on', s === el));
        break;
      case 'new-card': state.newCard = true; render(); break;
      case 'cancel-card': state.newCard = false; render(); break;
      case 'pref': prefs[el.dataset.key] = el.dataset.val === '1'; save(); render(); break;
      case 'study': startStudy(); break;
      case 'study-weak': startStudy(true); break;
      case 'exit-study': state.view = state.folderId ? 'folder' : 'home'; state.study = null; render(); break;
      case 'flip': flip(); break;
      case 'grade': answer(el.dataset.g); break;
      case 'search-suggest': {
        state.search = el.dataset.q;
        const inp = app.querySelector('[data-search]'); if (inp) inp.value = state.search;
        updateSearch();
        break;
      }
      case 'search-open':
        state.searchReturn = state.folderId; state.listScroll = scrollY;
        state.folderId = el.dataset.fid;
        state.cardIdx = +el.dataset.idx; state.cardSide = 0; state.cardFlipped = false; state.editing = false;
        state.view = 'card'; render(); scrollTo(0, 0);
        break;
      case 'view-card':
        state.searchReturn = null;
        state.listScroll = scrollY;
        state.cardIdx = +el.dataset.idx; state.cardSide = 0; state.cardFlipped = false; state.editing = false;
        state.view = 'card'; render(); scrollTo(0, 0);
        break;
      case 'card-back': backToFolder(); break;
      case 'card-nav': cardNav(+el.dataset.d); break;
      case 'card-side': state.cardSide = +el.dataset.k; state.cardFlipped = false; render(); break;
      case 'pv-flip': pvFlip(); break;
      case 'edit-card': state.editing = true; render(); scrollTo(0, 0); break;
      case 'cancel-edit': state.editing = false; render(); break;
      case 'restore-card': {
        const { f, c } = currentCard();
        if (c && !c.own && confirm('Eigene Änderungen an dieser Karte verwerfen?')) {
          delete edits[c.editKey];
          moveStats(sid(f), c, c.orig);
          state.editing = false; save(); render();
        }
        break;
      }
      case 'del-own-card': {
        const { f, c } = currentCard();
        if (c && c.own && confirm('Diese Karte löschen?')) {
          ownCards[f.id].splice(c.ownIndex, 1); save();
          backToFolder();
        }
        break;
      }
      case 'reset-stats': {
        const f = folderById(state.folderId);
        if (f && confirm(`Lernstand für „${f.name}“ zurücksetzen?`)) {
          for (const it of studyItems(f, true)) delete stats[it.key];
          save(); render();
        }
        break;
      }
      case 'del-card': {
        const list = ownCards[state.folderId] || [];
        if (confirm('Diese Karte löschen?')) { list.splice(+el.dataset.i, 1); ownCards[state.folderId] = list; save(); render(); }
        break;
      }
      case 'del-folder': {
        const f = folderById(state.folderId);
        if (f && confirm(`Ordner „${f.name}“ mit allen Karten löschen?`)) {
          userFolders = userFolders.filter(x => x.id !== f.id);
          delete ownCards[f.id]; save();
          state.view = 'home'; state.folderId = null; render();
        }
        break;
      }
    }
  });

  document.addEventListener('submit', e => {
    const form = e.target; e.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries());
    if (form.dataset.form === 'folder') {
      const name = (data.name || '').trim(); if (!name) return;
      const color = state.newFolderColor || COLORS[userFolders.length % COLORS.length];
      userFolders.push({ id: uid(), name, color });
      state.newFolder = false; save(); render();
    } else if (form.dataset.form === 'card') {
      const term = (data.term || '').trim(), def = (data.def || '').trim();
      if (!term || !def) return;
      const card = { term, def };
      if ((data.more || '').trim()) { card.more = data.more.trim(); if ((data.moreLabel || '').trim()) card.moreLabel = data.moreLabel.trim(); }
      (ownCards[state.folderId] = ownCards[state.folderId] || []).push(card);
      save(); render(); // Formular bleibt offen für die nächste Karte
    } else if (form.dataset.form === 'edit') {
      saveEdit(data);
    }
  });

  document.addEventListener('input', e => {
    if (!e.target.matches('[data-search]')) return;
    state.search = e.target.value; updateSearch();
  });

  document.addEventListener('keydown', e => {
    if (e.target.matches && e.target.matches('[data-search]')) {
      if (e.key === 'Escape' && state.search) { e.target.value = state.search = ''; updateSearch(); }
      else if (e.key === 'Enter') e.target.blur(); // Tastatur am Handy schließen
      return;
    }
    if (e.target.closest('input,textarea')) return;
    // Kartenzeilen sind keine echten Buttons → Enter/Leertaste selbst auslösen
    if ((e.key === 'Enter' || e.key === ' ') && e.target.matches && e.target.matches('.card-preview')) { e.preventDefault(); e.target.click(); return; }
    if (state.view === 'card' && !state.editing) {
      if (e.key === ' ' || e.key === 'Enter') { if (!e.target.closest('button')) { e.preventDefault(); pvFlip(); } }
      else if (e.key === 'ArrowLeft') cardNav(-1);
      else if (e.key === 'ArrowRight') cardNav(1);
      else if (e.key === 'Escape') backToFolder();
      return;
    }
    if (state.view === 'summary' && e.key === 'Escape') { summaryUp(); return; }
    if (state.view === 'sumfolder' && e.key === 'Escape') { state.view = 'home'; render(); scrollTo(0, 0); return; }
    if (state.view !== 'study') return;
    if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); flip(); }
    else if (e.key === '1' || e.key === 'ArrowLeft') answer('wrong');
    else if (e.key === '2' || e.key === 'ArrowDown') answer('unsure');
    else if (e.key === '3' || e.key === 'ArrowRight') answer('known');
    else if (e.key === 'Escape') { state.view = 'folder'; state.study = null; render(); }
  });

  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => { updateMetaColor(); render(); });

  render();
  updateMetaColor();
})();
