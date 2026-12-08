/* Desplegables: el detalle que se abre solo si interesa. Cerrado, cada tema ocupa una línea.
   Dos variantes: libre (se pueden abrir varios) y de a uno (abrir uno cierra el anterior). Son <details> nativos. */
(function () {
  var TEMAS = [
    { t: "Código de Conducta Ética", p: "Define cómo actuamos en el trabajo, con terceros y con el medioambiente. Alcanza a empleados, pasantes, directores, proveedores y contratistas." },
    { t: "Conflicto de interés", p: "Evita que un interés personal interfiera con los de Profertil. Limita los regalos y pide informar cargos, vínculos e inversiones relacionadas." },
    { t: "Diversidad e inclusión", p: "Asegura el mismo trato a todas las personas y define los comportamientos que esperamos de los líderes y del equipo." },
    { t: "Terceros", p: "Extiende nuestros principios a contratistas, proveedores, intermediarios, consultores y socios de negocios." },
    { t: "Derechos humanos", p: "Promueve su respeto en todas nuestras operaciones y relaciones, con base en estándares internacionales y en la ley argentina." },
    { t: "Prevención de fraude y corrupción", p: "No toleramos sobornos ni fraudes. Los prevenimos con capacitaciones, evaluación de riesgos y auditorías internas." },
    { t: "Prevención de lavado de activos", p: "Permite identificar actividades sospechosas y conocer mejor a los clientes, proveedores y entidades con los que operamos." }
  ];
  var ACENTOS = { azul: "var(--azul)", verde: "var(--verde)", naranja: "var(--naranja)" };
  var FLECHA = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4"/></svg>';
  function esc(t) { return String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }

  var VARIANTES = [
    ["libre", "Libre", "Cada tema se abre y se cierra solo. Para leer y comparar varios a la vez."],
    ["uno", "De a uno", "Abrir un tema cierra el que estaba abierto. Para listas largas donde se busca uno."]
  ];
  var CONTROLES = [
    { id: "acento", tipo: "seg", etiqueta: "Color", def: "azul", aplica: { attr: "data-acento" }, opciones: [["azul", "Azul"], ["verde", "Verde"], ["naranja", "Naranja"]], desc: "Color del tema abierto, del signo y del link. Una página con color propio define --dp-color." },
    { id: "tema", tipo: "rango", etiqueta: "Tema", unidad: "px", min: 18, max: 32, def: 22, aplica: { var: "--dp-tema", unidad: "px" }, desc: "Cuerpo del tema en escritorio; en celular baja a 19." },
    { id: "abrir", tipo: "rango", etiqueta: "Tiempo de apertura", unidad: "ms", min: 200, max: 700, paso: 20, def: 420, aplica: { var: "--dp-tiempo", unidad: "ms" }, desc: "Donde el navegador puede animar la altura; si no, abre sin animación." }
  ];
  var DEF = {}; CONTROLES.forEach(function (k) { DEF[k.id] = k.def; });

  /* El marcado, el mismo para la muestra y para las páginas.
     d: { variante, id, titulo, items: [{ t, p, enlace: { t, href, externo } }], abierto, clase }
     abierto: índice del tema que arranca abierto (ninguno si no se pasa). */
  function marcado(d) {
    var v = d.variante || "libre", id = d.id || "desplegables";
    return '<section class="pf-dp' + (d.clase ? " " + d.clase : "") + '" data-c="desplegables" data-variante="' + v + '"' + (d.titulo ? ' aria-labelledby="' + id + '"' : '') + '>\n' +
      (d.titulo ? '  <h2 class="pf-dp__titular" id="' + id + '">' + esc(d.titulo) + '</h2>\n' : '') +
      '  <div class="pf-dp__lista">\n' + d.items.map(function (x, i) {
        return '    <details class="pf-dp__item"' + (v === "uno" ? ' name="' + id + '"' : '') + (d.abierto === i ? ' open' : '') + '>' +
          '<summary class="pf-dp__tema"><span>' + esc(x.t) + '</span><i class="pf-dp__signo" aria-hidden="true"></i></summary>' +
          '<div class="pf-dp__cuerpo"><p>' + esc(x.p) + '</p>' +
          (x.enlace ? '<a class="pf-dp__link" href="' + esc(x.enlace.href) + '"' + (x.enlace.externo ? ' target="_blank" rel="noopener"' : '') + '>' + esc(x.enlace.t) + FLECHA + '</a>' : '') +
          '</div></details>';
      }).join("\n") + '\n  </div>\n</section>';
  }

  Libreria.sumar({
    id: "desplegables", nombre: "Desplegables", grupo: "Listas", alto: "auto",
    bajada: "El detalle que se abre solo si interesa. Cerrado, cada tema ocupa una línea; así una página larga se ve corta.",
    nota: "Abrí y cerrá los temas. En De a uno, abrir otro cierra el anterior.",
    variantes: VARIANTES, tamano: "ancha", previa: 0,
    claves: [
      "Tema de hasta 70 caracteres y contenido de hasta 260. Si el contenido es más largo, va a un documento y el desplegable lleva el link.",
      "Son <details> del navegador: funcionan sin JavaScript, con teclado y con la búsqueda de la página (Ctrl+F abre el que tiene el texto).",
      "La altura se anima donde el navegador lo permite (interpolate-size). Donde no, abre de golpe: no se agrega código para imitarlo.",
      "De a uno usa el atributo name de <details>: el navegador cierra el anterior solo."
    ],
    accesibilidad: "Cada tema es un <summary>: se abre con Enter o Espacio y los lectores de pantalla anuncian si está abierto o cerrado. El signo más es decorativo.",
    controles: CONTROLES,
    css: function () {
      return [
        "/* --dp-color: tema abierto, signo y link. --dp-tinta: textos. */",
        ".pf-dp { --dp-tema: " + DEF.tema + "px; --dp-tiempo: " + DEF.abrir + "ms; --dp-color: var(--azul); --dp-tinta: var(--ink); color: var(--dp-tinta); interpolate-size: allow-keywords; }",
        Object.keys(ACENTOS).map(function (k) { return '.pf-dp[data-acento="' + k + '"] { --dp-color: ' + ACENTOS[k] + '; }'; }).join("\n"),
        ".pf-dp__titular { margin: 0 0 28px; font: 600 var(--texto-titulo)/1.02 var(--f-display); letter-spacing: -.03em; color: var(--dp-color); text-wrap: balance; }",
        ".pf-dp__lista { border-top: 1px solid var(--line); }",
        ".pf-dp__item { border-bottom: 1px solid var(--line); }",
        ".pf-dp__tema { display: grid; grid-template-columns: minmax(0, 1fr) 28px; align-items: center; gap: 20px; padding: 20px 0; cursor: pointer; list-style: none;",
        "  font: 500 var(--dp-tema)/1.15 var(--f-display); letter-spacing: -.015em; text-wrap: balance; transition: color .25s var(--ease); }",
        ".pf-dp__tema::-webkit-details-marker { display: none; }",
        ".pf-dp__tema:focus-visible { outline: 2px solid var(--dp-color); outline-offset: 2px; border-radius: 6px; }",
        "/* El signo: dos trazos; al abrir, el vertical gira y se acuesta sobre el horizontal (queda un menos). */",
        ".pf-dp__signo { position: relative; width: 28px; height: 28px; border-radius: 50%; box-shadow: inset 0 0 0 1px var(--line); transition: background .25s var(--ease), box-shadow .25s var(--ease); }",
        '.pf-dp__signo::before, .pf-dp__signo::after { content: ""; position: absolute; left: 50%; top: 50%; width: 12px; height: 1.5px; margin: -.75px 0 0 -6px; border-radius: 1px; background: currentColor; transition: rotate var(--dp-tiempo) var(--ease), background .25s; }',
        ".pf-dp__signo::after { rotate: 90deg; }",
        ".pf-dp__item[open] .pf-dp__tema { color: var(--dp-color); }",
        ".pf-dp__item[open] .pf-dp__signo { background: var(--dp-color); box-shadow: none; color: var(--tiza); }",
        ".pf-dp__item[open] .pf-dp__signo::after { rotate: 0deg; }",
        ".pf-dp__cuerpo { padding: 0 48px 24px 0; }",
        ".pf-dp__cuerpo p { margin: 0; max-width: 62ch; font: 400 var(--texto-destacado)/1.5 var(--f-body); color: var(--ink-2); text-wrap: pretty; }",
        ".pf-dp__link { display: inline-flex; align-items: center; gap: 8px; margin-top: 14px; font: 500 var(--texto-chico)/1 var(--f-body); color: var(--dp-color); text-decoration: none; }",
        ".pf-dp__link svg { width: 15px; height: 15px; fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; transition: translate .3s var(--ease); }",
        "@media (hover: hover) and (pointer: fine) {",
        "  .pf-dp__tema:hover { color: var(--dp-color); }",
        "  .pf-dp__tema:hover .pf-dp__signo { box-shadow: inset 0 0 0 1px var(--dp-color); }",
        "  .pf-dp__link:hover svg { translate: 4px 0; }",
        "}",
        "/* La altura: donde se puede animar ::details-content, abre y cierra con la curva del sistema. */",
        "@media (prefers-reduced-motion: no-preference) {",
        "  .pf-dp__item::details-content { block-size: 0; overflow: clip; transition: block-size var(--dp-tiempo) var(--ease), content-visibility var(--dp-tiempo) allow-discrete; }",
        "  .pf-dp__item[open]::details-content { block-size: auto; }",
        "}",
        "@media (prefers-reduced-motion: reduce) { .pf-dp__signo::before, .pf-dp__signo::after { transition: none; } }",
        "@media (max-width: 640px) {",
        "  .pf-dp { --dp-tema: 19px; }",
        "  .pf-dp__tema { padding: 18px 0; gap: 14px; }",
        "  .pf-dp__cuerpo { padding-right: 0; }",
        "  .pf-dp__cuerpo p { font-size: var(--texto-cuerpo); }",
        "}"
      ].join("\n");
    },
    html: function (s) {
      return '<div style="padding: clamp(24px, 5vw, 72px)">\n' + marcado({ variante: s.variante, titulo: "Código y políticas", items: TEMAS, abierto: 0 })
        .replace(' data-variante="' + s.variante + '"', "") + '\n</div>';
    },
    marcado: marcado
  });
})();
