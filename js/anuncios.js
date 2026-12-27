// Moonlight City Labs — anuncios de lanzamientos en el inicio.
// Lee datos/lanzamientos.js. No hay nada que editar aquí: para agregar, quitar o
// cambiar un anuncio se edita el lanzamiento en datos/lanzamientos.js.
//
// REGLAS (pensadas para que un lanzamiento nunca tape a otro):
//  • Cada lanzamiento tiene SU PROPIA tarjeta; las tarjetas conviven una debajo de otra.
//  • Primero van los pre-save (el que sale antes, arriba) y después los ya publicados
//    recientes (el más nuevo, arriba). Un pre-save no desplaza a un lanzamiento publicado
//    y viceversa: ambos grupos se muestran a la vez.
//  • Un lanzamiento publicado se anuncia durante "diasNovedad" días desde su fecha.
//    Pasado ese tiempo sigue en la página Lanzamientos, pero deja el inicio.
//  • Se muestran como máximo "maximo" tarjetas. Si hay pre-save y publicados a la vez, cada grupo
//    tiene lugar asegurado (al menos 1, hasta la mitad). El resto queda en "Ver todos".
//  • Una vez publicado NO se muestra la fecha.
(function () {
  const box = document.getElementById('anuncios');
  const list = document.getElementById('anuncios-lista');
  const heroBtn = document.getElementById('hero-lz');
  const data = window.LANZAMIENTOS || [];
  const cfg = Object.assign({ maximo: 4, diasNovedad: 45 }, window.LZ_INICIO || {});
  const now = Date.now();
  const DIA = 86400000;
  const time = (r) => { const t = r.date ? new Date(r.date).getTime() : NaN; return isNaN(t) ? null : t; };
  const statusOf = (r) => {
    if (r.status === 'presave' || r.status === 'out') return r.status;
    const t = time(r);
    return t !== null && t > now ? 'presave' : 'out';
  };
  const pre = data.filter((r) => statusOf(r) === 'presave')
    .sort((a, b) => (time(a) ?? Infinity) - (time(b) ?? Infinity));
  const out = data.filter((r) => {
    if (statusOf(r) !== 'out') return false;
    const t = time(r);
    return t !== null && now - t <= cfg.diasNovedad * DIA;
  }).sort((a, b) => time(b) - time(a));
  // Reparto de lugares: si hay pre-save Y publicados, ambos grupos tienen lugar
  // asegurado (al menos 1, hasta la mitad), para que un grupo nunca tape al otro.
  const max = Math.max(1, cfg.maximo);
  let outSlots = pre.length && out.length ? Math.min(out.length, Math.max(1, Math.floor(max / 2))) : Math.min(out.length, max);
  const preSlots = Math.min(pre.length, max - outSlots);
  outSlots = Math.min(out.length, max - preSlots);
  const all = pre.concat(out);
  const picked = pre.slice(0, preSlots).concat(out.slice(0, outSlots));

  if (heroBtn) {
    const first = all[0];
    if (first) {
      heroBtn.href = first.url || ('estreno.html?id=' + encodeURIComponent(first.id));
      heroBtn.textContent = statusOf(first) === 'presave' ? 'Ver el próximo lanzamiento' : 'Escuchar lo nuevo';
    }
  }
  if (!box || !list || !all.length) return;

  const el = (tag, cls, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };
  const fmt = (r) => new Date(r.date).toLocaleDateString('es-MX', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'America/Mexico_City' });
  const shown = picked;

  shown.forEach((r) => {
    const st = statusOf(r);
    const a = el('a', 'release-teaser'); a.href = r.url || ('estreno.html?id=' + encodeURIComponent(r.id));
    if (r.cover) { const i = el('img', 'release-teaser-cover'); i.src = r.cover; i.alt = ''; i.loading = 'lazy'; a.appendChild(i); }
    else a.appendChild(el('span', 'release-teaser-cover release-teaser-ph', String(r.artist).split(/\s+/).map((w) => w[0]).join('').slice(0, 2).toUpperCase()));
    const copy = el('span', 'release-teaser-copy');
    copy.appendChild(el('span', 'tag ' + (st === 'presave' ? 'tag-free' : 'tag-buy'), st === 'presave' ? 'Pre-save' : 'Ya disponible'));
    copy.appendChild(el('span', 'release-teaser-name', r.title));
    const sub = [String(r.artist || '').toUpperCase(), r.type].filter(Boolean).join(' · ');
    const when = st === 'presave' ? (time(r) !== null ? ' · Sale el ' + fmt(r) : ' · Fecha por anunciar') : '';
    copy.appendChild(el('span', 'release-teaser-title', sub + when));
    a.appendChild(copy);
    a.appendChild(el('span', 'release-teaser-cta', st === 'presave' ? 'Ver pre-save →' : 'Escuchar →'));
    list.appendChild(a);
  });

  const t = document.getElementById('anuncios-titulo'), e = document.getElementById('anuncios-eyebrow');
  if (!pre.length && out.length) { if (e) e.textContent = 'Ya disponible'; if (t) t.textContent = 'Lo más reciente'; }
  else if (pre.length && !out.length) { if (e) e.textContent = 'Próximamente'; if (t) t.textContent = pre.length > 1 ? 'Próximos lanzamientos' : 'Próximo lanzamiento'; }
  const mas = document.getElementById('anuncios-mas');
  if (mas && (all.length > shown.length || data.length > shown.length)) mas.hidden = false;
  box.hidden = false;
})();
