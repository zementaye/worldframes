// Travel checklist: "My tasks" (yours) and "Suggestions" (from travel-data.js), per country and city.
// Works offline: changes are kept on the phone and sent when there is signal again.
(() => {
  const style = document.createElement('style');
  style.textContent = `
  #trip{z-index:8}
  .tripBox{width:min(560px,100%);max-height:90vh;overflow:auto}
  .tripBox h2{margin:0;font-family:Georgia,serif}
  .tripBox h3{margin:18px 0 6px;font-size:13px;letter-spacing:.08em;text-transform:uppercase;color:var(--mut)}
  .tripBox select,.tripBox input[type=text]{width:100%;padding:10px 12px;border-radius:10px;border:1px solid var(--line);background:var(--bg);color:var(--ink);font:inherit}
  .tripBox select{margin-top:10px}
  .tAdd{display:flex;gap:8px}.tAdd input{flex:1;min-width:0}
  .tRow{display:flex;align-items:center;gap:10px;padding:8px 2px;border-bottom:1px solid var(--line)}
  .tripBox .tRow label{margin:0;font-size:15px;color:var(--ink);display:flex;align-items:flex-start;gap:10px;flex:1;cursor:pointer}
  .tripBox .tRow label input{width:20px;height:20px;padding:0;flex:none;margin:1px 0 0;accent-color:var(--gold)}
  .tRow.done span{text-decoration:line-through;color:var(--mut)}
  .tRow button{border:none;padding:4px 8px;color:var(--mut)}
  .tripBox a{color:var(--gold)}`;
  document.head.append(style);

  const box = document.createElement('div');
  box.id = 'trip'; box.className = 'cam hidden';
  box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-labelledby', 'tTitle');
  box.innerHTML = `<div class="camBox tripBox">
    <h2 id="tTitle"></h2><p id="tCount" class="muted"></p>
    <div id="tBar" class="bar"><i id="tFill"></i></div>
    <select id="tCity" aria-label="City"></select>
    <p id="tMsg" class="muted"></p>
    <h3>My tasks</h3>
    <div class="tAdd"><input id="tNew" type="text" maxlength="160" placeholder="Add something to do…" aria-label="New task"><button id="tAddBtn" class="primary">Add</button></div>
    <div id="tMine"></div>
    <h3>Try something new</h3>
    <div id="tSug"></div>
    <details id="tOld" class="more"><summary>The well-known ones</summary><div id="tKnown"></div></details>
    <p class="muted"><a id="tGuide" target="_blank" rel="noopener">Read the free travel guide</a></p>
    <div class="row"><button id="tClose">Close</button></div>
  </div>`;
  document.body.append(box);

  const TAGS = { E: '🍽', D: '☕', S: '📍', X: '✨' };
  const GENERIC = ['E|Try the national dish', 'D|Try a local drink', 'S|Visit the main museum', 'S|See the best-known landmark', 'X|Walk through a local market', 'X|Learn hello and thank you', 'X|Take a photo with someone from here'];
  const read = (k) => { try { return JSON.parse(ls.get(k) || '[]'); } catch (e) { return []; } };
  const id = (r) => r.code + '|' + r.city + '|' + r.text;
  let rows = read('wfTrip'), queue = read('wfTripQ'), country = null, city = '', sending = false, editing = null, draft = '';

  const keep = () => { ls.set('wfTrip', JSON.stringify(rows)); ls.set('wfTripQ', JSON.stringify(queue)); };
  const call = (op) => {
    const headers = { 'Content-Type': 'application/json', 'x-admin-key': adminKey };
    return op.del
      ? fetch('/api/tasks?' + new URLSearchParams({ code: op.code, city: op.city, text: op.text }), { method: 'DELETE', headers })
      : fetch('/api/tasks', { method: 'POST', headers, body: JSON.stringify(op) });
  };
  async function flush() {
    if (sending) return;
    sending = true;
    try {
      while (queue.length && adminKey) {
        const op = queue[0], r = await call(op);
        if (!r.ok && r.status !== 400) break;
        queue = queue.filter((q) => q !== op); keep();
      }
    } catch (e) {}
    sending = false;
  }
  async function load() {
    await flush();
    if (!queue.length) {
      try { const r = await fetch('/api/tasks'); if (r.ok) { const got = await r.json(); if (!queue.length) { rows = got; keep(); } } } catch (e) {}
    }
    render();
  }
  function change(row, del) {
    if (!adminKey) { $('tMsg').textContent = 'Log in with your owner key to save your checklist.'; return render(); }
    const i = rows.findIndex((r) => id(r) === id(row));
    if (del) { if (i >= 0) rows.splice(i, 1); } else if (i >= 0) rows[i] = row; else rows.push(row);
    queue.push(del ? { ...row, del: true } : row);
    keep(); render(); flush().then(status);
  }
  function status() { $('tMsg').textContent = queue.length ? '⏳ Saved on this phone, will sync when online.' : (adminKey ? '' : 'Log in with your owner key to save your checklist.'); }

  function line(row, label, removable) {
    const d = document.createElement('div'); d.className = 'tRow' + (row.done ? ' done' : '');
    const l = document.createElement('label'), c = document.createElement('input'), s = document.createElement('span');
    c.type = 'checkbox'; c.checked = row.done; c.onchange = () => change({ ...row, done: c.checked });
    s.textContent = label; l.append(c, s); d.append(l);
    if (removable) {
      const x = document.createElement('button'); x.textContent = '✕'; x.setAttribute('aria-label', 'Remove ' + row.text);
      x.onclick = () => change(row, true);
      const e = document.createElement('button'); e.textContent = '✎'; e.setAttribute('aria-label', 'Edit ' + row.text);
      e.onclick = () => { editing = id(row); draft = row.text; render(); $('tEdit').focus(); };
      d.append(e, x);
    }
    return d;
  }
  function editLine(row) {
    const d = document.createElement('div'); d.className = 'tRow tAdd';
    const i = document.createElement('input'), ok = document.createElement('button'), no = document.createElement('button');
    i.type = 'text'; i.id = 'tEdit'; i.maxLength = 160; i.value = draft; i.setAttribute('aria-label', 'Edit task');
    i.oninput = () => (draft = i.value);
    ok.textContent = 'Save'; no.textContent = 'Cancel';
    const stop = () => { editing = null; render(); };
    const save = () => rename(row, i.value.trim());
    ok.onclick = save; no.onclick = stop;
    i.onkeydown = (e) => { if (e.key === 'Enter') save(); else if (e.key === 'Escape') { e.stopPropagation(); stop(); } };
    d.append(i, ok, no);
    return d;
  }
  // the old text travels along, so the task keeps its tick and its place in the list
  function rename(row, text) {
    if (!text || text === row.text) { editing = null; return render(); }
    if (!adminKey) { $('tMsg').textContent = 'Log in with your owner key to save your checklist.'; return; }
    const next = { ...row, text }, i = rows.findIndex((r) => id(r) === id(row));
    if (rows.some((r) => id(r) === id(next))) { $('tMsg').textContent = 'That task is already on your list.'; return; }
    if (i >= 0) rows[i] = next; else rows.push(next);
    queue.push({ ...next, from: row.text });
    editing = null; keep(); render(); flush().then(status);
  }
  function render() {
    if (!country) return;
    const data = TRAVEL[country.code] || { T: GENERIC, C: {} };
    const here = rows.filter((r) => r.code === country.code && (!city || r.city === city || !r.city));
    const where = (r) => (!city && r.city ? ` (${r.city})` : '');
    const mine = here.filter((r) => !r.suggested);
    $('tMine').textContent = '';
    mine.forEach((r) => $('tMine').append(id(r) === editing ? editLine(r) : line(r, r.text + where(r), true)));
    if (!mine.length) $('tMine').innerHTML = '<p class="muted">Nothing added yet.</p>';

    // the chosen city's ideas come first, then the whole-country ones
    const build = (byCity, national) => (byCity || []).map((s) => [city, s]).concat((national || []).map((s) => ['', s])).map(([c, s]) => {
      const text = s.slice(2);
      const saved = here.find((r) => r.suggested && r.city === c && r.text === text);
      return { row: saved || { code: country.code, city: c, text, suggested: true, done: false }, tag: s[0] };
    });
    const known = build(city && data.C[city], data.T);
    // countries without their own "new" list keep showing the general ideas up front
    const fresh = data.N ? build(city && data.N[city], data.N['']) : [];
    const put = (el, list) => { el.textContent = ''; list.forEach(({ row, tag }) => el.append(line(row, `${TAGS[tag]} ${row.text}`))); };
    put($('tSug'), data.N ? fresh : known);
    put($('tKnown'), data.N ? known : []);
    $('tOld').classList.toggle('hidden', !data.N);
    const items = fresh.concat(known);

    const all = mine.concat(items.map((i) => i.row)), done = all.filter((r) => r.done).length;
    $('tCount').textContent = `${done} of ${all.length} done`;
    $('tFill').style.width = (all.length ? (100 * done) / all.length : 0) + '%';
    const place = city ? city.replace(/ \(.*\)$/, '').replace(/^.*: | \/.*$| and .*$/g, '') : country.name;
    $('tGuide').href = 'https://en.wikivoyage.org/wiki/Special:Search?go=Go&search=' + encodeURIComponent(place);
  }
  function fillCities() {
    const sel = $('tCity'); sel.textContent = '';
    const known = Object.keys((TRAVEL[country.code] || { C: {} }).C);
    const extra = rows.filter((r) => r.code === country.code && r.city && !known.includes(r.city)).map((r) => r.city);
    const opt = (v, t) => sel.append(new Option(t, v));
    opt('', 'Whole country');
    [...known, ...new Set(extra)].forEach((c) => opt(c, c));
    opt('+', '+ Another city…');
    sel.value = city;
  }
  function open() {
    if (!cur) return;
    editing = null; country = { ...cur }; city = ls.get('wfCity-' + country.code) || '';
    $('tTitle').textContent = '🧳 ' + country.name;
    fillCities(); if ($('tCity').value !== city) city = $('tCity').value = '';
    status(); render(); box.classList.remove('hidden'); load();
  }
  $('tCity').onchange = () => {
    let v = $('tCity').value;
    if (v === '+') {
      v = (prompt('City name') || '').trim().slice(0, 60);
      if (v && ![...$('tCity').options].some((o) => o.value === v)) $('tCity').add(new Option(v, v), $('tCity').options.length - 1);
    }
    city = v; $('tCity').value = v; ls.set('wfCity-' + country.code, v); render();
  };
  const addTask = () => {
    const text = $('tNew').value.trim(); if (!text) return;
    if (adminKey) $('tNew').value = '';
    change({ code: country.code, city, text, suggested: false, done: false });
  };
  const close = () => box.classList.add('hidden');
  $('tAddBtn').onclick = addTask;
  $('tNew').onkeydown = (e) => { if (e.key === 'Enter') addTask(); };
  $('tClose').onclick = close;
  addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
  addEventListener('online', () => flush());
  $('tripBtn').onclick = open;
})();
