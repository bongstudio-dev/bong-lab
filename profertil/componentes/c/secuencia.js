/* Secuencia: un proceso, una historia o una línea de tiempo, en orden. Tres variantes de la misma pieza:
   pasos (número grande, en fila en escritorio), etapas (bloques cortos uno debajo del otro) y años (línea de tiempo).
   La línea que une los ítems se llena con el color a medida que se lee, atada al scroll (la mueve el navegador). */
(function () {
  var PASOS = [
    { t: "Agua y gas", p: "Tratamos el agua y la convertimos en vapor. En los hornos, junto con el gas natural, se separa en hidrógeno y dióxido de carbono." },
    { t: "Amoníaco", p: "Combinamos el hidrógeno con el nitrógeno del aire y obtenemos amoníaco." },
    { t: "Urea líquida", p: "El amoníaco se une con el dióxido de carbono que separamos antes." },
    { t: "Urea granulada", p: "La concentramos y la granulamos. Queda lista para almacenar y despachar." }
  ];
  var ANIOS = [
    { n: "2001", p: "Producimos urea granulada y abrimos las Visitas a Planta." },
    { n: "2012", p: "Inauguramos la Planta Puerto General San Martín, en Santa Fe." },
    { n: "2015", p: "Ponemos en marcha la ampliación de la planta." },
    { n: "2019", p: "Obtenemos la certificación internacional Protect & Sustain." },
    { n: "2026", p: "Cumplimos 25 años y renovamos nuestra identidad." }
  ];
  // Etapas: la historia del Club de Huertas, como está en el blueprint de contenido.
  var ETAPAS = [
    { t: "2016. Los primeros talleres", p: "Empezamos a capacitar a docentes en la importancia de la fertilización del suelo y a promover la construcción de huertas escolares." },
    { t: "2019. Un reconocimiento", p: "El programa ganó el Eikon de Oro en Sustentabilidad en Educación. Ya había convocado a 200 docentes de nivel inicial, primario y especial." },
    { t: "2020. Talleres virtuales", p: "Rediseñamos los talleres para hacerlos 100% virtuales, y decenas de docentes de la ciudad y la zona se formaron en huertas urbanas." },
    { t: "Hoy. El Club", p: "El Club de Huertas está abierto a la comunidad. Es parte del programa, junto con Huerta en tu patio, Huerta en tu comunidad y Huerta en tu casa." }
  ];
  function esc(t) { return String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }

  var VARIANTES = [
    ["pasos", "Pasos", "Un proceso o un trámite. Número grande y nombre corto; en escritorio van en fila, de 3 a 4."],
    ["etapas", "Etapas", "Una historia en bloques cortos, uno debajo del otro, de 3 a 4. Para lo que no tiene fechas."],
    ["anios", "Años", "Una línea de tiempo: el año grande a la izquierda y una línea por hito, de 4 a 6."]
  ];
  var CONTROLES = [
    { id: "acento", tipo: "seg", etiqueta: "Color", def: "azul", aplica: { attr: "data-acento" }, opciones: [["azul", "Azul"], ["verde", "Verde"], ["naranja", "Naranja"]], desc: "Números, años y la línea que se llena. Una página con color propio define --sq-color." },
    { id: "numero", tipo: "rango", etiqueta: "Número y año", unidad: "px", min: 40, max: 96, def: 64, aplica: { var: "--sq-numero", unidad: "px" }, desc: "Cuerpo en escritorio; en celular baja al 70%." },
    { id: "nombre", tipo: "rango", etiqueta: "Nombre del ítem", unidad: "px", min: 18, max: 32, def: 22, aplica: { var: "--sq-nombre", unidad: "px" }, desc: "Cuerpo del nombre del paso o la etapa." },
    { id: "llena", tipo: "interr", etiqueta: "Línea que se llena", def: true, aplica: { attr: "data-llena" }, desc: "La línea toma el color con el scroll. Apagada queda gris." }
  ];
  var ACENTOS = { azul: "var(--azul)", verde: "var(--verde)", naranja: "var(--naranja)" };
  var DEF = {}; CONTROLES.forEach(function (k) { DEF[k.id] = k.def; });

  /* El marcado, el mismo para la muestra y para las páginas.
     d: { variante, id, titulo, items: [{ t, p, n }], clase }. n es el año (variante anios); en pasos el número lo pone el orden.
     El título es opcional: en la plantilla de página interna lo pone la columna del índice. */
  function marcado(d) {
    var id = d.id || "secuencia", v = d.variante || "pasos";
    return '<section class="pf-sq' + (d.clase ? " " + d.clase : "") + '" data-c="secuencia" data-variante="' + v + '" data-llena="' + (d.llena === false ? "false" : "true") + '"' + (d.titulo ? ' aria-labelledby="' + id + '"' : '') + '>\n' +
      (d.titulo ? '  <h2 class="pf-sq__titular" id="' + id + '">' + esc(d.titulo) + '</h2>\n' : '') +
      '  <ol class="pf-sq__lista" style="--total: ' + d.items.length + '">\n' + d.items.map(function (x, i) {
        var marca = v === "anios" ? esc(x.n) : v === "pasos" ? String(i + 1) : "";
        return '    <li class="pf-sq__item" style="--n: ' + i + '">' +
          (marca ? '<span class="pf-sq__marca"' + (v === "pasos" ? ' aria-hidden="true"' : '') + '>' + marca + '</span>' : '<span class="pf-sq__punto" aria-hidden="true"></span>') +
          '<div class="pf-sq__texto">' + (x.t ? '<h3>' + esc(x.t) + '</h3>' : '') + '<p>' + esc(x.p) + '</p></div></li>';
      }).join("\n") + '\n  </ol>\n</section>';
  }

  Libreria.sumar({
    id: "secuencia", nombre: "Secuencia", grupo: "Listas", alto: "auto",
    bajada: "Un proceso, una historia o una línea de tiempo, en orden. La línea que une los ítems toma el color a medida que se lee.",
    nota: "Scrolleá dentro del escenario para ver cómo se llena la línea.",
    variantes: VARIANTES, tamano: "ancha", previa: .2,
    claves: [
      "Pasos: de 3 a 4, nombre de hasta 30 caracteres y texto de hasta 130. En escritorio van en fila; si son más de 4, se usa Etapas.",
      "Etapas: para una historia sin fechas, con textos de hasta 180 caracteres.",
      "Años: de 4 a 6 hitos, con textos de hasta 80 caracteres. El año va solo, sin mes.",
      "La línea se llena con el scroll y la mueve el navegador (animation-timeline). Sin soporte, queda llena desde el principio.",
      "El número de los pasos es decorativo: el orden ya lo da la lista numerada."
    ],
    accesibilidad: "Es una lista ordenada (<ol>), así los lectores de pantalla anuncian la posición de cada ítem. Con movimiento reducido la línea queda llena y quieta.",
    controles: CONTROLES,
    css: function () {
      return [
        "/* --sq-color: números, años y línea llena. --sq-tinta: textos. --sq-linea: línea vacía. */",
        ".pf-sq { --sq-numero: " + DEF.numero + "px; --sq-nombre: " + DEF.nombre + "px; --sq-color: var(--azul); --sq-tinta: var(--ink); --sq-linea: var(--line); color: var(--sq-tinta); }",
        Object.keys(ACENTOS).map(function (k) { return '.pf-sq[data-acento="' + k + '"] { --sq-color: ' + ACENTOS[k] + '; }'; }).join("\n"),
        ".pf-sq__titular { margin: 0 0 32px; font: 600 var(--texto-titulo)/1.02 var(--f-display); letter-spacing: -.03em; color: var(--sq-color); text-wrap: balance; }",
        ".pf-sq__lista { position: relative; list-style: none; margin: 0; padding: 0; }",
        ".pf-sq__item { position: relative; }",
        ".pf-sq__marca { display: block; font: 600 var(--sq-numero)/.9 var(--f-display); letter-spacing: -.04em; color: var(--sq-color); font-variant-numeric: tabular-nums; }",
        ".pf-sq__texto h3 { margin: 0 0 8px; font: 600 var(--sq-nombre)/1.1 var(--f-display); letter-spacing: -.02em; text-wrap: balance; }",
        ".pf-sq__texto p { margin: 0; font: 400 var(--texto-cuerpo)/1.5 var(--f-body); color: var(--ink-2); text-wrap: pretty; }",
        "",
        "/* La línea: un filete gris (::before de la lista) y encima el mismo en color (::after) que crece con el scroll. */",
        '.pf-sq__lista::before, .pf-sq__lista::after { content: ""; position: absolute; background: var(--sq-linea); }',
        ".pf-sq__lista::after { background: var(--sq-color); }",
        "",
        "/* Pasos: en fila, la línea corre por arriba de los números. */",
        '.pf-sq[data-variante="pasos"] .pf-sq__lista { display: grid; grid-template-columns: repeat(var(--total), minmax(0, 1fr)); gap: 32px; padding-top: 28px; }',
        '.pf-sq[data-variante="pasos"] .pf-sq__lista::before, .pf-sq[data-variante="pasos"] .pf-sq__lista::after { top: 0; left: 0; right: 0; height: 2px; transform-origin: left; }',
        '.pf-sq[data-variante="pasos"] .pf-sq__marca { margin-bottom: 20px; }',
        "",
        "/* Etapas y años: uno debajo del otro, la línea baja por la izquierda. */",
        '.pf-sq:not([data-variante="pasos"]) .pf-sq__lista { display: grid; gap: 36px; padding-left: 36px; }',
        '.pf-sq:not([data-variante="pasos"]) .pf-sq__lista::before, .pf-sq:not([data-variante="pasos"]) .pf-sq__lista::after { top: 8px; bottom: 8px; left: 7px; width: 2px; transform-origin: top; }',
        '.pf-sq__punto, .pf-sq[data-variante="anios"] .pf-sq__item::before { position: absolute; left: -36px; top: 4px; width: 16px; height: 16px; border-radius: 50%; background: var(--bg, #E9E7D6); box-shadow: inset 0 0 0 2px var(--sq-color); z-index: 1; }',
        '.pf-sq[data-variante="anios"] .pf-sq__item::before { content: ""; top: calc(var(--sq-numero) * .32); }',
        '.pf-sq[data-variante="anios"] .pf-sq__item { display: grid; grid-template-columns: max-content minmax(0, 1fr); align-items: baseline; column-gap: 28px; }',
        '.pf-sq[data-variante="anios"] .pf-sq__marca { min-width: 3.2ch; font-size: calc(var(--sq-numero) * .72); }',
        '.pf-sq[data-variante="anios"] .pf-sq__texto p { font-size: var(--texto-destacado); color: var(--sq-tinta); }',
        "",
        "@media (max-width: 760px) {",
        '  .pf-sq { --sq-numero: calc(' + DEF.numero + 'px * .7); }',
        '  .pf-sq[data-variante="pasos"] .pf-sq__lista { grid-template-columns: minmax(0, 1fr); gap: 28px; padding: 0 0 0 36px; }',
        '  .pf-sq[data-variante="pasos"] .pf-sq__lista::before, .pf-sq[data-variante="pasos"] .pf-sq__lista::after { top: 8px; bottom: 8px; left: 7px; right: auto; width: 2px; height: auto; transform-origin: top; }',
        '  .pf-sq[data-variante="pasos"] .pf-sq__item { display: grid; grid-template-columns: max-content minmax(0, 1fr); column-gap: 18px; align-items: start; }',
        '  .pf-sq[data-variante="pasos"] .pf-sq__marca { margin: 0; min-width: 1ch; }',
        '  .pf-sq[data-variante="anios"] .pf-sq__item { grid-template-columns: minmax(0, 1fr); row-gap: 6px; }',
        "}",
        "",
        "/* El llenado: crece mientras la lista cruza la pantalla, de cuando asoma hasta que su final pasa por el 60% de la altura. */",
        "@media (prefers-reduced-motion: no-preference) {",
        "  @supports (animation-timeline: view()) {",
        '    .pf-sq[data-llena="true"] .pf-sq__lista { view-timeline: --pf-sq block; }',
        '    .pf-sq[data-llena="true"] .pf-sq__lista::after { animation: pf-sq-x linear both; animation-timeline: --pf-sq; animation-range: entry 60% cover 62%; }',
        '    .pf-sq[data-llena="true"]:not([data-variante="pasos"]) .pf-sq__lista::after { animation-name: pf-sq-y; }',
        "  }",
        "}",
        "@media (max-width: 760px) and (prefers-reduced-motion: no-preference) {",
        "  @supports (animation-timeline: view()) { .pf-sq[data-llena=\"true\"][data-variante=\"pasos\"] .pf-sq__lista::after { animation-name: pf-sq-y; } }",
        "}",
        '.pf-sq[data-llena="false"] .pf-sq__lista::after { display: none; }',
        "@keyframes pf-sq-x { from { transform: scaleX(0); } }",
        "@keyframes pf-sq-y { from { transform: scaleY(0); } }"
      ].join("\n");
    },
    html: function (s) {
      var items = s.variante === "anios" ? ANIOS : s.variante === "etapas" ? ETAPAS : PASOS;
      var titulo = s.variante === "anios" ? "25 años de historia" : s.variante === "etapas" ? "Cómo fue creciendo" : "Del gas natural a la urea";
      return '<div style="padding: 30vh clamp(20px, 5vw, 80px) 50vh">\n' + marcado({ variante: s.variante, titulo: titulo, items: items })
        .replace(' data-variante="' + s.variante + '" data-llena="true"', "") + '\n</div>';
    },
    marcado: marcado
  });
})();
