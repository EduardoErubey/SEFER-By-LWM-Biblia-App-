/* SEFER data — sefer-version.js (extraído de index.html, sin cambios de lógica) */
/* SEFER version control (local entre Grok y usuario) */
const SEFER_VERSION = "2.5.38-stable";
const SEFER_VERSION_NAME = "Recitación semanal (3 versículos)";


const SEFER_VERSION_HISTORY = [
  {
    id: "2.5.38-stable",
    name: "Recitación semanal (3 versículos)",
    date: "2026-12-20",
    current: true,
    changes: [
      "Nueva función Recitación: cola de 3 versículos (anterior · esta · próxima)",
      "Al agregar, rota: nuevo→próxima, próxima→esta, esta→anterior",
      "//Juan 3:16// agrega · //Juan 3:16 + Enter agrega y proyecta en orden antiguo→nuevo",
      "Panel 📢 Recitación en la toolkit (no altera búsqueda normal ni proyección |)"
    ]
  },

  {
    id: "2.5.37-stable",
    name: "Plan 1 año: carga correcta al abrir",
    date: "2026-12-13",
    current: false,
    changes: [
      "El plan ya no se construye antes de cargar la Biblia (evitaba solo «Salmos 1»)",
      "Al abrir el modal se reconstruye el plan con los capítulos reales",
      "Ya no hace falta cambiar a Inverso y volver a Canónico"
    ]
  },

  {
    id: "2.5.36-stable",
    name: "Búsqueda multi: mismo libro en varios pasajes",
    date: "2026-12-13",
    current: false,
    changes: [
      "El buscador con | o / permite repetir el mismo libro (ej. Jeremías 29 y Jeremías 33)",
      "Máximo sigue siendo 3 pasajes; no se pueden mezclar | y /",
      "Ejemplo válido: Jeremías 29:12-13 | Jeremías 33:3 | Mateo 26:41"
    ]
  },

  {
    id: "2.5.35-stable",
    name: "Proyectar 2–3 versículos / libros restaurado",
    date: "2026-10-22",
    current: false,
    changes: [
      "Corregido: proyectar 2 versículos solo mostraba 1; con 3 solo se veían 2",
      "Causa: el arreglo del dado dejaba el panel B invisible (visibility:hidden)",
      "Stack de 2–3 libros y selección múltiple vuelven a mostrar todos los pasajes",
      "El dado sigue proyectando un solo versículo"
    ]
  },

  {
    id: "2.5.34-stable",
    name: "Dado: un solo versículo en proyección",
    date: "2026-10-21",
    current: false,
    changes: [
      "El dado proyecta exactamente un versículo",
      "Se limpian paneles de stack/compare residuales al usar el dado",
      "CSS: panel B oculto fuera de modos stack/compare"
    ]
  },

  {
    id: "2.5.33-stable",
    name: "Toolkit estable en 2.º monitor / TV",
    date: "2026-10-20",
    current: false,
    changes: [
      "Corrección de botones desacomodados en monitor secundario / TV",
      "Se deja de usar transform:scale en la toolkit (provocaba desalineación)",
      "Densidad automática (tk-density) según el ancho real de la ventana",
      "Reajuste al cambiar de monitor, redimensionar o volver a la pestaña"
    ]
  },

  {
    id: "2.5.32-stable",
    name: "Imagotipo: paletas arena, reino y glass",
    date: "2026-09-21",
    current: false,
    changes: [
      "Arena: páginas arena, lomo vino, acento oro (alineado al tema)",
      "Reino: páginas navy, lomo y marca en oro (sin púrpura)",
      "Glass (day/mex/ukr/kor/night): tonos cristal acordes a cada base",
      "Mejor contraste marca/lomo sobre el fondo de cada tema"
    ]
  },

  {
    id: "2.5.31-stable",
    name: "Imagotipo libro + branding bicolor unificado",
    date: "2026-09-21",
    current: false,
    changes: [
      "SVG reducido al libro (sin texto dentro del dibujo)",
      "Branding SIFRIÁ + סִפְרִיָּה bicolor junto al imagotipo en bienvenida y cabecera",
      "Menos separación entre logo y mensaje de bienvenida",
      "Paleta del logo con mejor contraste por tema (incluye night)"
    ]
  },

  {
    id: "2.5.30-stable",
    name: "Sin LWM/PDC; bienvenida y tipografía unificadas",
    date: "2026-09-21",
    current: false,
    changes: [
      "Eliminados textos BY LWM PDC, Life Word Mission, Playa del Carmen en UI, bienvenida, ayuda, tour y README",
      "Bienvenida: menos espacio entre el logo SVG y el mensaje",
      "Branding y bienvenida usan tipografía serif (Georgia) alineada al imagotipo"
    ]
  },

  {
    id: "2.5.29-stable",
    name: "Logo: armonía total con el tema",
    date: "2026-09-21",
    current: false,
    changes: [
      "Logo transparente; toda la paleta del imagotipo sigue al tema",
      "Páginas del libro ya no son azul fijo: tonos derivados de cada tema",
      "Lomo y logotipo: --logo-spine / --logo-gold; páginas: --logo-page / --logo-page-deep",
      "Armonía revisada en México, Corea, Ucrania, clásicos, night y glass"
    ]
  },

  {
    id: "2.5.28-stable",
    name: "Logo transparente + armonía por tema",
    date: "2026-09-21",
    current: false,
    changes: [
      "Logo sin fondo blanco (transparencia)",
      "Logotipo y lomo del libro siguen el tema (--logo-spine / --logo-gold)",
      "Páginas de agua: cian armonizado por tema (--logo-water)",
      "Armonía revisada para México, Corea, Ucrania, clásicos, night y glass"
    ]
  },

  {
    id: "2.5.27-stable",
    name: "Logo SVG sin fondo (transparente)",
    date: "2026-09-21",
    current: false,
    changes: [
      "Logo SIFRIÁ: fondo blanco eliminado (transparencia)",
      "Páginas de agua y dibujo sin cambios"
    ]
  },
  {
    id: "2.5.26-stable",
    name: "Logo SVG del usuario, colores de tema",
    date: "2026-09-21",
    current: false,
    changes: [
      "Bienvenida: logo oficial SIFRIÁ (SVG del usuario)",
      "Colores adaptativos al tema: oro (--gold) e ink/marca (--rubric)",
      "Páginas de agua del libro: color fijo (no cambian con el tema)"
    ]
  },

  {
    id: "2.5.25-stable",
    name: "Revert logo SVG e icono PWA",
    date: "2026-09-19",
    current: false,
    changes: [
      "Bienvenida: vuelve al texto SIFRIÁ + סִפְרִיָּה bicolor (sin logo SVG del libro)",
      "Eliminados favicon/icon SVG, manifest.json y enlaces PWA de la 2.5.24",
      "Se mantienen mejoras de historial (23b) y el resto de la app"
    ]
  },
  {
    id: "2.5.24-stable",
    name: "PWA, favicon, logo bienvenida, alta+media",
    date: "2026-09-19",
    current: false,
    changes: [
      "Prioridad alta: historial alineado con SEFER_VERSION (base 2.5.23b); sin tour.js huérfano en la raíz",
      "PWA: manifest.json + favicon/icon SVG (libro ספר|יה)",
      "Bienvenida: logo SVG SIFRIÁ + סִפְרִיָּה bicolor con colores del tema (--rubric / --gold)",
      "Ayuda/tour: textos más limpios; tour orientado a zonas, detalle en Ayuda"
    ]
  },
  {
    id: "2.5.23-stable",
    name: "Buscador: scroll al escribir referencias largas",
    date: "2026-09-17",
    current: false,
    changes: [
      "Buscador de versículos: al escribir, el campo se desplaza para mostrar el cursor y el final del texto",
      "Útil con 2–3 pasajes unidos por | o /"
    ]
  },
  {
    id: "2.5.22-stable",
    name: "Hebreo סִפְרִיָּה bicolor (homenaje a SEFER)",
    date: "2026-09-17",
    current: false,
    changes: [
      "סִפְרִיָּה en dos colores según el tema: סִפְרִ (--rubric) + יָּה (--gold)",
      "Homenaje a SEFER; aplica en marca y bienvenida"
    ]
  },
  {
    id: "2.5.21-stable",
    name: "Nombre SIFRIÁ completo (solo sefer_v en historial antiguo)",
    date: "2026-09-17",
    current: false,
    changes: [
      "Nombre visible unificado a SIFRIÁ סִפְרִיָּה",
      "Eliminado tour.js huérfano; sefer_v solo en versiones anteriores al rename"
    ]
  },
  {
    id: "2.5.20-stable",
    name: "Historial: sifriá_v / sefer_v",
    date: "2026-09-16",
    current: false,
    changes: [
      "Historial con prefijos sifriá_v (desde 2.5.19) y sefer_v (anteriores)",
      "Formato: nombre, título, fecha, «Respecto a…» y lista de cambios"
    ]
  },
  {
    id: "2.5.19-stable",
    name: "Sifriá; toggle Plan/Glosario/Bio/Apócrifos/YT/Ayuda",
    date: "2026-09-16",
    current: false,
    changes: [
      "Nombre de la app: Sifriá סִפְרִיָּה (ya no SEFER ספר) en marca, bienvenida, título, ayuda, tour y README",
      "Toggle: 1.er clic abre y 2.º clic cierra — Plan, Glosario, Biografía, Apócrifos, YouTube y Ayuda",
      "Incluye cambios de 2.5.18: tour paso 6 Cabecera secundaria; ayuda buscador de versículos"
    ]
  },
  {
    id: "2.5.18-stable",
    name: "Tour: Cabecera secundaria; Ayuda buscador de versículos",
    date: "2026-09-16",
    current: false,
    changes: [
      "Tour: paso 6 Cabecera secundaria; pasos 7–15 renumerados",
      "Ayuda: buscador de versículos con saltos de línea"
    ]
  },
  {
    id: "2.5.17-stable",
    name: "Copiar aparece también en selección por búsqueda",
    date: "2026-09-16",
    current: false,
    changes: [
      "Corregido que el botón 📋 Copiar no apareciera al buscar una referencia con rango (ej. 'Juan 20:11-16'): las casillas quedaban marcadas correctamente, pero Copiar solo se muestra en la ÚLTIMA casilla marcada (lastCheckedVerse), y ese valor solo se actualizaba al marcar una casilla a mano, nunca al seleccionar versículos por búsqueda",
      "Mismo ajuste aplicado en el buscador de referencias (goToRef), el versículo aleatorio (dado) y el resultado de clic en el Spotlight (búsqueda de palabras): los tres marcan selectedVerses directamente, así que ahora también fijan lastCheckedVerse al último versículo seleccionado",
      "De paso, lastCheckedVerse se limpia junto con selectedVerses al cambiar de capítulo/libro y al pulsar 'limpiar selección', para que nunca quede un valor de una selección anterior"
    ]
  },
  {
    id: "2.5.16-stable",
    name: "Plan desde hoy por defecto + tour por encima de la proyección",
    date: "2026-09-16",
    current: false,
    changes: [
      "Plan de Lectura en 1 Año: la selección automática y predeterminada ahora es Canónico AT→NT + 'Desde hoy (365 días)' (antes era 1 ene–31 dic), mostrando de una vez los capítulos correspondientes a partir de la fecha actual; si el usuario prefiere otro orden o el año calendario, lo cambia manualmente y esa elección queda guardada",
      "Corregido el tour guiado en el paso 10 (Proyección): #stage subió a z-index:3000 en el fix 2.5.13, pero el overlay/recuadro/tarjeta del tour se quedaron con tope 2000/2001/2002 !important, así que la proyección los tapaba por completo y el paso se veía 'sin superposición explicativa'. Se sube el tope del tour a 9500/9501/9502, por encima de la proyección y de los menús de la toolkit"
    ]
  },
  {
    id: "2.5.15-stable",
    name: "Reiniciar navegación desde la marca SEFER",
    date: "2026-09-16",
    current: false,
    changes: [
      "Se quitó el botón ↺ 'Reiniciar navegación' de la barra de acciones",
      "Esa misma acción (contraer todo, reiniciar tamaño de texto, limpiar buscador, cerrar paneles) ahora se dispara al hacer clic en la marca 'SEFER ספר / BY LWM PDC'",
      "La marca ahora es enfocable con teclado (Tab) y responde a Enter/Espacio además del clic, para no perder accesibilidad",
      "Actualizados el tour guiado y la Ayuda para reflejar el cambio"
    ]
  },
  {
    id: "2.5.14-stable",
    name: "Significados/Notas/Favoritos cierran otras ventanas; Plan blindado",
    date: "2026-09-16",
    current: false,
    changes: [
      "Significados, Notas y Favoritos ahora también cierran cualquier otra ventana del toolkit que siga abierta (Plan/Glosario/Biografía/Apócrifos/YouTube/Ayuda/Perfil/Proyectar) antes de abrirse — antes solo lo hacían en sentido contrario",
      "Revisado Plan de Lectura en 1 Año: el código ya defaultea a Canónico AT→NT + 1 ene–31 dic cuando no hay una elección guardada, y respeta la elección manual del usuario si la cambia; se agregó una validación defensiva que ignora cualquier valor guardado corrupto o desconocido y vuelve a ese default"
    ]
  },
  {
    id: "2.5.13-stable",
    name: "Proyección siempre por encima de la toolkit",
    date: "2026-09-16",
    current: false,
    changes: [
      "Corregido que la toolkit (y hasta un modal abierto) se vieran por encima de la proyección (#stage) en vez de quedar tapados por ella",
      "Causa: #stage tenía z-index:999 desde antes; al subir la toolkit a 2000/2001 (fix del cursor) y los modales a 1300/1301, la proyección quedó por debajo de ambos sin que nadie la hubiera vuelto a subir",
      "Se sube #stage a z-index:3000, por encima de toolkit y modales, sin tocar los menús propios de la toolkit (5000+) que solo aplican mientras la toolkit está visible"
    ]
  },
  {
    id: "2.5.12-stable",
    name: "Toolkit sin cruces: cristal corregido y ventanas exclusivas",
    date: "2026-09-16",
    current: false,
    changes: [
      "Corregido que en el lote de temas 'cristal' (Glass, AMOLED, México, Ucrania, Corea, Night) la toolkit siguiera oscurecida y sin cursor de mano al abrir Plan/Glosario/Biografía/Apócrifos/YouTube/Ayuda",
      "Causa: body.theme-glass #topbar (themes.css) es más específica que la regla #topbar de modals.css, así que su z-index:500 ganaba la cascada y le devolvía a la toolkit un techo de apilamiento por debajo del fondo oscuro (1300). Se igualó a z-index:2000, el mismo valor ya usado para la toolkit",
      "Ahora, al presionar un botón de la toolkit (Plan/Glosario/Biografía/Apócrifos/YouTube/Ayuda/Perfil/Proyectar) mientras otra de esas ventanas está abierta, esa ventana anterior se cierra automáticamente antes de abrir la nueva — ya no queda una detrás de otra",
      "No se modificó ninguna función de apertura/cierre existente; el cierre previo se agregó como una capa adicional en notes-favs.js"
    ]
  },
  {
    id: "2.5.11-stable",
    name: "RV1960 sin recorte en el botón de traducción",
    date: "2026-09-16",
    current: false,
    changes: [
      "Corregido que el último dígito (ej. el '0' de RV1960) se viera cortado en el botón de traducciones",
      "Causa real: el fix anterior (2.5.8c) solo le quitó el recorte al botón, pero el texto vive en un span interno (.vb-label) que seguía con overflow:hidden y max-width angosto",
      "Pendiente de confirmar: reporte de cursor/oscurecido en la toolkit con modales abiertos — necesito el zip actualizado (con el fix 2.5.10 ya aplicado) para verificar si sigue ocurriendo"
    ]
  },
  {
    id: "2.5.10-stable",
    name: "Toolkit y cabecera realmente por encima de los modales",
    date: "2026-09-16",
    current: false,
    changes: [
      "Corregida la causa real de que la toolkit se viera oscurecida y sin cursor de mano con Plan/Glosario/Biografía/Apócrifos/YouTube/Ayuda abiertos",
      "#main tenía su propio contexto de apilamiento (position:relative + z-index:1) que atrapaba a la toolkit por debajo del fondo oscuro de los modales, aunque ya tuviera z-index alto",
      "El lector sigue atenuándose igual que antes; solo la toolkit queda usable mientras el modal está abierto"
    ]
  },
  {
    id: "2.5.9-stable",
    name: "YT gap=0 verificado (sin max-height %)",
    date: "2026-09-16",
    current: false,
    changes: [
      "Verificación adicional de que YouTube no deja espacio en blanco (gap=0)"
    ]
  },
  {
    id: "2.5.8b-stable",
    name: "YT: sin hueco (quita max-height 72% de Biblia)",
    date: "2026-09-16",
    current: false,
    changes: [
      "Causa del hueco: body.yt-sidebar-active #book-list max-height:72%",
      "Biblia flex 1 hasta el borde superior del reproductor",
      "YouTube altura natural (16:9), sin porcentajes que dejen franja vacía"
    ]
  },
  {
    id: "2.5.8-stable",
    name: "Ayuda textos; un libro; | o /; YT sin franja; cursor toolkit",
    date: "2026-09-15",
    current: false,
    changes: [
      "Ayuda: Comparar y Resaltar con textos definitivos; YouTube debajo + SVG",
      "Tour 9: spotlight en .ps-card; pasos 11–12 abren un capítulo",
      "Solo un libro con capítulos desplegados a la vez (AT/NT sí juntos)",
      "Buscador: | o / sin combinar en la misma búsqueda",
      "Toolkit z-index 2000 y cursor pointer con modales abiertos",
      "Sin franja vacía encima del reproductor YouTube"
    ]
  },
  {
    id: "2.5.7-stable",
    name: "Tour por zonas; Ayuda 2.5.7; toolkit sobre modales",
    date: "2026-09-15",
    current: false,
    changes: [
      "Tour 14 pasos con nombres oficiales (SEFER … Listo)",
      "Ayuda reestructurada: bienvenida, mapa, primeros pasos, toolkit/lector, proyección, atajos",
      "Toolkit: listado completo de botones; Panel de estudio; SVG YouTube",
      "Sin frase «todos con Ctrl» en atajos",
      "Hover sin scale en tour/plan (sin scroll horizontal)",
      "Toolkit por encima del oscurecido de modales; cursor mano siempre"
    ]
  },
  {
    id: "2.5.6b-stable",
    name: "Toolkit: incluye Ayuda; botones compactos una línea",
    date: "2026-09-15",
    current: false,
    changes: [
      "Ajuste extra de tamaño para que ❓ Ayuda quepa en la misma línea",
      "Escala automática un poco más agresiva si hace falta",
      "help-btn order al final del toolkit"
    ]
  },
  {
    id: "2.5.6-stable",
    name: "Toolkit: botones más pequeños para caber todos en una línea",
    date: "2026-09-15",
    current: false,
    changes: [
      "Botones toolkit reducidos de forma uniforme (11px / padding 5–7px)",
      "Todos visibles en una línea: A− … Ayuda",
      "Ajuste automático por escala si la pantalla es muy estrecha",
      "Sin footer; divisores entre grupos"
    ]
  },
  {
    id: "2.5.5e-stable",
    name: "A− A+ visibles; tamaños 2.5.4; sin recorte izquierdo",
    date: "2026-09-15",
    current: false,
    changes: [
      "Si la toolkit no cabe, se recorta por la derecha (no se pierden A− A+ Aa)",
      "margin-left:auto + justify flex-start evita el bug de flex-end",
      "order:0 en todos los botones (anula reordenaciones viejas)",
      "Tamaños 2.5.4 en todos los botones de la toolkit"
    ]
  },
  {
    id: "2.5.5d-stable",
    name: "Toolkit tamaños 2.5.4; sin footer; una línea",
    date: "2026-09-15",
    current: false,
    changes: [
      "Tamaño de botones toolkit como en 2.5.4 (12px, padding 7px 9px)",
      "Sin height fijo 28/30px",
      "Sin footer; una línea; sin scroll que oculte A− A+",
      "Separación de grupos con divisor vertical"
    ]
  },
  {
    id: "2.5.5c-stable",
    name: "Toolkit completa visible (A− A+ … Ayuda) sin scroll",
    date: "2026-09-15",
    current: false,
    changes: [
      "Eliminado overflow-x:auto que ocultaba A− y A+ a la izquierda",
      "Toolkit completa en una línea sin barra de desplazamiento",
      "Botones compactos; A− A+ Aa siempre visibles"
    ]
  },
  {
    id: "2.5.5b-stable",
    name: "Toolkit una sola línea; sin footer; grupos separados",
    date: "2026-09-15",
    current: false,
    changes: [
      "Toolkit de nuevo en UNA sola línea (nowrap)",
      "Sin TOOLKIT FOOTER",
      "Botones compactos uniformes (30px)",
      "Separación de grupos con divisor vertical; sin cajas"
    ]
  },
  {
    id: "2.5.5-stable",
    name: "Toolkit sin footer; botones armónicos; grupos separados",
    date: "2026-09-15",
    current: false,
    changes: [
      "Eliminado TOOLKIT FOOTER (Texto/Lectura/Estudio/Consulta/Herramientas)",
      "Altura compacta de la toolkit",
      "Botones con misma altura (32px) y ritmo visual",
      "Separación de grupos con divisor vertical sutil"
    ]
  },
  {
    id: "2.5.4b-stable",
    name: "Toolkit Footer etiquetas dentro de la barra",
    date: "2026-09-15",
    current: false,
    changes: [
      "TOOLKIT FOOTER: Texto/Lectura/Estudio/Consulta/Herramientas dentro del padding del grupo (ya no a medias sobre el Lector)",
      "overflow visible en #topbar; sin recorte de pies de grupo"
    ]
  },
  {
    id: "2.5.4-stable",
    name: "Night Glass Spotlight + Toolkit Footer; mapa de zonas",
    date: "2026-09-15",
    current: false,
    changes: [
      "Night Glass: SPOTLIGHT con fondo/texto legibles (sin transparencia rota)",
      "Night Glass: TOOLKIT FOOTER sin recuadros en grupos de botones",
      "Tour actualizado con nombres oficiales de zonas SEFER",
      "Mapa de zonas completo (STAGE CONTROLS, COMPARE, WORD POPUP, PLAN, etc.)"
    ]
  },
  {
    id: "2.5.3-stable",
    name: "Night Glass paneles, Day Glass menú opaco, tour por zonas",
    date: "2026-09-15",
    current: false,
    changes: [
      "Night Glass: menú proyectar, spotlight y ayuda sin aplastar colores de títulos/textos",
      "Day Glass: menú de traducciones fondo sólido #f0f4fa (sin transparencia)",
      "Tour reducido a presentación de zonas (detalle de funciones solo en Ayuda)"
    ]
  },
  {
    id: "2.5.2-stable",
    name: "Glass alineado, Destacar sin fondos, menú sólido, tour 1–23",
    date: "2026-09-14",
    current: false,
    changes: [
      "Lector Glass: cabecera y versículos mismo ancho y estilo",
      "Destacar solo aplica negrita/énfasis; no cambia fondo de versículos ni casillas",
      "Menú de traducciones opaco en Day Glass (--menu-solid-bg)",
      "Night Glass: Información e Historial recuperan colores de título/fecha/detalle",
      "Toolkit más alta; pies de grupo sin solaparse con el área de lectura",
      "Tour renumerado 1–23 (Tamaño→Traducción→Destacar; Ayuda 15; Auto en capítulo completo)",
      "Copiar en última casilla; paneles estudio centrados; ✕ más visible"
    ]
  },
  {
    id: "2.5.1-stable",
    name: "Proyección y buscador dual; toolkit en una línea",
    date: "2026-09-10",
    current: false,
    changes: [
      "Comparar traducción oculto en proyección desde buscador (|) y en capítulo completo",
      "Autocompletado del segundo libro después de | en el buscador de versículos",
      "Botones ❤️ 📝 🎲 en proyección visibles salvo buscador multi-libro; 🎲 solo desde el dado",
      "Tema Glass: lista de libros sin márgenes extra (solo apariencia)",
      "Toolkit en una sola línea; selector de traducción compacto a la izquierda",
      "Historial también vía buscador de palabras (versionshistory) con spotlight + modal actualizado"
    ]
  },
  {
    id: "2.5.0-stable",
    name: "Multi-traducción, atajos Ctrl, proyección dual",
    date: "2026-09-10",
    current: false,
    changes: [
      "Selector de traducción en la toolkit (izquierda): RV1909 / RV1960 (predeterminada) / RVA2015 / NVI / NTV / TLA",
      "Carga bajo demanda de bible-data-*.js al cambiar de versión",
      "Atajos Ctrl: tamaño, detalle, significados, notas, favoritos, glosario, biografía, apócrifos, plan, YouTube, proyectar, ayuda",
      "Ctrl+T tema siguiente (ciclo 10 temas y cambio de lote)",
      "Ctrl+Shift+V buscador · Ctrl+Shift+T traducción · Ctrl+Shift+F pantalla completa",
      "Buscador con | : dos libros → proyección arriba/abajo",
      "Proyección: Comparar traducción izquierda/derecha",
      "Glass: buscador mate; menos cambios de tamaño; tooltips por encima",
      "Ayuda, tour e historial actualizados"
    ]
  },
  {
    id: "2.4.6-stable",
    name: "Proyección: favorito/nota/dado; fuentes reales; scroll rails",
    date: "2026-08-29",
    current: false,
    changes: [
      "Botones de proyección (❤️ 📝 🎲) abajo a la derecha, solo si vino del dado",
      "❤️ guarda/quita favorito del versículo actual sin salir de proyección",
      "📝 abre panel para escribir nota del versículo actual sin salir",
      "🎲 otro versículo aleatorio manteniendo proyección",
      "Eliminado botón de significados en proyección",
      "Tipografías aplican de verdad a los versículos (--verse-font)",
      "Flechas de scroll sutiles arriba/abajo del rail (lector y lista de libros)",
      "Ventana Plan 1 año reducida (~80%) para ver más lecturas"
    ]
  },
  {
    id: "2.4.5-stable",
    name: "Proyección Esc/fullscreen, scroll estable, fuentes y toolkit agrupada",
    date: "2026-08-29",
    current: false,
    changes: [
      "Esc cierra proyección sin salir de pantalla completa",
      "Salir de proyección ya no fuerza salida de fullscreen",
      "Scroll del lector no salta arriba al seleccionar versículo",
      "Al cerrar proyección se restaura la posición del versículo",
      "Botones discretos en proyección si vino del dado",
      "Selector de tipografías y toolkit agrupada"
    ]
  },
  {
    id: "2.4.4-stable",
    name: "Sidebar compacta + bienvenida centrada + ventanas pequeñas",
    date: "2026-08-29",
    current: false,
    changes: [
      "Barra lateral compacta en 1280×720/768, 1024×768 y 800×600",
      "Botones reiniciar, dado y + en una sola fila sin saltos rotos",
      "Bienvenida centrada en el área de lectura",
      "Mejor uso del espacio en modo ventana (no solo pantalla completa)"
    ]
  },
  {
    id: "2.4.3-stable",
    name: "Dado→proyectar, tooltips toolkit, sin franja negra",
    date: "2026-08-29",
    current: false,
    changes: [
      "Botón dado abre el versículo aleatorio en modo proyectar",
      "Tooltips de la toolkit debajo de los botones y sobre el área de lectura",
      "Corregida franja negra al usar el dado (scroll del documento bloqueado)"
    ]
  },
  {
    id: "2.4.2-stable",
    name: "Historial de versiones completo + base estable",
    date: "2026-08-29",
    current: false,
    changes: [
      "Historial completo visible con versionshistory",
      "Todas las versiones con fecha YYYY-MM-DD",
      "Registro de v1.0.0 a v2.5.0-broken y restauración 2.4.x",
      "Misma base estable usable (sin sefer-data.js)"
    ]
  },
  {
    id: "2.4.1-stable",
    name: "Pre-minificación + toolkit contenida",
    date: "2026-08-29",
    current: false,
    changes: [
      "Restauración estable tras el PLACEHOLDER y el minificado roto",
      "index.html autónomo (sin depender de sefer-data.js)",
      "Toolkit alineada a la derecha, sin salirse de los márgenes",
      "YouTube en la barra izquierda, debajo de la lista de libros"
    ]
  },
  {
    id: "2.5.0-broken",
    name: "Minificado + sefer-data (NO USAR)",
    date: "2026-08-29",
    current: false,
    changes: [
      "Minificación agresiva del HTML/JS",
      "Genealogía y diccionario movidos a sefer-data.js",
      "La app dejó de funcionar — revertido a 2.4.1-stable"
    ]
  },
  {
    id: "2.4.0",
    name: "Pulido toolkit y resoluciones",
    date: "2026-08-28",
    current: false,
    changes: [
      "Ajustes de toolkit para resoluciones como 1366×768",
      "Ayuda como referencia de margen derecho",
      "YouTube bajo los libros (~70% lista / ~30% vídeo)"
    ]
  },
  {
    id: "2.3.1",
    name: "Biografías, glosario y apócrifos",
    date: "2026-08-27",
    current: false,
    changes: [
      "Biografías en modo lista + época AT/NT + botón Atrás",
      "Más nombres (Judas Iscariote, Ester, Sansón, etc.)",
      "Sección Apócrifos (curiosidades, sin el texto de esos libros)",
      "Glosario ampliado (contumaz, dura cerviz, etc.)",
      "Significados con doble clic en una palabra",
      "Plan de lectura con altura fija de ventana"
    ]
  },
  {
    id: "2.3.0",
    name: "YouTube en lateral y bienvenida",
    date: "2026-08-27",
    current: false,
    changes: [
      "Vídeo de YouTube integrado en el panel de libros",
      "Mensaje de bienvenida centrado",
      "Ayuda actualizada",
      "Corrección de tooltips de la barra de herramientas"
    ]
  },
  {
    id: "2.2.0",
    name: "Lectura, proyección y casillas",
    date: "2026-08-26",
    current: false,
    changes: [
      "Encabezado fijo del capítulo al hacer scroll",
      "Casillas de selección de versículos sin mover el texto",
      "Proyectar: versículo actual, selección o capítulo",
      "Auto-desplazamiento con cuenta regresiva y velocidades 0.03×–0.09×",
      "Parser de referencias: libro cap:versículo, rangos y listas"
    ]
  },
  {
    id: "2.1.0",
    name: "Logros, perfil y tour",
    date: "2026-08-20",
    current: false,
    changes: [
      "Sistema de logros e insignias por libro leído",
      "Perfil con cuenta Google (foto, email, progreso)",
      "Tour interactivo para usuarios nuevos",
      "Pantalla completa (como F11)",
      "Botón de versículo aleatorio (dado)"
    ]
  },
  {
    id: "2.0.0",
    name: "Temas y sincronización",
    date: "2026-08-15",
    current: false,
    changes: [
      "Temas: México, Corea, Ucrania, Day, Night, Reino, Edén, Arena, Sándalo, Glass (liquid glass)",
      "Lotes de 5 temas con botón +/−",
      "Tema por defecto México",
      "Sincronización notas/favoritos/significados con Google Drive",
      "Marca SEFER ספר / BY LWM PDC"
    ]
  },
  {
    id: "1.5.0",
    name: "Estudio",
    date: "2026-08-05",
    current: false,
    changes: [
      "Plan de lectura de la Biblia en 1 año",
      "Órdenes: canónico, inverso, paralelo, cronológico",
      "Inicio: 1 ene–31 dic o desde hoy (365 días)",
      "Glosario de términos bíblicos",
      "Notas por versículo y favoritos",
      "Panel de significados guardados"
    ]
  },
  {
    id: "1.0.0",
    name: "Base",
    date: "2026-07-27",
    current: false,
    changes: [
      "Lectura Reina-Valera 1960",
      "Navegación Antiguo / Nuevo Testamento, libros y capítulos",
      "Buscador de referencias",
      "Resaltar (nombres, ciudades, palabras de Jesús)",
      "Primera versión de temas visuales"
    ]
  }
];
window.SEFER_VERSION = SEFER_VERSION;
window.SEFER_VERSION_NAME = SEFER_VERSION_NAME;
window.SEFER_VERSION_HISTORY = SEFER_VERSION_HISTORY;
