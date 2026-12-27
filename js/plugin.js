// Moonlight City Labs — página de un plugin nuevo (plugin.html?id=…).
// Se arma sola con los datos de datos/plugins.js (no se edita). INPR-04 tiene su propia página (vst.html).
// Dos estados, según el campo "date" del plugin:
//   • fecha futura  → "Próximamente" con contador de días (la descarga NO se ofrece)
//   • sin fecha o ya pasada → "Lanzamiento" (con botón de descarga cuando hay enlace)
(function () {
  const box = document.getElementById('pz');
  if (!box) return;
  const data = window.PLUGINS || [];
  const id = new URLSearchParams(location.search).get('id');
  const p = data.find((x) => x.id === id);
  const el = (tag, cls, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };
  const fmtFecha = (t) => new Intl.DateTimeFormat('es-MX', { dateStyle: 'full', timeStyle: 'short', timeZone: 'America/Mexico_City' }).format(new Date(t));
  const two = (n) => String(n).padStart(2, '0');
  if (!p) {
    box.replaceChildren(el('p', 'lz-empty', 'No encontramos ese plugin.'));
    const back = el('a', 'btn btn-outline', 'Ver todos los plugins'); back.href = 'plugins.html'; box.appendChild(back);
    return;
  }
  if (p.url) { location.replace(p.url); return; }
  const tema = window.lzTema ? window.lzTema(p) : null;
  if (tema) { window.lzAplicar(document.body, tema); document.body.classList.add('lz-themed'); }
  document.title = p.name + ' — Moonlight City Labs';

  const t0 = p.date ? new Date(p.date).getTime() : NaN;
  const pronto = !isNaN(t0) && t0 > Date.now();          // ¿todavía no sale?
  const tipo = p.type === 'efecto' ? 'Efecto' : 'Generador';
  const frag = document.createDocumentFragment();

  // ---------- hero ----------
  const hero = el('section', 'vst-hero pz-hero');
  const bg = el('div', 'vst-hero-bg'); bg.setAttribute('aria-hidden', 'true');
  const fondo = p.hero || p.image;
  if (fondo) bg.style.backgroundImage = "url('" + encodeURI(fondo) + "')"; else bg.classList.add('is-empty');
  const fade = el('div', 'vst-hero-fade'); fade.setAttribute('aria-hidden', 'true');
  const copy = el('div', 'vst-hero-copy');
  const eb = [pronto ? 'Próximamente' : tipo, p.formats].filter(Boolean).join(' · ');
  copy.appendChild(el('p', 'eyebrow' + (pronto ? ' pz-eyebrow-soon' : ''), eb));
  copy.appendChild(el('h1', null, p.name));
  if (p.tagline) copy.appendChild(el('p', 'vst-tagline', p.tagline));
  if (p.desc) copy.appendChild(el('p', 'hero-copy', p.desc));

  let timer = null;
  if (pronto) {
    const row = el('div', 'pz-count'); row.setAttribute('role', 'timer');
    const num = {};
    [['d', 'días'], ['h', 'hrs'], ['m', 'min'], ['s', 'seg']].forEach(([k, n]) => {
      const u = el('div', 'pz-count-unit'); num[k] = el('b', null, '00'); u.append(num[k], el('span', null, n)); row.appendChild(u);
    });
    copy.appendChild(row);
    copy.appendChild(el('p', 'pz-date mono', fmtFecha(t0) + ' (hora CDMX)'));
    const tick = () => {
      const left = Math.max(0, t0 - Date.now()), s = Math.floor(left / 1000);
      num.d.textContent = two(Math.floor(s / 86400)); num.h.textContent = two(Math.floor((s % 86400) / 3600));
      num.m.textContent = two(Math.floor((s % 3600) / 60)); num.s.textContent = two(s % 60);
      if (left === 0) { clearInterval(timer); location.reload(); }   // llegó el día: la página pasa sola a "lanzamiento"
    };
    timer = setInterval(tick, 1000); tick();
  }

  const acts = el('div', 'hero-actions');
  const hayCapturas = (p.shots && p.shots.length) > 0;
  const hayReq = (p.requisitos && p.requisitos.length) > 0;
  if (!pronto) {
    if (p.downloadUrl) { const a = el('a', 'btn btn-primary vst-glow', 'Descargar ' + p.name); a.href = p.downloadUrl; a.target = '_blank'; a.rel = 'noopener'; acts.appendChild(a); }
    else acts.appendChild(el('span', 'btn btn-outline pz-disabled', 'Descarga próximamente'));
    if (hayReq) { const a = el('a', 'btn btn-ghost', 'Ver requisitos'); a.href = '#requisitos'; acts.appendChild(a); }
  } else if (hayCapturas) {
    const a = el('a', 'btn btn-primary vst-glow', 'Ver capturas'); a.href = '#capturas'; acts.appendChild(a);
  }
  if (acts.children.length) copy.appendChild(acts);
  const badges = (p.badges && p.badges.length) ? p.badges : [];
  if (badges.length) { const ul = el('ul', 'vst-badges'); badges.forEach((b) => ul.appendChild(el('li', null, b))); copy.appendChild(ul); }
  hero.append(bg, fade, copy);
  frag.appendChild(hero);

  // ---------- secciones de características (tarjetas, con imagen opcional) ----------
  const secciones = (p.secciones && p.secciones.length) ? p.secciones : (p.features && p.features.length ? [{ titulo: 'Características', items: p.features.map((f) => ({ titulo: f })) }] : []);
  secciones.forEach((sec) => {
    const s = el('section', 'vst-section');
    const head = el('div', 'section-head');
    if (sec.etiqueta) head.appendChild(el('p', 'eyebrow', sec.etiqueta));
    if (sec.titulo) head.appendChild(el('h2', null, sec.titulo));
    if (sec.texto) head.appendChild(el('p', 'section-copy', sec.texto));
    s.appendChild(head);
    if (sec.imagen) {
      const f = el('figure', 'pz-feature-img'); const i = el('img'); i.src = sec.imagen; i.alt = sec.titulo || p.name; i.loading = 'lazy'; f.appendChild(i);
      if (sec.pie) f.appendChild(el('figcaption', null, sec.pie)); s.appendChild(f);
    }
    if (sec.items && sec.items.length) {
      const g = el('div', 'vst-feature-grid');
      sec.items.forEach((it) => {
        const a = el('article', 'vst-feature-card');
        if (it.etiqueta) a.appendChild(el('p', 'tag vst-tag', it.etiqueta));
        a.appendChild(el('h3', null, it.titulo || ''));
        if (it.texto) a.appendChild(el('p', null, it.texto));
        g.appendChild(a);
      });
      s.appendChild(g);
    }
    frag.appendChild(s);
  });

  // ---------- capturas ----------
  if (hayCapturas) {
    const s = el('section', 'vst-section vst-gallery-section'); s.id = 'capturas';
    const head = el('div', 'section-head'); head.append(el('p', 'eyebrow', 'Interfaz'), el('h2', null, 'Así se ve ' + p.name)); s.appendChild(head);
    const shots = p.shots.map((x) => (typeof x === 'string' ? { imagen: x, texto: '' } : x));
    const [first, ...rest] = shots;
    const f = el('figure', 'vst-gallery-hero'); const i = el('img'); i.src = first.imagen; i.alt = first.texto || p.name; i.loading = 'lazy'; f.appendChild(i);
    if (first.texto) f.appendChild(el('figcaption', null, first.texto)); s.appendChild(f);
    if (rest.length) {
      const g = el('div', 'vst-gallery-grid');
      rest.forEach((x) => {
        const c = el('figure', 'vst-gallery-card'); const im = el('img'); im.src = x.imagen; im.alt = x.texto || p.name; im.loading = 'lazy'; c.appendChild(im);
        if (x.texto) c.appendChild(el('figcaption', null, x.texto)); g.appendChild(c);
      });
      s.appendChild(g);
    }
    frag.appendChild(s);
  }

  // ---------- requisitos ----------
  if (hayReq) {
    const s = el('section', 'vst-section vst-specs'); s.id = 'requisitos';
    const head = el('div', 'section-head'); head.append(el('p', 'eyebrow', 'Ficha técnica'), el('h2', null, 'Requisitos')); s.appendChild(head);
    const g = el('div', 'vst-specs-grid mono');
    p.requisitos.forEach((r) => { const c = el('div', 'vst-spec'); c.append(el('span', 'vst-spec-label', r.etiqueta || ''), el('span', null, r.valor || '')); g.appendChild(c); });
    s.appendChild(g);
    if (!pronto && p.downloadUrl) {
      const cta = el('div', 'hero-actions vst-specs-cta'); const a = el('a', 'btn btn-primary vst-glow', 'Descargar ' + p.name);
      a.href = p.downloadUrl; a.target = '_blank'; a.rel = 'noopener'; cta.appendChild(a); s.appendChild(cta);
    }
    frag.appendChild(s);
  }
  if (pronto) {
    const n = el('section', 'vst-section'); n.appendChild(el('p', 'pz-soon-note', p.free ? 'Falta poco para su lanzamiento. Este plugin será gratuito.' : 'Falta poco para su lanzamiento.'));
    frag.appendChild(n);
  }
  box.replaceChildren(frag);
})();
