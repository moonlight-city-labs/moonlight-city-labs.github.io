// Moonlight City Labs — páginas de pre-lanzamiento (presave y plugin próximamente)
document.addEventListener('DOMContentLoaded', () => {
  const P = window.PRELAUNCH || {};
  const page = document.body.dataset.page; // "album" | "plugin"
  const cfg = page === 'plugin' ? P.plugin : P.album;
  if (!cfg) return;

  // Fecha y pre-save del álbum: la fuente única es el lanzamiento "healing" de
  // datos/lanzamientos.js (así se edita en UN solo lugar). El plugin sale el mismo
  // día que el álbum, salvo que se escriba otra fecha en datos/prelanzamiento.js.
  const hl = (window.LANZAMIENTOS || []).find((r) => r.id === 'healing');
  { const pa = document.querySelector('.pre-artist'); if (pa && hl && hl.artist) pa.textContent = hl.artist; }
  const albumDate = (hl && hl.date) || (P.album && P.album.releaseDate) || null;
  if (page !== 'plugin') {
    cfg.releaseDate = albumDate;
    if (hl && hl.presaveUrl) cfg.presaveUrl = hl.presaveUrl;
  } else if (!cfg.releaseDate) cfg.releaseDate = albumDate;

  const two = (n) => String(n).padStart(2, '0');
  const target = cfg.releaseDate ? new Date(cfg.releaseDate) : null;
  const valid = target && !isNaN(target.getTime());

  // ---- fecha + cuenta regresiva ----
  const dateLine = document.getElementById('pre-date-line');
  const cd = document.getElementById('pre-countdown');
  if (dateLine) {
    dateLine.textContent = valid
      ? new Intl.DateTimeFormat('es-MX', { dateStyle: 'full', timeStyle: 'short', timeZone: 'America/Mexico_City' }).format(target) + ' (hora CDMX)'
      : 'Fecha por anunciar';
  }
  if (cd) {
    if (!valid) { cd.hidden = true; }
    else {
      const els = { d: document.getElementById('pre-days'), h: document.getElementById('pre-hours'), m: document.getElementById('pre-mins'), s: document.getElementById('pre-secs') };
      const tick = () => {
        const left = Math.max(0, target.getTime() - Date.now());
        const s = Math.floor(left / 1000);
        els.d.textContent = two(Math.floor(s / 86400));
        els.h.textContent = two(Math.floor((s % 86400) / 3600));
        els.m.textContent = two(Math.floor((s % 3600) / 60));
        els.s.textContent = two(s % 60);
        if (left === 0 && dateLine) dateLine.textContent = 'Es hoy — muy pronto estará disponible';
      };
      tick();
      setInterval(tick, 1000);
    }
  }

  // ---- álbum: botón de presave, redes y tracklist ----
  if (page === 'album') {
    const btn = document.getElementById('pre-presave');
    if (btn) {
      if (cfg.presaveUrl) { btn.href = cfg.presaveUrl; }
      else {
        btn.removeAttribute('href');
        btn.setAttribute('aria-disabled', 'true');
        btn.classList.add('is-disabled');
        btn.textContent = 'Presave muy pronto';
      }
    }
    const social = document.getElementById('pre-social');
    if (social) {
      let shown = 0;
      social.querySelectorAll('a[data-net]').forEach((a) => {
        const url = (cfg.socials || {})[a.dataset.net];
        if (url) { a.href = url; shown += 1; } else { a.hidden = true; }
      });
      if (!shown) social.hidden = true;
    }
    initSound(cfg);
    const list = document.getElementById('pre-tracks');
    if (list && Array.isArray(cfg.tracks)) {
      list.innerHTML = '';
      cfg.tracks.forEach((title, i) => {
        const li = document.createElement('li');
        li.className = 'pre-track';
        const n = document.createElement('span');
        n.className = 'pre-track-n mono';
        n.textContent = two(i + 1);
        const t = document.createElement('span');
        t.className = 'pre-track-title';
        t.textContent = title;
        li.append(n, t);
        list.append(li);
      });
    }
  }

  // ---- plugin: demo auditiva (el mix del álbum, hecho con INPR-04) ----
  if (page === 'plugin') initDemo(cfg);

  // ---- música de fondo + espectro (solo presave del álbum) ----
  // - Si el navegador bloquea el autoplay (casi siempre), la música arranca
  //   con el primer toque/clic/tecla en cualquier parte de la página.
  // - El espectro es REAL (AnalyserNode) cuando el archivo es del mismo sitio
  //   (GitHub Pages). Si no se puede analizar, se anima un espectro decorativo
  //   para que el audio nunca se quede mudo por intentar analizarlo.
  // - Si el archivo no existe, el reproductor ni aparece.
  function initSound(cfg) {
    const box = document.getElementById('pre-sound');
    const src = cfg.bgm;
    if (!box || !src) return;
    const $ = (id) => document.getElementById(id);
    const toggle = $('pre-sound-toggle'), mute = $('pre-mute'), vol = $('pre-volume'),
          note = $('pre-sound-note'), cv = $('pre-spectrum');
    const reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    const KEY = 'mcl-presave-vol';

    let level = Math.min(1, Math.max(0, typeof cfg.bgmVolume === 'number' ? cfg.bgmVolume : 0.5));
    let muted = false;
    try {
      const saved = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (saved && typeof saved.v === 'number') { level = Math.min(1, Math.max(0, saved.v)); muted = !!saved.m; }
    } catch (e) {}
    const save = () => { try { localStorage.setItem(KEY, JSON.stringify({ v: level, m: muted })); } catch (e) {} };

    const audio = new Audio();
    audio.loop = true; audio.preload = 'auto'; audio.src = src;
    let ready = false, wantPlay = true, waiting = false, fade = 1, fadeTimer = 0;
    let ctx = null, gain = null, an = null, bins = null, graphTried = false;

    const setNote = (t) => { note.textContent = t; };
    const paint = () => {
      const on = !audio.paused;
      box.classList.toggle('is-playing', on);
      box.classList.toggle('is-muted', muted || level === 0);
      toggle.setAttribute('aria-label', on ? 'Pausar música de fondo' : 'Reproducir música de fondo');
      mute.setAttribute('aria-pressed', String(muted));
      mute.setAttribute('aria-label', muted ? 'Activar sonido' : 'Silenciar');
      vol.value = String(Math.round(level * 100));
      if (on) setNote('Mix de Healing · hecho con INPR-04');
      else if (waiting) setNote('Toca la pantalla para activar el sonido');
      else setNote('Música en pausa');
    };
    const out = () => {
      const v = (muted ? 0 : level) * fade;
      if (gain) gain.gain.value = v; else audio.volume = Math.min(1, Math.max(0, v));
    };

    function graph() {
      if (graphTried) return;
      graphTried = true;
      try {
        const same = /^https?:$/.test(location.protocol) && new URL(audio.src, location.href).origin === location.origin;   // en file:// (abrir el HTML desde el disco) el análisis deja el audio mudo
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!same || !AC) return;
        ctx = new AC();
        const node = ctx.createMediaElementSource(audio);
        gain = ctx.createGain();
        an = ctx.createAnalyser(); an.fftSize = 256; an.smoothingTimeConstant = 0.82;
        bins = new Uint8Array(an.frequencyBinCount);
        node.connect(an); node.connect(gain); gain.connect(ctx.destination);
        audio.volume = 1;
      } catch (e) { ctx = gain = an = null; }
    }

    const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
    async function start(fromGesture) {
      if (!ready) return false;
      graph();
      try {
        if (ctx && ctx.state !== 'running') {
          await Promise.race([ctx.resume(), sleep(fromGesture ? 1200 : 350)]);
          if (ctx.state !== 'running') throw new Error('ctx');
        }
        fade = 0; out();
        await audio.play();
      } catch (e) {
        audio.pause(); waiting = wantPlay; paint(); return false;
      }
      waiting = false; paint(); startViz();
      clearInterval(fadeTimer);                       // entrada suave de 1.5 s
      const t0 = performance.now();
      fadeTimer = setInterval(() => {
        fade = Math.min(1, (performance.now() - t0) / 1500); out();
        if (fade >= 1) clearInterval(fadeTimer);
      }, 40);
      return true;
    }

    // ---- espectro: ondas suaves que respiran con la música ----
    // Tres ondas superpuestas (graves / medios / agudos). La altura de cada una
    // sigue la energía de su banda, suavizada con el tiempo REAL transcurrido
    // (sube rápido, baja despacio), así se mueve parejo a cualquier fps.
    const bands = [0.04, 0.03, 0.02];
    const IDLE = [0.04, 0.03, 0.02];
    let raf = 0, ph = 0, lastTs = 0;
    const RANGES = [[1, 6], [6, 24], [24, 80]];
    const color = () => getComputedStyle(box).getPropertyValue('--accent-text').trim() || '#1f5c4c';
    function size() {
      const r = cv.getBoundingClientRect(), d = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = Math.max(1, Math.round(r.width * d)); cv.height = Math.max(1, Math.round(r.height * d));
    }
    function target(t) {
      if (audio.paused) return IDLE;
      if (an && ctx && ctx.state === 'running') {
        an.getByteFrequencyData(bins);
        return RANGES.map(([a0, b0]) => {
          let sum = 0; for (let k = a0; k < b0; k++) sum += bins[k];
          return Math.min(1, Math.pow(sum / ((b0 - a0) * 255), 0.85) * 1.7);
        });
      }                                               // sin análisis: respiración suave
      return [0.55 + 0.3 * Math.sin(t * 0.9), 0.45 + 0.3 * Math.sin(t * 1.3 + 1.7), 0.35 + 0.25 * Math.sin(t * 1.9 + 3.1)];
    }
    function frame(ts) {
      raf = 0;
      const dt = Math.min(0.05, lastTs ? (ts - lastTs) / 1000 : 0.016); lastTs = ts;
      const tg = target(ts / 1000);
      for (let i = 0; i < 3; i++) {
        const tau = tg[i] > bands[i] ? 0.08 : 0.38;   // ataque rápido, caída lenta
        bands[i] += (tg[i] - bands[i]) * (1 - Math.exp(-dt / tau));
      }
      ph += dt * (reduce ? 0.5 : 1.6 + 2.2 * (bands[0] + bands[1]) / 2);
      draw();
      const settled = audio.paused && bands.every((v, i) => Math.abs(v - IDLE[i]) < 0.006);
      if (!settled && !document.hidden) raf = requestAnimationFrame(frame); else lastTs = 0;
    }
    function draw() {
      const g = cv.getContext('2d'), w = cv.width, h = cv.height, d = h / 30;
      g.clearRect(0, 0, w, h);
      g.strokeStyle = color(); g.lineJoin = 'round'; g.lineCap = 'round';
      const layers = [
        { f: 1.4, sp: 1.0, a: bands[0], lw: 2.2, al: 0.95 },
        { f: 2.3, sp: -1.3, a: bands[1], lw: 1.7, al: 0.6 },
        { f: 3.6, sp: 1.9, a: bands[2], lw: 1.3, al: 0.38 },
      ];
      for (let j = 0; j < layers.length; j++) {
        const L = layers[j]; g.globalAlpha = L.al; g.lineWidth = L.lw * d; g.beginPath();
        for (let x = 0; x <= w; x += 2) {
          const u = x / w, taper = Math.pow(Math.sin(Math.PI * u), 1.3);
          const y = h / 2 + Math.sin(u * Math.PI * 2 * L.f + ph * L.sp + j * 1.7) * (h * 0.44 * Math.max(0.03, L.a)) * taper;
          if (x === 0) g.moveTo(x, y); else g.lineTo(x, y);
        }
        g.stroke();
      }
      g.globalAlpha = 1;
    }
    function startViz() { if (!raf) raf = requestAnimationFrame(frame); }
    window.addEventListener('resize', () => { size(); draw(); startViz(); });
    document.addEventListener('visibilitychange', () => { if (!document.hidden) startViz(); });

    // ---- controles ----
    toggle.addEventListener('click', async () => {
      if (!audio.paused) { wantPlay = false; waiting = false; audio.pause(); paint(); startViz(); return; }
      wantPlay = true; await start(true);
    });
    mute.addEventListener('click', () => {
      if (muted || level === 0) { muted = false; if (level === 0) level = 0.5; } else { muted = true; }
      save(); out(); paint();
    });
    vol.addEventListener('input', () => {
      level = Number(vol.value) / 100; muted = false; save(); out(); paint();
    });
    audio.addEventListener('pause', () => { paint(); startViz(); });
    audio.addEventListener('ended', () => paint());

    // el navegador casi nunca deja sonar sin un toque: el primero lo activa
    const kick = (ev) => {
      if (!waiting || !wantPlay || box.contains(ev.target)) return;
      start(true).then((ok) => { if (ok) off(); });
    };
    const evs = ['pointerdown', 'keydown', 'touchend'];
    const off = () => evs.forEach((e) => document.removeEventListener(e, kick, true));
    evs.forEach((e) => document.addEventListener(e, kick, true));

    // ---- arranque: solo aparece si el archivo existe ----
    audio.addEventListener('error', () => { box.hidden = true; off(); });
    audio.addEventListener('canplay', async () => {
      if (ready) return;
      ready = true; box.hidden = false; size(); out(); paint(); draw();
      if (!(await start(false))) { waiting = true; paint(); }
    }, { once: true });
    audio.load();
  }
  // Reproductor simple de la demo del plugin: play/pausa, barra de avance y
  // tiempo. No suena solo: solo con el botón. Si el archivo no existe, la
  // sección entera se oculta.
  function initDemo(c) {
    const box = document.getElementById('pre-demo');
    if (!box || !c.demo) return;
    const btn = document.getElementById('pre-demo-toggle'), seek = document.getElementById('pre-demo-seek'),
          cur = document.getElementById('pre-demo-cur'), dur = document.getElementById('pre-demo-dur');
    const fmt = (t) => { t = Math.max(0, Math.floor(t || 0)); return Math.floor(t / 60) + ':' + two(t % 60); };
    const audio = new Audio();
    audio.preload = 'metadata'; audio.src = c.demo;
    let dragging = false;
    const paint = () => {
      box.classList.toggle('is-playing', !audio.paused);
      btn.setAttribute('aria-label', audio.paused ? 'Reproducir demo' : 'Pausar demo');
      cur.textContent = fmt(audio.currentTime);
      if (audio.duration && !dragging) seek.value = String(Math.round((audio.currentTime / audio.duration) * 1000));
      seek.style.setProperty('--p', (Number(seek.value) / 10) + '%');
    };
    btn.addEventListener('click', () => { if (audio.paused) audio.play().catch(() => {}); else audio.pause(); });
    seek.addEventListener('input', () => { dragging = true; if (audio.duration) cur.textContent = fmt((seek.value / 1000) * audio.duration); seek.style.setProperty('--p', (Number(seek.value) / 10) + '%'); });
    seek.addEventListener('change', () => { if (audio.duration) audio.currentTime = (seek.value / 1000) * audio.duration; dragging = false; paint(); });
    ['play', 'pause', 'timeupdate', 'ended'].forEach((e) => audio.addEventListener(e, paint));
    audio.addEventListener('loadedmetadata', () => { dur.textContent = fmt(audio.duration); paint(); });
    audio.addEventListener('error', () => { box.hidden = true; });
    audio.load();
  }
});
