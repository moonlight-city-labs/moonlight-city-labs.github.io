// Moonlight City Labs — colores de un lanzamiento o plugin (paleta, modo y colores propios).
// No necesitas editar este archivo: las paletas viven en datos/paletas.js y se
// eligen en datos/lanzamientos.js y datos/plugins.js.
(function () {
  const HEX = /^#[0-9a-fA-F]{6}$/;
  const ok = (v) => (typeof v === 'string' && HEX.test(v) ? v : '');
  const lum = (hex) => {
    const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
      .map((v) => (v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4)));
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
  };
  // Devuelve { fondo, texto, acento, acento2, modo } o null si no hay nada que cambiar.
  window.lzTema = function (item) {
    const modo = item.modo === 'claro' ? 'claro' : 'oscuro';
    const quiere = item.paleta || item.modo || (item.colores && Object.values(item.colores).some(Boolean));
    if (!quiere) return null;
    const pal = (window.PALETAS && (window.PALETAS[item.paleta] || window.PALETAS.sitio)) || {};
    const v = pal[modo] || {};
    const own = item.colores || {};
    return {
      modo: modo,
      fondo: ok(own.fondo) || ok(v.fondo),
      texto: ok(own.texto) || ok(v.texto),
      acento: ok(own.acento) || ok(pal.acento),
      acento2: ok(own.acento2) || ok(pal.acento2),
    };
  };
  window.lzLum = lum;
  window.lzContraste = function (a, b) { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
  // Aplica el tema a un elemento (variables CSS que ya usa todo el sitio).
  window.lzAplicar = function (el, t, soloVariables) {
    if (!t) return;
    const st = el.style;
    if (t.fondo) st.setProperty('--bg', t.fondo);
    if (t.texto) st.setProperty('--fg', t.texto);
    st.setProperty('--surface', 'color-mix(in srgb, var(--bg) 93%, var(--fg))');
    st.setProperty('--surface-2', 'color-mix(in srgb, var(--bg) 86%, var(--fg))');
    st.setProperty('--border', 'color-mix(in srgb, var(--bg) 78%, var(--fg))');
    st.setProperty('--fg-dim', 'color-mix(in srgb, var(--fg) 68%, var(--bg))');
    if (t.acento) {
      // sobre fondo claro, un acento muy claro se oscurece un poco para el texto
      const legible = t.fondo && lum(t.fondo) > 0.5 && window.lzContraste(t.acento, t.fondo) < 3;
      st.setProperty('--accent', t.acento);
      st.setProperty('--accent-bright', 'color-mix(in srgb, ' + t.acento + ' 80%, ' + (t.modo === 'claro' ? 'black' : 'white') + ')');
      st.setProperty('--accent-text', legible ? 'color-mix(in srgb, ' + t.acento + ' 55%, black)' : t.acento);
      st.setProperty('--on-accent', lum(t.acento) > 0.4 ? '#111111' : '#ffffff');
    }
    if (t.acento2) st.setProperty('--accent-cyan', t.acento2);
    // En <html> solo van las variables: si se pintara su fondo, taparía imágenes de fondo de la página.
    if (t.fondo && !soloVariables) { st.background = t.fondo; st.color = t.texto || ''; }
  };
  // Atajo para páginas de plugin con diseño propio: window.lzPaginaPlugin('id-del-plugin')
  window.lzPaginaPlugin = function (id) {
    const p = (window.PLUGINS || []).find((x) => x.id === id);
    const t = p ? window.lzTema(p) : null;
    if (t) { window.lzAplicar(document.documentElement, t, true); document.documentElement.classList.add('lz-themed'); }
  };
})();
