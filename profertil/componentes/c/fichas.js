/* Fichas: personas, contactos o lugares, siempre con los mismos datos y en el mismo orden.
   Tres variantes: personas (nombre y cargo), contactos (un canal por fila, para usar) y lugares (nombre, qué se hace ahí y sus datos). */
(function () {
  var PERSONAS = [
    { t: "Ing. Marcos Sabelli", s: "Gerencia General" },
    { t: "Dr. Ariel Diego Blázquez", s: "Asuntos Corporativos" },
    { t: "Cr. Martín León", s: "Supply Chain" },
    { t: "Cr. Federico Maquez", s: "Administración y Finanzas" },
    { t: "Bqco. Raúl Meder", s: "Medio Ambiente, Salud y Seguridad" },
    { t: "Ing. Claudio Pajean", s: "Operaciones Industriales" },
    { t: "Lic. Félix Alejandro Piñeyro", s: "Comercial" },
    { t: "Cr. Martin Tomas", s: "Personas, Cultura y Tecnología" }
  ];
  var CONTACTOS = [
    { s: "Teléfono", t: "0-800-999-4636", href: "tel:08009994636", mas: { t: "0-800-122-7374", href: "tel:08001227374" } },
    { s: "Web", t: "www.resguarda.com/profertil", href: "https://www.resguarda.com/profertil", externo: true },
    { s: "Mail", t: "etica.profertil@resguarda.com", href: "mailto:etica.profertil@resguarda.com" }
  ];
  var LUGARES = [
    { t: "Bahía Blanca", s: "Planta productiva y centro de despacho", datos: [{ k: "Capacidad", v: "150.000 t de urea y 20.000 t de amoníaco" }, { k: "Dirección", v: "Puerto Ingeniero White, Zona Cangrejales (8103)" }, { k: "Teléfono", v: "(0291) 459-8000", href: "tel:+542914598000" }] },
    { t: "San Nicolás", s: "Planta logística", datos: [{ k: "Capacidad", v: "75.000 t de sólidos y 35.500 t de líquidos" }, { k: "Dirección", v: "Subiza (ex Rivadavia) s/n y calle acceso PNA (2900)" }, { k: "Teléfono", v: "(0336) 4477-000", href: "tel:+543364477000" }] },
    { t: "Puerto General San Martín", s: "Planta logística", datos: [{ k: "Capacidad", v: "200.000 t de sólidos" }, { k: "Dirección", v: "Héroes de Malvinas 8608, Santa Fe" }, { k: "Teléfono", v: "(0341) 429-2300", href: "tel:+543414292300" }] }
  ];
  var FLECHA = '<svg class="pf-fi__flecha" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4"/></svg>';
  var ACENTOS = { azul: "var(--azul)", verde: "var(--verde)", naranja: "var(--naranja)" };
  function esc(t) { return String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function enlace(x, clase, cont) {
    return x.href ? '<a class="' + clase + '" href="' + esc(x.href) + '"' + (x.externo ? ' target="_blank" rel="noopener"' : '') + '>' + cont +
      (x.externo ? '<span class="pf-fi__aviso">(se abre en otra pestaña)</span>' : '') + '</a>' : '<span class="' + clase + '">' + cont + '</span>';
  }

  var VARIANTES = [
    ["personas", "Personas", "Nombre y cargo, en grilla. Para un equipo o una lista de referentes."],
    ["contactos", "Contactos", "Un canal por fila (teléfono, web, mail), grande y para usar: toda la fila es el link."],
    ["lugares", "Lugares", "Nombre, qué se hace ahí y los datos en el mismo orden en todas: capacidad, dirección, teléfono."]
  ];
  var CONTROLES = [
    { id: "acento", tipo: "seg", etiqueta: "Color", def: "azul", aplica: { attr: "data-acento" }, opciones: [["azul", "Azul"], ["verde", "Verde"], ["naranja", "Naranja"]], desc: "Filetes, nombres de contacto y flechas. Una página con color propio define --fi-color." },
    { id: "columna", tipo: "rango", etiqueta: "Ancho mínimo de ficha", unidad: "px", min: 180, max: 360, paso: 10, def: 240, solo: ["personas", "lugares"], aplica: { var: "--fi-columna", unidad: "px" }, desc: "Las columnas se arman solas con este mínimo." },
    { id: "valor", tipo: "rango", etiqueta: "Dato del contacto", unidad: "px", min: 20, max: 40, def: 28, solo: ["contactos"], aplica: { var: "--fi-valor", unidad: "px" }, desc: "Cuerpo del teléfono, la web o el mail en escritorio." }
  ];
  var DEF = {}; CONTROLES.forEach(function (k) { DEF[k.id] = k.def; });

  /* El marcado, el mismo para la muestra y para las páginas.
     d: { variante, id, titulo, items, clase }
     personas:  [{ t: nombre, s: cargo }]
     contactos: [{ s: canal, t: dato, href, externo, mas: { t, href } }]  (mas: un segundo dato del mismo canal)
     lugares:   [{ t: nombre, s: qué se hace, datos: [{ k, v, href }] }] */
  function marcado(d) {
    var v = d.variante || "personas", id = d.id || "fichas";
    var cab = d.titulo ? '  <h2 class="pf-fi__titular" id="' + id + '">' + esc(d.titulo) + '</h2>\n' : '';
    var items = d.items.map(function (x) {
      if (v === "contactos") {
        return '    <li class="pf-fi__item">' + enlace(x, "pf-fi__fila", '<span class="pf-fi__canal">' + esc(x.s) + '</span><span class="pf-fi__valor">' + esc(x.t) + '</span>' + (x.href ? FLECHA : '')) +
          (x.mas ? enlace(x.mas, "pf-fi__fila pf-fi__fila--mas", '<span class="pf-fi__canal"></span><span class="pf-fi__valor">' + esc(x.mas.t) + '</span>' + (x.mas.href ? FLECHA : '')) : '') + '</li>';
      }
      return '    <li class="pf-fi__item"><h3 class="pf-fi__nombre">' + esc(x.t) + '</h3>' + (x.s ? '<p class="pf-fi__sub">' + esc(x.s) + '</p>' : '') +
        (x.datos && x.datos.length ? '<dl class="pf-fi__datos">' + x.datos.map(function (y) {
          return '<div><dt>' + esc(y.k) + '</dt><dd>' + (y.href ? '<a href="' + esc(y.href) + '">' + esc(y.v) + '</a>' : esc(y.v)) + '</dd></div>';
        }).join("") + '</dl>' : '') + '</li>';
    }).join("\n");
    return '<section class="pf-fi' + (d.clase ? " " + d.clase : "") + '" data-c="fichas" data-variante="' + v + '"' + (d.titulo ? ' aria-labelledby="' + id + '"' : '') + '>\n' + cab +
      '  <ul class="pf-fi__lista">\n' + items + '\n  </ul>\n</section>';
  }

  Libreria.sumar({
    id: "fichas", nombre: "Fichas", grupo: "Listas", alto: "auto",
    bajada: "Personas, contactos o lugares, siempre con los mismos datos y en el mismo orden.",
    nota: "En Contactos, pasá el mouse por una fila: toda la fila es el link.",
    variantes: VARIANTES, tamano: "ancha", previa: 0,
    base: [],
    claves: [
      "Todas las fichas de una lista llevan los mismos datos y en el mismo orden. Si a una le falta un dato, la fila no aparece; no se completa con guiones.",
      "Contactos: los datos van completos y como link (tel:, mailto:, web). Un canal con dos números lleva el segundo en otra fila, sin repetir el nombre del canal.",
      "Personas: nombre con su título (Ing., Cr.) y cargo, sin foto. Si un día hay fotos, tienen que estar todas.",
      "Personas: la máxima autoridad va primero y el resto, en orden alfabético por apellido. El título se muestra pero no cuenta para el orden, y las partículas (de, del, de la) tampoco: de la Fuente va en la F.",
      "Lugares: el nombre del lugar es el título; qué se hace ahí va debajo y después los datos."
    ],
    accesibilidad: "Es una lista. En Contactos cada dato es un link real y el que abre otra pestaña lo avisa a los lectores de pantalla. Los datos de los lugares van en una lista de definiciones (<dl>), así se leen como pares nombre y valor.",
    controles: CONTROLES,
    css: function () {
      return [
        "/* --fi-color: filetes, contactos y flechas. --fi-tinta: textos. */",
        ".pf-fi { --fi-columna: " + DEF.columna + "px; --fi-valor: " + DEF.valor + "px; --fi-color: var(--azul); --fi-tinta: var(--ink); color: var(--fi-tinta); }",
        Object.keys(ACENTOS).map(function (k) { return '.pf-fi[data-acento="' + k + '"] { --fi-color: ' + ACENTOS[k] + '; }'; }).join("\n"),
        ".pf-fi__titular { margin: 0 0 28px; font: 600 var(--texto-titulo)/1.02 var(--f-display); letter-spacing: -.03em; color: var(--fi-color); text-wrap: balance; }",
        ".pf-fi__lista { list-style: none; margin: 0; padding: 0; }",
        ".pf-fi__nombre { margin: 0; font: 600 var(--texto-subtitulo)/1.12 var(--f-display); letter-spacing: -.02em; text-wrap: balance; }",
        ".pf-fi__sub { margin: 6px 0 0; font: 400 var(--texto-cuerpo)/1.4 var(--f-body); color: var(--ink-2); }",
        ".pf-fi__aviso { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }",
        "",
        "/* Personas y lugares: grilla que se arma sola, con un filete de color arriba de cada ficha. */",
        '.pf-fi:not([data-variante="contactos"]) .pf-fi__lista { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(var(--fi-columna), 100%), 1fr)); gap: 36px 28px; }',
        '.pf-fi:not([data-variante="contactos"]) .pf-fi__item { padding-top: 16px; border-top: 2px solid var(--fi-color); }',
        ".pf-fi__datos { display: grid; gap: 10px; margin: 18px 0 0; }",
        ".pf-fi__datos dt { font: 500 var(--texto-mini)/1.2 var(--f-body); color: var(--ink-3); }",
        ".pf-fi__datos dd { margin: 2px 0 0; font: 400 var(--texto-chico)/1.4 var(--f-body); }",
        ".pf-fi__datos a { color: var(--fi-color); text-decoration: none; }",
        ".pf-fi__datos a:hover { text-decoration: underline; text-underline-offset: 3px; }",
        "",
        "/* Contactos: una fila por dato, el canal chico a la izquierda y el dato grande. Toda la fila es el link. */",
        '.pf-fi[data-variante="contactos"] .pf-fi__lista { border-top: 1px solid var(--line); }',
        '.pf-fi[data-variante="contactos"] .pf-fi__item { border-bottom: 1px solid var(--line); }',
        ".pf-fi__fila { display: grid; grid-template-columns: 96px minmax(0, 1fr) 22px; align-items: center; column-gap: 20px; padding: 18px 0; color: inherit; text-decoration: none; }",
        ".pf-fi__fila--mas { padding-top: 0; }",
        ".pf-fi__canal { font: 500 var(--texto-chico)/1.2 var(--f-body); color: var(--ink-2); }",
        ".pf-fi__valor { font: 600 var(--fi-valor)/1.1 var(--f-display); letter-spacing: -.02em; color: var(--fi-color); overflow-wrap: anywhere; transition: color .25s var(--ease); }",
        ".pf-fi__flecha { width: 22px; height: 22px; fill: none; stroke: var(--fi-color); stroke-width: 1.6; stroke-linecap: round; stroke-linejoin: round; transition: translate .35s var(--ease); }",
        "a.pf-fi__fila:focus-visible { outline: 2px solid var(--fi-color); outline-offset: 2px; border-radius: 6px; }",
        "@media (hover: hover) and (pointer: fine) {",
        "  a.pf-fi__fila:hover .pf-fi__valor { color: color-mix(in srgb, var(--fi-color) 72%, var(--ink)); }",
        "  a.pf-fi__fila:hover .pf-fi__flecha { translate: 6px 0; }",
        "}",
        "@media (max-width: 640px) {",
        "  .pf-fi { --fi-valor: 21px; }",
        "  .pf-fi__fila { grid-template-columns: minmax(0, 1fr) 20px; row-gap: 4px; padding: 16px 0; }",
        "  .pf-fi__canal { grid-column: 1; grid-row: 1; }",
        "  .pf-fi__valor { grid-column: 1; grid-row: 2; }",
        "  .pf-fi__flecha { grid-column: 2; grid-row: 1 / span 2; }",
        "  .pf-fi__fila--mas .pf-fi__canal { display: none; }",
        "  .pf-fi__fila--mas .pf-fi__valor, .pf-fi__fila--mas .pf-fi__flecha { grid-row: 1; }",
        "}"
      ].join("\n");
    },
    html: function (s) {
      var d = s.variante === "contactos" ? { titulo: "Línea de Conducta Ética", items: CONTACTOS } : s.variante === "lugares" ? { titulo: "Dónde estamos", items: LUGARES } : { titulo: "Equipo de Dirección", items: PERSONAS };
      d.variante = s.variante;
      return '<div style="padding: clamp(24px, 5vw, 72px)">\n' + marcado(d).replace(' data-variante="' + s.variante + '"', "") + '\n</div>';
    },
    marcado: marcado
  });
})();
