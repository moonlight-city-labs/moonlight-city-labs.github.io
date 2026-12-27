/* ══════════════════════════════════════════════════════════════════
   ARCHIVO: datos/plugins.js
   QUÉ CONTROLA: el catálogo de la página "Plugins" (Generadores y Efectos) y la página de cada plugin.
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
   PARA AGREGAR UN PLUGIN
     1. Copia la PLANTILLA de abajo (de "{" a "},").
     2. Pégala justo ANTES de la línea "];" del final de este archivo.
     3. Llena los campos. Los que dicen (opcional) puedes dejarlos vacíos: "" o [].
     4. Pon la imagen de la tarjeta en assets/img/ y escribe su ruta en "image".
     5. Abre datos/revisar.html para comprobar.
   Forma fácil: py agregar.py → opción 8 (te pregunta todo y lo escribe por ti).
   Los plugins nuevos NO llevan opción de betatester: ya salen terminados.
   PARA EDITAR: busca el nombre del plugin (Ctrl+F), cambia el texto.
   PARA QUITAR: borra desde su "{" hasta su "}," (incluida la coma).

   CAMPOS
     id           identificador corto, sin espacios ni acentos, único (ej. "mi-synth")
     name         nombre que se ve sobre la imagen
     type         "generador" (instrumentos/sintetizadores) o "efecto" (procesan audio)
     formats      formatos, en texto corto (ej. "VST3 · Standalone")
     artist       quién lo desarrolla o firma
     free         true = gratis, false = de pago
     keywords     palabras para el buscador, entre corchetes y comillas
     desc         una línea de descripción para la tarjeta
     image        imagen de la tarjeta (ruta, ej. "assets/img/mi-synth.webp")
     url          (opcional) página propia del plugin. INPR-04 tiene la suya.
                  Si lo dejas "", se usa la página genérica plugin.html con
                  los campos de abajo.
     long         (opcional) descripción larga (ya no se muestra; usa tagline y secciones)
     tagline      (opcional) frase corta bajo el nombre, ej. "Reverb de tres espacios."
     hero         (opcional) imagen de FONDO de la cabecera de su página (ancha, ~1920x1080).
                  Si la dejas "", se usa "image".
     badges       (opcional) etiquetas bajo la cabecera, ej. ["Windows 10/11 · 64-bit", "VST3"]
     secciones    (opcional) bloques de características de su página:
                    { etiqueta: "El motor", titulo: "Tres espacios", texto: "...",
                      imagen: "assets/img/plugins/x.webp", pie: "...",
                      items: [ { etiqueta: "Reverb", titulo: "Hall", texto: "..." } ] },
                  (etiqueta, texto, imagen, pie e items son opcionales)
     features     (opcional) lista simple de características (si no usas secciones)
     shots        (opcional) capturas: rutas de imagen, o { imagen: "...", texto: "pie" }.
                  La primera se ve grande.
     requisitos   (opcional) ficha técnica: [ { etiqueta: "Sistema", valor: "Windows 10/11 · 64-bit" } ]
     date         (opcional) fecha y hora de LANZAMIENTO del plugin: "AAAA-MM-DDTHH:MM:SS-06:00"
                  (hora de CDMX). Con fecha FUTURA la tarjeta y la página muestran
                  "Próximamente" con un contador de días; al llegar la fecha pasan solas
                  a "Ya disponible". "" = sin contador (INPR-04 usa la fecha del álbum).
     downloadUrl  (opcional) enlace de descarga. "" = "Descarga próximamente".
                  ⚠ Mientras la fecha no llegue, DEBE ir vacío: py build.py se detiene si no.
                  El día del lanzamiento: py agregar.py → opción 9.
     paleta       (opcional) nombre de una paleta de datos/paletas.js
                  (ej. "neon", "inpr04"). "" = los colores normales del sitio
     modo         (opcional) "oscuro" o "claro": si el fondo es oscuro o claro
     colores      (opcional) colores propios, que mandan sobre la paleta:
                  { fondo: "#101820", texto: "#f2f2f2", acento: "#ff4d6d" }
                  (códigos HEX de 6 caracteres con #). Deja "" en los que no
                  quieras cambiar.

   PLANTILLA (copia desde aquí)
   {
     id: "nombre-corto",
     name: "Nombre del plugin",
     type: "generador",
     formats: "VST3 · Standalone",
     artist: "Moonlight City Labs",   // o varios: ["Alexderan", "AntZcums"] (saldrá bajo cada uno)
     free: true,
     keywords: ["palabra uno", "palabra dos"],
     desc: "Una línea que explique qué hace.",
     image: "assets/img/nombre-corto.webp",
     url: "",
     date: "",
     tagline: "",
     hero: "",
     badges: [],
     secciones: [],
     features: [],
     shots: [],
     requisitos: [],
     downloadUrl: "",
     paleta: "",
     modo: "",
     colores: { fondo: "", texto: "", acento: "" },
   },
   (hasta aquí)
   ══════════════════════════════════════════════════════════════════ */
window.PLUGINS = [
  {
    id: "inpr-04",
    name: "INPR-04",
    type: "generador",
    formats: "VST3 · Standalone",
    artist: "Moonlight City Labs",
    free: true,
    keywords: ["sintetizador", "polifónico", "presets", "bajo"],
    desc: "Sintetizador polifónico de 4 capas con filtro, delay, reverb y modulación completa.",
    image: "assets/img/inpr04-tarjeta.webp",
    url: "vst.html",
    date: "",          // INPR-04 usa la fecha del álbum (datos/lanzamientos.js): déjalo vacío
    long: "",
    features: [],
    shots: [],
    downloadUrl: "",   // ← EL DÍA DEL LANZAMIENTO: pega aquí el enlace del instalador (ver PUBLICAR.md, "Instalador"). Activa los botones "Descargar INPR-04"
    paleta: "inpr04",    // colores de la skin por defecto del plugin (la anterior era "lima")
    modo: "oscuro",
    colores: {},
  },

  {
    id: "nivoryth",
    name: "NIVORYTH",
    type: "generador",
    formats: "VST3",
    artist: "Alexderan",
    free: true,
    keywords: ["armonía", "acordes", "melodía", "MIDI", "composición"],
    desc: "Compositor armónico gratuito: te ayuda a escribir progresiones de acordes y melodías que suenan bien juntas, aunque no sepas teoría musical.",
    image: "assets/img/plugins/nivoryth.webp",
    url: "",
    date: "2027-01-22T00:00:00-06:00",
    tagline: "Compositor armónico.",
    hero: "assets/img/plugins/nivoryth-fondo.webp",
    badges: ["Windows 10/11 · 64-bit", "VST3", "Gratis"],
    secciones: [
      { etiqueta: "Armonía", titulo: "Tu tonalidad, a la vista",
        texto: "Elige la tonalidad y NIVORYTH te muestra qué acordes pertenecen a ella, cuáles funcionan después del que ya tienes y por qué.",
        imagen: "assets/img/plugins/nivoryth-armonia.webp", pie: "Vista Armonía: paleta de acordes, progresión y voicing.",
        items: [
          { etiqueta: "Paleta", titulo: "Acordes con código de color", texto: "Mayores, menores y otros, con notas dentro o fuera de la escala. También acordes prestados de otras escalas y tonalidades vecinas." },
          { etiqueta: "Relaciones", titulo: "Tonal, Flow, Contraste y Emoción", texto: "Cada acorde recibe una puntuación de 0 a 100 respecto al que eliges: su función, lo suave que suena el paso o cuánto cambia el color." },
          { etiqueta: "Progresión", titulo: "Arrastra, ajusta y escucha", texto: "Suelta acordes en una línea de compases, cambia su duración, nombra secciones (Intro, Verso, Estribillo, Drop) y escúchala en bucle." },
          { etiqueta: "Voicing", titulo: "Voice leading automático", texto: "Elige inversiones y registros para que las voces se muevan lo mínimo, como lo haría un pianista. También puedes ajustarlo nota a nota." },
          { etiqueta: "Explicar", titulo: "Tu armonía en lenguaje musical", texto: "Un panel que dice qué función cumple cada acorde, de dónde viene, qué cadencias forman y cómo cambia el carácter si lo sustituyes." },
        ] },
      { etiqueta: "Melodía", titulo: "Un piano roll que conoce tu armonía",
        texto: "El fondo marca qué notas pertenecen al acorde que suena en cada momento; las que están fuera de la escala aparecen oscuras.",
        imagen: "assets/img/plugins/nivoryth-melodia.webp", pie: "Vista Melodía: pistas, piano roll y acordes que encajan con la selección.",
        items: [
          { etiqueta: "Acordes", titulo: "Acordes para tu melodía", texto: "Selecciona notas y NIVORYTH te dice qué acordes encajan y por qué. «Armonizar» propone la progresión entera." },
          { etiqueta: "Generador", titulo: "Melodías, bajos y contramelodías", texto: "Sobre tu progresión, con control de densidad, tensión, variación, registro y contorno. Cada semilla da otra variante." },
          { etiqueta: "Pistas", titulo: "Hasta 8 pistas", texto: "Lead, bajo, contramelodía o hook, cada una por su propio canal MIDI, y un modo Pista para mandar cada una a un instrumento distinto." },
          { etiqueta: "MIDI", titulo: "De ida y vuelta con tu DAW", texto: "Arrastra la progresión o las pistas a tu proyecto como un clip normal, o importa un archivo .mid para analizarlo." },
        ] },
      { etiqueta: "Modo Pro", titulo: "Más herramientas cuando las necesites",
        texto: "El botón Pro muestra funciones avanzadas sin recargar la interfaz esencial. Apagado, todo se ve y funciona como siempre.",
        imagen: "assets/img/plugins/nivoryth-pro-emocion.webp", pie: "Progresiones por emoción: tres propuestas en tu tonalidad.",
        items: [
          { etiqueta: "Emoción", titulo: "Progresiones por emoción", texto: "Elige una emoción y la longitud, y recibe tres propuestas distintas en tu tonalidad." },
          { etiqueta: "Melody Architect", titulo: "Diseña la forma de la melodía", texto: "Decide qué motivo suena en cada compás y dibuja su ritmo; NIVORYTH lo rellena con notas que encajan con tus acordes." },
          { etiqueta: "Variar", titulo: "Variaciones controladas", texto: "Crea alternativas de una pista bloqueando lo que quieras conservar: ritmo, notas principales, contorno, acordes o estructura." },
          { etiqueta: "Reverse Composer", titulo: "De la melodía a la armonía", texto: "Armoniza una melodía de tres maneras, escribe una segunda voz o continúa tu progresión." },
          { etiqueta: "Morph", titulo: "Transforma tu progresión", texto: "Empuja la progresión hacia una emoción, con cada cambio explicado y a la intensidad que elijas." },
        ] },
      { etiqueta: "Interfaz", titulo: "Nueve paletas de color",
        texto: "Se cambian al instante desde el menú y la ventana se ajusta de 70 a 200 por ciento. Los colores significan lo mismo en todas.",
        imagen: "assets/img/plugins/nivoryth-paletas.webp", pie: "Las nueve paletas de NIVORYTH." },
    ],
    features: [],
    shots: [
      { imagen: "assets/img/plugins/nivoryth-tonal.webp", texto: "Relación Tonal: cada acorde puntuado respecto al seleccionado" },
      { imagen: "assets/img/plugins/nivoryth-explicar.webp", texto: "Panel Explicar: función, origen y carácter del acorde" },
      { imagen: "assets/img/plugins/nivoryth-arquitecto.webp", texto: "Melody Architect: forma, motivos y cadencia" },
      { imagen: "assets/img/plugins/nivoryth-morph.webp", texto: "Harmony Morph: cambios explicados uno a uno" },
      { imagen: "assets/img/plugins/nivoryth-analizar.webp", texto: "Reverse Composer: tres armonizaciones de la misma melodía" },
    ],
    requisitos: [
      { etiqueta: "Sistema operativo", valor: "Windows 10/11, 64 bits" },
      { etiqueta: "Formatos", valor: "VST3. Probado en FL Studio, donde aparece como generador" },
      { etiqueta: "Pantalla", valor: "Desde 1366 × 768; la ventana mide 1180 × 640 y se puede agrandar o achicar" },
      { etiqueta: "Sonido", valor: "Sale por MIDI hacia tus instrumentos; incluye sonido de previsualización (piano, triangular y sierra)" },
      { etiqueta: "Instalación", valor: "Instalador con asistente; no requiere librerías adicionales. Incluye el manual en PDF" },
      { etiqueta: "Instalación", valor: "Instalador con asistente; incluye el manual en PDF. Windows SmartScreen puede mostrar un aviso porque el instalador no tiene firma digital de pago: pulsa «Más información» y «Ejecutar de todas formas»" },
      { etiqueta: "Licencia", valor: "Gratuito" },
      { etiqueta: "Créditos", valor: "Moonlight City Labs, by Alexderan" },
    ],
    downloadUrl: "",
    paleta: "nivoryth",
    modo: "oscuro",
    colores: {},
  },

  {
    id: "peakshorn",
    name: "PEAKSHORN",
    type: "efecto",
    formats: "VST3",
    artist: "Alexderan",
    free: true,
    keywords: ["clipper", "saturación", "máster", "oversampling", "True Peak"],
    desc: "Clipper gratuito: recorta los picos de la señal para que suene más fuerte sin aspereza ni chasquidos, y te deja ver en tiempo real qué está recortando.",
    image: "assets/img/plugins/peakshorn.webp",
    url: "",
    date: "2027-01-22T00:00:00-06:00",
    tagline: "Clipper.",
    hero: "assets/img/plugins/peakshorn-fondo.webp",
    badges: ["Windows 10/11 · 64-bit", "VST3", "Gratis"],
    secciones: [
      { etiqueta: "El clipper", titulo: "Ve lo que se recorta, en rojo y en tiempo real",
        texto: "Úsalo para ganar volumen al final del máster o en un bus, recortando los picos que frenarían a tu limitador, o para dar color empujando la señal contra el clip.",
        imagen: "assets/img/plugins/peakshorn-principal.webp", pie: "PEAKSHORN en modo Dynamic. En rojo, lo que el clip está recortando.",
        items: [
          { etiqueta: "Modos", titulo: "Tres curvas de clip", texto: "Smooth, Dynamic y Hard: tres caracteres distintos para el mismo nivel de recorte." },
          { etiqueta: "Forma de onda", titulo: "Lo recortado, a la vista", texto: "La onda marca en rojo exactamente lo que el clip está quitando, con el nivel de clip y el techo como referencia." },
          { etiqueta: "Medidores", titulo: "IN, OUT, GR y curva de transferencia", texto: "Medidores estéreo de entrada y salida, reducción en decibelios y la curva del modo activo con un punto que sigue la señal." },
          { etiqueta: "Ganancia", titulo: "Output Gain Assistant", texto: "Calcula la ganancia de salida más alta posible sin superar el techo, midiendo Sample Peak o True Peak." },
        ] },
      { etiqueta: "Modos de clip", titulo: "Tres formas de recortar",
        texto: "Saturation decide cuánto abarca la curva en Smooth y en Dynamic; en Hard no actúa.",
        items: [
          { etiqueta: "Smooth", titulo: "Curva suave", texto: "Redondea la señal al acercarse al nivel de clip y llega a él sin esquina. Con Saturation alta sube las partes suaves, como una cinta empujada. Adecuado para buses y para dar calidez." },
          { etiqueta: "Dynamic", titulo: "Compresión progresiva", texto: "Deja intacta la señal bajo un umbral y comprime cada vez más los últimos decibelios antes del clip. Útil en el máster: gana volumen conservando la dinámica de las partes suaves." },
          { etiqueta: "Hard", titulo: "Corte limpio", texto: "Recorta justo en el nivel de clip, sin saturación previa. Con recortes pequeños es el que menos colorea, y sirve antes de un limitador para quitarle los picos más rápidos." },
        ] },
      { etiqueta: "Calidad", titulo: "Oversampling para un recorte limpio",
        texto: "Al recortar se crean armónicos agudos nuevos; el oversampling evita que reboten como aliasing, la aspereza metálica. Además, la propia curva lleva antialiasing, así que 8x ya da un resultado muy limpio con poco uso de CPU.",
        items: [
          { etiqueta: "Factor", titulo: "De 1x a 32x", texto: "Más factor, menos aliasing y más CPU. 8x es el valor recomendado; 1x y 2x quedan para equipos justos de CPU." },
          { etiqueta: "Filtro", titulo: "Fase lineal o mínima", texto: "Fase lineal mantiene los transitorios intactos con una latencia de 81 muestras (1,7 ms a 48 kHz) que el DAW compensa. Fase mínima no añade latencia, para tocar o grabar en directo." },
          { etiqueta: "Exportar", titulo: "Offline / Bounce", texto: "Trabaja a 8x y exporta a 32x: el factor de exportación se elige aparte, si tu DAW lo permite." },
        ] },
      { etiqueta: "Presets e interfaz", titulo: "Listo para trabajar",
        texto: "Presets de fábrica y propios, perillas precisas y una ventana que se ajusta a tu pantalla.",
        items: [
          { etiqueta: "Presets", titulo: "De fábrica y de usuario", texto: "Master, Bus, Drums, Bass y Utility de fábrica; los tuyos se guardan en la categoría User y se pueden copiar a otro equipo." },
          { etiqueta: "Perillas", titulo: "Precisas y rápidas", texto: "Se pegan a los valores redondos al arrastrar, aceptan valores escritos con el teclado y vuelven a su valor por defecto con doble clic." },
          { etiqueta: "Interfaz", titulo: "Escalable de 70 a 250 por ciento", texto: "Todo se abre dentro de la ventana del plugin, y seis colores de onda cambian el acento. El tamaño se guarda con el proyecto." },
          { etiqueta: "Sin clics", titulo: "Cambios y bypass limpios", texto: "Cambiar de modo, mover Saturation, activar el Ceiling o pasar por bypass no produce clics; el bypass mantiene la misma latencia." },
        ] },
    ],
    features: [],
    shots: [
      { imagen: "assets/img/plugins/peakshorn-oversampling.webp", texto: "Ajustes de oversampling: factor, filtro, exportación y latencia" },
      { imagen: "assets/img/plugins/peakshorn-assistant.webp", texto: "Output Gain Assistant midiendo la parte más fuerte de la canción" },
      { imagen: "assets/img/plugins/peakshorn-presets.webp", texto: "Lista de presets por categorías, dentro de la ventana" },
      { imagen: "assets/img/plugins/peakshorn-tamano.webp", texto: "Tamaño de la interfaz y About" },
    ],
    requisitos: [
      { etiqueta: "Sistema operativo", valor: "Windows 10/11, 64 bits" },
      { etiqueta: "Formato", valor: "VST3 de 64 bits, en cualquier DAW de Windows compatible con VST3" },
      { etiqueta: "Latencia", valor: "81 muestras (1,7 ms a 48 kHz) con fase lineal, informada al DAW; 0 con fase mínima" },
      { etiqueta: "Tamaño de ventana", valor: "Ajustable de 70 a 250 por ciento" },
      { etiqueta: "Instalación", valor: "Instalador con asistente; incluye el manual en PDF. Windows SmartScreen puede mostrar un aviso porque el instalador no tiene firma digital de pago: pulsa «Más información» y «Ejecutar de todas formas»" },
      { etiqueta: "Licencia", valor: "Gratuito" },
      { etiqueta: "Créditos", valor: "Moonlight City Labs, by Alexderan" },
    ],
    downloadUrl: "",
    paleta: "peakshorn",
    modo: "oscuro",
    colores: {},
  },

  {
    id: "peakthrone",
    name: "PEAKTHRONE",
    type: "efecto",
    formats: "VST3",
    artist: "Alexderan",
    free: true,
    keywords: ["limitador", "mastering", "LUFS", "True Peak", "oversampling"],
    desc: "Limitador gratuito para el final de tu cadena de mastering: tan fuerte como quieras, sin que ningún pico pase del techo y conservando el golpe del bombo.",
    image: "assets/img/plugins/peakthrone.webp",
    url: "",
    date: "2027-01-22T00:00:00-06:00",
    tagline: "Limitador.",
    hero: "assets/img/plugins/peakthrone-fondo.webp",
    badges: ["Windows 10/11 · 64-bit", "VST3", "Gratis"],
    secciones: [
      { etiqueta: "El limitador", titulo: "Fuerte, sin perder el golpe del bombo",
        texto: "Deja tu canción tan fuerte como quieras, hasta −5 o −4 LUFS, sin que ningún pico pase del techo y conservando el golpe del bombo, la limpieza y la claridad.",
        imagen: "assets/img/plugins/peakthrone-principal.webp", pie: "PEAKTHRONE en modo PUNCH. En rojo, colgando desde arriba, lo que el limitador reduce.",
        items: [
          { etiqueta: "Dos etapas", titulo: "Golpes y sostenido, por separado", texto: "Una etapa rápida para los golpes y una lenta para lo sostenido: el bombo conserva su pegada mientras el cuerpo de la mezcla sube." },
          { etiqueta: "Pantalla", titulo: "Ves quién está reduciendo", texto: "La reducción en tiempo real con la parte de cada etapa (rápida, lenta y True Peak) y una pestaña STAGES con un carril por etapa." },
          { etiqueta: "Sonoridad", titulo: "LUFS con un objetivo que eliges", texto: "Medición Integrated, Short-Term y Momentary según ITU-R BS.1770, y un medidor de pegada (PLR)." },
          { etiqueta: "True Peak", titulo: "Picos entre muestras bajo el techo", texto: "Una etapa final estima los picos entre muestras a 8x y los mantiene bajo el techo, como lo miden los medidores de los DAW." },
          { etiqueta: "Response to a hit", titulo: "Cómo reacciona a un golpe", texto: "Una gráfica que dibuja la reducción de cada etapa ante un golpe fuerte con tus ajustes; mueves Attack y Release y ves el efecto al momento." },
        ] },
      { etiqueta: "Modos", titulo: "Tres modos de carácter",
        texto: "Puedes cambiar de modo durante la reproducción sin clics. Ninguno satura: en los graves, la reducción sigue el contorno de cada golpe, así que el bombo y el bajo no se ensucian.",
        items: [
          { etiqueta: "CLEAN", titulo: "Transparente y estable", texto: "Limitación transparente: lo sostenido lo controla la etapa lenta y vuelve poco a poco. La opción más segura para cualquier máster y para streaming." },
          { etiqueta: "PUNCH", titulo: "Rápido y con pegada", texto: "La etapa lenta lleva solo una parte pequeña de la reducción, así que la ganancia se recupera justo después de cada golpe. Mantiene el bombo por delante. Es el modo por defecto." },
          { etiqueta: "CROWN", titulo: "Fuerte y denso", texto: "La etapa lenta entra muy poco a poco y el nivel se mantiene arriba entre golpes, para llegar a −5 o −4 LUFS. Pensado para usarse tras un clipper." },
        ] },
      { etiqueta: "Controles", titulo: "Pocos controles, todos con sentido",
        texto: "La señal pasa de izquierda a derecha: Drive, Character y Stereo Link. Pasa el ratón por cualquiera y la barra de ayuda explica qué hace.",
        imagen: "assets/img/plugins/peakthrone-controles.webp",
        items: [
          { etiqueta: "Drive", titulo: "Gain y Ceiling", texto: "Gain empuja la señal contra el limitador; Ceiling es el nivel máximo de salida, con TRUE PEAK para cubrir también los picos entre muestras." },
          { etiqueta: "Character", titulo: "Lookahead, Attack y Release", texto: "Cuánta antelación ve cada pico, cuándo toma el control la etapa lenta y a qué velocidad la suelta." },
          { etiqueta: "Stereo Link", titulo: "Imagen estable", texto: "Enlace estéreo separado para los golpes (Transient) y para la etapa lenta (Release), para que la imagen no se mueva." },
        ] },
      { etiqueta: "Sonoridad y objetivo", titulo: "Trabaja contra un objetivo",
        texto: "La pestaña TARGET abre un panel para trabajar contra un objetivo de sonoridad y te dice cuántos LU te faltan o te sobran.",
        imagen: "assets/img/plugins/peakthrone-target.webp", pie: "TARGET: el objetivo de sonoridad y el medidor de pegada.",
        items: [
          { etiqueta: "Atajos", titulo: "STREAM, CLUB, LOUD y MAX", texto: "Objetivos de −14, −9, −6 y −5 a −4 LUFS, o un rango propio que se guarda con tu proyecto y con los presets." },
          { etiqueta: "PUNCH", titulo: "El medidor de pegada", texto: "El PLR con zonas: por debajo de 4 está muy aplastado, de 4 a 7 es denso, de 7 a 10 tiene pegada y por encima de 10 es abierto." },
        ] },
      { etiqueta: "Calidad y presets", titulo: "Limpio y listo para empezar",
        texto: "El oversampling evita que los armónicos nuevos reboten como aliasing, y los presets de fábrica ya vienen calibrados.",
        items: [
          { etiqueta: "Oversampling", titulo: "De 1x a 32x", texto: "4x por defecto; 8x con CROWN o si quieres agudos aún más limpios. Con fase lineal o mínima, y un factor aparte para exportar." },
          { etiqueta: "Presets", titulo: "11 de fábrica y los tuyos", texto: "En las categorías Master, Loud, Bus y Utility, calibrados para llegar a su objetivo; los tuyos se guardan en la categoría User." },
          { etiqueta: "Interfaz", titulo: "Escalable de 70 a 250 por ciento", texto: "Todo se abre dentro de la ventana del plugin, y seis colores cambian la onda y los acentos." },
        ] },
    ],
    features: [],
    shots: [
      { imagen: "assets/img/plugins/peakthrone-stages.webp", texto: "STAGES: un carril por etapa y la sonoridad a corto plazo frente al objetivo" },
      { imagen: "assets/img/plugins/peakthrone-oversampling.webp", texto: "Ajustes de oversampling: factor, filtro, exportación y latencia" },
      { imagen: "assets/img/plugins/peakthrone-presets.webp", texto: "Lista de presets por categorías, dentro de la ventana" },
      { imagen: "assets/img/plugins/peakthrone-tamano.webp", texto: "Tamaño de la interfaz y About" },
    ],
    requisitos: [
      { etiqueta: "Sistema operativo", valor: "Windows 10/11, 64 bits" },
      { etiqueta: "Formato", valor: "VST3 de 64 bits, en cualquier DAW de Windows compatible con VST3" },
      { etiqueta: "Latencia", valor: "A 48 kHz: 622 muestras (13,0 ms) con fase lineal y 541 (11,3 ms) con fase mínima; el DAW la compensa" },
      { etiqueta: "Medición", valor: "LUFS y True Peak según la norma ITU-R BS.1770" },
      { etiqueta: "Tamaño de ventana", valor: "Ajustable de 70 a 250 por ciento" },
      { etiqueta: "Instalación", valor: "Instalador con asistente; incluye el manual en PDF. Windows SmartScreen puede mostrar un aviso porque el instalador no tiene firma digital de pago: pulsa «Más información» y «Ejecutar de todas formas»" },
      { etiqueta: "Licencia", valor: "Gratuito" },
      { etiqueta: "Créditos", valor: "Moonlight City Labs, by Alexderan" },
    ],
    downloadUrl: "",
    paleta: "peakthrone",
    modo: "oscuro",
    colores: {},
  },

  {
    id: "ryvonta",
    name: "RYVONTA",
    type: "efecto",
    formats: "VST3",
    artist: ["Alexderan", "AntZcums"],
    free: true,
    keywords: ["compartir audio", "streaming", "enlace", "remoto", "cifrado"],
    desc: "Comparte el audio de tu DAW con un enlace. Quien lo abre lo escucha en directo en su navegador, sin instalar nada.",
    image: "assets/img/plugins/ryvonta.webp",
    url: "",
    date: "2027-01-22T00:00:00-06:00",
    tagline: "Audio en directo, cifrado de extremo a extremo.",
    hero: "assets/img/plugins/ryvonta-fondo.webp",
    badges: ["Windows 10/11 · 64-bit", "VST3", "Gratis"],
    secciones: [
      { etiqueta: "Qué es", titulo: "Insertas, pulsas SHARE y envías el enlace",
        texto: "RYVONTA deja pasar el audio sin tocarlo y, al mismo tiempo, envía una copia a través de internet a quien tenga el enlace privado de la sesión. Esa persona oye lo que suena en tu DAW, en tiempo real. Sirve para revisar mezclas a distancia, enseñar una idea a un compañero de banda o escuchar tu proyecto desde el móvil en otra habitación.",
        imagen: "assets/img/plugins/ryvonta-principal.webp", pie: "RYVONTA compartiendo en directo con dos oyentes, calidad Opus 256.",
        items: [
          { etiqueta: "Sin instalar nada", titulo: "Basta un navegador", texto: "Quien escucha solo necesita un navegador actual (Chrome, Edge, Firefox o Safari), en ordenador o móvil." },
          { etiqueta: "Sin cuentas", titulo: "Sin cuentas ni puertos abiertos", texto: "El enlace público lo crea un túnel gratuito de Cloudflare que viene incluido." },
          { etiqueta: "Cifrado", titulo: "De extremo a extremo", texto: "Cada paquete de audio va cifrado con AES-128-GCM y la clave solo existe en el enlace que compartes." },
          { etiqueta: "Audio intacto", titulo: "No toca tu audio", texto: "No modifica, procesa ni añade latencia al audio de tu DAW: la salida es idéntica a la entrada." },
        ] },
      { etiqueta: "Calidad", titulo: "Cuatro calidades a elegir",
        texto: "Puedes cambiar la calidad en pleno directo; el cambio se aplica al momento sin perder el enlace.",
        items: [
          { etiqueta: "Opus 128", titulo: "Para subidas lentas", texto: "Unos 0,14 Mbit/s por oyente. Muy buena calidad cuando tienes varios oyentes o poca subida." },
          { etiqueta: "Opus 256", titulo: "La opción por defecto", texto: "Unos 0,27 Mbit/s por oyente. Prácticamente transparente para internet de casa." },
          { etiqueta: "Lossless 16", titulo: "Calidad CD", texto: "Unos 1,5 Mbit/s por oyente, sin compresión y con dither TPDF, para conexiones rápidas." },
          { etiqueta: "Lossless 24", titulo: "Calidad de estudio", texto: "Unos 2,3 Mbit/s por oyente, sin compresión, para conexiones rápidas." },
        ] },
      { etiqueta: "Seguridad", titulo: "Seguro por defecto",
        texto: "Compartir nunca empieza solo al abrir un proyecto: hay que pulsar SHARE cada vez, y cada sesión tiene un enlace nuevo con una clave nueva.",
        imagen: "assets/img/plugins/ryvonta-reposo.webp", pie: "En reposo: aún no hay enlace y no se envía nada.",
        items: [
          { etiqueta: "Enlace privado", titulo: "Token secreto en cada sesión", texto: "Sin el token, el servidor responde 404. Al pulsar STOP, el enlace deja de funcionar para siempre." },
          { etiqueta: "Clave oculta", titulo: "Pensado para streams", texto: "La interfaz oculta la clave del enlace para que no se vea en capturas ni en directos." },
          { etiqueta: "Sin grabar", titulo: "No guarda nada", texto: "No graba el audio ni lo guarda en ningún servidor." },
        ] },
      { etiqueta: "Para quien escucha", titulo: "Una página sencilla, en ordenador y móvil",
        texto: "El oyente abre el enlace, pulsa play y escucha. Elige su estabilidad y su volumen, y la página se reconecta sola si la conexión tiene altibajos.",
        imagen: "assets/img/plugins/ryvonta-reproduciendo.webp", pie: "La página del oyente reproduciendo en directo.",
        items: [
          { etiqueta: "LOW DELAY", titulo: "Mínimo retraso", texto: "Búfer fijo de 150 ms; más sensible a cortes." },
          { etiqueta: "AUTO", titulo: "Se ajusta solo", texto: "Empieza en 400 ms; cada corte agranda el búfer y, tras un rato sin problemas, lo va reduciendo." },
          { etiqueta: "MAX STABLE", titulo: "Para conexiones malas", texto: "Búfer fijo de 2 s." },
        ] },
    ],
    features: [],
    shots: [
      { imagen: "assets/img/plugins/ryvonta-oyente.webp", texto: "Página del oyente: conectado, listo para pulsar play" },
      { imagen: "assets/img/plugins/ryvonta-enlace.webp", texto: "Si el enlace se copia sin la clave, la página avisa" },
    ],
    requisitos: [
      { etiqueta: "Sistema operativo", valor: "Windows 10/11, 64 bits" },
      { etiqueta: "Formato", valor: "VST3 de 64 bits, en cualquier DAW de Windows compatible con VST3" },
      { etiqueta: "Quien comparte", valor: "Un DAW compatible con VST3 y conexión a internet; pistas mono o estéreo" },
      { etiqueta: "Quien escucha", valor: "Un navegador actual; para los modos Opus hace falta WebCodecs (Chrome, Edge, Firefox y Safari actuales) y los modos Lossless funcionan en cualquiera" },
      { etiqueta: "Dónde insertarlo", valor: "En el último slot del bus máster, o en una pista o bus concreto si solo quieres compartir esa parte" },
      { etiqueta: "Ancho de banda", valor: "Lo limita la subida de quien comparte: el consumo por oyente se multiplica por el número de oyentes" },
      { etiqueta: "Retraso del oyente", valor: "Entre 0,15 y 3 segundos, según el modo de estabilidad; es para revisar mezclas, no para tocar en tiempo real" },
      { etiqueta: "Ventana", valor: "640 × 420 px" },
      { etiqueta: "Instalación", valor: "Instalador con asistente; incluye el manual en PDF. Windows SmartScreen puede mostrar un aviso porque el instalador no tiene firma digital de pago: pulsa «Más información» y «Ejecutar de todas formas»" },
      { etiqueta: "Licencia", valor: "Gratuito" },
      { etiqueta: "Créditos", valor: "Moonlight City Labs, by Alexderan y AntZcums" },
    ],
    downloadUrl: "",
    paleta: "ryvonta",
    modo: "oscuro",
    colores: {},
  },

  {
    id: "trigrave",
    name: "TRIGRAVE",
    type: "efecto",
    formats: "VST3",
    artist: "Alexderan",
    free: true,
    keywords: ["secuenciador", "sidechain", "gate rítmico", "modulación", "pitch"],
    desc: "Convierte cualquier sonido sostenido en ritmo: dibujas un patrón de pasos y el plugin mueve volumen, filtro, panorama y tono, siempre a tiempo con tu canción.",
    image: "assets/img/plugins/trigrave.webp",
    url: "",
    date: "2027-01-22T00:00:00-06:00",
    tagline: "Secuenciador de modulación rítmica.",
    hero: "assets/img/plugins/trigrave-fondo.webp",
    badges: ["Windows 10/11 · 64-bit", "VST3", "Gratis"],
    secciones: [
      { etiqueta: "Qué hace", titulo: "Dibujas el ritmo, el sonido lo sigue",
        texto: "Dibujas un patrón de pasos, eliges una forma para cada uno y el plugin mueve el volumen, el filtro, el panorama y el tono siguiendo ese dibujo. Sirve para hacer sidechain sin compresor, gates rítmicos, cortes de bajo, movimiento en acordes, paneos y transiciones, o para sacar una melodía de una sola nota.",
        imagen: "assets/img/plugins/trigrave-principal.webp", pie: "La ventana principal, con el carril Volume a la vista.",
        items: [
          { etiqueta: "Patrones", titulo: "De 1 a 16 compases", texto: "Con 9 compases distintos (4/4, 3/4, 6/8, 7/8…) y rejilla de 1/4 a 1/32, con tresillos." },
          { etiqueta: "Ocho patrones", titulo: "De A a H por proyecto", texto: "Los puedes automatizar en tu DAW para cambiar de ritmo en cada sección." },
          { etiqueta: "Edit, Draw y Erase", titulo: "Cada botón hace una sola cosa", texto: "Edit cambia los pasos que ya tienes, Draw pone la forma elegida y Erase vacía los pasos que tocas." },
          { etiqueta: "Grid o libre", titulo: "Valores exactos o cualquier valor", texto: "Con Grid trabajas rápido con valores exactos; en modo libre pones cualquier valor." },
        ] },
      { etiqueta: "Las formas", titulo: "48 formas listas y 8 que dibujas tú",
        texto: "Cada paso lleva una forma. Las de fábrica están ordenadas por familias, y puedes crear las tuyas con un editor de curvas que suena mientras dibujas.",
        imagen: "assets/img/plugins/trigrave-formas.webp", pie: "Las 48 formas de fábrica. Arriba significa abierto; abajo, cerrado.",
        items: [
          { etiqueta: "Basic y Pluck", titulo: "Gates y caídas", texto: "Basic: abrir, cerrar y callar, los ladrillos de cualquier gate. Pluck: caídas que convierten un sonido sostenido en golpes." },
          { etiqueta: "Swell y Pump", titulo: "Subidas y sidechain", texto: "Swell tira del sonido hacia el siguiente golpe. Pump es el efecto de sidechain, en varias velocidades." },
          { etiqueta: "Pulse y Cut", titulo: "Ondas y pequeños ritmos", texto: "Pulse: ondas y varios golpes en un solo paso. Cut: pequeños ritmos dentro de un paso." },
          { etiqueta: "User", titulo: "Las tuyas", texto: "Hasta 16 puntos por forma, tramos rectos o suaves. Tus ocho formas se guardan con el proyecto y dentro de los presets." },
        ] },
      { etiqueta: "Cuatro carriles", titulo: "Volume, Filter, Pan y Pitch",
        texto: "Cuatro carriles independientes que pueden sonar a la vez, cada uno con sus pasos.",
        imagen: "assets/img/plugins/trigrave-filter.webp", pie: "El carril Filter, con sus perillas abajo a la izquierda.",
        items: [
          { etiqueta: "Volume", titulo: "Abre y cierra el sonido", texto: "Un paso abierto deja pasar el sonido y uno cerrado lo calla. Depth decide cuánto puede cerrar." },
          { etiqueta: "Filter", titulo: "Low, High o Band pass", texto: "Con Cutoff, Reso y Depth. Un High pass con pasos Pump deja sitio al bombo solo en los graves." },
          { etiqueta: "Pan", titulo: "Paneos rápidos y lentos", texto: "Por encima de la mitad va a la derecha y por debajo, a la izquierda. Necesita una pista estéreo." },
          { etiqueta: "Pitch", titulo: "Hasta 12 semitonos", texto: "Cambia la nota hacia arriba o abajo sin alargar ni acortar el sonido, con Glide para deslizar entre notas." },
        ] },
      { etiqueta: "El generador", titulo: "Patrones escritos por estilo",
        texto: "Pulsa Generate, elige un estilo y escucha: cada cambio se oye y se ve al momento en los pasos. Random hace una variación nueva en el carril a la vista sin abrir el panel.",
        imagen: "assets/img/plugins/trigrave-generador.webp", pie: "El generador con el estilo Bass Chops.",
        items: [
          { etiqueta: "Estilos", titulo: "Seis para elegir", texto: "Sidechain, Melodic Pump, Trance Gate, Bass Chops, Glitch y Atmosphere." },
          { etiqueta: "Density y Complexity", titulo: "De sencillo a variado", texto: "Density va de pocos golpes a muchos; Complexity, de un patrón sencillo a uno con más formas y repeticiones." },
          { etiqueta: "Sin perder nada", titulo: "Revert, Done y Exit", texto: "Revert vuelve a lo que tenías, Done guarda el patrón y Exit sale sin guardar, con aviso antes de perderlo." },
        ] },
      { etiqueta: "Sincronía y presets", titulo: "Siempre a tiempo, listo para empezar",
        texto: "En DAW sync, el compás 17 suena siempre igual empieces a reproducir donde empieces, y al exportar suena lo mismo que en directo. Hay 61 presets de fábrica y puedes guardar los tuyos.",
        imagen: "assets/img/plugins/trigrave-presets.webp", pie: "La lista de presets: categorías a la izquierda y presets a la derecha.",
        items: [
          { etiqueta: "Trigger", titulo: "DAW sync o notas MIDI", texto: "El patrón puede seguir tu canción, o empezar con cada nota MIDI que envíes al plugin, en bucle o una sola vez." },
          { etiqueta: "Presets", titulo: "Diez categorías", texto: "Start, Sidechain, Gate, Bass, Melodic, Filter, Pitch, Stereo, Build y Long. Un preset guarda los ocho patrones, tus formas y las perillas." },
          { etiqueta: "Interfaz", titulo: "Colores y tamaño", texto: "Ocho combinaciones de color, cinco oscuras y tres claras, y ventana de 70 a 250 por ciento." },
        ] },
    ],
    features: [],
    shots: [
      { imagen: "assets/img/plugins/trigrave-dibujar.webp", texto: "Dibujando con Pump: el paso bajo el ratón enseña cómo va a quedar" },
      { imagen: "assets/img/plugins/trigrave-editor.webp", texto: "El editor de formas: el patrón sigue a la vista y suena mientras dibujas" },
      { imagen: "assets/img/plugins/trigrave-pan.webp", texto: "El carril Pan" },
      { imagen: "assets/img/plugins/trigrave-pitch.webp", texto: "El carril Pitch: cada línea es un semitono" },
      { imagen: "assets/img/plugins/trigrave-colores.webp", texto: "Menú de colores, tamaño y About" },
    ],
    requisitos: [
      { etiqueta: "Sistema operativo", valor: "Windows 10/11, 64 bits" },
      { etiqueta: "Formato", valor: "VST3 de 64 bits, en cualquier DAW de Windows compatible con VST3" },
      { etiqueta: "Latencia", valor: "Ninguna mientras Pitch esté apagado; con Pitch encendido añade 22 ms y el DAW los compensa" },
      { etiqueta: "Pan", valor: "Necesita una pista estéreo" },
      { etiqueta: "Tamaño de ventana", valor: "Ajustable de 70 a 250 por ciento" },
      { etiqueta: "Instalación", valor: "Instalador con asistente; incluye el manual en PDF. Windows SmartScreen puede mostrar un aviso porque el instalador no tiene firma digital de pago: pulsa «Más información» y «Ejecutar de todas formas»" },
      { etiqueta: "Licencia", valor: "Gratuito" },
      { etiqueta: "Créditos", valor: "Moonlight City Labs, by Alexderan" },
    ],
    downloadUrl: "",
    paleta: "trigrave",
    modo: "oscuro",
    colores: {},
  },

  // ↓↓ Pega aquí los plugins nuevos ↓↓

];
