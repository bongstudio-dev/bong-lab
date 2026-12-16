/* Buscador con alcance: se suma al buscador de la barra (pieza "barra" de base.css) de cualquier página.

   <link rel="stylesheet" href="../buscador/alcance.css">
   <script src="../buscador/regla.js"></script>
   <script src="../buscador/alcance.js" data-seccion="documentos" data-nombre="Biblioteca" defer></script>

   data-seccion es el id del grupo del índice que corresponde a la página; data-nombre, cómo se nombra en el interruptor.
   La página conserva su buscador: con el interruptor en la sección, cada letra la filtra en el lugar como siempre.
   En "Todo el sitio" el componente toma el campo, busca en ../buscador/indice.json y muestra el panel por tipo.
   Usa los ids de la barra: pf-busca, pf-q, pf-nav, pf-goSearch, pf-qClose y, si está, pf-empty.
   La dirección guarda el alcance amplio: #en=sitio&q=texto.

   En una página sin lista (la Nota, el visor de la Biblioteca) va con data-modo="previa": el componente abre y
   cierra el buscador de la barra él mismo y, mientras se escribe, muestra en el panel una vista previa de la
   sección (o de todo el sitio con el interruptor). Enter o "Ver los N" llevan a la lista con la búsqueda hecha.
   <script src="../../buscador/alcance.js" data-seccion="notas" data-nombre="Novedades" data-modo="previa" defer></script>
   data-en es cómo se nombra la sección dentro de una frase, si lleva artículo ("la Biblioteca").

   El buscador sugiere primero la sección de la página en la que uno está. En una plantilla que sirve a varias secciones (el
   visor de documentos abre documentos de la Biblioteca, gacetillas de la Sala de prensa y hojas de seguridad) la página dice
   cuál es la suya antes de que cargue este script:
   window.PF_ALCANCE = { seccion: "prensa", nombre: "Prensa", en: "la Sala de prensa" };
   Sin sección (seccion: "") el buscador busca en todo el sitio y no muestra el interruptor: es lo que corresponde a las páginas
   que no pertenecen a ninguna lista. */
(function () {
  "use strict";
  var yo = document.currentScript;
  var SECCION = yo.dataset.seccion || "", NOMBRE = yo.dataset.nombre || "esta sección";
  var PREVIA = yo.dataset.modo === "previa";
  var EN = yo.dataset.en || NOMBRE; // cómo se nombra en una frase: "en la Biblioteca", "en Novedades"
  var BASE = new URL("../", yo.src);
  var POR_GRUPO = 5;
  var FLECHA = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 12h10M13 8l4 4-4 4"/></svg>';

  function $(id) { return document.getElementById(id); }
  // La regla de búsqueda es una sola para el panel y las listas: regla.js, que carga antes.
  var B = window.PF_BUSCA, plano = B.plano, esc = B.esc, coincide = B.coincide, resaltar = B.resaltar;

  function iniciar() {
    var pag = window.PF_ALCANCE;
    if (pag) {
      if ("seccion" in pag) SECCION = pag.seccion || "";
      if (pag.nombre) NOMBRE = pag.nombre;
      EN = pag.en || pag.nombre || EN;
    }
    var SOLO_SITIO = !SECCION;
    var caja = $("pf-busca"), input = $("pf-q"), nav = $("pf-nav"), lupa = $("pf-goSearch"), cerrar = $("pf-qClose"), vacio = $("pf-empty");
    if (!caja || !input || !cerrar) return;
    var amplio = false, indice = null, cargando = null, fallo = false, abiertos = {}, t;
    var placeholder = input.placeholder;

    /* --- Piezas ---------------------------------------------------------------------------------------- */
    // Interruptor de alcance al final del campo: la sección (por defecto) o todo el sitio.
    var sw = document.createElement("div");
    sw.className = "pf-alc__sw";
    sw.setAttribute("role", "group");
    sw.setAttribute("aria-label", "Dónde buscar");
    sw.innerHTML = '<button type="button" data-alc-sw="seccion" aria-pressed="true">' + esc(NOMBRE) + "</button>" +
      '<button type="button" data-alc-sw="sitio" aria-pressed="false" aria-label="Todo el sitio"><span class="pf-alc__largo">Todo el sitio</span><span class="pf-alc__corto" aria-hidden="true">Sitio</span></button>';
    var swBtns = sw.querySelectorAll("button");
    function swTab(n) { swBtns.forEach(function (b) { b.tabIndex = n; }); }
    swTab(caja.classList.contains("pf-abierto") ? 0 : -1);
    var cuentaCampo = $("pf-qCount");
    caja.insertBefore(sw, cuentaCampo && cuentaCampo.parentNode === caja ? cuentaCampo : null);
    function swPintar() {
      swBtns[0].setAttribute("aria-pressed", !amplio); swBtns[1].setAttribute("aria-pressed", amplio);
      sw.classList.toggle("pf-alc__sw--sitio", amplio);
    }

    var panel = document.createElement("div");
    panel.className = "pf-alc__panel";
    panel.id = "pf-alc-panel";
    panel.setAttribute("role", "region");
    panel.setAttribute("aria-label", "Resultados en todo el sitio");
    panel.hidden = true;
    cerrar.parentNode.insertBefore(panel, cerrar.nextSibling);

    var velo = document.createElement("div");
    velo.className = "pf-alc__velo";
    velo.hidden = true;
    document.body.appendChild(velo);

    var vivo = document.createElement("p");
    vivo.className = "pf-oculto";
    vivo.style.cssText = "top:0;left:0;margin:0"; // arriba de todo: al final de la página sumaba 17 px debajo del pie
    vivo.setAttribute("aria-live", "polite");
    document.body.appendChild(vivo);

    var ampliarVacio = null;
    if (vacio) {
      ampliarVacio = document.createElement("button");
      ampliarVacio.type = "button";
      ampliarVacio.className = "pf-boton pf-alc__ampliar";
      ampliarVacio.hidden = true;
      vacio.appendChild(ampliarVacio);
    }

    function soloSitio() {
      SOLO_SITIO = true; SECCION = "";
      sw.hidden = true; amplio = true; caja.classList.add("pf-alc--amplio"); input.placeholder = "Buscá en todo el sitio";
    }

    /* --- Índice ------------------------------------------------------------------------------------------ */
    function cargar() {
      if (indice || cargando) return cargando;
      cargando = fetch(new URL("buscador/indice.json", BASE)).then(function (r) {
        if (!r.ok) throw new Error(r.status);
        return r.json();
      }).then(function (d) {
        d.grupos.forEach(function (g) {
          g.items = g.items.map(function (it) {
            var tt = plano(it[0]);
            return { t: it[0], u: new URL(it[1], BASE).href, r: it[2] || "", nt: tt, nh: tt + " " + plano(it[2] || "") };
          });
        });
        indice = d;
        // La sección de la página no tiene lista en el índice (una portada, una página interna): todo el sitio.
        if (SECCION && !d.grupos.some(function (g) { return g.id === SECCION; })) soloSitio();
        pintar(); vacioActual();
      }).catch(function () { fallo = true; cargando = null; pintar(); });
      return cargando;
    }

    function buscar(q) {
      var b = plano(q).trim();
      return indice.grupos.map(function (g) {
        var hall = [];
        g.items.forEach(function (it, k) {
          if (!coincide(it.nh, q)) return;
          // Primero lo que empieza con la frase, después el título que la contiene, el que tiene todas las palabras y el resto.
          var p = it.nt.indexOf(b) === 0 ? 0 : it.nt.indexOf(b) !== -1 ? 1 : coincide(it.nt, q) ? 2 : 3;
          hall.push({ it: it, p: p, k: k });
        });
        hall.sort(function (a, b) { return a.p - b.p || a.k - b.k; });
        return { g: g, items: hall.map(function (h) { return h.it; }) };
      });
    }

    /* --- Panel ---------------------------------------------------------------------------------------- */
    // El panel aparece recién cuando hay algo escrito: vacío no tiene nada para mostrar.
    function mostrarPanel(si) {
      si = si && (amplio || PREVIA) && !!input.value.trim();
      panel.hidden = !si;
      velo.hidden = !si;
    }

    // La lista de una sección con la búsqueda hecha (en todo el sitio, la de la sección con el alcance amplio).
    function urlResultados(q) {
      var g = indice && indice.grupos.filter(function (x) { return x.id === SECCION; })[0];
      if (!g || !g.lista) return null;
      var lista = g.lista.split("#")[0];
      return new URL(amplio ? lista + "#en=sitio&q=" + encodeURIComponent(q) : g.lista + encodeURIComponent(q), BASE).href;
    }

    function pintar() {
      if (!amplio && !PREVIA) return;
      var q = input.value.trim();
      var volver = ""; // volver a la sección es el interruptor del campo
      mostrarPanel(!!q);
      if (!q) { panel.innerHTML = ""; vivo.textContent = ""; return; }
      if (!indice) {
        panel.innerHTML = '<div class="pf-alc__cab"><p class="pf-alc__titulo">En todo el sitio</p>' + volver + "</div>" +
          '<p class="pf-alc__nada">' + (fallo ? "No se pudo cargar el buscador del sitio. Probá de nuevo en un momento." : "Buscando…") + "</p>";
        if (!fallo) cargar();
        return;
      }
      var res = buscar(q), total = 0, h = "";
      if (!amplio) res = res.filter(function (r) { return r.g.id === SECCION; });
      res.forEach(function (r) {
        var n = r.items.length; total += n;
        if (!n) return;
        var g = r.g, todos = !!abiertos[g.id], vis = todos ? r.items : r.items.slice(0, POR_GRUPO);
        // Con un solo grupo (la sección en la vista previa) el título del grupo repetiría el de la cabecera.
        h += '<section class="pf-alc__grupo" aria-label="' + esc(g.nombre) + '">' + (amplio || !PREVIA ? '<h2 class="pf-alc__g">' + esc(g.nombre) + '<span class="pf-alc__n">' + n + "</span></h2>" : "") + "<ul class=\"pf-alc__lista\">";
        vis.forEach(function (it) {
          h += '<li><a class="pf-alc__item" href="' + esc(it.u) + '"><span class="pf-alc__t">' + resaltar(it.t, q) + "</span>" +
            (it.r ? '<span class="pf-alc__r">' + resaltar(it.r, q) + "</span>" : "") + "</a></li>";
        });
        h += "</ul>";
        if (n > POR_GRUPO) {
          var texto = "Ver " + g.art + " " + n + " " + g.varios;
          if (g.id === SECCION) { if (!PREVIA) h += '<button type="button" class="pf-alc__ver" data-alc="seccion">' + texto + FLECHA + "</button>"; } // en la vista previa lo lleva el pie
          else if (g.lista) h += '<a class="pf-alc__ver" href="' + esc(new URL(g.lista + encodeURIComponent(q), BASE).href) + '">' + texto + FLECHA + "</a>";
          else h += '<button type="button" class="pf-alc__ver" data-alc="todos" data-g="' + g.id + '" aria-expanded="' + todos + '">' + (todos ? "Ver menos" : texto) + FLECHA + "</button>";
        }
        h += "</section>";
      });
      var donde = amplio ? "todo el sitio" : EN;
      var cab = '<div class="pf-alc__cab"><p class="pf-alc__titulo">En ' + esc(donde) + (total ? " · <b>" + total + "</b> " + (total === 1 ? "resultado" : "resultados") : "") + "</p>" + volver + "</div>";
      if (!total) h = '<p class="pf-alc__nada">No encontramos nada con <b>«' + esc(q) + '»</b> en ' + (amplio ? "el sitio" : esc(EN)) + ". " +
        (amplio ? "Probá con menos palabras o con otra forma de decirlo." : 'Probá con otra palabra o <button type="button" class="pf-alc__en-sitio" data-alc="sitio">buscá en todo el sitio</button>.') + "</p>";
      // Vista previa: abajo, la lista de la sección (o la del sitio) con todos los resultados.
      var ir = PREVIA && total ? urlResultados(q) : null;
      var gs = res.length === 1 ? res[0].g : null;
      if (ir) h += '<a class="pf-alc__todos" href="' + esc(ir) + '">' + (gs ? "Ver " + (total === 1 ? (gs.art === "las" ? "la " : "el ") + gs.uno : gs.art + " " + total + " " + gs.varios) + " en " + esc(EN) : "Ver todos los resultados") + FLECHA + "</a>";
      panel.setAttribute("aria-label", "Resultados en " + donde);
      panel.innerHTML = cab + h;
      vivo.textContent = total ? total + (total === 1 ? " resultado" : " resultados") + " en " + donde : "Sin resultados en " + donde;
    }

    /* --- Alcance ------------------------------------------------------------------------------------- */
    function aHash() {
      if (PREVIA) return; // la página de lectura conserva su dirección
      var q = input.value.trim();
      try { history.replaceState(null, "", amplio ? "#en=sitio" + (q ? "&q=" + encodeURIComponent(q) : "") : location.pathname + location.search); } catch (e) {}
    }

    function ampliar() {
      if (amplio) return;
      amplio = true;
      swPintar();
      caja.classList.add("pf-alc--amplio");
      input.placeholder = "Buscá en todo el sitio";
      input.focus();
      mostrarPanel(true);
      cargar(); pintar(); aHash();
    }

    function restringir(enfocar) {
      if (!amplio || SOLO_SITIO) return;
      amplio = false;
      abiertos = {};
      swPintar();
      caja.classList.remove("pf-alc--amplio");
      input.placeholder = placeholder;
      mostrarPanel(false);
      vivo.textContent = "";
      if (PREVIA) pintar();
      aHash();
      // La página vuelve a filtrar su lista con lo escrito.
      input.dispatchEvent(new Event("input", { bubbles: true }));
      if (enfocar !== false) input.focus();
    }

    // Con el alcance amplio la página no recibe lo que se escribe: su lista queda como estaba.
    window.addEventListener("input", function (e) {
      if (e.target !== input || !(amplio || PREVIA)) return;
      e.stopImmediatePropagation();
      clearTimeout(t);
      t = setTimeout(function () { pintar(); aHash(); }, 80);
    }, true);

    // En la sección, la página filtra su lista en el lugar. Si la lista queda más abajo, la página baja sola hasta su
    // principio, justo debajo de la barra (el mismo lugar al que vuelve la página al filtrar). Una vez por búsqueda,
    // cuando se deja de escribir; si ya se está en la lista o más abajo, no se mueve.
    var lista = $("pf-lista") || document.querySelector("main"), tBaja, bajoYa = false;   // Novedades no tiene #pf-lista: su lista es el main
    function bajarALista() {
      if (amplio || PREVIA || !lista || !input.value.trim()) return;
      var barra = $("pf-top"), y = Math.round(lista.getBoundingClientRect().top + window.scrollY - (barra ? barra.offsetHeight : 0) - 8);
      bajoYa = true;
      if (window.scrollY >= y - 4) return;
      window.scrollTo({ top: y, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
    }
    if (lista) {
      input.addEventListener("input", function () {
        clearTimeout(tBaja);
        if (!input.value.trim()) { bajoYa = false; return; }
        if (!bajoYa && !amplio && !PREVIA) tBaja = setTimeout(bajarALista, 450);
      });
      cerrar.addEventListener("click", function () { clearTimeout(tBaja); bajoYa = false; });
    }

    // Pasar del campo al interruptor o al panel no cuenta como salir del buscador.
    window.addEventListener("blur", function (e) {
      if (e.target !== input) return;
      var r = e.relatedTarget;
      if (r && (caja.contains(r) || panel.contains(r))) e.stopImmediatePropagation();
    }, true);
    // Y salir desde el interruptor o el panel sí: la página cierra el buscador si quedó vacío.
    function salida(e) {
      var r = e.relatedTarget;
      if (r && (caja.contains(r) || panel.contains(r) || r === cerrar)) return;
      if (r) mostrarPanel(false);
      if (!input.value) input.dispatchEvent(new FocusEvent("blur", { relatedTarget: r }));
    }
    sw.addEventListener("focusout", salida);
    panel.addEventListener("focusout", salida);
    input.addEventListener("focus", function () { if (amplio) mostrarPanel(true); });

    sw.addEventListener("click", function (e) {
      var b = e.target.closest("[data-alc-sw]"); if (!b) return;
      if (b.dataset.alcSw === "sitio") ampliar(); else restringir();
    });
    sw.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
        e.preventDefault(); var b = swBtns[e.key === "ArrowLeft" ? 0 : 1]; b.click(); b.focus();
      } else if (e.key === "Escape") { e.preventDefault(); cerrar.click(); }
    });

    function enfocables() { return Array.prototype.slice.call(panel.querySelectorAll("a, button")); }
    input.addEventListener("keydown", function (e) {
      if (PREVIA && e.key === "Enter") {
        var q = input.value.trim(); if (!q) return;
        e.preventDefault();
        (indice ? Promise.resolve() : cargar() || Promise.resolve()).then(function () { var u = urlResultados(q); if (!u) return; if (window.PF_TR && PF_TR.ir) PF_TR.ir(u); else location.href = u; });
        return;
      }
      if (!amplio && !PREVIA) return;
      if ((e.key === "ArrowDown" || (e.key === "Enter" && !PREVIA)) && !panel.hidden) {
        var f = enfocables().filter(function (x) { return !x.classList.contains("pf-alc__volver"); });
        if (f.length) { e.preventDefault(); f[0].focus(); }
      }
    });
    panel.addEventListener("keydown", function (e) {
      var f = enfocables(), i = f.indexOf(document.activeElement);
      if (e.key === "ArrowDown" && i > -1) { e.preventDefault(); (f[i + 1] || f[i]).focus(); }
      else if (e.key === "ArrowUp" && i > -1) { e.preventDefault(); if (i > 0 && !f[i - 1].classList.contains("pf-alc__volver")) f[i - 1].focus(); else input.focus(); }
      else if (e.key === "Escape") { e.preventDefault(); cerrar.click(); }
    });
    panel.addEventListener("click", function (e) {
      var b = e.target.closest("[data-alc]"); if (!b) return;
      if (b.dataset.alc === "seccion") restringir();
      else if (b.dataset.alc === "sitio") ampliar();
      else if (b.dataset.alc === "todos") {
        abiertos[b.dataset.g] = !abiertos[b.dataset.g];
        pintar();
        var nb = panel.querySelector('[data-g="' + b.dataset.g + '"]'); if (nb) nb.focus();
      }
    });
    velo.addEventListener("click", function () { cerrar.click(); });

    // Al cerrar el buscador vuelve el alcance de la sección; al abrirlo se trae el índice.
    new MutationObserver(function () {
      var abierta = caja.classList.contains("pf-abierto");
      swTab(abierta ? 0 : -1);
      if (abierta) cargar();
      else if (amplio) restringir(false);
    }).observe(caja, { attributes: true, attributeFilter: ["class"] });

    /* --- Abrir y cerrar el campo -------------------------------------------------------------------------
       En la vista previa lo hace siempre el componente. En el resto, la página que tiene lista (Novedades, Biblioteca,
       Productos, Sala de prensa) lo abre ella; en cualquier otra (portadas, páginas internas, Finanzas…) nadie lo
       haría y la lupa quedaba muerta: ahí también lo abre el componente. Se decide en el primer toque: si después de
       los manejadores de la lupa el campo sigue igual, nadie lo atendió. */
    var abrirB = null, cerrarB = null;
    if (lupa) {
      abrirB = function (si) {
        caja.classList.toggle("pf-abierto", si);
        if (nav) nav.classList.toggle("pf-buscando", si);
        lupa.setAttribute("aria-expanded", String(si));
        input.tabIndex = si ? 0 : -1;
        cerrar.tabIndex = si ? 0 : -1;
        if (si) setTimeout(function () { input.focus(); }, 60);
      };
      cerrarB = function () { input.value = ""; mostrarPanel(false); panel.innerHTML = ""; abrirB(false); lupa.focus(); };
    }
    // propio: la página maneja el campo (true), lo maneja el componente (false) o todavía no se sabe (null).
    var propio = PREVIA ? false : null, antes = false;
    function tocarLupa() {
      if (!caja.classList.contains("pf-abierto")) abrirB(true);
      else if (!input.value) abrirB(false);
      else input.focus();
    }
    if (lupa && !PREVIA) {
      // Antes de todo: cómo estaba el campo. Después de los manejadores de la lupa (burbujea hasta su caja): si sigue
      // igual, nadie lo atendió, y desde ahí el componente se encarga como en la vista previa.
      document.addEventListener("click", function (e) { if (lupa.contains(e.target)) antes = caja.classList.contains("pf-abierto"); }, true);
      lupa.parentNode.addEventListener("click", function (e) {
        if (!lupa.contains(e.target) || propio) return;
        if (propio === null && caja.classList.contains("pf-abierto") !== antes) { propio = true; return; }
        if (propio === null) { propio = false; PREVIA = true; }
        tocarLupa();
      });
    }
    if (lupa && PREVIA) lupa.addEventListener("click", tocarLupa);
    if (lupa) {
      var mio = function () { return propio === false; };
      cerrar.addEventListener("click", function () { if (mio()) cerrarB(); });
      input.addEventListener("keydown", function (e) { if (mio() && e.key === "Escape") { e.preventDefault(); cerrarB(); } });
      input.addEventListener("blur", function () {
        if (!mio()) return;
        setTimeout(function () { var a = document.activeElement; if (!input.value && a !== input && !caja.contains(a) && !panel.contains(a)) abrirB(false); }, 180);
      });
      document.addEventListener("keydown", function (e) {
        if (!PREVIA || e.key !== "/" || document.activeElement === input || /^(input|textarea)$/i.test(document.activeElement.tagName)) return;
        e.preventDefault(); propio = false; abrirB(true);
      });
    }

    /* --- Sin resultados en la sección: ofrecer todo el sitio ------------------------------------------- */
    function vacioActual() {
      if (!ampliarVacio) return;
      var q = input.value.trim();
      if (!q || amplio || vacio.hidden) { ampliarVacio.hidden = true; return; }
      var n = 0;
      if (indice) buscar(q).forEach(function (r) { n += r.items.length; });
      ampliarVacio.textContent = indice && n ? "Buscar en todo el sitio (" + n + ")" : "Buscar en todo el sitio";
      ampliarVacio.hidden = false;
    }
    if (vacio) {
      new MutationObserver(vacioActual).observe(vacio, { attributes: true, attributeFilter: ["hidden"] });
      input.addEventListener("input", function () { setTimeout(vacioActual, 160); });
      ampliarVacio.addEventListener("click", function () {
        if (!caja.classList.contains("pf-abierto")) lupa.click();
        ampliar();
      });
    }

    /* --- Dirección: #en=sitio&q=texto abre el buscador en todo el sitio --------------------------------- */
    var p = {};
    location.hash.slice(1).split("&").forEach(function (par) {
      var i = par.indexOf("="); if (i < 1) return;
      try { p[par.slice(0, i)] = decodeURIComponent(par.slice(i + 1)); } catch (e) {}
    });
    if (caja.classList.contains("pf-abierto")) cargar();
    vacioActual();
    // Página sin sección: todo el sitio, sin interruptor (y al cerrar el buscador no vuelve a una sección que no hay).
    if (SOLO_SITIO) { soloSitio(); return; }
    if (p.en === "sitio") {
      if (!caja.classList.contains("pf-abierto") && lupa) lupa.click();
      if (p.q) input.value = p.q;
      ampliar();
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", iniciar);
  else iniciar();
})();
