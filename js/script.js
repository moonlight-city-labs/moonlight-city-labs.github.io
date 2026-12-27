// Fin de la carga: quita el velo borroso con el indicador de carga (css/style.css)
(function () {
  const raiz = document.documentElement;
  const listo = () => raiz.classList.add('cargado');
  const alTerminar = () => {
    const fuentes = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
    fuentes.then(() => requestAnimationFrame(listo), listo);
  };
  if (document.readyState === 'complete') alTerminar(); else window.addEventListener('load', alTerminar);
  window.addEventListener('pageshow', (e) => { if (e.persisted) listo(); });   // al volver con «atrás»
  setTimeout(listo, 5000);                                                        // por si algo tarda de más
})();

// Moonlight City Labs — interacciones de la página
document.addEventListener('DOMContentLoaded', () => {

  // Año automático en el footer
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();


  // Redes sociales del pie y botón de donaciones: todo sale de datos/redes.js.
  // Las redes vacías no se muestran; si no hay ninguna, no queda ni la fila.
  const R = window.REDES || {};
  const SOLO_HTTP = (u) => typeof u === 'string' && /^https?:\/\//i.test(u.trim());
  const RED_NOMBRES = { instagram: 'Instagram', soundcloud: 'SoundCloud', youtube: 'YouTube', tiktok: 'TikTok', x: 'X', facebook: 'Facebook', discord: 'Discord' };
  document.querySelectorAll('.footer-links[data-redes]').forEach((box) => {
    const redes = Object.keys(RED_NOMBRES).filter((k) => SOLO_HTTP(R[k]));
    if (!redes.length) { box.remove(); return; }
    redes.forEach((k) => {
      const a = document.createElement('a');
      a.href = R[k].trim(); a.target = '_blank'; a.rel = 'noopener'; a.textContent = RED_NOMBRES[k];
      box.appendChild(a);
    });
  });
  document.querySelectorAll('[data-donar]').forEach((bloque) => {
    if (!SOLO_HTTP(R.donar)) { bloque.remove(); return; }
    const a = bloque.querySelector('[data-donar-enlace]');
    if (a) { a.href = R.donar.trim(); a.target = '_blank'; a.rel = 'noopener'; }
    const t = bloque.querySelector('[data-donar-texto]');
    if (t && R.donarTexto) t.textContent = R.donarTexto;
  });

  // Menú móvil
  const navToggle = document.querySelector('.nav-toggle');
  const siteNav = document.querySelector('.site-nav');
  if (navToggle && siteNav) {
    navToggle.addEventListener('click', () => {
      const isOpen = siteNav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });
    siteNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        siteNav.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Submenú del menú ("Plugins" → Generadores / Efectos): en escritorio ya se
  // abre solo con :hover (CSS), pero touch/teclado no disparan :hover,
  // así que el click alterna "is-open" a mano; un click fuera lo cierra.
  document.querySelectorAll('.nav-dropdown-trigger').forEach((trigger) => {
    const item = trigger.closest('.nav-item');
    if (!item) return;
    trigger.addEventListener('click', (event) => {
      event.stopPropagation();
      const isOpen = item.classList.toggle('is-open');
      trigger.setAttribute('aria-expanded', String(isOpen));
    });
  });
  document.addEventListener('click', (event) => {
    document.querySelectorAll('.nav-item.is-open').forEach((item) => {
      if (!item.contains(event.target)) {
        item.classList.remove('is-open');
        const trigger = item.querySelector('.nav-dropdown-trigger');
        if (trigger) trigger.setAttribute('aria-expanded', 'false');
      }
    });
  });

  // Pestañas internas de una página (ej. VST / Colaboradores dentro de
  // Plugins, o Resumen / Colaboradores dentro de Samples): un solo
  // interruptor genérico, reutilizable en cualquier página que tenga
  // .page-tabs + .page-tab-panel con data-tab / data-tab-panel a juego.
  document.querySelectorAll('.page-tabs').forEach((tabs) => {
    const buttons = tabs.querySelectorAll('.page-tab');
    const panels = document.querySelectorAll('.page-tab-panel');
    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.dataset.tab;
        buttons.forEach((b) => b.classList.toggle('is-active', b === btn));
        panels.forEach((panel) => {
          panel.hidden = panel.dataset.tabPanel !== target;
        });
      });
    });
  });

  // Discos: en pantallas táctiles no hay :hover, así que el click
  // alterna la clase "is-active" para que el disco se deslice y gire.
  document.querySelectorAll('.sleeve').forEach((sleeve) => {
    sleeve.addEventListener('click', () => {
      const alreadyActive = sleeve.classList.contains('is-active');
      document.querySelectorAll('.sleeve.is-active').forEach((other) => {
        if (other !== sleeve) other.classList.remove('is-active');
      });
      sleeve.classList.toggle('is-active', !alreadyActive);
    });
  });

});
