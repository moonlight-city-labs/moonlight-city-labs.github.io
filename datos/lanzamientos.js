/* ══════════════════════════════════════════════════════════════════
   ARCHIVO: datos/lanzamientos.js
   QUÉ CONTROLA: la página "Lanzamientos" (agrupada por artista) y la página de cada lanzamiento.
   ──────────────────────────────────────────────────────────────────
   ANTES DE EDITAR (reglas de oro)
   • Abre este archivo con el Bloc de notas o con VS Code. NO uses Word.
   • Cambia SOLO el texto que está entre comillas "..." y los números.
   • Cada elemento va entre llaves { } y TERMINA con una coma ,
   • No borres comillas, comas ni llaves. Si dudas, copia y pega un
     elemento existente y cámbiale los textos.
   • Dentro de un texto no uses comillas dobles ("). Usa comillas simples (').
   • Al terminar, abre datos/revisar.html con doble clic: debe decir
     "Todo en orden". Si marca un error, te dice en qué archivo y qué elemento.
   ──────────────────────────────────────────────────────────────────
   PARA AGREGAR UN LANZAMIENTO (tuyo o de un artista colaborador)
     1. Copia la PLANTILLA de abajo (de "{" a "},").
     2. Pégala justo ANTES de la línea "];" del final.
     3. Llena los campos. Si el artista ya tiene otros lanzamientos, escribe su
        nombre EXACTAMENTE igual: así quedan juntos bajo el mismo artista.
     4. Pon la portada en assets/img/lanzamientos/ y escribe su ruta en "cover".
     5. Abre datos/revisar.html para comprobar.
   CUANDO SE PUBLICA EL LANZAMIENTO OFICIAL: llena "links" con los enlaces de
     escucha. No hay que cambiar nada más: al llegar la fecha pasa solo de
     "Pre-save" a "Ya disponible" (si quieres forzarlo, pon status: "out").
   PARA EDITAR: busca el título (Ctrl+F). PARA QUITAR: borra de "{" a "},".

   ANUNCIOS EN EL INICIO — cómo funciona (automático, no hay que tocar el inicio)
     • Cada lanzamiento sale en SU PROPIA tarjeta: uno nunca tapa a otro.
     • Con fecha futura → tarjeta "Pre-save" (con su fecha). El que sale antes va arriba.
     • Al llegar la fecha → pasa solo a "Ya disponible" (sin fecha) y se queda en el
       inicio unos días (diasNovedad, al final de este archivo). Después deja el inicio
       pero sigue en la página Lanzamientos.
     • Si hay más tarjetas que "maximo", aparece "Ver todos los lanzamientos".

   CAMPOS
     id          identificador corto, sin espacios ni acentos, único (ej. "neon-rain")
     title       nombre del lanzamiento
     artist      artista (igual en todos sus lanzamientos)
     type        "Álbum", "EP" o "Sencillo"
     date        fecha y hora de salida: "AAAA-MM-DDTHH:MM:SS-06:00"
                 (-06:00 = hora de Ciudad de México). Ej: "2027-03-05T00:00:00-06:00"
     status      (opcional) "presave" o "out" para forzar el estado
     cover       portada cuadrada (ruta). "" = se muestra un cuadro con iniciales
     desc        una o dos líneas
     url         SOLO para el álbum Healing (tiene página propia). Los demás: ""
     presaveUrl  enlace de pre-save del distribuidor. "" = "Pre-save muy pronto"
     links       enlaces de escucha: spotify, apple, youtube, soundcloud,
                 bandcamp, otro. Los que no tengas déjalos en ""
     tracks      (opcional) lista de títulos de las canciones
     paleta      (opcional) nombre de una paleta de datos/paletas.js
                 (ej. "neon"). "" = los colores normales del sitio
     modo        (opcional) "oscuro" o "claro": si el fondo es oscuro o claro
     colores     (opcional) colores propios, que mandan sobre la paleta:
                 { fondo: "#101820", texto: "#f2f2f2", acento: "#ff4d6d" }
                 Cada color es un código HEX de 6 caracteres con # al inicio.
                 Con solo 3 colores la página calcula el resto sola.
                 Deja "" en los que no quieras cambiar. Para sacar un código
                 HEX: busca "selector de color" en Google o usa cualquier
                 programa de diseño y copia el valor.
                 La página del álbum Healing no usa esto (tiene su propio diseño).

   PLANTILLA (copia desde aquí)
   {
     id: "nombre-corto",
     title: "Título del lanzamiento",
     artist: "Nombre del artista",
     type: "Sencillo",
     date: "2027-03-05T00:00:00-06:00",
     status: "",
     cover: "assets/img/lanzamientos/nombre-corto.webp",
     desc: "Una línea sobre el lanzamiento.",
     url: "",
     presaveUrl: "",
     links: { spotify: "", apple: "", youtube: "", soundcloud: "", bandcamp: "", otro: "" },
     tracks: [],
     paleta: "",
     modo: "",
     colores: { fondo: "", texto: "", acento: "" },
   },
   (hasta aquí)
   ══════════════════════════════════════════════════════════════════ */
window.LANZAMIENTOS = [
  {
    id: "healing",
    title: "Healing",
    artist: "Alexderan",
    type: "Álbum",
    date: "2027-01-22T00:00:00-06:00",   // FECHA OFICIAL: 22 de enero de 2027. Es la única fecha del álbum (la usan el pre-save, el plugin y el inicio)
    status: "",
    cover: "assets/img/lanzamientos/healing-cover.webp",
    desc: "El álbum de Alexderan: once canciones y un viaje de principio a fin.",
    url: "lanzamiento.html",             // NO CAMBIAR: es la página propia del álbum
    presaveUrl: "https://share.amuse.io/album/alexderan-healing",   // ← AQUÍ pega el enlace de pre-save que te dé Amuse (entre las comillas). Con eso el botón del pre-save se activa solo
    links: { spotify: "", apple: "", youtube: "", soundcloud: "", bandcamp: "", otro: "" },   // ← EL DÍA DEL LANZAMIENTO pega aquí los enlaces de escucha; los vacíos no se muestran y los botones de la página del álbum se llenan solos
    tracks: [],
    paleta: "",
    modo: "",
    colores: {},
  },

  // ↓↓ Pega aquí los lanzamientos nuevos ↓↓

];

// ── ANUNCIOS DEL INICIO (la página principal) ─────────────────────
//   maximo        cuántas tarjetas de lanzamientos caben a la vez en el inicio
//   diasNovedad   cuántos días después de salir un lanzamiento sigue anunciado en el inicio
// Siempre conviven: los pre-save (el que sale antes, arriba) y los recién publicados.
window.LZ_INICIO = { maximo: 4, diasNovedad: 45 };
