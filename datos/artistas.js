/* ══════════════════════════════════════════════════════════════════
   ARCHIVO: datos/artistas.js
   QUÉ CONTROLA: la vitrina de la página "Artistas" (los artistas que forman parte de la comunidad).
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
   PARA AGREGAR UN ARTISTA
     1. Copia la PLANTILLA (una sola línea) y pégala ANTES de la línea "];".
     2. Llena los campos.
     3. Abre datos/revisar.html para comprobar.
   PARA EDITAR: busca el nombre (Ctrl+F). PARA QUITAR: borra su línea completa.

   CAMPOS (los marcados "opcional" puedes dejarlos como "")
     name      nombre artístico, tal como el artista lo escribe (mayúsculas incluidas).
               Escríbelo IGUAL en todos los archivos de datos
     genres    opcional: géneros que produce, separados por " · "  (ej. "Hardstyle · Rawstyle")
     bio       opcional: biografía corta. Para separar párrafos usa \n  (ej. "Párrafo 1.\nPárrafo 2.")
     spotify   opcional: enlace a su perfil de artista en Spotify (empieza con https://).
               Si queda vacío, el botón no aparece
     foto      opcional: nombre del archivo de su foto. Copia la imagen a la carpeta
               assets/img/artistas/ y escribe aquí solo el nombre (ej. "zhounk.jpg").
               Se usa de fondo en su página y en su mosaico. Mejor horizontal o cuadrada
     hue       número de 0 a 360: color de respaldo mientras no haya foto. Uno distinto por artista
     initials  1 o 2 letras para el mosaico mientras no haya foto

   Cada artista tiene su propia página (artista.html) que se arma sola con estos datos.
   La página "Artistas" solo muestra el nombre. Alexderan siempre sale al final.

   SI EL ARTISTA TRAE UN BANCO DE PRESETS PARA INPR-04, hay pasos
   adicionales: sigue el caso "Nuevo banco de presets" en datos/LEEME.md

   PLANTILLA (copia desde aquí)
   { name: "Nombre", genres: "", bio: "", spotify: "", foto: "", hue: 200, initials: "NA" },
   (hasta aquí)
   ══════════════════════════════════════════════════════════════════ */
window.ARTISTS = [
  { name: "Mitcry", genres: "Tech House · Bass House · Dance & Club Edits", bio: "Su propuesta gira en torno al Tech House y el Bass House, con remixes, edits y anthem mixes pensados para la pista de baile.\nSu producción está orientada al club: grooves marcados, líneas de bajo constantes y potentes, y sintetizadores rítmicos para mantener la energía alta en festivales y sets nocturnos. Combina las percusiones dinámicas del Tech House con matices de Bass House y EDM comercial, en tracks propios, colaboraciones y club mixes con vocales rítmicas.", spotify: "https://open.spotify.com/intl-es/artist/3VnGk5aducIT9Otl1g7eXW", foto: "mitcry.webp", hue: 265, initials: "MC" },
  { name: "Miky Cookies", genres: "Tech House · Bass House · Electro · Future House", bio: "Tech House y Bass House son el eje de sus lanzamientos y remezclas, con estructuras sólidas pensadas para la pista, además de elementos de Electro y Future House: sintetizadores modernos, bajos agresivos y patrones rítmicos marcados.\nSu estética es digital y conceptual, con identidades sonoras sintetizadas y títulos ligados a la tecnología y la cultura del remix (Technology, Strobe, Underworld, B4ND1T). Su catálogo de versiones extendidas, bootlegs y paquetes de remezclas refleja un diseño pensado para el DJ: drops directos, transiciones fluidas, kicks y bajos potentes y percusión brillante.", spotify: "https://open.spotify.com/intl-es/artist/6ZKomeKaEBZyLCEzh21zGe", foto: "miky-cookies.webp", hue: 200, initials: "MK" },
  { name: "Zhounk", genres: "Melodic Dubstep · Chillstep · Midtempo · Progressive Bass", bio: "Su lado más emotivo y narrativo está en el Melodic Dubstep y el Chillstep, con acordes amplios y drops melódicos de gran impacto. También explora el Midtempo y el Progressive Bass, con ritmos más pausados y pesados y una fuerte carga atmosférica y cinematográfica.\nSus producciones destacan por el uso de reverberaciones amplias, delays en estéreo y capas de ambiente que las hacen sentirse envolventes. Sus composiciones suelen seguir una progresión emotiva: introducción introspectiva, desarrollo armónico, clímax dinámico y resolución suave.", spotify: "https://open.spotify.com/intl-es/artist/7jFjSV6LcUKlr6yCHlXXII", foto: "zhounk.webp", hue: 150, initials: "ZK" },
  { name: "COLDWYNE", genres: "Progressive House · Electro-Progressive", bio: "Su núcleo es el Progressive House: progresiones melódicas de desarrollo pausado, atmósferas envolventes y estructuras hipnóticas de larga duración. También incorpora líneas de bajo analógicas, ritmos punzantes y sintetizadores de corte preciso y retro, en el Electro-Progressive.\nApuesta por la construcción lenta: introducciones extensas, capas de sintetizador que evolucionan poco a poco y un desarrollo meticuloso de la tensión. Prioriza arpegios repetitivos, bajos profundos de onda de sierra y melodías nostálgicas, con una mezcla enfocada en la claridad tonal, kicks profundos y sintetizadores de estética electrónica clásica.", spotify: "https://open.spotify.com/intl-es/artist/1Y3tEsgAPqHJBrx0LEBER4", foto: "coldwyne.webp", hue: 330, initials: "CW" },
  { name: "AntZcums", genres: "Indie Rock · Alternative Rock · Post-Punk Revival", bio: "Su estilo base es el Indie Rock y el Alternative Rock, construido sobre guitarras eléctricas prominentes, ritmos orgánicos y estructuras de canción tradicionales pero dinámicas. Incorpora líneas de bajo melódicas, ritmos de Post-Punk Revival tensos y capas de textura ambiental cargadas de reverberación.\nSu producción es DIY y de carácter analógico y directo: prima la textura natural de guitarras y batería sobre el procesamiento digital pulido. Usa overdrive ligero, delay y reverb para contrastar estrofas aireadas con coros y clímax más enérgicos, y su voz, de afinación melancólica y desenfadada, aborda la introspección, la vida urbana y las emociones juveniles.", spotify: "https://open.spotify.com/intl-es/artist/78US9ptM4CjOsV1SZGiWlK", foto: "antzcums.webp", hue: 90, initials: "AZ" },
  { name: "RHETCO", genres: "Heavy Riddim · Tearout · Heavy Dubstep", bio: "Su pilar es el Heavy Riddim y el Tearout: drops de alto impacto, patrones rítmicos repetitivos y dinámicos, y sintetizadores de textura abrasiva. Lo complementa con Heavy Dubstep, con estructuras agresivas de bajo y caídas destructivas pensadas para generar la máxima energía en la Bass Music.\nSu diseño de sonido es agresivo y metálico, con modulaciones de bajo, screeches y parches de sintetizador de alta densidad, en una estética industrial. Sus drops equilibran la cadencia síncopada del Riddim con la distorsión rápida del Tearout, y mantiene una estructura clara y un ritmo bailable dentro de la música de club pesada.", spotify: "https://open.spotify.com/intl-es/artist/1WThD9dHF1BFGB2se0y8k4", foto: "rhetco.webp", hue: 45, initials: "RH" },
  { name: "Alexderan", genres: "Dubstep · Complextro · Electro House · Chiptune / 8-bit", bio: "El Dubstep es el eje de su propuesta, con bajos pesados, agresividad rítmica y drops de alto impacto. Lo mezcla con Complextro y Electro House (micro-edits rápidos, cortes sintéticos complejos y arreglos melódicos de textura electrónica retro) y con el Chiptune / 8-bit, con sonidos de sintetizadores retro y estética de videojuegos clásicos.\nSu rasgo más distintivo es la fusión de melodías nostálgicas de la era de los 8 bits con las estructuras de la Bass Music contemporánea. Su diseño de sonido es saturado y detallado: parches metálicos, arpegios ultrarrápidos y modulaciones de bajo (growls, síntesis FM), con cambios constantes de instrumentos y texturas en intervalos muy cortos.", spotify: "https://open.spotify.com/intl-es/artist/64PxWVd1XJpe8vnyKW1Xma", foto: "alexderan.webp", hue: 215, initials: "AX" },

  // ↓↓ Pega aquí los artistas nuevos ↓↓

];
