/* ══════════════════════════════════════════════════════════════════
   ARCHIVO: datos/redes.js
   QUÉ CONTROLA: las redes sociales de Moonlight City Labs (pie de TODAS las
   páginas) y el botón de donaciones.
   ──────────────────────────────────────────────────────────────────
   CÓMO SE USA (30 segundos)
     1. Abre este archivo con el Bloc de notas o VS Code (nunca Word).
     2. Pega el enlace completo entre las comillas de la red que quieras
        mostrar. Ejemplo:   instagram: "https://www.instagram.com/mi_cuenta/",
     3. Las que dejes vacías ("") NO aparecen. Si no hay ninguna, el pie
        de la página no muestra la fila de redes. No hay que tocar nada más.
     4. Guarda y abre datos/revisar.html: debe decir "Todo en orden".

   DONACIONES (opcional)
     donar        enlace de tu página de apoyo (Ko-fi, Buy Me a Coffee, PayPal.me,
                  Patreon…). Mientras esté vacío ("") la sección de apoyo NO se ve
                  en ninguna página. Al llenarlo, aparece sola en el inicio y en
                  la descarga de cada plugin. Las descargas siguen siendo gratis.
     donarTexto   (opcional) el mensaje que acompaña al botón.
   ══════════════════════════════════════════════════════════════════ */
window.REDES = {
  instagram:  "",
  soundcloud: "",
  youtube:    "",
  tiktok:     "",
  x:          "",
  facebook:   "",
  discord:    "",

  donar: "",
  donarTexto: "Todo lo que hacemos es gratis. Si te sirve y quieres apoyar el proyecto, puedes dejar una aportación voluntaria. Si no, sin problema: descarga y disfruta.",
};
