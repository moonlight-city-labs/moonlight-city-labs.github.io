// Moonlight City Labs — página de un artista (LÓGICA: no necesitas editar este archivo).
// Todo el contenido sale de datos/artistas.js. Se abre como artista.html?a=nombre-del-artista
document.addEventListener('DOMContentLoaded', () => {
  const slug = (n) => String(n).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  const id = new URLSearchParams(location.search).get('a') || '';
  const list = window.ARTISTS || [];
  const art = list.find((x) => slug(x.name) === slug(id));
  const $ = (i) => document.getElementById(i);
  const hero = $('artist-hero');

  if (!art) {
    $('artist-eyebrow').textContent = 'Artista';
    $('artist-name').textContent = 'No encontramos a este artista';
    const act = $('artist-actions');
    const b = document.createElement('a'); b.className = 'btn btn-ghost'; b.href = 'artistas.html'; b.textContent = 'Ver todos los artistas';
    act.appendChild(b);
    return;
  }

  // ---- Anterior / siguiente: mismo orden que la página Artistas (Alexderan al final) ----
  // Flechas ← → del teclado, botones a los lados y deslizar el dedo en el teléfono.
  const orden = list.slice();
  const esAlex = (x) => String(x.name).toLowerCase() === 'alexderan';
  orden.sort((x, y) => esAlex(x) - esAlex(y));
  const pos = orden.findIndex((x) => slug(x.name) === slug(art.name));
  if (orden.length > 1 && pos >= 0) {
    const prev = orden[(pos - 1 + orden.length) % orden.length];
    const next = orden[(pos + 1) % orden.length];
    const href = (x) => 'artista.html?a=' + encodeURIComponent(slug(x.name));
    const flecha = (x, dir) => {
      const a = document.createElement('a');
      a.className = 'artist-step artist-step-' + dir; a.href = href(x);
      a.setAttribute('aria-label', (dir === 'prev' ? 'Artista anterior: ' : 'Artista siguiente: ') + x.name);
      a.title = x.name;
      a.innerHTML = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="' + (dir === 'prev' ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7') + '"/></svg>';
      return a;
    };
    const pager = $('artist-pager'), side = $('artist-side');
    const cuenta = document.createElement('span');
    cuenta.className = 'artist-count mono'; cuenta.textContent = (pos + 1) + ' / ' + orden.length;
    pager.append(flecha(prev, 'prev'), cuenta, flecha(next, 'next')); pager.hidden = false;
    side.append(flecha(prev, 'prev'), flecha(next, 'next')); side.hidden = false;
    document.addEventListener('keydown', (e) => {
      if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
      const t = e.target && e.target.tagName;
      if (t === 'INPUT' || t === 'TEXTAREA' || t === 'SELECT') return;
      if (e.key === 'ArrowLeft') location.href = href(prev);
      else if (e.key === 'ArrowRight') location.href = href(next);
    });
    let x0 = null, y0 = 0;
    hero.addEventListener('touchstart', (e) => { const t = e.changedTouches[0]; x0 = t.clientX; y0 = t.clientY; }, { passive: true });
    hero.addEventListener('touchend', (e) => {
      if (x0 === null) return;
      const t = e.changedTouches[0], dx = t.clientX - x0, dy = t.clientY - y0; x0 = null;
      if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 1.8) location.href = href(dx > 0 ? prev : next);
    }, { passive: true });
    [prev, next].forEach((x) => { if (x.foto) { const im = new Image(); im.src = 'assets/img/artistas/' + encodeURIComponent(x.foto); } });
  }

  document.title = art.name + ' — Moonlight City Labs';
  hero.style.setProperty('--hue', art.hue);
  $('artist-name').textContent = art.name;

  if (art.genres) { const g = $('artist-genres'); g.textContent = art.genres; g.hidden = false; }

  const bio = $('artist-bio');
  const paras = String(art.bio || '').split(/\n+/).map((t) => t.trim()).filter(Boolean);
  if (!paras.length) paras.push('La biografía de este artista llega muy pronto.');
  paras.forEach((t) => { const p = document.createElement('p'); p.textContent = t; bio.appendChild(p); });

  if (art.spotify && /^https:\/\//i.test(art.spotify)) {
    const a = document.createElement('a'); a.className = 'btn btn-primary'; a.href = art.spotify;
    a.target = '_blank'; a.rel = 'noopener'; a.textContent = 'Escuchar en Spotify';
    $('artist-actions').appendChild(a);
  }

  // Plugins que firma este artista (solo o con otros): una píldora compacta por plugin, con su miniatura
  const suyos = (window.PLUGINS || [])
    .filter((p) => (Array.isArray(p.artist) ? p.artist : [p.artist]).includes(art.name))
    .sort((a, b) => (a.type === b.type ? 0 : a.type === 'generador' ? -1 : 1) || a.name.localeCompare(b.name, 'es'));
  if (suyos.length) {
    const fila = document.createElement('div'); fila.className = 'artist-plugins';
    suyos.forEach((p) => {
      const a = document.createElement('a'); a.className = 'artist-plugin';
      a.href = p.url || ('plugin.html?id=' + encodeURIComponent(p.id));
      if (p.image) { const im = document.createElement('img'); im.src = p.image; im.alt = ''; im.decoding = 'async'; im.loading = 'lazy'; a.appendChild(im); }
      const t = document.createElement('span'); t.textContent = p.name; a.appendChild(t);
      fila.appendChild(a);
    });
    $('artist-actions').insertAdjacentElement('afterend', fila);
  }

  if (art.foto) {
    const url = 'assets/img/artistas/' + encodeURIComponent(art.foto);
    const probe = new Image();
    probe.onload = () => { $('artist-hero-bg').style.backgroundImage = "url('" + url + "')"; hero.classList.add('has-photo'); };
    probe.src = url;
  }
});
