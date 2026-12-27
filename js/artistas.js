// Moonlight City Labs — vitrina de artistas (LÓGICA: no necesitas editar este archivo).
// Los artistas se editan en datos/artistas.js
document.addEventListener('DOMContentLoaded', () => {
  const grid = document.getElementById('artist-grid');
  if (!grid) return;

  const slug = (n) => String(n).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  // Alexderan siempre va al final de todos los artistas
  const lista = (window.ARTISTS || []).slice();
  const esAlex = (a) => String(a.name).toLowerCase() === 'alexderan';
  lista.sort((a, b) => esAlex(a) - esAlex(b));
  lista.forEach((artist) => {
    const tile = document.createElement('a');
    tile.className = 'artist-tile';
    tile.style.setProperty('--hue', artist.hue);
    tile.href = 'artista.html?a=' + encodeURIComponent(slug(artist.name));
    tile.innerHTML = `
      <span class="artist-avatar" aria-hidden="true">
        <span class="artist-initials"></span>
      </span>
      <span class="artist-name"></span>
    `;
    tile.querySelector('.artist-initials').textContent = artist.initials;
    tile.querySelector('.artist-name').textContent = artist.name;
    if (artist.foto) {
      const url = 'assets/img/artistas/' + encodeURIComponent(artist.foto);
      const probe = new Image();
      probe.onload = () => {
        const av = tile.querySelector('.artist-avatar');
        av.style.backgroundImage = "url('" + url + "')";
        av.classList.add('has-photo');
      };
      probe.src = url;
    }
    grid.appendChild(tile);
  });
});
