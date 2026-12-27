// Moonlight City Labs — lógica del catálogo de plugins (plugins.html)
(function () {
  const data = window.PLUGINS || [];
  const grid = document.getElementById('plug-grid');
  if (!grid) return;
  const q = document.getElementById('plug-q');
  const segBtns = [...document.querySelectorAll('#plug-type button')];
  const artistSel = document.getElementById('plug-artist');
  const freeChk = document.getElementById('plug-free');
  const chipsBox = document.getElementById('plug-chips');
  const count = document.getElementById('plug-count');
  const empty = document.getElementById('plug-empty');
  const reset = document.getElementById('plug-reset');
  const norm = (s) => String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  const TYPE_LABEL = { generador: 'Generador', efecto: 'Efecto' };
  const state = { type: 'all', kw: new Set() };
  // Lanzamiento futuro (campo date): "Próximamente" + días que faltan. Al llegar la fecha vuelve a ser un plugin normal.
  const faltan = (p) => {
    const t = p.date ? new Date(p.date).getTime() : NaN;
    if (isNaN(t) || t <= Date.now()) return null;
    return Math.floor((t - Date.now()) / 86400000);   // días completos que faltan (0 = sale hoy)
  };

  // 'artist' puede ser un nombre o una lista de nombres (plugins de varios artistas)
  const autores = (p) => (Array.isArray(p.artist) ? p.artist : [p.artist]).filter(Boolean);
  const t = new URLSearchParams(location.search).get('tipo');
  if (t === 'generadores' || t === 'generador' || t === 'vst') state.type = 'generador';
  if (t === 'efectos' || t === 'efecto') state.type = 'efecto';

  [...new Set(data.flatMap(autores))].sort().forEach((a) => {
    const o = document.createElement('option'); o.value = a; o.textContent = a; artistSel.appendChild(o);
  });
  [...new Set(data.flatMap((p) => p.keywords || []))].sort().forEach((k) => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'plug-chip'; b.textContent = k; b.setAttribute('aria-pressed', 'false');
    b.addEventListener('click', () => {
      if (state.kw.has(k)) state.kw.delete(k); else state.kw.add(k);
      b.setAttribute('aria-pressed', String(state.kw.has(k))); render();
    });
    chipsBox.appendChild(b);
  });
  if (!chipsBox.children.length) chipsBox.hidden = true;

  function card(p) {
    const el = document.createElement('article'); el.className = 'plug-card';
    const tm = window.lzTema ? window.lzTema(p) : null;
    if (tm && tm.acento) { el.style.borderTop = '3px solid ' + tm.acento; }
    const a = document.createElement('a'); a.className = 'plug-media'; a.href = p.url || ('plugin.html?id=' + encodeURIComponent(p.id));
    a.setAttribute('aria-label', 'Abrir ' + p.name);
    const img = document.createElement('img'); img.src = p.image; img.alt = ''; img.loading = 'lazy';
    const nm = document.createElement('span'); nm.className = 'plug-name'; nm.textContent = p.name;
    a.append(img, nm);
    const body = document.createElement('div'); body.className = 'plug-body';
    const meta = document.createElement('div'); meta.className = 'plug-meta';
    [[TYPE_LABEL[p.type] || p.type, 'tag tag-buy'], p.free ? ['Gratis', 'tag tag-free'] : null].forEach((x) => {
      if (!x) return; const s = document.createElement('span'); s.className = x[1]; s.textContent = x[0]; meta.appendChild(s);
    });
    if (p.formats) { const f = document.createElement('span'); f.className = 'plug-artist mono'; f.textContent = p.formats; meta.appendChild(f); }
    const dias = faltan(p);
    if (dias !== null) {
      const s = document.createElement('span'); s.className = 'tag tag-soon'; s.textContent = 'Próximamente'; meta.prepend(s);
      const n = document.createElement('span'); n.className = 'plug-soon'; n.textContent = dias === 0 ? 'Sale hoy' : dias === 1 ? 'Falta 1 día' : 'Faltan ' + dias + ' días'; meta.appendChild(n);
    }
    const d = document.createElement('p'); d.textContent = p.desc;
    const ar = document.createElement('span'); ar.className = 'plug-artist'; ar.textContent = 'Por ' + autores(p).join(' y ');
    body.append(meta, d, ar);
    el.append(a, body);
    return el;
  }

  function render() {
    const term = norm(q.value.trim());
    const list = data.filter((p) => {
      if (state.type !== 'all' && p.type !== state.type) return false;
      if (artistSel.value && !autores(p).includes(artistSel.value)) return false;
      if (freeChk.checked && !p.free) return false;
      if (state.kw.size && ![...state.kw].every((k) => (p.keywords || []).includes(k))) return false;
      if (term && !norm([p.name, autores(p).join(' '), p.desc, p.formats, ...(p.keywords || [])].join(' ')).includes(term)) return false;
      return true;
    });
    list.sort((a, b) => (a.type === b.type ? 0 : a.type === 'generador' ? -1 : 1) || a.name.localeCompare(b.name, 'es'));   // primero generadores, luego efectos; cada grupo en orden alfabético
    grid.replaceChildren(...list.map(card));
    count.textContent = list.length === 1 ? '1 plugin' : list.length + ' plugins';
    empty.hidden = list.length > 0;
    if (!list.length) {
      empty.textContent = state.type === 'efecto' && !data.some((p) => p.type === 'efecto')
        ? 'Los efectos llegan próximamente.'
        : 'No hay plugins con esos filtros.';
    }
    segBtns.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.type === state.type)));
  }

  segBtns.forEach((b) => b.addEventListener('click', () => { state.type = b.dataset.type; render(); }));
  q.addEventListener('input', render);
  artistSel.addEventListener('change', render);
  freeChk.addEventListener('change', render);
  reset.addEventListener('click', () => {
    q.value = ''; artistSel.value = ''; freeChk.checked = false; state.type = 'all'; state.kw.clear();
    chipsBox.querySelectorAll('.plug-chip').forEach((c) => c.setAttribute('aria-pressed', 'false')); render();
  });
  render();
})();
