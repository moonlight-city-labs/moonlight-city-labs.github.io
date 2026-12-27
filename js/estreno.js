// Moonlight City Labs — página de un lanzamiento (estreno.html?id=…):
// pre-save y lanzamiento oficial de un artista. El álbum Healing tiene su
// propia página (lanzamiento.html) y esta no la modifica.
(function () {
  const box = document.getElementById('ez');
  if (!box) return;
  const data = window.LANZAMIENTOS || [];
  const id = new URLSearchParams(location.search).get('id');
  const r = data.find((x) => x.id === id);
  const el = (tag, cls, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };
  if (!r) {
    box.replaceChildren(el('p', 'lz-empty', 'No encontramos ese lanzamiento.'));
    const back = el('a', 'btn btn-outline', 'Ver todos los lanzamientos'); back.href = 'lanzamientos.html'; box.appendChild(back);
    return;
  }
  if (r.url) { location.replace(r.url); return; }
  const tema = window.lzTema ? window.lzTema(r) : null;
  if (tema) { window.lzAplicar(document.body, tema); document.body.classList.add('lz-themed'); }
  document.title = r.title + ' — ' + r.artist + ' · Moonlight City Labs';
  const time = r.date ? new Date(r.date).getTime() : 0;
  const out = r.status === 'out' || (r.status !== 'presave' && (!time || time <= Date.now()));
  const fmt = r.date ? new Date(r.date).toLocaleDateString('es-MX', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'America/Mexico_City' }) : '';

  const top = el('div', 'ez-top');
  const cover = el('div', 'ez-cover');
  if (r.cover) { const i = el('img'); i.src = r.cover; i.alt = 'Portada de ' + r.title; cover.appendChild(i); }
  else cover.appendChild(el('span', 'lz-ph', r.artist.split(/\s+/).map((w) => w[0]).join('').slice(0, 2).toUpperCase()));
  const info = el('div', 'ez-info');
  const tags = el('div', 'lz-meta');
  tags.appendChild(el('span', 'tag ' + (out ? 'tag-buy' : 'tag-free'), out ? 'Ya disponible' : 'Pre-save'));
  if (r.type) tags.appendChild(el('span', 'lz-type mono', r.type));
  const h1 = el('h1', null, r.title);
  const by = el('p', 'ez-by'); by.append('De '); const al = el('a', null, r.artist); al.href = 'lanzamientos.html?artista=' + encodeURIComponent(r.artist); by.appendChild(al);
  info.append(tags, h1, by);
  if (r.desc) info.appendChild(el('p', 'lz-desc', r.desc));
  top.append(cover, info);

  // --- Pre-save
  const pre = el('section', 'ez-block' + (out ? ' is-past' : ''));
  pre.appendChild(el('p', 'eyebrow', 'Pre-save'));
  if (out) {
    pre.appendChild(el('p', 'ez-text', 'El pre-save ya terminó: el lanzamiento está disponible.'));
  } else {
    pre.appendChild(el('p', 'ez-text', fmt ? 'Sale el ' + fmt + '. Guárdalo antes y estará en tu biblioteca desde el primer momento.' : 'Guárdalo antes de que salga y estará en tu biblioteca desde el primer momento.'));
    if (r.presaveUrl) { const b = el('a', 'btn btn-primary', 'Hacer pre-save'); b.href = r.presaveUrl; b.target = '_blank'; b.rel = 'noopener'; pre.appendChild(b); }
    else { const b = el('span', 'btn btn-outline is-disabled', 'Pre-save muy pronto'); pre.appendChild(b); }
  }
  // --- Lanzamiento oficial
  const off = el('section', 'ez-block' + (out ? '' : ' is-pending'));
  off.appendChild(el('p', 'eyebrow', 'Lanzamiento oficial'));
  if (!out) {
    off.appendChild(el('p', 'ez-text', fmt ? 'Disponible en plataformas el ' + fmt + '.' : 'Disponible muy pronto en plataformas.'));
  } else {
    const NAMES = { spotify: 'Spotify', apple: 'Apple Music', youtube: 'YouTube', soundcloud: 'SoundCloud', bandcamp: 'Bandcamp', otro: 'Escuchar' };
    const links = Object.entries(r.links || {}).filter(([, u]) => u);
    if (links.length) {
      const row = el('div', 'ez-links');
      links.forEach(([k, u]) => { const a = el('a', 'btn btn-primary', NAMES[k] || k); a.href = u; a.target = '_blank'; a.rel = 'noopener'; row.appendChild(a); });
      off.appendChild(row);
    } else off.appendChild(el('p', 'ez-text', 'Los enlaces de escucha llegan muy pronto.'));
  }
  box.replaceChildren(top, pre, off);
  if (r.tracks && r.tracks.length) {
    const tr = el('section', 'ez-block'); tr.appendChild(el('p', 'eyebrow', 'Tracklist'));
    const ol = el('ol', 'ez-tracks'); r.tracks.forEach((t) => ol.appendChild(el('li', null, t))); tr.appendChild(ol); box.appendChild(tr);
  }
})();
