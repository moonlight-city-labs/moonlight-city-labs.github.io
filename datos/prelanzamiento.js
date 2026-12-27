/* ══════════════════════════════════════════════════════════════════
   ARCHIVO: datos/prelanzamiento.js
   QUÉ CONTROLA: las dos páginas públicas ANTES del lanzamiento: pre-save del álbum y "Plugin próximamente".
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
   ⚠ LA FECHA DEL ÁLBUM Y EL ENLACE DE PRE-SAVE YA NO SE EDITAN AQUÍ.
   Viven en UN solo lugar: datos/lanzamientos.js, en el lanzamiento "healing":
     date        22 de enero de 2027  ->  "2027-01-22T00:00:00-06:00"
     presaveUrl  pega ahí el enlace que te dé Amuse. Mientras esté vacío ("")
                 el botón dice "Presave muy pronto"; en cuanto lo llenas, el botón
                 pasa solo a "Presave" con ese enlace. No hay que tocar nada más.

   QUÉ SE EDITA AQUÍ
     socials      redes del artista (Alexderan). Las que dejes "" no se muestran
     betaEmail    correo para la beta del plugin
     plugin.releaseDate  (opcional) solo si el plugin sale otro día que el álbum
   NO CAMBIAR: bgm, demo ni bgmVolume (música de fondo del pre-save).

   SEGURIDAD: este archivo es PÚBLICO. Nunca pongas aquí audios, arte o
   textos del libro, ni enlaces de descarga del plugin.
   ══════════════════════════════════════════════════════════════════ */
window.PRELAUNCH = {
  album: {
    title: "Healing",            // nombre PROVISIONAL, igual que en RELEASE.title
    artist: "ALEXDERAN",
    bgm: "assets/presave/healing-demo.mp3",   // música de fondo del presave
    bgmVolume: 0.5,
    socials: {
      facebook: "https://www.facebook.com/alexderandub",
      instagram: "https://www.instagram.com/alexderan_music/",
      x: "https://x.com/alexderan_music",
    },
    // Los títulos ya son públicos desde el presave
    tracks: [
      "Fault Tolerance", "Loudness (Patch)", "RI-BU", "SynthBloom",
      "Hysteresis", "Motherboard", "Hidden (VIP)", "Courage",
      "Sentient Pulse (LIFE)", "Ascend", "Half Moon Nightmares (Bonus Track)",
    ],
  },
  plugin: {
    name: "Inertia Protocol - 04",
    releaseDate: "",   // vacío = sale el mismo día que el álbum. Solo llénalo si el plugin sale otro día
    betaEmail: "mlight.cityteam@gmail.com",
    demo: "assets/presave/healing-demo.mp3",   // el mismo mix del presave, como demo del plugin
  },
};
