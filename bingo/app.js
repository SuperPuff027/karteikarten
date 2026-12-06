/* Bingo zu zweit
 *
 * 4×4-Feld, 16 Felder. Spieler 1 und Spieler 2 füllen je 8 Felder (Schachbrettmuster).
 * Die Texte werden über ntfy.sh (öffentlicher Nachrichtendienst, ohne Anmeldung) zwischen
 * beiden Geräten abgeglichen: jeder schickt nur seinen eigenen Stand (8 Texte, Name, „fertig“).
 * Sobald beide „fertig“ sind, wird das Feld festgeschrieben und das Spiel beginnt.
 * Angekreuzt wird nur im eigenen Browser (localStorage) – beim anderen ändert sich nichts.
 */
(function () {
  'use strict';

  const SERVER = localStorage.getItem('bingo.server') || 'https://ntfy.sh'; // für Tests überschreibbar
  const TOPIC_PREFIX = 'bingo2p-';
  const MAXLEN = 60;
  const ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; // ohne 0/O, 1/I

  const app = document.getElementById('app');
  const modal = document.getElementById('modal');

  /* ---------- Speicher ---------- */
  function loadGames() { try { return JSON.parse(localStorage.getItem('bingo.games')) || {}; } catch (e) { return {}; } }
  let games = loadGames();
  function save() { localStorage.setItem('bingo.games', JSON.stringify(games)); }

  function newId() {
    const a = new Uint32Array(8); crypto.getRandomValues(a);
    return Array.from(a, n => ALPHABET[n % ALPHABET.length]).join('');
  }
  function emptySide() { return { name: '', texts: Array(8).fill(''), ready: false, seq: 0 }; }
  function makeGame(id, role) {
    return { id, role, created: Date.now(), me: emptySide(), other: emptySide(), otherSeen: false,
             started: false, marks: Array(16).fill(false), bingos: 0 };
  }

  /* ---------- Feld-Zuordnung ---------- */
  // Schachbrett: (Zeile + Spalte) gerade → Spieler 1, sonst Spieler 2. Platz im Textfeld des Besitzers = floor(i/2).
  const ownerOf = i => (((i >> 2) + (i & 3)) % 2 === 0 ? 1 : 2);
  const slotOf = i => i >> 1;
  function textOf(g, i) { const side = ownerOf(i) === g.role ? g.me : g.other; return side.texts[slotOf(i)] || ''; }

  const LINES = [];
  for (let r = 0; r < 4; r++) LINES.push([0, 1, 2, 3].map(c => r * 4 + c));
  for (let c = 0; c < 4; c++) LINES.push([0, 1, 2, 3].map(r => r * 4 + c));
  LINES.push([0, 5, 10, 15], [3, 6, 9, 12]);
  const doneLines = g => LINES.filter(l => l.every(i => g.marks[i]));

  /* ---------- Hilfen ---------- */
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const fmtCode = id => id.slice(0, 4) + '-' + id.slice(4);
  const filled = side => side.texts.filter(t => t.trim()).length;
  const playerName = (g, p) => {
    const side = p === g.role ? g.me : g.other;
    return side.name.trim() || ('Spieler ' + p);
  };
  const sizeClass = t => (t.length > 45 ? ' s4' : t.length > 30 ? ' s3' : t.length > 16 ? ' s2' : '');
  const inviteUrl = id => location.href.split('#')[0] + '#join=' + id;

  /* ---------- Abgleich über ntfy.sh ---------- */
  let sync = null; // { id, es, timer, state }

  function topic(id) { return TOPIC_PREFIX + id; }

  function publish(g) {
    g.me.seq = Date.now();
    save();
    const body = JSON.stringify({ v: 1, p: g.role, seq: g.me.seq, name: g.me.name.slice(0, 30), texts: g.me.texts, ready: g.me.ready });
    return fetch(SERVER + '/' + topic(g.id), { method: 'POST', body })
      .then(r => { if (!r.ok) throw new Error(r.status); setSync('on'); })
      .catch(() => setSync('off'));
  }
  let pubTimer = null;
  function publishSoon(g, ms) { clearTimeout(pubTimer); pubTimer = setTimeout(() => publish(g), ms == null ? 700 : ms); }

  function receive(g, raw) {
    let d;
    try { d = JSON.parse(raw); } catch (e) { return; }
    if (!d || d.event && d.event !== 'message') return;
    let m;
    try { m = JSON.parse(d.message); } catch (e) { return; }
    if (!m || m.v !== 1 || (m.p !== 1 && m.p !== 2) || !Array.isArray(m.texts)) return;
    const side = {
      name: String(m.name || '').slice(0, 30),
      texts: Array.from({ length: 8 }, (_, k) => String(m.texts[k] || '').slice(0, MAXLEN)),
      ready: !!m.ready, seq: +m.seq || 0,
    };
    if (g.started) return;
    if (m.p === g.role) {
      // Eigener Stand von einem anderen Gerät: nur übernehmen, wenn neuer
      if (side.seq > g.me.seq) g.me = side; else return;
    } else {
      if (side.seq <= g.other.seq && g.otherSeen) return;
      g.other = side; g.otherSeen = true;
    }
    checkStart(g);
    save();
    if (current() === g) render();
  }

  function connect(g) {
    if (sync && sync.id === g.id) return;
    disconnect();
    if (g.started) return;
    sync = { id: g.id, es: null, state: 'wait' };
    const url = SERVER + '/' + topic(g.id) + '/sse?since=all';
    const es = new EventSource(url);
    sync.es = es;
    let first = true;
    es.onopen = () => {
      setSync('on');
      // Eigenen Stand erneut senden, damit er im Zwischenspeicher des Servers aktuell bleibt
      if (first && (filled(g.me) || g.me.ready || g.me.name)) publishSoon(g, 1500);
      first = false;
    };
    es.onmessage = e => receive(g, e.data);
    es.onerror = () => setSync('off');
  }
  function disconnect() {
    if (sync && sync.es) sync.es.close();
    sync = null;
  }
  // Fallback: einmal abrufen (z. B. wenn die App aus dem Hintergrund zurückkommt)
  function poll(g) {
    if (g.started) return;
    fetch(SERVER + '/' + topic(g.id) + '/json?poll=1&since=all')
      .then(r => r.text())
      .then(t => { setSync('on'); t.split('\n').filter(Boolean).forEach(line => receive(g, line)); })
      .catch(() => setSync('off'));
  }
  function setSync(s) {
    if (sync) sync.state = s;
    const el = document.querySelector('.sync');
    if (el) { el.className = 'sync ' + s; el.lastChild.textContent = s === 'on' ? 'verbunden' : s === 'off' ? 'keine Verbindung' : 'verbinde …'; }
  }

  function checkStart(g) {
    if (!g.started && g.me.ready && g.other.ready && filled(g.me) === 8 && filled(g.other) === 8) {
      g.started = true;
      g.marks = Array(16).fill(false);
      g.bingos = 0;
      save();
      disconnect();
    }
  }

  /* ---------- Navigation ---------- */
  function route() {
    const h = location.hash.slice(1);
    const params = new URLSearchParams(h);
    const join = (params.get('join') || '').toUpperCase();
    if (join) {
      if (!games[join]) { games[join] = makeGame(join, 2); save(); }
      history.replaceState(null, '', '#g=' + join);
    }
    const g = current();
    if (g) connect(g); else disconnect();
    render();
  }
  function current() {
    const id = new URLSearchParams(location.hash.slice(1)).get('g');
    return id && games[id] || null;
  }
  function go(hash) { location.hash = hash; }

  /* ---------- Startseite ---------- */
  function renderHome(error) {
    const list = Object.values(games).sort((a, b) => b.created - a.created);
    app.innerHTML = `
      <div class="page">
        <h1>Bingo zu zweit</h1>
        <p class="lead">4×4 Felder: jeder schreibt 8 Felder, dann wird gespielt. Ankreuzen tut jeder für sich.</p>
        <button class="btn" data-a="new">Neues Spiel starten</button>
        <h2>Spiel beitreten</h2>
        <div class="card">
          <form class="join" data-a="join">
            <input name="code" placeholder="CODE" autocomplete="off" autocapitalize="characters" maxlength="9" aria-label="Spiel-Code">
            <button class="btn" type="submit">Beitreten</button>
          </form>
          ${error ? `<p class="err">${esc(error)}</p>` : ''}
        </div>
        ${list.length ? `<h2>Meine Spiele</h2><div class="list">${list.map(g => `
          <div class="row">
            <button class="row-main" data-a="open" data-id="${g.id}" style="text-align:left">
              <div class="row-title">Spiel <span class="code">${fmtCode(g.id)}</span></div>
              <div class="row-sub">${g.started ? (doneLines(g).length ? doneLines(g).length + '× Bingo' : 'läuft') : 'Felder ausfüllen'} · du bist ${esc(playerName(g, g.role))}${g.otherSeen ? ', mit ' + esc(playerName(g, 3 - g.role)) : ''}</div>
            </button>
            <button class="del" data-a="del" data-id="${g.id}" aria-label="Löschen">Löschen</button>
          </div>`).join('')}</div>` : ''}
        <p class="hint">Die Texte werden über ntfy.sh zwischen euch übertragen (öffentlich lesbar für jeden, der den Code kennt). Die Kreuze bleiben nur auf deinem Gerät.</p>
      </div>`;
  }

  /* ---------- Spiel ---------- */
  function renderGame(g) {
    const other = 3 - g.role;
    const syncState = sync ? sync.state : 'wait';
    const syncHtml = g.started ? '' : `<span class="sync ${syncState}"><span class="dot"></span><span>${syncState === 'on' ? 'verbunden' : syncState === 'off' ? 'keine Verbindung' : 'verbinde …'}</span></span>`;
    const top = `
      <div class="top">
        <button class="back" data-a="home">‹ Spiele</button>
        <div class="title">Spiel <span class="code">${fmtCode(g.id)}</span></div>
        ${syncHtml}
      </div>`;
    app.innerHTML = `<div class="page">${top}${g.started ? playHtml(g) : setupHtml(g, other)}</div>`;
  }

  function playerBox(g, p) {
    const side = p === g.role ? g.me : g.other;
    const isMe = p === g.role;
    let status;
    if (!isMe && !g.otherSeen) status = '<span>noch nicht beigetreten</span>';
    else if (side.ready) status = '<span class="ok">fertig ✓</span>';
    else status = `<span>${filled(side)}/8 Felder</span>`;
    return `<div class="pl p${p}"><b>${esc(playerName(g, p))}${isMe ? ' (du)' : ''}</b>${status}</div>`;
  }

  function setupHtml(g, other) {
    const mineDone = filled(g.me) === 8;
    const cells = Array.from({ length: 16 }, (_, i) => {
      const o = ownerOf(i), t = textOf(g, i), mine = o === g.role;
      const editable = mine && !g.me.ready;
      const shown = t || (mine ? '+' : '…');
      return `<button class="cell p${o}${mine ? ' mine' : ''}${t ? '' : ' empty'}${editable ? '' : ' locked'}${sizeClass(t)}"
        ${editable ? `data-a="edit" data-i="${i}"` : ''} aria-label="Feld ${i + 1}"><span class="t">${esc(shown)}</span></button>`;
    }).join('');

    let action;
    if (g.me.ready) {
      action = g.other.ready ? '' : `
        <div class="status">Warte auf ${esc(playerName(g, other))} …</div>
        <button class="btn soft" data-a="unready">Meine Felder doch noch ändern</button>`;
    } else {
      action = `
        <div class="status">${mineDone ? 'Alle 8 Felder ausgefüllt.' : `Tippe auf deine Felder (umrandet) – noch ${8 - filled(g.me)} frei.`}</div>
        <button class="btn" data-a="ready" ${mineDone ? '' : 'disabled'}>Fertig – Auswahl festlegen</button>`;
    }

    const invite = g.otherSeen ? '' : `
      <div class="card invite">
        <p>Schick deinem Mitspieler diesen Link oder den Code <span class="code big">${fmtCode(g.id)}</span></p>
        <div class="actions">
          ${navigator.share ? '<button class="btn small" data-a="share">Link teilen</button>' : ''}
          <button class="btn small soft" data-a="copy">Link kopieren</button>
        </div>
      </div>`;

    return `
      ${invite}
      <div class="players">${playerBox(g, 1)}${playerBox(g, 2)}</div>
      <div class="grid">${cells}</div>
      <div class="legend"><span><i style="background:var(--p${g.role})"></i>deine Felder</span><span><i style="background:var(--p${other})"></i>${esc(playerName(g, other))}</span></div>
      ${action}
      <button class="btn soft" data-a="name">Name ändern${g.me.name ? ' (' + esc(g.me.name) + ')' : ''}</button>
      <p class="hint">Das Spiel beginnt, sobald ihr beide auf „Fertig“ getippt habt. Danach sind die Texte fest.</p>`;
  }

  function playHtml(g) {
    const lines = doneLines(g);
    const inLine = new Set(lines.flat());
    const cells = Array.from({ length: 16 }, (_, i) => {
      const t = textOf(g, i);
      return `<button class="cell p${ownerOf(i)}${g.marks[i] ? ' x' : ''}${inLine.has(i) ? ' line' : ''}${sizeClass(t)}" data-a="mark" data-i="${i}"
        aria-pressed="${g.marks[i]}"><span class="t">${esc(t)}</span></button>`;
    }).join('');
    const n = g.marks.filter(Boolean).length;
    return `
      <div class="status ${lines.length ? 'bingo' : ''}">${lines.length ? (lines.length > 1 ? lines.length + '× ' : '') + 'BINGO!' : n + ' von 16 angekreuzt'}</div>
      <div class="grid play">${cells}</div>
      <div class="legend"><span><i style="background:var(--p1)"></i>${esc(playerName(g, 1))}</span><span><i style="background:var(--p2)"></i>${esc(playerName(g, 2))}</span></div>
      <p class="hint">Tippe ein Feld zum Ankreuzen, nochmal tippen nimmt das Kreuz weg. Deine Kreuze sieht nur du.</p>
      <button class="btn soft" data-a="reset" style="margin-top:16px">Alle Kreuze entfernen</button>`;
  }

  function render() {
    const g = current();
    if (g) renderGame(g); else renderHome();
  }

  /* ---------- Dialoge ---------- */
  function openSheet(html, onReady) {
    modal.innerHTML = `<div class="backdrop" data-a="close"><div class="sheet" role="dialog">${html}</div></div>`;
    onReady && onReady(modal.querySelector('.sheet'));
  }
  function closeSheet() { modal.innerHTML = ''; }

  function editCell(g, i) {
    const k = slotOf(i);
    openSheet(`
      <h3>Feld ${i + 1}</h3>
      <textarea maxlength="${MAXLEN}" placeholder="z. B. „Jemand kommt zu spät“">${esc(g.me.texts[k])}</textarea>
      <div class="count"><span>${g.me.texts[k].length}</span>/${MAXLEN}</div>
      <div class="btns"><button class="btn soft" data-a="close">Abbrechen</button><button class="btn" data-a="savecell">Speichern</button></div>`,
    sheet => {
      const ta = sheet.querySelector('textarea');
      ta.focus(); ta.setSelectionRange(ta.value.length, ta.value.length);
      ta.addEventListener('input', () => { sheet.querySelector('.count span').textContent = ta.value.length; });
      ta.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); saveCell(); } });
      function saveCell() {
        if (g.me.ready || g.started) return closeSheet();
        g.me.texts[k] = ta.value.replace(/\s+/g, ' ').trim().slice(0, MAXLEN);
        publishSoon(g, 0);
        save(); closeSheet(); render();
      }
      sheet.querySelector('[data-a="savecell"]').onclick = saveCell;
    });
  }

  function editName(g) {
    openSheet(`
      <h3>Dein Name</h3>
      <input class="name-input" maxlength="30" value="${esc(g.me.name)}" placeholder="Spieler ${g.role}">
      <div class="count"></div>
      <div class="btns"><button class="btn soft" data-a="close">Abbrechen</button><button class="btn" data-a="savename">Speichern</button></div>`,
    sheet => {
      const inp = sheet.querySelector('input');
      inp.focus();
      const doSave = () => { g.me.name = inp.value.trim().slice(0, 30); publishSoon(g, 0); save(); closeSheet(); render(); };
      inp.addEventListener('keydown', e => { if (e.key === 'Enter') doSave(); });
      sheet.querySelector('[data-a="savename"]').onclick = doSave;
    });
  }

  function celebrate() {
    const el = document.createElement('div');
    el.className = 'confetti'; el.innerHTML = '<div>BINGO!</div>';
    document.body.appendChild(el);
    if (navigator.vibrate) navigator.vibrate([60, 40, 120]);
    setTimeout(() => el.remove(), 1900);
  }

  /* ---------- Klicks ---------- */
  document.addEventListener('click', e => {
    const el = e.target.closest('[data-a]');
    if (!el) return;
    const a = el.dataset.a;
    if (a === 'close') { if (e.target === el || el.tagName === 'BUTTON') closeSheet(); return; }
    const g = current();
    switch (a) {
      case 'new': {
        const id = newId();
        games[id] = makeGame(id, 1); save();
        go('g=' + id);
        break;
      }
      case 'open': go('g=' + el.dataset.id); break;
      case 'home': go(''); break;
      case 'del':
        if (confirm('Spiel ' + fmtCode(el.dataset.id) + ' von diesem Gerät löschen?')) { delete games[el.dataset.id]; save(); render(); }
        break;
      case 'edit': if (g) editCell(g, +el.dataset.i); break;
      case 'name': if (g) editName(g); break;
      case 'ready':
        if (g && filled(g.me) === 8) { g.me.ready = true; checkStart(g); publish(g); render(); }
        break;
      case 'unready':
        if (g && !g.started && !g.other.ready) { g.me.ready = false; publish(g); render(); }
        break;
      case 'share':
        navigator.share({ title: 'Bingo zu zweit', text: 'Spiel mit mir Bingo! Code: ' + fmtCode(g.id), url: inviteUrl(g.id) }).catch(() => {});
        break;
      case 'copy':
        (navigator.clipboard ? navigator.clipboard.writeText(inviteUrl(g.id)) : Promise.reject())
          .then(() => { el.textContent = 'Kopiert ✓'; setTimeout(() => { el.textContent = 'Link kopieren'; }, 1500); })
          .catch(() => prompt('Link kopieren:', inviteUrl(g.id)));
        break;
      case 'mark': {
        if (!g || !g.started) break;
        const i = +el.dataset.i;
        g.marks[i] = !g.marks[i];
        const n = doneLines(g).length;
        const more = n > g.bingos;
        g.bingos = n;
        save(); render();
        if (more) celebrate();
        break;
      }
      case 'reset':
        if (g && confirm('Alle deine Kreuze entfernen?')) { g.marks = Array(16).fill(false); g.bingos = 0; save(); render(); }
        break;
    }
  });

  document.addEventListener('submit', e => {
    if (e.target.dataset.a !== 'join') return;
    e.preventDefault();
    const code = e.target.code.value.toUpperCase().replace(/[^A-Z0-9]/g, '');
    if (code.length !== 8 || [...code].some(c => !ALPHABET.includes(c))) return renderHome('Der Code hat 8 Zeichen, z. B. ABCD-EF23.');
    go('join=' + code);
  });

  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeSheet(); });
  document.addEventListener('visibilitychange', () => {
    const g = current();
    if (document.visibilityState === 'visible' && g && !g.started) {
      poll(g);
      if (sync && sync.es && sync.es.readyState === 2) { disconnect(); connect(g); }
    }
  });
  addEventListener('hashchange', route);
  addEventListener('storage', e => { if (e.key === 'bingo.games') { games = loadGames(); render(); } });

  route();
})();
