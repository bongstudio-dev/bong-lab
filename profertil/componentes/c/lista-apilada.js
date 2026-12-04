/* Lista apilada: ítems con ícono, título y texto corto que se apilan bajo el menú con el scroll.
   Dos variantes: beneficios (para leer de a uno, con foco) y enlaces (accesos que se ven y se usan todos juntos). */
(function () {
  // Contenido de muestra. Los íconos son de la librería Profertil (Hugeicons, 24 px, trazo 1,5).
  var BENEFICIOS = [
    { t: "Tu cumpleaños, libre", p: "Un día para festejarlo como quieras.",
      icono: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13.5 4.5C13.5 5.32843 12.8284 6 12 6C11.1716 6 10.5 5.32843 10.5 4.5C10.5 3.67157 12 2 12 2C12 2 13.5 3.67157 13.5 4.5Z"/><path d="M12 6V9"/><path d="M17.6667 14C19.2315 14 20.5 12.8807 20.5 11.5C20.5 10.1193 19.2315 9 17.6667 9H6.33333C4.76853 9 3.5 10.1193 3.5 11.5C3.5 12.8807 4.76853 14 6.33333 14C7.70408 14 8.90415 13.1411 9.16667 12C9.42919 13.1411 10.6293 14 12 14C13.3707 14 14.5708 13.1411 14.8333 12C15.0959 13.1411 16.2959 14 17.6667 14Z"/><path d="M5 14L5.52089 16.5796C6.04532 19.1768 6.30754 20.4754 7.19608 21.2377C8.08462 22 9.33608 22 11.839 22H12.161C14.6639 22 15.9154 22 16.8039 21.2377C17.6925 20.4754 17.9547 19.1768 18.4791 16.5796L19 14"/></svg>' },
    { t: "Horario flexible", p: "Margen para elegir a qué hora entrás y salís.",
      icono: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 8V12L14 14"/></svg>' },
    { t: "Horario de verano", p: "Más flexibilidad cuando los días son largos.",
      icono: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17 12C17 14.7614 14.7614 17 12 17C9.23858 17 7 14.7614 7 12C7 9.23858 9.23858 7 12 7C14.7614 7 17 9.23858 17 12Z"/><path d="M12 2V3.5M12 20.5V22M19.0708 19.0713L18.0101 18.0106M5.98926 5.98926L4.9286 4.9286M22 12H20.5M3.5 12H2M19.0713 4.92871L18.0106 5.98937M5.98975 18.0107L4.92909 19.0714"/></svg>' },
    { t: "Club y gimnasio", p: "Reintegro para que te muevas donde te guste.",
      icono: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7.73438 13.7323C7.73438 13.7323 8.63984 12.5102 9.23438 12.2319C11.0292 11.3915 11.3943 11.0263 12.2344 9.23091C12.5127 8.63618 13.7344 7.73044 13.7344 7.73044M10.2344 16.2331C10.2344 16.2331 11.4561 15.3273 11.7344 14.7326C12.5745 12.9373 12.9396 12.5721 14.7344 11.7317C15.3289 11.4533 16.2344 10.2312 16.2344 10.2312"/><path d="M14.4311 2.89207C14.938 2.38343 15.7611 2.38212 16.2696 2.88916L21.0814 7.68726C21.5899 8.1943 21.5912 9.01767 21.0843 9.52632L19.5557 11.0603C19.0488 11.5689 18.2257 11.5702 17.7172 11.0632L12.9054 6.26507C12.397 5.75803 12.3957 4.93466 12.9025 4.42601L14.4311 2.89207Z"/><path d="M4.41377 12.9022C4.92065 12.3936 5.74376 12.3923 6.25225 12.8993L11.0641 17.6974C11.5725 18.2045 11.5738 19.0278 11.067 19.5365L9.53836 21.0704C9.03148 21.5791 8.20837 21.5804 7.69988 21.0733L2.88808 16.2752C2.37959 15.7682 2.37829 14.9448 2.88517 14.4362L4.41377 12.9022Z"/><path d="M17.9377 3.45254C19.8201 0.985467 23.14 3.8401 20.5431 6.02872M3.37811 17.9773C0.998473 19.9687 3.99782 23.1586 6.06742 20.4657"/></svg>' },
    { t: "Ayuda escolar", p: "Un apoyo para el arranque de clases.",
      icono: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12C5 8.13401 8.13401 5 12 5C15.866 5 19 8.13401 19 12V16.3333C19 17.8847 19 18.6604 18.7877 19.2858C18.388 20.4633 17.4633 21.388 16.2858 21.7877C15.6604 22 14.8847 22 13.3333 22H10.6667C9.11529 22 8.3396 22 7.71424 21.7877C6.53668 21.388 5.61201 20.4633 5.21228 19.2858C5 18.6604 5 17.8847 5 16.3333V12Z"/><path d="M5 17C6.64996 15.17 9.17273 14 12 14C14.8273 14 17.35 15.17 19 17"/><path d="M11 10H13"/><path d="M9 6V5C9 4.06812 9 3.60218 9.15224 3.23463C9.35523 2.74458 9.74458 2.35523 10.2346 2.15224C10.6022 2 11.0681 2 12 2C12.9319 2 13.3978 2 13.7654 2.15224C14.2554 2.35523 14.6448 2.74458 14.8478 3.23463C15 3.60218 15 4.06812 15 5V6"/><path d="M5 19H3.71429C2.76751 19 2 18.2325 2 17.2857L2 16C2 14.3431 3.34315 13 5 13"/><path d="M19 19H20.2857C21.2325 19 22 18.2325 22 17.2857L22 16C22 14.3431 20.6569 13 19 13"/></svg>' }
  ];
  var ENLACES = [
    { t: "Portal de clientes", p: "Entrá a tu cuenta y seguí tus operaciones.", href: "#",
      icono: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12C2 8.22876 2 6.34315 3.11299 5.17157C4.22599 4 6.01733 4 9.6 4L14.4 4C17.9827 4 19.774 4 20.887 5.17157C22 6.34315 22 8.22876 22 12C22 15.7712 22 17.6569 20.887 18.8284C19.774 20 17.9827 20 14.4 20H9.6C6.01733 20 4.22599 20 3.11299 18.8284C2 17.6569 2 15.7712 2 12Z"/><path d="M12.5002 16.4998C12.3747 14.9008 11.0691 13.6349 9.43556 13.5282L9.00024 13.4998C8.84474 13.5039 8.69983 13.5094 8.5631 13.516C6.94399 13.5938 5.62457 14.9165 5.50024 16.4998"/><path d="M10.75 9.25C10.75 10.2165 9.9665 11 9 11C8.0335 11 7.25 10.2165 7.25 9.25C7.25 8.2835 8.0335 7.5 9 7.5C9.9665 7.5 10.75 8.2835 10.75 9.25Z"/><path d="M14.5 8.99927L18.5 9.00001"/><path d="M14.5 12.4993L18.5 12.5"/></svg>' },
    { t: "Gestión de transportistas", p: "Para coordinar los retiros en nuestras plantas.", href: "#",
      icono: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/><path d="M11 17H15M13.5 7H14.4429C15.7533 7 16.4086 7 16.9641 7.31452C17.5196 7.62904 17.89 8.20972 18.6308 9.37107C19.1502 10.1854 19.6955 10.7765 20.4622 11.3024C21.2341 11.8318 21.6012 12.0906 21.8049 12.506C22 12.9038 22 13.375 22 14.3173C22 15.5596 22 16.1808 21.651 16.5755C21.636 16.5925 21.6207 16.609 21.6049 16.625C21.2375 17 20.6594 17 19.503 17H19"/><path d="M13 7L13.9942 9.48556C14.4813 10.7034 14.7249 11.3123 15.2328 11.6561C15.7407 12 16.3965 12 17.7081 12H21"/><path d="M4.86957 17C3.51684 17 2.84048 17 2.42024 16.5607C2 16.1213 2 15.4142 2 14V7C2 5.58579 2 4.87868 2.42024 4.43934C2.84048 4 3.51684 4 4.86957 4H10.1304C11.4832 4 12.1595 4 12.5798 4.43934C13 4.87868 13 5.58579 13 7V17H8.69565"/></svg>' },
    { t: "Documentación", p: "La documentación de tu personal y de tu empresa.", href: "#",
      icono: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20C12 20 13 20 14 22C14 22 17.1765 17 20 16"/><path d="M20 13.0048V10.6606C20 9.84276 20 9.43383 19.8478 9.06613C19.6955 8.69843 19.4065 8.40927 18.8284 7.83096L14.0919 3.09236C13.593 2.59325 13.3436 2.3437 13.0345 2.19583C12.9702 2.16508 12.9044 2.13778 12.8372 2.11406C12.5141 2 12.1614 2 11.4558 2C8.21082 2 6.58831 2 5.48933 2.88646C5.26731 3.06554 5.06508 3.26787 4.88607 3.48998C4 4.58943 4 6.21265 4 9.45908V14.0052C4 17.7781 4 19.6645 5.17157 20.8366C6.11466 21.7801 7.52043 21.9641 10 22M13 2.50022V3.00043C13 5.83009 13 7.24492 13.8787 8.12398C14.7574 9.00304 16.1716 9.00304 19 9.00304H19.5"/></svg>' }
  ];
  var ACENTOS = { azul: "var(--azul)", verde: "var(--verde)", naranja: "var(--naranja)" };
  var FLECHA = '<svg class="pf-lp__flecha" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4"/></svg>';
  function esc(t) { return String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }

  var VARIANTES = [
    ["beneficios", "Beneficios", "Una columna centrada. El ítem que llega a la pila toma el color y los demás quedan apagados: se leen de a uno.", { alto: 176, altoChico: 196 }],
    ["enlaces", "Enlaces", "Título a la izquierda y lista a la derecha. Todos los accesos van siempre en color, para verlos y usarlos juntos.", { alto: 172, altoChico: 168 }]
  ];
  var CONTROLES = [
    { id: "acento", tipo: "seg", etiqueta: "Color", def: "azul", aplica: { attr: "data-acento" }, opciones: [["azul", "Azul"], ["verde", "Verde"], ["naranja", "Naranja"]], desc: "Color de títulos, íconos y flechas. Una página con color propio define --lp-color y no usa este atributo." },
    { id: "ancho", tipo: "rango", etiqueta: "Ancho de la lista", unidad: "px", min: 800, max: 1600, paso: 10, def: 1120, solo: ["beneficios"], aplica: { var: "--lp-ancho", unidad: "px" }, desc: "Ancho máximo en escritorio, centrada." },
    { id: "parte", tipo: "rango", etiqueta: "Parte de la lista", unidad: "%", min: 50, max: 70, def: 60, solo: ["enlaces"], aplica: { var: "--lp-parte", unidad: "%" }, desc: "Cuánto del ancho ocupa la lista en escritorio; el resto es del título." },
    { id: "titulo", tipo: "rango", etiqueta: "Título del ítem", unidad: "px", min: 32, max: 56, def: 44, aplica: { var: "--lp-titulo", unidad: "px" }, desc: "Cuerpo máximo en escritorio; baja con el ancho hasta el 82%." },
    { id: "cuerpo", tipo: "rango", etiqueta: "Texto del ítem", unidad: "px", min: 17, max: 26, def: 23, aplica: { var: "--lp-cuerpo", unidad: "px" }, desc: "Cuerpo del texto en escritorio." },
    { id: "alto", tipo: "rango", etiqueta: "Alto del ítem", unidad: "px", min: 140, max: 240, paso: 2, def: 176, aplica: { var: "--lp-alto", unidad: "px" }, desc: "En escritorio. Tiene que alcanzar para el texto más largo." },
    { id: "altoChico", tipo: "rango", etiqueta: "Alto del ítem en celular", unidad: "px", min: 140, max: 240, paso: 2, def: 196, aplica: { var: "--lp-alto-chico", unidad: "px" }, desc: "Hasta 900 px de ancho." },
    { id: "tope", tipo: "rango", etiqueta: "Dónde se pega", unidad: "px", min: 0, max: 180, paso: 2, def: 112, aplica: { var: "--lp-tope", unidad: "px" }, desc: "Distancia al borde de arriba en escritorio: el alto del menú más el aire." },
    { id: "canto", tipo: "rango", etiqueta: "Filete a la vista", unidad: "px", min: 0, max: 24, def: 10, aplica: { var: "--lp-canto", unidad: "px" }, desc: "Cuánto asoma cada ítem de la pila en escritorio." },
    { id: "apagado", tipo: "rango", etiqueta: "Ítems apagados", unidad: "%", min: 15, max: 70, def: 34, solo: ["beneficios"], aplica: { var: "--lp-apagado", unidad: "%" }, desc: "Cuánta tinta llevan los ítems fuera de foco." },
    { id: "hover", tipo: "rango", etiqueta: "Color al pasar el mouse", unidad: "%", min: 40, max: 100, def: 72, aplica: { var: "--lp-hover", unidad: "%" }, desc: "Cuánto color queda; el resto es tinta. Es la regla de los botones. Solo en ítems con link." }
  ];
  // Los valores de fábrica de los controles, como variables CSS: el componente anda igual sin estilos en línea.
  function fabrica(valores) {
    return CONTROLES.filter(function (k) { return k.aplica.var && valores[k.id] !== undefined; })
      .map(function (k) { return k.aplica.var + ": " + valores[k.id] + (k.aplica.unidad || "") + ";"; }).join(" ");
  }
  var DEF = {}; CONTROLES.forEach(function (k) { DEF[k.id] = k.def; });

  /* El marcado, el mismo para la muestra y para las páginas (src/lib/piezas.mjs lo expone como listaApilada).
     d: { variante, id, titulo, linea, items: [{ icono: "<svg…>", t, p, href, externo }], clase, claseCab, claseTitulo }
     Un ítem con href es un link, con su flecha; externo lo abre en otra pestaña. En Enlaces todos son accesos y llevan flecha,
     también el que todavía no tiene página: va como <a> sin href hasta que la tenga. Las clases extra son para la página. */
  function marcado(d) {
    var id = d.id || "lista-apilada", mas = function (c) { return c ? " " + c : ""; };
    return '<section class="pf-lp' + mas(d.clase) + '" data-c="lista-apilada" data-variante="' + d.variante + '" aria-labelledby="' + id + '">\n' +
      '  <div class="pf-lp__cab' + mas(d.claseCab) + '">\n    <h2 class="pf-lp__titular' + mas(d.claseTitulo) + '" id="' + id + '">' + esc(d.titulo) + '</h2>\n' +
      (d.linea ? '    <p>' + esc(d.linea) + '</p>\n' : '') + '  </div>\n' +
      '  <ul class="pf-lp__lista" style="--total: ' + d.items.length + '">\n' + d.items.map(function (x, n) {
        var acceso = x.href || d.variante === "enlaces", caja = acceso ? "a" : "div";
        return '    <li class="pf-lp__item" style="--n: ' + n + '"><' + caja + ' class="pf-lp__caja"' +
          (x.href ? ' href="' + esc(x.href) + '"' + (x.externo ? ' target="_blank" rel="noopener"' : '') : '') + '>' +
          x.icono + '<h3>' + esc(x.t) + '</h3><p>' + esc(x.p) + '</p>' +
          (acceso ? FLECHA + (x.href && x.externo ? '<span class="pf-lp__aviso">(se abre en otra pestaña)</span>' : '') : '') + '</' + caja + '></li>';
      }).join("\n") + '\n  </ul>\n</section>';
  }

  Libreria.sumar({
    id: "lista-apilada", nombre: "Lista apilada", grupo: "Listas", alto: 760,
    bajada: "Ítems con ícono, título y texto corto que se apilan bajo el menú con el scroll. Para leer beneficios de a uno o para reunir accesos.",
    nota: "Scrolleá dentro del escenario. En Enlaces, pasá el mouse por un acceso. Hasta 900 px de ancho se ve la versión de tablet y celular: para la de escritorio, abrilo a pantalla completa.",
    variantes: VARIANTES,
    tamano: "ancha", previa: .3,
    claves: [
      "Beneficios es para leer: hay un solo ítem en foco. Enlaces es para usar: todos en color y a la vista antes de apilarse.",
      "Enlaces se recomienda con hasta tres accesos: así entran juntos en una notebook y en un celular chico.",
      "Todos los ítems miden lo mismo. Si un texto no entra, se sube el alto de todos: uno más alto asomaría por debajo del que lo tapa.",
      "En Enlaces todos los ítems llevan flecha y se oscurecen al pasar el mouse. En Beneficios, solo los que tienen link.",
      "El fondo de la lista es liso y es el mismo de la sección (--lp-fondo), porque cada ítem tapa al anterior.",
      "Los íconos y las flechas se centran con las mayúsculas del título, no con su línea.",
      "El componente no trae aire arriba ni abajo: lo pone la página. Debajo de la lista conviene dejar lugar para leer el último ítem.",
      "Ningún contenedor de la sección puede llevar overflow hidden: la lista dejaría de pegarse."
    ],
    accesibilidad: "Es una lista con títulos reales y los accesos son links; los que abren otra pestaña lo avisan a los lectores de pantalla. Con movimiento reducido, o en pantallas de menos de 480 px de alto, los ítems van uno debajo del otro, todos en color. Si el navegador no tiene animaciones atadas al scroll, se apila igual y queda todo en color.",
    controles: CONTROLES,
    css: function () {
      return [
        "/* Variables de escritorio (las de los controles) y las que no tienen control. Para cambiar una, se define en la página sobre",
        "   la sección. --lp-color: títulos, íconos y flechas. --lp-tinta: textos. --lp-fondo: fondo liso. --lp-margen: aire a los",
        "   costados. --lp-titular: título de la sección. --lp-separa: de la cabecera a la lista. --lp-filete: fuerza del filete en",
        "   Enlaces. Las que terminan en -chico valen hasta 900 px. */",
        ".pf-lp { " + fabrica(DEF),
        "  --lp-color: var(--azul); --lp-tinta: var(--ink); --lp-fondo: var(--bg); --lp-margen: min(3.646vw, 93px); --lp-margen-chico: 20px;",
        "  --lp-titular: 60px; --lp-titular-chico: 38px; --lp-separa: 112px; --lp-separa-chico: 64px; --lp-filete: 35%;",
        "  --lp-titulo-chico: 32px; --lp-cuerpo-chico: 19px; --lp-tope-chico: 92px; --lp-canto-chico: 8px; }",
        VARIANTES.slice(1).map(function (v) { return '.pf-lp[data-variante="' + v[0] + '"] { ' + fabrica(v[3]) + ' }'; }).join("\n"),
        Object.keys(ACENTOS).map(function (k) { return '.pf-lp[data-acento="' + k + '"] { --lp-color: ' + ACENTOS[k] + '; }'; }).join("\n"),
        "",
        "/* Los valores en uso (--_): los de escritorio y, hasta 900 px, los chicos. */",
        ".pf-lp { --_tope: var(--lp-tope); --_canto: var(--lp-canto); --_alto: var(--lp-alto); --_titulo: clamp(var(--lp-titulo) * .818, 3.4vw, var(--lp-titulo));",
        "  --_cuerpo: var(--lp-cuerpo); --_icono: 36px; --_flecha: 30px; --_hueco: min(2.4vw, 28px); --_lado: max(var(--lp-margen), (100% - var(--lp-ancho)) / 2);",
        "  --_apagado: color-mix(in srgb, var(--lp-tinta) var(--lp-apagado), var(--lp-fondo)); position: relative; background: var(--lp-fondo); color: var(--lp-tinta); }",
        ".pf-lp__cab { box-sizing: border-box; display: flex; flex-direction: column; align-items: center; gap: 24px; width: min(720px, 100%); margin-inline: auto; padding-inline: 24px; text-align: center; }",
        ".pf-lp__titular { margin: 0; font: 600 var(--lp-titular)/1.0167 var(--f-display); letter-spacing: -.035em; text-wrap: balance; color: var(--lp-color); }",
        ".pf-lp__cab p { width: min(480px, 100%); margin: 0; font: 400 24px/28px var(--f-body); text-wrap: balance; }",
        ".pf-lp__lista { list-style: none; margin: var(--lp-separa) 0 0; padding: 0; }",
        ".pf-lp__item { position: relative; background: var(--lp-fondo); color: var(--lp-color); }",
        '.pf-lp__item::before { content: ""; position: absolute; top: 0; left: var(--_lado); right: var(--_lado); height: 1px; background: currentColor; }',
        ".pf-lp__caja { box-sizing: border-box; min-height: var(--_alto); display: grid; grid-template-columns: var(--_icono) calc(50% - var(--_icono) / 2 - 28px) minmax(0, 1fr) var(--_flecha); align-items: center; column-gap: var(--_hueco); padding: 32px var(--_lado); color: inherit; text-decoration: none; }",
        ".pf-lp__item h3 { margin: 0; font: 600 var(--_titulo)/1.08 var(--f-display); letter-spacing: -.025em; text-wrap: balance; }",
        ".pf-lp__item p { max-width: 23em; margin: 0; font: 400 var(--_cuerpo)/1.26 var(--f-body); text-wrap: pretty; color: var(--lp-tinta); }",
        "/* top: baja el dibujo del centro de la línea al centro de las mayúsculas del título. */",
        ".pf-lp__caja svg { position: relative; top: calc(var(--_titulo) * .068); width: 100%; height: auto; fill: none; stroke: currentColor; stroke-width: 1.5; stroke-linecap: round; stroke-linejoin: round; }",
        ".pf-lp__flecha { transition: translate .35s var(--ease); }",
        ".pf-lp__aviso { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }",
        "a.pf-lp__caja { transition: color .25s var(--ease); }",
        ".pf-lp__caja:focus-visible { outline: 2px solid currentColor; outline-offset: -8px; }",
        "@media (hover: hover) and (pointer: fine) {",
        "  a.pf-lp__caja:hover { color: color-mix(in srgb, var(--lp-color) var(--lp-hover), var(--ink)); }",
        "  a.pf-lp__caja:hover .pf-lp__flecha { translate: 6px 0; }",
        "}",
        "@media (min-width: 901px) {",
        "  div.pf-lp__caja { grid-template-columns: var(--_icono) calc(50% - var(--_icono) / 2 - 28px) minmax(0, 1fr); } /* sin link no hay flecha: ese lugar es del texto */",
        "  .pf-lp__item p { text-wrap: balance; }",
        "}",
        "@media (max-width: 900px) {",
        "  .pf-lp { --_tope: var(--lp-tope-chico); --_canto: var(--lp-canto-chico); --_alto: var(--lp-alto-chico); --_titulo: var(--lp-titulo-chico); --_cuerpo: var(--lp-cuerpo-chico); --_icono: 30px; --_flecha: 26px; --_lado: var(--lp-margen-chico); }",
        "  .pf-lp__cab { gap: 16px; } .pf-lp__titular { font-size: var(--lp-titular-chico); line-height: 1.0264; } .pf-lp__cab p { font-size: 18px; line-height: 24px; }",
        "  .pf-lp__lista { margin-top: var(--lp-separa-chico); }",
        "  .pf-lp__caja { grid-template-columns: var(--_icono) minmax(0, 1fr) var(--_flecha); column-gap: 14px; row-gap: 10px; align-items: start; align-content: center; padding-block: 28px; }",
        "  .pf-lp__item p { grid-column: 2 / -1; grid-row: 2; }",
        "  /* Con el título en dos líneas, el ícono y la flecha van con la primera. */",
        "  .pf-lp__caja svg { margin-top: calc((var(--_titulo) * 1.08 - var(--_icono)) / 2); }",
        "  .pf-lp__caja .pf-lp__flecha { grid-column: 3; grid-row: 1; margin-top: calc((var(--_titulo) * 1.08 - var(--_flecha)) / 2); }",
        "}",
        "",
        "/* La pila: cada ítem se pega un poco más abajo que el anterior y lo tapa. El margen de abajo compensa ese escalón: al",
        "   terminar la lista, la pila se va entera, con sus filetes. */",
        "@media (min-height: 480px) and (prefers-reduced-motion: no-preference) {",
        "  .pf-lp__item { position: sticky; top: calc(var(--_tope) + var(--n) * var(--_canto)); margin-bottom: calc((var(--total) - 1 - var(--n)) * var(--_canto)); }",
        "  .pf-lp__item + .pf-lp__item { margin-top: calc((var(--total) - var(--n)) * var(--_canto) * -1); }",
        "  /* El foco (Beneficios). Se mide contra la lista, que no se pega: exit-crossing 0% es su borde de arriba en el borde de la",
        "     pantalla. --_llega: cuánto falta desde ahí para que este ítem quede pegado. Se prende cuando empieza a tapar al",
        "     anterior, y ese mismo tramo apaga al anterior. El último queda prendido. */",
        "  @supports (animation-timeline: view()) {",
        '    .pf-lp[data-variante="beneficios"] { timeline-scope: --pf-lp; }',
        '    .pf-lp[data-variante="beneficios"] .pf-lp__lista { view-timeline: --pf-lp block; }',
        '    .pf-lp[data-variante="beneficios"] .pf-lp__item { --_paso: calc(var(--_alto) - var(--_canto)); --_llega: calc(var(--n) * var(--_paso) - var(--_tope)); }',
        '    .pf-lp[data-variante="beneficios"] :is(.pf-lp__item, .pf-lp__item p) {',
        "      animation: pf-lp-prende linear both, pf-lp-apaga linear forwards; animation-timeline: --pf-lp, --pf-lp;",
        "      animation-range: exit-crossing calc(var(--_llega) - .85 * var(--_paso)) exit-crossing calc(var(--_llega) - .62 * var(--_paso)),",
        "        exit-crossing calc(var(--_llega) + .15 * var(--_paso)) exit-crossing calc(var(--_llega) + .38 * var(--_paso));",
        "    }",
        '    .pf-lp[data-variante="beneficios"] :is(.pf-lp__item:last-child, .pf-lp__item:last-child p) { animation-name: pf-lp-prende, none; }',
        "  }",
        "}",
        "@keyframes pf-lp-prende { from { color: var(--_apagado); } }",
        "@keyframes pf-lp-apaga { to { color: var(--_apagado); } }",
        "",
        "/* Enlaces: siempre en color. En escritorio, el título a la izquierda, pegado mientras la lista se apila a la derecha. */",
        '.pf-lp[data-variante="enlaces"] .pf-lp__item::before { background: color-mix(in srgb, var(--lp-color) var(--lp-filete), var(--lp-fondo)); }',
        "@media (max-width: 900px) {",
        '  .pf-lp[data-variante="enlaces"] .pf-lp__caja { padding-block: 20px; }',
        "}",
        "@media (min-width: 901px) {",
        '  .pf-lp[data-variante="enlaces"] { display: grid; grid-template-columns: minmax(0, 1fr) var(--lp-parte); align-items: start; padding-inline: var(--lp-margen); --_lado: 0px; }',
        '  .pf-lp[data-variante="enlaces"] .pf-lp__cab { align-items: flex-start; width: auto; margin: 0; padding: 0 40px 0 0; text-align: left; }',
        '  .pf-lp[data-variante="enlaces"] .pf-lp__lista { margin: 0; }',
        '  .pf-lp[data-variante="enlaces"] .pf-lp__caja { grid-template-columns: var(--_icono) minmax(0, 1fr) var(--_flecha); row-gap: 8px; align-content: center; }',
        '  .pf-lp[data-variante="enlaces"] .pf-lp__item p { grid-column: 2; grid-row: 2; max-width: none; }',
        '  .pf-lp[data-variante="enlaces"] .pf-lp__flecha { grid-column: 3; grid-row: 1; }',
        "}",
        "@media (min-width: 901px) and (min-height: 480px) and (prefers-reduced-motion: no-preference) {",
        '  .pf-lp[data-variante="enlaces"] .pf-lp__cab { position: sticky; top: var(--_tope); }',
        "}"
      ].join("\n");
    },
    html: function (s) {
      var enlaces = s.variante === "enlaces";
      // La muestra agrega el aire que en el sitio pone la página. data-variante lo escribe la librería.
      return '<div style="padding: 24vh 0 70vh">\n' + marcado({
        variante: s.variante, titulo: enlaces ? "Si ya sos cliente" : "Lo que suma trabajar acá",
        linea: enlaces ? "Los accesos para tu gestión de todos los días." : "Beneficios para tu tiempo, tu salud y tu familia.",
        items: enlaces ? ENLACES : BENEFICIOS
      }).replace(' data-variante="' + s.variante + '"', "") + '\n</div>';
    },
    marcado: marcado
  });
})();
