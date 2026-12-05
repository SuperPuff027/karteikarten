/* Hirn App – Karteikarten zur Anatomie des Gehirns.
 * Eingebaute Karten aus karten.js (window.KARTEN).
 * Eigene Karten und Fotos liegen in IndexedDB, Lernstand und Einstellungen im localStorage –
 * beides nur auf diesem Gerät.
 */
(function () {
  'use strict';

  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} },
  };

  // ---------- IndexedDB: eigene Karten + Fotos ----------
  const DB = {
    db: null,
    open() {
      return new Promise((res, rej) => {
        if (!window.indexedDB) return rej(new Error('kein IndexedDB'));
        const r = indexedDB.open('hirn-app', 1);
        r.onupgradeneeded = () => {
          r.result.createObjectStore('own', { keyPath: 'id' });     // {id, folder, front, back, created}
          r.result.createObjectStore('photos', { keyPath: 'id' });  // {id (Karten-ID), blob, side: 'front'|'back'}
        };
        r.onsuccess = () => { DB.db = r.result; res(); };
        r.onerror = () => rej(r.error);
      });
    },
    tx(name, mode, fn) {
      return new Promise((res, rej) => {
        if (!DB.db) return rej(new Error('Speicher nicht verfügbar'));
        const t = DB.db.transaction(name, mode);
        const out = fn(t.objectStore(name));
        t.oncomplete = () => res(out && out.result);
        t.onerror = () => rej(t.error);
      });
    },
    all(name) { return DB.tx(name, 'readonly', s => s.getAll()); },
    put(name, obj) { return DB.tx(name, 'readwrite', s => s.put(obj)); },
    del(name, id) { return DB.tx(name, 'readwrite', s => s.delete(id)); },
  };

  // ---------- Karten ----------
  const strip = name => name.replace(/^\d+\s/, '');
  const builtin = [];   // [{name, cards}]
  (window.KARTEN.cards || []).forEach(c => {
    if (c.chapter) { builtin.push({ name: strip(c.chapter), cards: [] }); return; }
    const ch = builtin[builtin.length - 1];
    ch.cards.push({ id: c.term, front: c.term, back: c.def });
    if (c.more) {
      const label = c.moreLabel || 'Vertiefung';
      ch.cards.push({ id: c.term + '|' + label, front: c.term + ': ' + label, back: c.more, extra: true });
    }
  });

  let own = [];         // eigene Karten
  let photos = {};      // Karten-ID -> {id, blob, side}
  const urls = {};      // Karten-ID -> Objekt-URL des Fotos
  let chapters = [], allCards = [];
  // Gelöschte eingebaute Ordner (nur ausgeblendet, lassen sich wiederherstellen)
  let hidden = store.get('hirn.hidden', []);
  let selected = null;      // Startseite: Set der ausgewählten Ordnernamen (null = kein Auswahlmodus)

  function rebuild() {
    chapters = builtin.filter(ch => !hidden.includes(ch.name)).map(ch => ({ name: ch.name, cards: ch.cards.slice() }));
    own.slice().sort((a, b) => a.created - b.created).forEach(o => {
      const folder = (o.folder || '').trim() || 'Eigene Karten';
      let ch = chapters.find(c => c.name === folder);
      if (!ch) { ch = { name: folder, cards: [] }; chapters.push(ch); }
      ch.cards.push({ id: o.id, front: o.front, back: o.back, own: true, folder });
    });
    allCards = chapters.flatMap(ch => ch.cards);
  }
  const findCard = id => allCards.find(c => c.id === id);

  function photoUrl(id) {
    const p = photos[id];
    if (!p) return null;
    if (!urls[id]) urls[id] = URL.createObjectURL(p.blob);
    return urls[id];
  }
  function dropUrl(id) { if (urls[id]) { URL.revokeObjectURL(urls[id]); delete urls[id]; } }

  // Foto verkleinern (max. 1600 px, JPEG) – spart Speicher, iPhone-Fotos haben sonst mehrere MB
  function shrink(file) {
    return new Promise((res, rej) => {
      const url = URL.createObjectURL(file);
      const img = new Image();
      img.onload = () => {
        const max = 1600, f = Math.min(1, max / Math.max(img.naturalWidth, img.naturalHeight));
        const cv = document.createElement('canvas');
        cv.width = Math.round(img.naturalWidth * f); cv.height = Math.round(img.naturalHeight * f);
        cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height);
        URL.revokeObjectURL(url);
        cv.toBlob(b => b ? res(b) : rej(new Error('Foto konnte nicht umgewandelt werden')), 'image/jpeg', 0.85);
      };
      img.onerror = () => { URL.revokeObjectURL(url); rej(new Error('Dieses Bildformat wird nicht unterstützt')); };
      img.src = url;
    });
  }

  // ---------- Lernstand ----------
  // { Karten-ID: 0 (nicht gewusst) | 1 (unsicher) | 2..5 (gewusst, steigend) }
  let level = store.get('hirn.level', {});
  let prefs = Object.assign({ reverse: false, extra: true }, store.get('hirn.prefs', {}));
  const save = () => { store.set('hirn.level', level); store.set('hirn.prefs', prefs); };
  const known = id => (level[id] || 0) >= 2;
  const progress = cards => cards.length ? cards.filter(c => known(c.id)).length / cards.length : 0;

  // ---------- Text-Formatierung ----------
  const esc = s => String(s).replace(/[&<>"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));
  const inline = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  function format(text) {
    return text.split(/\n\s*\n/).map(block => {
      let html = '', list = false;
      block.split('\n').forEach(l => {
        if (/^- /.test(l)) { if (!list) { html += '<ul>'; list = true; } html += '<li>' + inline(l.slice(2)) + '</li>'; }
        else { if (list) { html += '</ul>'; list = false; } if (l.trim()) html += '<p>' + inline(l) + '</p>'; }
      });
      return html + (list ? '</ul>' : '');
    }).join('');
  }
  const isShort = t => t && t.length <= 60 && !t.includes('\n');

  // ---------- Zustand ----------
  const app = document.getElementById('app');
  let session = null;   // { title, queue, idx, flipped, done: [0,0,0] }
  let editor = null;    // { id|null, front, back, folder, newFolder, newName, blob, side, removePhoto, from }
  let viewer = null;    // Objekt-URL des vergrößerten Fotos

  function shuffle(a) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

  function start(title, cards) {
    const pool = cards.filter(c => prefs.extra || !c.extra);
    if (!pool.length) return;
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
  const bar = p => '<div class="bar"><span style="width:' + Math.round(p * 100) + '%"></span></div>';

  async function deleteFolders(list) {
    if (!list.length) return;
    const mine = list.flatMap(ch => ch.cards.filter(c => c.own));
    const builtins = list.filter(ch => builtin.some(b => b.name === ch.name));
    let msg = list.length === 1 ? 'Ordner „' + list[0].name + '“ löschen?' : list.length + ' Ordner löschen?\n' + list.map(ch => '– ' + ch.name).join('\n');
    if (mine.length) msg += '\n\n' + mine.length + ' eigene Karte' + (mine.length > 1 ? 'n' : '') + ' darin ' + (mine.length > 1 ? 'werden' : 'wird') + ' mit Fotos endgültig gelöscht.';
    if (builtins.length) msg += '\n\nEingebaute Ordner lassen sich unter Einstellungen wiederherstellen.';
    if (!confirm(msg)) return;
    try {
      for (const c of mine) {
        await DB.del('own', c.id);
        await DB.del('photos', c.id);
      }
    } catch (err) { alert('Löschen fehlgeschlagen: ' + err.message); return; }
    const ids = new Set(mine.map(c => c.id));
    own = own.filter(o => !ids.has(o.id));
    ids.forEach(id => { delete photos[id]; dropUrl(id); delete level[id]; });
    save();
    builtins.forEach(ch => { if (!hidden.includes(ch.name)) hidden.push(ch.name); });
    store.set('hirn.hidden', hidden);
    rebuild();
    selected = null;
    renderHome();
  }

  // Gedrückt halten (ca. 0,5 s) – der Klick danach wird verschluckt
  let swallowClick = false;
  document.addEventListener('click', e => { if (swallowClick) { swallowClick = false; e.stopPropagation(); e.preventDefault(); } }, true);
  function onLongPress(el, fn) {
    let t = null, sx = 0, sy = 0;
    const cancel = () => { if (t) { clearTimeout(t); t = null; } };
    el.addEventListener('pointerdown', e => {
      swallowClick = false; sx = e.clientX; sy = e.clientY;
      t = setTimeout(() => { t = null; swallowClick = true; fn(); }, 500);
    });
    el.addEventListener('pointermove', e => { if (Math.hypot(e.clientX - sx, e.clientY - sy) > 10) cancel(); });
    el.addEventListener('pointerup', cancel);
    el.addEventListener('pointercancel', cancel);
    el.addEventListener('contextmenu', e => e.preventDefault());
  }

  function renderHome() {
    const row = (key, name, cards) => {
      const p = progress(cards);
      return '<button class="row" data-start="' + key + '">' +
        '<div class="row-main"><div class="row-title">' + esc(name) + '</div>' +
        '<div class="row-sub">' + cards.length + ' Karten · ' + Math.round(p * 100) + ' % gewusst</div>' + bar(p) + '</div>' +
        '<span class="chev">›</span></button>';
    };
    const ownRows = own.slice().sort((a, b) => b.created - a.created).map(o =>
      '<button class="row" data-edit="' + esc(o.id) + '">' +
        (photos[o.id] ? '<img class="thumb" src="' + photoUrl(o.id) + '" alt="">' : '<span class="thumb empty">Aa</span>') +
        '<div class="row-main"><div class="row-title one">' + esc(o.front || 'Foto-Karte') + '</div>' +
        '<div class="row-sub">' + esc((o.folder || '').trim() || 'Eigene Karten') + '</div></div><span class="chev">›</span></button>').join('');

    app.innerHTML =
      '<main class="page">' +
      '<header><h1>Hirn App</h1><p class="lead">Anatomie des Gehirns im Medianschnitt – Lage und Funktion.</p></header>' +
      '<button class="primary" id="new">＋ Neue Karte</button>' +
      '<section class="list gap">' + row('all', 'Alle Karten', allCards) + '</section>' +
      '<div class="h2row"><h2>Ordner</h2>' + (chapters.length ? '<button class="link" id="fsel">' + (selected ? 'Fertig' : 'Auswählen') + '</button>' : '') + '</div>' +
      '<section class="list folders' + (selected ? ' selecting' : '') + '">' + (chapters.length
        ? chapters.map((ch, i) => selected
          ? '<button class="row folder' + (selected.has(ch.name) ? ' sel' : '') + '" data-folder="' + i + '"><span class="tick"></span>' +
            '<div class="row-main"><div class="row-title">' + esc(ch.name) + '</div><div class="row-sub">' + ch.cards.length + ' Karten</div></div></button>'
          : row(i, ch.name, ch.cards).replace('class="row"', 'class="row folder" data-folder="' + i + '"')).join('')
        : '<div class="row static"><div class="row-sub">Keine Ordner – lege mit „＋ Neue Karte“ einen an.</div></div>') + '</section>' +
      (chapters.length && !selected ? '<p class="hint left">Ordner gedrückt halten, um ihn auszuwählen und zu löschen.</p>' : '') +
      (own.length ? '<h2>Meine Karten</h2><section class="list">' + ownRows + '</section>' : '') +
      '<h2>Einstellungen</h2>' +
      '<section class="list">' +
        '<label class="row toggle"><span>Rückwärts lernen<small>Erklärung → Begriff</small></span><input type="checkbox" id="rev"' + (prefs.reverse ? ' checked' : '') + '></label>' +
        '<label class="row toggle"><span>Vertiefungskarten<small>Hormone, Aufbau, Klinik …</small></span><input type="checkbox" id="extra"' + (prefs.extra ? ' checked' : '') + '></label>' +
        (hidden.length ? '<button class="row" id="restore"><span class="row-main">Gelöschte Ordner wiederherstellen<small class="block">' + esc(hidden.join(', ')) + '</small></span></button>' : '') +
        '<button class="row danger" id="reset">Lernstand zurücksetzen</button>' +
      '</section>' +
      '<p class="hint">Fotos zu einer Karte: beim Lernen oben rechts auf ✎ tippen.</p>' +
      installHint() +
      '</main>' +
      (selected
        ? '<div class="actionbar"><button class="link" id="selcancel">Abbrechen</button>' +
          '<span>' + selected.size + ' ausgewählt</span>' +
          '<button class="del" id="seldelete"' + (selected.size ? '' : ' disabled') + '>Löschen</button></div>'
        : '');

    app.querySelectorAll('[data-start]').forEach(b => b.onclick = () => {
      const k = b.dataset.start;
      selected = null;
      if (k === 'all') start('Alle Karten', allCards);
      else start(chapters[k].name, chapters[k].cards);
    });
    app.querySelectorAll('[data-edit]').forEach(b => b.onclick = () => openEditor(b.dataset.edit, 'home'));
    document.getElementById('new').onclick = () => { selected = null; openEditor(null, 'home'); };
    // Ordner auswählen: gedrückt halten startet die Auswahl, danach Antippen zum An-/Abwählen
    app.querySelectorAll('[data-folder]').forEach(b => {
      const name = chapters[+b.dataset.folder].name;
      onLongPress(b, () => {
        if (!selected) selected = new Set();
        selected.add(name);
        renderHome();
      });
      if (selected) b.onclick = () => { selected.has(name) ? selected.delete(name) : selected.add(name); renderHome(); };
    });
    const fs = document.getElementById('fsel');
    if (fs) fs.onclick = () => { selected = selected ? null : new Set(); renderHome(); };
    const sc = document.getElementById('selcancel');
    if (sc) sc.onclick = () => { selected = null; renderHome(); };
    const sd = document.getElementById('seldelete');
    if (sd) sd.onclick = () => deleteFolders(chapters.filter(ch => selected.has(ch.name)));
    const rs = document.getElementById('restore');
    if (rs) rs.onclick = () => {
      if (!confirm('Eingebaute Ordner wiederherstellen: ' + hidden.join(', ') + '?')) return;
      hidden = []; store.set('hirn.hidden', hidden); rebuild(); render();
    };
    document.getElementById('rev').onchange = e => { prefs.reverse = e.target.checked; save(); };
    document.getElementById('extra').onchange = e => { prefs.extra = e.target.checked; save(); };
    document.getElementById('reset').onclick = () => {
      if (confirm('Lernstand wirklich zurücksetzen? Eigene Karten und Fotos bleiben erhalten.')) { level = {}; save(); render(); }
    };
  }

  function installHint() {
    const standalone = navigator.standalone || matchMedia('(display-mode: standalone)').matches;
    if (standalone) return '';
    return '<p class="hint">Als App installieren: in Safari auf <strong>Teilen</strong> tippen → <strong>Zum Home-Bildschirm</strong>. Danach startet die Hirn App im Vollbild und funktioniert auch offline.</p>';
  }

  // Eine Kartenseite: Foto (falls auf dieser Seite) + Text
  function side(c, which, title) {
    const text = c[which] || '';
    const p = photos[c.id] && photos[c.id].side === which ? photoUrl(c.id) : null;
    const big = !p && !title && isShort(text);
    let html = '';
    if (title) html += '<div class="back-title">' + esc(title) + '</div>';
    if (p) html += '<img class="photo' + (text ? '' : ' only') + '" src="' + p + '" alt="Foto" data-zoom>';
    if (text) html += big ? esc(text) : format(text);
    return '<div class="face-inner ' + (big ? 'term' : 'text') + '">' + html + '</div>';
  }

  function renderStudy() {
    const s = session;
    if (s.idx >= s.queue.length) return renderDone();
    const c = s.queue[s.idx];
    const q = prefs.reverse ? 'back' : 'front', a = prefs.reverse ? 'front' : 'back';
    // Antwortseite: beim normalen Lernen den Begriff als Überschrift zeigen
    const title = !prefs.reverse && c.front && isShort(c.front) ? c.front : '';
    app.innerHTML =
      '<main class="study">' +
      '<div class="top"><button class="round" id="close" aria-label="Beenden">✕</button>' +
      '<div class="top-title">' + esc(s.title) + '</div><div class="count">' + (s.idx + 1) + ' / ' + s.queue.length + '</div>' +
      '<button class="round" id="edit" aria-label="Karte bearbeiten / Foto">✎</button></div>' +
      bar(s.idx / s.queue.length) +
      '<div class="stage"><div class="card' + (s.flipped ? ' flipped' : '') + '" id="card">' +
        '<div class="face front">' + side(c, q, '') + '<div class="tap">Tippen zum Umdrehen</div></div>' +
        '<div class="face back">' + side(c, a, title) + '</div>' +
      '</div></div>' +
      '<div class="grades' + (s.flipped ? '' : ' hidden') + '">' +
        '<button class="g g0" data-g="0">Nicht gewusst</button>' +
        '<button class="g g1" data-g="1">Unsicher</button>' +
        '<button class="g g2" data-g="2">Gewusst</button>' +
      '</div>' +
      '</main>';
    document.getElementById('card').onclick = e => {
      if (e.target.hasAttribute('data-zoom')) { viewer = e.target.src; render(); return; }
      s.flipped = !s.flipped; render();
    };
    document.getElementById('close').onclick = () => { session = null; render(); };
    document.getElementById('edit').onclick = () => openEditor(c.id, 'study');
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

  // ---------- Karte anlegen / bearbeiten ----------
  function openEditor(id, from) {
    const c = id ? findCard(id) : null;
    const p = id && photos[id];
    editor = {
      id, from, own: !c || !!c.own,
      front: c ? c.front : '', back: c ? c.back : '',
      folder: c ? (c.own ? c.folder : '') : (session && chapters.some(ch => ch.name === session.title) ? session.title : 'Eigene Karten'),
      newFolder: false, newName: '',
      blob: null, preview: p ? photoUrl(id) : null, side: p ? p.side : 'front', removePhoto: false,
    };
    render();
  }

  function renderEditor() {
    const e = editor, isNew = !e.id;
    const folders = chapters.map(ch => ch.name);
    if (!folders.includes('Eigene Karten')) folders.push('Eigene Karten');
    app.innerHTML =
      '<main class="page editor">' +
      '<div class="bar-top"><button class="link" id="cancel">Abbrechen</button><b>' + (isNew ? 'Neue Karte' : (e.own ? 'Karte bearbeiten' : 'Foto zur Karte')) + '</b>' +
      '<button class="link strong" id="save">Sichern</button></div>' +
      (e.own
        ? '<h2>Vorderseite</h2><textarea id="front" rows="2" placeholder="Begriff oder Frage, z. B. „Was ist markiert?“">' + esc(e.front) + '</textarea>' +
          '<h2>Rückseite</h2><textarea id="back" rows="6" placeholder="Antwort / Erklärung">' + esc(e.back) + '</textarea>' +
          '<p class="hint left">Zeile mit „- “ = Aufzählung, **fett** = fett.</p>' +
          '<h2>Ordner</h2><section class="list choose">' +
            folders.map((f, i) => '<button class="row pickrow' + (!e.newFolder && f === e.folder ? ' sel' : '') + '" data-folder="' + i + '">' +
              '<span>' + esc(f) + '</span><span class="check">✓</span></button>').join('') +
            '<button class="row pickrow new' + (e.newFolder ? ' sel' : '') + '" id="newfolder"><span>＋ Neuer Ordner</span><span class="check">✓</span></button>' +
            (e.newFolder ? '<div class="row"><input id="newname" value="' + esc(e.newName) + '" placeholder="Name des neuen Ordners" autocomplete="off" enterkeyhint="done"></div>' : '') +
          '</section>'
        : '<section class="list"><div class="row static"><div class="row-main"><div class="row-title">' + esc(e.front) + '</div>' +
          '<div class="row-sub">Eingebaute Karte – Text bleibt, du kannst ein Foto hinzufügen.</div></div></div></section>') +
      '<h2>Foto</h2>' +
      '<section class="list photo-box">' +
        (e.preview ? '<img class="preview" src="' + e.preview + '" alt="Foto">' : '') +
        '<label class="row pick">' + (e.preview ? 'Anderes Foto wählen' : 'Foto aufnehmen oder auswählen') +
          '<input type="file" id="file" accept="image/*" class="vh"></label>' +
        (e.preview
          ? '<div class="row seg-row"><span>Zeigen auf</span><div class="seg">' +
              '<button data-side="front" class="' + (e.side === 'front' ? 'on' : '') + '">Vorderseite</button>' +
              '<button data-side="back" class="' + (e.side === 'back' ? 'on' : '') + '">Rückseite</button></div></div>' +
            '<button class="row danger" id="rmphoto">Foto entfernen</button>'
          : '') +
      '</section>' +
      (e.own && !isNew ? '<section class="list gap"><button class="row danger" id="delete">Karte löschen</button></section>' : '') +
      '</main>';

    const keep = () => {   // Eingaben merken, bevor neu gezeichnet wird
      if (!e.own) return;
      e.front = document.getElementById('front').value;
      e.back = document.getElementById('back').value;
      const nn = document.getElementById('newname');
      if (nn) e.newName = nn.value;
    };
    document.getElementById('cancel').onclick = closeEditor;
    document.getElementById('save').onclick = () => { keep(); saveEditor(); };
    document.getElementById('file').onchange = async ev => {
      const f = ev.target.files && ev.target.files[0];
      if (!f) return;
      keep();
      try {
        e.blob = await shrink(f);
        if (e.preview && e.preview.startsWith('blob:') && !Object.values(urls).includes(e.preview)) URL.revokeObjectURL(e.preview);
        e.preview = URL.createObjectURL(e.blob);
        e.removePhoto = false;
        if (e.own && !(e.front || '').trim()) e.side = 'front';
        else if (!e.own) e.side = 'back';
      } catch (err) { alert(err.message); }
      render();
    };
    app.querySelectorAll('[data-folder]').forEach(b => b.onclick = () => { keep(); e.folder = folders[+b.dataset.folder]; e.newFolder = false; render(); });
    const nf = document.getElementById('newfolder');
    if (nf) nf.onclick = () => { keep(); e.newFolder = true; render(); const i = document.getElementById('newname'); if (i) i.focus(); };
    app.querySelectorAll('[data-side]').forEach(b => b.onclick = () => { keep(); e.side = b.dataset.side; render(); });
    const rm = document.getElementById('rmphoto');
    if (rm) rm.onclick = () => { keep(); e.blob = null; e.preview = null; e.removePhoto = true; render(); };
    const del = document.getElementById('delete');
    if (del) del.onclick = async () => {
      if (!confirm('Diese Karte wirklich löschen?')) return;
      try {
        await DB.del('own', e.id);
        await DB.del('photos', e.id);
      } catch (err) { alert('Löschen fehlgeschlagen: ' + err.message); return; }
      own = own.filter(o => o.id !== e.id);
      delete photos[e.id]; dropUrl(e.id); delete level[e.id]; save();
      if (session) {
        const i = session.queue.findIndex(c => c.id === e.id);
        session.queue = session.queue.filter(c => c.id !== e.id);
        if (i > -1 && i < session.idx) session.idx--;
        session.flipped = false;
        if (!session.queue.length) session = null;
      }
      rebuild(); editor = null; render();
    };
  }

  async function saveEditor() {
    const e = editor;
    const front = (e.front || '').trim(), back = (e.back || '').trim();
    const hasPhoto = !!e.preview;
    if (e.own) {
      if (e.newFolder && !(e.newName || '').trim()) return alert('Bitte einen Namen für den neuen Ordner eingeben.');
      if (!front && !(hasPhoto && e.side === 'front')) return alert('Bitte eine Vorderseite eingeben (oder ein Foto auf die Vorderseite legen).');
      if (!back && !(hasPhoto && e.side === 'back')) return alert('Bitte eine Rückseite eingeben (oder ein Foto auf die Rückseite legen).');
    }
    const id = e.id || 'own:' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
    try {
      if (e.own) {
        const prev = own.find(o => o.id === id);
        const rec = { id, front, back, folder: ((e.newFolder ? e.newName : e.folder) || '').trim() || 'Eigene Karten', created: prev ? prev.created : Date.now() };
        await DB.put('own', rec);
        own = own.filter(o => o.id !== id).concat(rec);
      }
      if (e.blob) {
        const rec = { id, blob: e.blob, side: e.side };
        await DB.put('photos', rec);
        dropUrl(id); photos[id] = rec;
      } else if (e.removePhoto && photos[id]) {
        await DB.del('photos', id);
        dropUrl(id); delete photos[id];
      } else if (photos[id] && photos[id].side !== e.side) {
        const rec = Object.assign({}, photos[id], { side: e.side });
        await DB.put('photos', rec);
        photos[id] = rec;
      }
    } catch (err) {
      alert('Speichern fehlgeschlagen: ' + err.message + (DB.db ? '' : ' (im privaten Modus von Safari geht das nicht)'));
      return;
    }
    if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
    rebuild();
    if (session) session.queue = session.queue.map(c => findCard(c.id) || c);
    editor = null;
    render();
  }

  function closeEditor() {
    if (editor && editor.blob && editor.preview) URL.revokeObjectURL(editor.preview);
    editor = null; render();
  }

  // ---------- Foto groß ----------
  function renderViewer() {
    const div = document.createElement('div');
    div.className = 'viewer';
    div.innerHTML = '<img src="' + viewer + '" alt="Foto"><button class="round close-v" aria-label="Schließen">✕</button>';
    div.onclick = () => { viewer = null; render(); };
    app.appendChild(div);
  }

  function render() {
    const wasEditor = app.querySelector('.editor');
    if (editor) renderEditor();
    else if (session) renderStudy();
    else renderHome();
    if (viewer) renderViewer();
    if (!wasEditor || !editor) window.scrollTo(0, 0);
  }

  // Tastatur (iPad mit Tastatur / PC)
  addEventListener('keydown', e => {
    if (viewer && e.key === 'Escape') { viewer = null; render(); return; }
    if (editor || viewer || !session || session.idx >= session.queue.length) return;
    if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); session.flipped = !session.flipped; render(); }
    else if (session.flipped && ['1', '2', '3'].includes(e.key)) grade(+e.key - 1);
    else if (e.key === 'Escape') { session = null; render(); }
  });

  // Start: erst eigene Karten und Fotos laden
  DB.open()
    .then(() => Promise.all([DB.all('own'), DB.all('photos')]))
    .then(([o, p]) => { own = o || []; (p || []).forEach(x => { photos[x.id] = x; }); })
    .catch(() => {})
    .then(() => { rebuild(); render(); });
})();
