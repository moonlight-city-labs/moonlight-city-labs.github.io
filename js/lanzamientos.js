// Moonlight City Labs — catálogo de lanzamientos (lanzamientos.html)
(function () {
  const data = (window.LANZAMIENTOS || []).slice();
  const root = document.getElementById('lz-list');
  if (!root) return;
  const q = document.getElementById('lz-q');
  const segBtns = [...document.querySelectorAll('#lz-status button')];
  const artistSel = document.getElementById('lz-artist');
  const typeSel = document.getElementById('lz-type');
  const reset = document.getElementById('lz-reset');
  const count = document.getElementById('lz-count');
  const empty = document.getElementById('lz-empty');
  const norm = (s) => String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  const state = { status: 'all' };

  const statusOf = (r) => {
    if (r.status === 'presave' || r.status === 'out') return r.status;
    return r.date && new Date(r.date).getTime() > Date.now() ? 'presave' : 'out';
  };
  const fmtDate = (r) => r.date
    ? new Date(r.date).toLocaleDateString('es-MX', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'America/Mexico_City' })
    : '';
  const hrefOf = (r) => r.url || ('estreno.html?id=' + encodeURIComponent(r.id));
  const initials = (s) => String(s).split(/\s+/).map((w) => w[0]).join('').slice(0, 2).toUpperCase();

  const artists = [...new Set(data.map((r) => r.artist))];
  artists.slice().sort((a, b) => a.localeCompare(b, 'es')).forEach((a) => {
    const o = document.createElement('option'); o.value = a; o.textContent = a; artistSel.appendChild(o);
  });
  [...new Set(data.map((r) => r.type).filter(Boolean))].sort().forEach((t) => {
    const o = document.createElement('option'); o.value = t; o.textContent = t; typeSel.appendChild(o);
  });

  function card(r) {
    const st = statusOf(r);
    const el = document.createElement('article'); el.className = 'lz-card';
    const tm = window.lzTema ? window.lzTema(r) : null;
    if (tm && tm.acento) { el.style.setProperty('--lz-accent', tm.acento); el.classList.add('has-accent'); }
    const a = document.createElement('a'); a.className = 'lz-media'; a.href = hrefOf(r);
    a.setAttribute('aria-label', 'Abrir ' + r.title);
    if (r.cover) {
      const img = document.createElement('img'); img.src = r.cover; img.alt = ''; img.loading = 'lazy'; a.appendChild(img);
    } else {
      const ph = document.createElement('span'); ph.className = 'lz-ph'; ph.textContent = initials(r.artist); a.appendChild(ph);
    }
    const body = document.createElement('div'); body.className = 'lz-body';
    const meta = document.createElement('div'); meta.className = 'lz-meta';
    const tagSt = document.createElement('span');
    tagSt.className = 'tag ' + (st === 'presave' ? 'tag-free' : 'tag-buy');
    tagSt.textContent = st === 'presave' ? 'Pre-save' : 'Ya disponible';
    meta.appendChild(tagSt);
    if (r.type) { const t = document.createElement('span'); t.className = 'lz-type mono'; t.textContent = r.type; meta.appendChild(t); }
    const h = document.createElement('h3'); const hl = document.createElement('a'); hl.href = hrefOf(r); hl.textContent = r.title; h.appendChild(hl);
    body.append(meta, h);
    if (r.date) {
      const d = document.createElement('p'); d.className = 'lz-date mono';
      d.textContent = (st === 'presave' ? 'Sale el ' : 'Salió el ') + fmtDate(r); body.appendChild(d);
    }
    if (r.desc) { const p = document.createElement('p'); p.className = 'lz-desc'; p.textContent = r.desc; body.appendChild(p); }
    el.append(a, body);
    return el;
  }

  function render() {
    const term = norm(q.value.trim());
    const list = data.filter((r) => {
      if (state.status !== 'all' && statusOf(r) !== state.status) return false;
      if (artistSel.value && r.artist !== artistSel.value) return false;
      if (typeSel.value && r.type !== typeSel.value) return false;
      if (term && !norm([r.title, r.artist, r.type, r.desc].join(' ')).includes(term)) return false;
      return true;
    });
    root.replaceChildren();
    artists.forEach((a) => {
      const mine = list.filter((r) => r.artist === a);
      if (!mine.length) return;
      const sec = document.createElement('div'); sec.className = 'lz-group';
      const head = document.createElement('div'); head.className = 'lz-group-head';
      const h = document.createElement('h2'); h.textContent = a;
      const n = document.createElement('span'); n.className = 'mono'; n.textContent = mine.length === 1 ? '1 lanzamiento' : mine.length + ' lanzamientos';
      head.append(h, n);
      const grid = document.createElement('div'); grid.className = 'lz-grid';
      mine.forEach((r) => grid.appendChild(card(r)));
      sec.append(head, grid); root.appendChild(sec);
    });
    count.textContent = list.length === 1 ? '1 lanzamiento' : list.length + ' lanzamientos';
    empty.hidden = list.length > 0;
    if (!list.length) empty.textContent = data.length ? 'No hay lanzamientos con esos filtros.' : 'Los lanzamientos llegan próximamente.';
    segBtns.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.status === state.status)));
  }

  segBtns.forEach((b) => b.addEventListener('click', () => { state.status = b.dataset.status; render(); }));
  q.addEventListener('input', render);
  artistSel.addEventListener('change', render);
  typeSel.addEventListener('change', render);
  reset.addEventListener('click', () => { q.value = ''; artistSel.value = ''; typeSel.value = ''; state.status = 'all'; render(); });
  const a0 = new URLSearchParams(location.search).get('artista');
  if (a0 && artists.includes(a0)) artistSel.value = a0;
  render();
})();
