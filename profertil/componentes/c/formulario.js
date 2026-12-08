/* Formulario: una consulta, una inscripción o un pedido de turno, en una columna (en escritorio, los campos cortos de a dos).
   Valida al enviar, marca cada error junto a su campo y, si está todo bien, cambia el formulario por el mensaje de gracias. */
(function () {
  var CAMPOS_VISITA = [
    { id: "coordina", etiqueta: "Nombre de quien coordina", tipo: "texto", requerido: true, auto: "name" },
    { id: "grupo", etiqueta: "Institución o grupo", tipo: "texto", requerido: true, auto: "organization" },
    { id: "modalidad", etiqueta: "Modalidad", tipo: "opciones", opciones: ["Presencial", "Virtual"], requerido: true, ancho: "completo" },
    { id: "cantidad", etiqueta: "Cantidad de visitantes", tipo: "numero", requerido: true, min: 1, max: 35, ayuda: "Hasta 35 personas." },
    { id: "telefono", etiqueta: "Teléfono", tipo: "tel", requerido: true, auto: "tel" },
    { id: "mail", etiqueta: "Mail", tipo: "mail", requerido: true, auto: "email", ancho: "completo" }
  ];
  // Consulta: los campos de Contacto directo en el blueprint de contenido.
  var CAMPOS_CONSULTA = [
    { id: "nombre", etiqueta: "Nombre y apellido", tipo: "texto", requerido: true, auto: "name" },
    { id: "mail", etiqueta: "Mail", tipo: "mail", requerido: true, auto: "email" },
    { id: "telefono", etiqueta: "Teléfono", tipo: "tel", auto: "tel" },
    { id: "localidad", etiqueta: "Localidad", tipo: "texto", auto: "address-level2" },
    { id: "mensaje", etiqueta: "Mensaje", tipo: "area", requerido: true },
    { id: "terminos", etiqueta: "Acepto los términos y condiciones", tipo: "acepto", requerido: true }
  ];
  var ACENTOS = { azul: "var(--azul)", verde: "var(--verde)", naranja: "var(--naranja)" };
  var FLECHA = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4"/></svg>';
  var TIPOS = { texto: "text", mail: "email", tel: "tel", numero: "number" };
  function esc(t) { return String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }

  var VARIANTES = [
    ["turno", "Pedido de turno", "Datos del grupo con modalidad a elegir. Los campos cortos van de a dos en escritorio."],
    ["consulta", "Consulta", "Datos de contacto, tema y un mensaje libre."]
  ];
  var CONTROLES = [
    { id: "acento", tipo: "seg", etiqueta: "Color", def: "azul", aplica: { attr: "data-acento" }, opciones: [["azul", "Azul"], ["verde", "Verde"], ["naranja", "Naranja"]], desc: "Foco de los campos, opción elegida y botón. Una página con color propio define --fo-color." },
    { id: "alto", tipo: "rango", etiqueta: "Alto de los campos", unidad: "px", min: 44, max: 60, paso: 2, def: 52, aplica: { var: "--fo-alto", unidad: "px" }, desc: "También el de las opciones. Mínimo 44 para el dedo." }
  ];
  var DEF = {}; CONTROLES.forEach(function (k) { DEF[k.id] = k.def; });

  /* El marcado, el mismo para la muestra y para las páginas.
     d: { id, titulo, linea, campos: [{ id, etiqueta, tipo: texto|mail|tel|numero|opciones|lista|area, opciones, requerido, ayuda, ancho, auto, min, max }],
          boton, gracias, clase }. ancho "completo" ocupa la fila entera en escritorio (las opciones y el área siempre). */
  function marcado(d) {
    var f = d.id || "formulario";
    var campos = (d.campos || (d.variante === "consulta" ? CAMPOS_CONSULTA : CAMPOS_VISITA)).map(function (c) {
      var id = f + "-" + c.id, req = c.requerido ? " required" : "", ayuda = c.ayuda ? '<span class="pf-fo__ayuda" id="' + id + '-ayuda">' + esc(c.ayuda) + '</span>' : "";
      var describe = ' aria-describedby="' + (c.ayuda ? id + "-ayuda " : "") + id + '-error"';
      var etiqueta = esc(c.etiqueta) + (c.requerido ? "" : ' <span class="pf-fo__opcional">(opcional)</span>');
      var error = '<span class="pf-fo__error" id="' + id + '-error"></span>';
      var completo = c.ancho === "completo" || c.tipo === "opciones" || c.tipo === "area";
      var abre = '<div class="pf-fo__campo' + (completo ? " pf-fo__campo--completo" : "") + '">';
      if (c.tipo === "opciones") {
        return abre + '<fieldset class="pf-fo__opciones"' + describe + '><legend>' + etiqueta + '</legend><div class="pf-fo__pastillas">' + c.opciones.map(function (o, i) {
          return '<label class="pf-fo__opcion"><input type="radio" name="' + c.id + '" value="' + esc(o) + '"' + (i === 0 ? req : "") + '><span>' + esc(o) + '</span></label>';
        }).join("") + '</div></fieldset>' + ayuda + error + '</div>';
      }
      if (c.tipo === "acepto") {
        return '<div class="pf-fo__campo pf-fo__campo--completo"><label class="pf-fo__acepto"><input type="checkbox" id="' + id + '" name="' + c.id + '"' + req + describe + '><span>' + esc(c.etiqueta) + '</span></label>' + error + '</div>';
      }
      var control = c.tipo === "area"
        ? '<textarea id="' + id + '" name="' + c.id + '" rows="5"' + req + describe + '></textarea>'
        : c.tipo === "lista"
          ? '<select id="' + id + '" name="' + c.id + '"' + req + describe + '><option value="">Elegí una opción</option>' + c.opciones.map(function (o) { return '<option>' + esc(o) + '</option>'; }).join("") + '</select>'
          : '<input id="' + id + '" name="' + c.id + '" type="' + TIPOS[c.tipo] + '"' + (c.auto ? ' autocomplete="' + c.auto + '"' : '') +
            (c.tipo === "numero" ? ' inputmode="numeric"' + (c.min != null ? ' min="' + c.min + '"' : '') + (c.max != null ? ' max="' + c.max + '"' : '') : '') + req + describe + '>';
      return abre + '<label class="pf-fo__etiqueta" for="' + id + '">' + etiqueta + '</label>' + control + ayuda + error + '</div>';
    }).join("\n    ");
    return '<section class="pf-fo' + (d.clase ? " " + d.clase : "") + '" data-c="formulario"' + (d.titulo ? ' aria-labelledby="' + f + '-titulo"' : '') + '>\n' +
      (d.titulo ? '  <h2 class="pf-fo__titular" id="' + f + '-titulo">' + esc(d.titulo) + '</h2>\n' : '') +
      (d.linea ? '  <p class="pf-fo__linea">' + esc(d.linea) + '</p>\n' : '') +
      '  <form class="pf-fo__form" novalidate data-gracias="' + esc(d.gracias || "¡Gracias! Te vamos a escribir.") + '">\n    ' + campos + '\n' +
      '    <div class="pf-fo__pie"><button class="pf-boton pf-boton--principal pf-fo__enviar" type="submit">' + esc(d.boton || "Enviar") + FLECHA + '</button></div>\n' +
      '  </form>\n  <div class="pf-fo__gracias" role="status" aria-live="polite"></div>\n</section>';
  }

  /* Valida al enviar (no mientras se escribe) y, después de un primer intento, al salir de cada campo. */
  function js() {
    return [
      "(function () {",
      "  var MENSAJES = { valueMissing: 'Completá este dato.', typeMismatch: 'Revisá el formato.', rangeOverflow: 'Es más de lo que podemos recibir.', rangeUnderflow: 'Tiene que ser al menos 1.', badInput: 'Escribí solo números.' };",
      "  function error(el) { var v = el.validity; if (el.type === 'checkbox' && v.valueMissing) return 'Para enviar, tenés que aceptarlos.'; for (var k in MENSAJES) if (v[k]) return k === 'typeMismatch' && el.type === 'email' ? 'Revisá el mail: le falta algo.' : MENSAJES[k]; return ''; }",
      "  function marcar(campo) {",
      "    var el = campo.querySelector('input, select, textarea'), msj = campo.querySelector('.pf-fo__error'), txt = error(el);",
      "    msj.textContent = txt; campo.classList.toggle('pf-fo__campo--error', !!txt);",
      "    campo.querySelectorAll('input, select, textarea').forEach(function (x) { if (txt) x.setAttribute('aria-invalid', 'true'); else x.removeAttribute('aria-invalid'); });",
      "    return !txt;",
      "  }",
      "  document.querySelectorAll('.pf-fo__form').forEach(function (form) {",
      "    var intento = false;",
      "    form.addEventListener('submit', function (e) {",
      "      e.preventDefault(); intento = true;",
      "      var campos = [].slice.call(form.querySelectorAll('.pf-fo__campo')), primero = null;",
      "      campos.forEach(function (c) { if (!marcar(c) && !primero) primero = c; });",
      "      if (primero) { (primero.querySelector('input, select, textarea')).focus(); return; }",
      "      var caja = form.parentNode.querySelector('.pf-fo__gracias');",
      "      caja.textContent = form.dataset.gracias; form.hidden = true; caja.classList.add('pf-fo__gracias--visible');",
      "    });",
      "    form.addEventListener('change', function (e) { if (intento) marcar(e.target.closest('.pf-fo__campo')); });",
      "    form.addEventListener('focusout', function (e) { if (intento && e.target.closest('.pf-fo__campo')) marcar(e.target.closest('.pf-fo__campo')); });",
      "  });",
      "})();"
    ].join("\n");
  }

  Libreria.sumar({
    id: "formulario", nombre: "Formulario", grupo: "Controles", alto: "auto",
    bajada: "Una consulta, una inscripción o un pedido de turno. Valida al enviar, marca cada error junto a su campo y después muestra el mensaje de gracias.",
    nota: "Probá enviar vacío para ver los errores. En la muestra no se manda nada.",
    variantes: VARIANTES, tamano: "media", previa: 0,
    base: ["boton"],
    claves: [
      "Una sola columna de lectura: en escritorio los campos cortos van de a dos, pero el orden se lee igual de arriba abajo.",
      "Todos los campos son obligatorios salvo los que dicen (opcional). No se usan asteriscos.",
      "Los errores aparecen recién al enviar; después, cada campo se revisa al salir de él. El foco va al primero con error.",
      "Para aceptar términos va una casilla (tipo acepto), siempre al final y obligatoria.",
      "Las opciones de dos o tres valores son pastillas (radio); de cuatro en adelante, una lista desplegable.",
      "El mensaje de gracias reemplaza al formulario y lo anuncian los lectores de pantalla.",
      "Línea de hasta 100 caracteres y mensaje de gracias de hasta 100, como en el blueprint."
    ],
    accesibilidad: "Cada campo tiene su etiqueta visible unida al control; las opciones van en un fieldset con su leyenda. El error se une al campo con aria-describedby y lo marca aria-invalid. Campos de 52 px de alto y texto de 16 px (el celular no hace zoom al escribir).",
    controles: CONTROLES,
    css: function () {
      return [
        "/* --fo-color: foco, opción elegida y botón. --fo-tinta: textos. */",
        ".pf-fo { --fo-alto: " + DEF.alto + "px; --fo-color: var(--azul); --fo-tinta: var(--ink); color: var(--fo-tinta); }",
        Object.keys(ACENTOS).map(function (k) { return '.pf-fo[data-acento="' + k + '"] { --fo-color: ' + ACENTOS[k] + '; }'; }).join("\n"),
        ".pf-fo__titular { margin: 0 0 12px; font: 600 var(--texto-titulo)/1.02 var(--f-display); letter-spacing: -.03em; color: var(--fo-color); text-wrap: balance; }",
        ".pf-fo__linea { margin: 0 0 28px; max-width: 46ch; font: 400 var(--texto-destacado)/1.45 var(--f-body); color: var(--ink-2); }",
        ".pf-fo__form { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 22px 20px; }",
        ".pf-fo__campo { display: grid; gap: 8px; align-content: start; }",
        ".pf-fo__campo--completo { grid-column: 1 / -1; }",
        ".pf-fo__etiqueta, .pf-fo__opciones legend { padding: 0; font: 500 var(--texto-chico)/1.2 var(--f-body); color: var(--ink-2); }",
        ".pf-fo__opcional { font-weight: 400; color: var(--ink-3); }",
        ".pf-fo input:not([type=radio]), .pf-fo select, .pf-fo textarea { box-sizing: border-box; width: 100%; min-height: var(--fo-alto); padding: 0 16px; border: 1px solid var(--line); border-radius: var(--radio-control);",
        "  background: var(--tiza); color: var(--ink); font: 400 16px/1.3 var(--f-body); transition: border-color .2s ease, box-shadow .2s ease; appearance: none; }",
        ".pf-fo textarea { padding: 14px 16px; resize: vertical; min-height: 140px; }",
        ".pf-fo select { background-image: url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath d='M4 6l4 4 4-4' fill='none' stroke='%230A1E4A' stroke-width='1.6' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E\"); background-repeat: no-repeat; background-position: right 14px center; background-size: 16px; padding-right: 40px; }",
        ".pf-fo input:not([type=radio]):hover, .pf-fo select:hover, .pf-fo textarea:hover { border-color: color-mix(in srgb, var(--ink) 30%, var(--line)); }",
        ".pf-fo input:not([type=radio]):focus-visible, .pf-fo select:focus-visible, .pf-fo textarea:focus-visible { outline: none; border-color: var(--fo-color); box-shadow: 0 0 0 3px color-mix(in srgb, var(--fo-color) 22%, transparent); }",
        ".pf-fo__opciones { margin: 0; padding: 0; border: 0; min-width: 0; display: grid; gap: 8px; }",
        ".pf-fo__pastillas { display: flex; flex-wrap: wrap; gap: 8px; }",
        ".pf-fo__opcion { position: relative; }",
        ".pf-fo__opcion input { position: absolute; inset: 0; opacity: 0; margin: 0; cursor: pointer; }",
        ".pf-fo__opcion span { display: inline-flex; align-items: center; height: var(--fo-alto); padding: 0 22px; border: 1px solid var(--line); border-radius: 999px; background: var(--tiza); font: 500 15px/1 var(--f-body); transition: background .2s ease, color .2s ease, border-color .2s ease; }",
        ".pf-fo__opcion input:checked + span { background: var(--fo-color); border-color: var(--fo-color); color: var(--tiza); }",
        ".pf-fo__opcion input:focus-visible + span { box-shadow: 0 0 0 3px color-mix(in srgb, var(--fo-color) 30%, transparent); }",
        "@media (hover: hover) and (pointer: fine) { .pf-fo__opcion:hover input:not(:checked) + span { border-color: var(--fo-color); } }",
        ".pf-fo__acepto { display: flex; align-items: center; gap: 12px; min-height: 44px; font: 400 15px/1.3 var(--f-body); cursor: pointer; }",
        ".pf-fo__acepto input { flex: none; width: 22px; height: 22px; margin: 0; border: 1px solid color-mix(in srgb, var(--ink) 30%, var(--line)); border-radius: 6px; background: var(--tiza) 50% 50% / 14px no-repeat; appearance: none; cursor: pointer; transition: background-color .2s ease, border-color .2s ease; }",
        ".pf-fo__acepto input:checked { background-color: var(--fo-color); border-color: var(--fo-color); background-image: url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath d='M3.5 8.5l3 3 6-7' fill='none' stroke='%23FFFEEF' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E\"); }",
        ".pf-fo__acepto input:focus-visible { outline: none; box-shadow: 0 0 0 3px color-mix(in srgb, var(--fo-color) 30%, transparent); }",
        ".pf-fo__campo--error .pf-fo__acepto input { border-color: var(--naranja); }",
        ".pf-fo__ayuda { font: 400 var(--texto-mini)/1.3 var(--f-body); color: var(--ink-3); }",
        ".pf-fo__error { font: 500 var(--texto-mini)/1.3 var(--f-body); color: color-mix(in srgb, var(--naranja) 70%, var(--ink)); }",
        ".pf-fo__error:empty { display: none; }",
        ".pf-fo__campo--error input:not([type=radio]), .pf-fo__campo--error select, .pf-fo__campo--error textarea, .pf-fo__campo--error .pf-fo__opcion span { border-color: var(--naranja); }",
        ".pf-fo__pie { grid-column: 1 / -1; padding-top: 6px; }",
        ".pf-fo__enviar { height: 48px; padding: 0 22px; background: var(--fo-color); border-color: var(--fo-color); }",
        ".pf-fo__enviar:active { background: color-mix(in srgb, var(--fo-color) 86%, var(--ink)); }",
        "@media (hover: hover) and (pointer: fine) { .pf-fo__enviar:hover { background: color-mix(in srgb, var(--fo-color) 86%, var(--ink)); } .pf-fo__enviar:hover svg { translate: 3px 0; } }",
        ".pf-fo__enviar svg { transition: translate .3s var(--ease); }",
        ".pf-fo__gracias:empty { display: none; }",
        ".pf-fo__gracias { padding: 28px; border-radius: var(--radio-aviso); background: var(--fo-color); color: var(--tiza); font: 600 var(--texto-subtitulo)/1.2 var(--f-display); letter-spacing: -.015em; }",
        "@media (prefers-reduced-motion: no-preference) { .pf-fo__gracias--visible { animation: pf-fo-entra .5s var(--ease) both; } }",
        "@keyframes pf-fo-entra { from { opacity: 0; translate: 0 12px; } }",
        "@media (max-width: 640px) { .pf-fo__form { grid-template-columns: minmax(0, 1fr); } }"
      ].join("\n");
    },
    js: js,
    html: function (s) {
      var turno = s.variante !== "consulta";
      return '<div style="padding: clamp(24px, 5vw, 72px); max-width: 760px">\n' + marcado(turno
        ? { id: "turno", titulo: "Pedí tu turno", linea: "Completá los datos de tu grupo y te contactamos para coordinar la fecha.", campos: CAMPOS_VISITA, boton: "Pedir turno", gracias: "¡Gracias! Te vamos a escribir para coordinar la visita." }
        : { id: "consulta", titulo: "Escribinos", linea: "Creemos en el diálogo como parte esencial del vínculo con la comunidad.", campos: CAMPOS_CONSULTA, boton: "Enviar mensaje", gracias: "¡Gracias por tomarte el tiempo de escribirnos! Ya recibimos tu mensaje." }) + '\n</div>';
    },
    marcado: marcado
  });
})();
