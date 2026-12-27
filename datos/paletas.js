/* ══════════════════════════════════════════════════════════════════
   ARCHIVO: datos/paletas.js
   QUÉ CONTROLA: las paletas de colores listas para usar en lanzamientos
   y plugins. Una paleta se elige con  paleta: "nombre"  en
   datos/lanzamientos.js o datos/plugins.js, y con  modo: "oscuro"  o
   modo: "claro"  se elige si el fondo es oscuro o claro.
   ──────────────────────────────────────────────────────────────────
   ANTES DE EDITAR (reglas de oro)
   • Abre este archivo con el Bloc de notas o VS Code. NO uses Word.
   • Cambia SOLO el texto entre comillas "..." (los códigos de color).
   • Cada paleta va entre llaves { } y TERMINA con una coma ,
   • No borres comillas, comas ni llaves.
   • Al terminar, abre datos/revisar.html con doble clic: debe decir "Todo en orden".
   ──────────────────────────────────────────────────────────────────
   CADA PALETA TIENE
     acento     color de botones y detalles (el que más identifica a la paleta)
     acento2    (opcional) segundo color de detalle (etiquetas secundarias)
     oscuro     { fondo, texto }  cómo se ve con modo "oscuro"
     claro      { fondo, texto }  cómo se ve con modo "claro"
   Los colores son códigos HEX de 6 caracteres con # (ej. "#ff4d6d").
   Con esos pocos colores el sitio calcula solo tarjetas, bordes y textos suaves.

   PARA AGREGAR UNA PALETA: copia la PLANTILLA, pégala antes de la línea "};"
     y cámbiale el nombre (sin espacios ni acentos) y los colores.
   PARA EDITAR: busca el nombre (Ctrl+F) y cambia los códigos.
   PARA QUITAR: borra de su nombre hasta su "},". (Antes asegúrate de que
     ningún lanzamiento o plugin la use: revisar.html te avisa.)

   PLANTILLA (copia desde aquí)
   nombre: { acento: "#ff4d6d", acento2: "", oscuro: { fondo: "#101820", texto: "#f2f2f2" }, claro: { fondo: "#f6f3ee", texto: "#1b1b1b" } },
   (hasta aquí)

   PALETAS ESPECIALES
     sitio    los colores normales del sitio (se usa si eliges solo un modo)
     inpr04   la paleta del plugin INPR-04: la de su skin por defecto
              (gris carbón con dorado)
     lima     la paleta ORIGINAL de la página de INPR-04 (verde lima y cian),
              guardada por si quieres volver a ella
   ══════════════════════════════════════════════════════════════════ */
window.PALETAS = {
  sitio:      { acento: "#3e9b82", oscuro: { fondo: "#0a0a0a", texto: "#f5f5f5" }, claro: { fondo: "#f3f4f2", texto: "#15181a" } },
  inpr04:     { acento: "#d4b45a", acento2: "#4fbfbf", oscuro: { fondo: "#101010", texto: "#efefef" }, claro: { fondo: "#eeebe3", texto: "#1a1a18" } },
  lima:       { acento: "#baff3d", acento2: "#35f0e0", oscuro: { fondo: "#0a0a0a", texto: "#f5f5f5" }, claro: { fondo: "#f2f5ec", texto: "#14180d" } },

  medianoche: { acento: "#5b8cff", oscuro: { fondo: "#0b1220", texto: "#e8ecf5" }, claro: { fondo: "#eef2fb", texto: "#101828" } },
  neon:       { acento: "#ff3df2", oscuro: { fondo: "#0d0614", texto: "#f4eaff" }, claro: { fondo: "#faf0ff", texto: "#240a2e" } },
  fuego:      { acento: "#ff6a2b", oscuro: { fondo: "#140807", texto: "#fff1e8" }, claro: { fondo: "#fff4ec", texto: "#2a0f06" } },
  bosque:     { acento: "#3ddc97", oscuro: { fondo: "#07120d", texto: "#e9f5ee" }, claro: { fondo: "#edf7f1", texto: "#0c2218" } },
  atardecer:  { acento: "#ffb347", oscuro: { fondo: "#1a0f1f", texto: "#fff0e6" }, claro: { fondo: "#fff3e6", texto: "#2b1630" } },
  marfil:     { acento: "#b3412d", oscuro: { fondo: "#1c1a17", texto: "#f4efe6" }, claro: { fondo: "#f4efe6", texto: "#1c1a17" } },
  nivoryth: { acento: "#82c0ec", acento2: "#dea845", oscuro: { fondo: "#0e0f11", texto: "#e8eaed" }, claro: { fondo: "#f4f5f7", texto: "#14171a" } },
  peakshorn: { acento: "#7db8e2", acento2: "#ef5560", oscuro: { fondo: "#161719", texto: "#e8eaed" }, claro: { fondo: "#f3f4f6", texto: "#15171a" } },
  peakthrone: { acento: "#8ccfff", acento2: "#ff5a64", oscuro: { fondo: "#161719", texto: "#e8eaed" }, claro: { fondo: "#f3f4f6", texto: "#15171a" } },
  ryvonta: { acento: "#7ce0c3", acento2: "#8ccfff", oscuro: { fondo: "#0e0f11", texto: "#e8eaed" }, claro: { fondo: "#f3f5f5", texto: "#14181a" } },
  trigrave: { acento: "#ff5a1f", acento2: "#d5b84a", oscuro: { fondo: "#131313", texto: "#ece8e2" }, claro: { fondo: "#f5f2ee", texto: "#1a1612" } },
};
