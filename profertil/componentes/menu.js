/* Menú del sitio: la navegación liviana. Se engancha a la barra de cada página (pieza "barra" de base.css) y lee los
   ejes, sus páginas y los links de menu-sitio.js, que tiene que cargar antes. El CSS es la pieza "menu" de base.css.

   <script src="../componentes/menu-sitio.js"></script>
   <script src="../componentes/menu.js" defer></script>

   Al abrir, la cápsula misma crece en una sola caja. En el celular se abre con Menú: los ejes en grande, solo el
   nombre de cada cosa, y tocar un eje abre su nivel con un push de iOS (la pantalla nueva entra deslizándose, ya
   armada); la primera línea de ese nivel es el nombre del eje con la flecha, y lleva a su portada.
   En escritorio se abre con cualquier eje de la cápsula: arriba, los ejes en pastillas (el abierto, lleno); en el
   medio, una tarjeta con foto por cada página del eje, solo con su nombre; al pie, el paso a la portada del eje y los
   accesos. Pasar por otra pastilla cambia las tarjetas sin mover la caja.
   Novedades no tiene páginas adentro: es un link directo.

   Texto: cada línea vive en un recorte; al abrir sube desde abajo, una cada 34 ms, y al irse baja de la última a la
   primera. Al pasar el cursor (o al tocar un link en el celular) la palabra rueda.

   Celular: la caja se cierra tirándola hacia arriba (la rayita al pie lo avisa), con los textos atados al dedo. No lleva
   cruz: la lupa queda prendida en la esquina de la caja y abre el buscador, y la caja se cierra dentro del campo.
   También se cierra tocando afuera o con Escape.

   Lo que no tiene página publicada no lleva link: menu-sitio.js solo le da destino (r o e) a lo que ya existe. */
(function () {
  "use strict";
  var R = new URL("../", document.currentScript.src).href;   // la URL de /profertil/

  function iniciar() {
    var M = window.MENU_SITIO, nav = document.querySelector(".pf-barra__nav");
    if (!M || !nav) return;
    var barra = nav.closest(".pf-barra") || nav, capsula = nav.querySelector(".pf-barra__menu");
    var abrir = nav.querySelector(".pf-barra__menu-mobile");
    if (!capsula || !abrir) return;
    // Menú tiene que ser un botón.
    if (abrir.tagName !== "BUTTON") {
      var b = document.createElement("button");
      b.className = abrir.className; b.type = "button"; b.innerHTML = abrir.innerHTML;
      abrir.replaceWith(b); abrir = b;
    }
    abrir.setAttribute("aria-expanded", "false"); abrir.setAttribute("aria-controls", "pf-nl-in");
    // El ícono y la palabra van juntos en un recorte: al cerrar el menú bajan desde arriba dentro de la cápsula
    // (pieza menu de base.css).
    if (!abrir.querySelector(".pf-nl-mm")) {
      var mm = document.createElement("span"); mm.className = "pf-nl-mm";
      while (abrir.firstChild) mm.appendChild(abrir.firstChild);
      abrir.appendChild(mm);
    }

    var FL = '<svg class="pf-nl-fl" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 12h12M13 7l5 5-5 5"/></svg>';
    var EXT = '<svg class="pf-nl-fl" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 16l8-8M10 8h6v6"/></svg>';
    var ATRAS = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18 12H6M11 7l-5 5 5 5"/></svg>';
    var esc = function (t) { return String(t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
    var L = function (x) { return M.link(x, R); };
    var px = function (n) { return Math.round(n) + "px"; };

    // La portada de cada eje.
    var PORTADA = { empresa: "portada-eje/empresa/", comercial: "portada-eje/comercial/", sostenibilidad: "portada-eje/",
      empleo: "portada-eje/empleo-y-formacion/", finanzas: "portada-eje/finanzas/", proveedores: "portada-eje/proveedores/", novedades: "novedades/" };
    var hoja = function (s) { return !s.items; };

    /* Escritorio: el menú se abre al pasar el cursor por un eje y las tarjetas con hijas crecen al pasar el cursor y
       muestran sus links debajo del nombre. Es la versión del sitio, sin nada que elegir. La anterior (abrir con clic,
       tarjetas sin hijas) se ve solo con ?menu=a en la dirección, para comparar; no queda guardada. */
    var B = new URLSearchParams(location.search).get("menu") !== "a";
    try { localStorage.removeItem("pf-menu"); } catch (e) {}   // la elección que quedaba guardada de las pruebas
    if (B) document.documentElement.classList.add("pf-menu-b");
    // Las hijas que se muestran: las que llevan a otro lado. Una sección de la misma página (un ancla de la madre) o
    // un nombre sin destino no van.
    var hijas = function (it) {
      return (it.h || []).filter(function (h) {
        if (h.e) return true;
        if (!h.r) return false;
        return !it.r || h.r.split("#")[0] !== it.r.split("#")[0];
      });
    };
    var portada = function (s) { return PORTADA[s.id] ? ' href="' + R + PORTADA[s.id] + '"' : ""; };
    // La página donde se está: su link lleva aria-current. Un ancla cuenta solo si es la que está en la dirección.
    var aca = function (x) {
      if (!x.r) return "";
      var u = new URL(x.r, R);
      return u.pathname === location.pathname && (!u.hash || u.hash === location.hash) ? ' aria-current="page"' : "";
    };
    var MAS = '<svg class="pf-nl-mas__i" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 9.5l5 5 5-5"/></svg>';

    // Las piezas: el velo y la caja, al final del body.
    var raiz = document.documentElement;
    var velo = document.createElement("div"); velo.className = "pf-nl-velo";
    var nl = document.createElement("nav"); nl.className = "pf-nl pf-nl-quieto"; nl.setAttribute("aria-label", "Menú principal");
    nl.innerHTML = '<div class="pf-nl-v"><div class="pf-nl-in" id="pf-nl-in" hidden><div class="pf-nl-cuerpo"></div></div></div>';
    // El scroll suave de la página (Lenis) no toma la rueda ni el dedo sobre el menú: el velo y la caja quedan fuera de
    // su alcance, y con el menú abierto también la barra. Así la página no se mueve por debajo ni al cerrar.
    velo.setAttribute("data-lenis-prevent", ""); nl.setAttribute("data-lenis-prevent", "");
    document.body.append(velo, nl);
    var v = nl.firstElementChild, inn = v.firstElementChild, cuerpo = inn.firstElementChild;
    raiz.classList.add("pf-nl-listo");

    var T = 600;
    var conHover = matchMedia("(hover: hover) and (pointer: fine)");
    var escritorio = matchMedia("(min-width: 981px)");
    var abierto = false, eje = null, conDedo = false;

    // Escritorio: cada eje de la cápsula abre la caja con ese eje ya desplegado. La sección donde se está sigue marcada.
    var internaEmpresa = location.pathname.startsWith(new URL("empresa/", R).pathname);
    if (!internaEmpresa) capsula.classList.add("pf-nl-foco-teclado");
    var marcado = capsula.querySelector("[aria-current]");
    var actual = marcado ? marcado.textContent.trim() : "";
    var marca = marcado ? marcado.getAttribute("aria-current") : "";
    capsula.innerHTML = M.secciones.map(function (s) {
      var m = s.nombre === actual ? ' aria-current="' + marca + '"' : "";
      return hoja(s) ? "<a" + portada(s) + m + ">" + esc(s.nombre) + "</a>" : '<button type="button" data-eje="' + s.id + '"' + m + ' aria-expanded="false" aria-controls="pf-nl-in">' + esc(s.nombre) + "</button>";
    }).join("");
    // Escritorio: el eje de la cápsula que está abierto en la caja (ninguno, con la caja cerrada).
    function expCapsula(id) {
      capsula.querySelectorAll("button[data-eje]").forEach(function (b) { b.setAttribute("aria-expanded", String(b.dataset.eje === id)); });
    }

    /* ---------- Piezas de texto ----------
       rueda(t): la palabra y su copia, para que ruede. linea(html): el recorte por el que sube. */
    var i = 0;
    var rueda = function (t, extra) { extra = extra || ""; return '<span class="pf-nl-r"><span>' + t + extra + '</span><span aria-hidden="true">' + t + extra + "</span></span>"; };
    var linea = function (html) { return '<span class="pf-nl-l" style="--i:' + (i++) + '"><span class="pf-nl-l__in">' + html + "</span></span>"; };

    function paginas(s) {
      if (s.notas) {
        return '<ul class="pf-nl-pags pf-nl-notas">' + s.notas.map(function (n) {
          return '<li><a class="pf-nl-pag"' + L(n) + ">" + linea(rueda(esc(n.t))) + "</a>" + linea('<span class="pf-nl-fecha">' + n.fe + "</span>") + "</li>";
        }).join("") + "</ul>";
      }
      return '<ul class="pf-nl-pags">' + s.items.map(function (it, k) {
        var hs = hijas(it);
        if (!hs.length) return '<li><a class="pf-nl-pag"' + L(it) + aca(it) + ">" + linea(rueda(esc(it.n), it.e ? EXT : "")) + "</a></li>";
        // Con hijas: el nombre lleva a la página y el botón de al lado despliega las hijas debajo. Sin página propia,
        // el nombre mismo despliega. Abierta de entrada si la página donde se está es una de ellas.
        var id = "pf-nl-h-" + s.id + "-" + k, ya = hs.some(function (h) { return !!aca(h); });
        var exp = ' aria-expanded="' + ya + '" aria-controls="' + id + '"';
        var nombre = it.r || it.e
          ? '<a class="pf-nl-pag"' + L(it) + aca(it) + ">" + linea(rueda(esc(it.n), it.e ? EXT : "")) + "</a>" +
            '<button class="pf-nl-mas" type="button"' + exp + ' aria-label="' + esc("Más en " + it.n) + '">' + MAS + "</button>"
          : '<button class="pf-nl-pag pf-nl-pag--abre" type="button"' + exp + ">" + linea(esc(it.n) + MAS) + "</button>";
        return '<li class="pf-nl-conh' + (ya ? " pf-nl-desplegada" : "") + '"><div class="pf-nl-conh__fila">' + nombre + "</div>" +
          '<div class="pf-nl-subs" id="' + id + '"' + (ya ? "" : " hidden") + '><ul>' + hs.map(function (h) {
            return '<li><a' + L(h) + aca(h) + ">" + linea(esc(h.n) + (h.e ? EXT : "")) + "</a></li>";
          }).join("") + "</ul></div></li>";
      }).join("") + "</ul>";
    }
    function util() {
      var lista = M.utilidad.filter(function (u) { return !/contacto/i.test(u.n); });
      var contacto = M.utilidad.filter(function (u) { return /contacto/i.test(u.n); })[0];
      return linea('<span class="pf-nl-util">' + lista.map(function (u) { return "<a" + L(u) + ">" + esc(u.n) + "</a>"; }).join("") + (contacto ? "<a" + L(contacto) + ">" + esc(contacto.n) + "</a>" : "") + "</span>");
    }
    // Primer nivel.
    function panelUno() {
      i = 0;
      var filas = M.secciones.map(function (s) {
        return hoja(s)
          ? '<li><a class="pf-nl-eje pf-nl-hoja"' + portada(s) + ">" + linea(rueda(esc(s.nombre))) + "</a></li>"
          : '<li><a class="pf-nl-eje" data-eje="' + s.id + '"' + portada(s) + ' role="button">' + linea(rueda(esc(s.nombre))) + "</a></li>";
      }).join("");
      var arriba = escritorio.matches ? "" : campo();
      return '<div class="pf-nl-panel pf-nl-p1">' + arriba + '<div class="pf-nl-menu"><ul class="pf-nl-ejes">' + filas + "</ul>" + util() + "</div>" +
        (arriba ? '<div class="pf-nl-res" hidden></div>' : "") + "</div>";
    }
    // Celular: el buscador nace visible arriba de los ejes, como la primera línea de la caja (sube con las demás).
    // Al tocarlo, los ejes bajan y se van como al cerrar, y la misma caja pasa a mostrar los resultados.
    var LUPA = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4 4"/></svg>';
    // El lugar donde se está: la sección del buscador de la barra (alcance.js de la página, o window.PF_ALCANCE).
    // El interruptor va solo en las listas con filtros, donde buscar en el lugar filtra lo que se está viendo. Son las
    // de LISTAS (el grupo del índice y su dirección desde /profertil/, las mismas de buscador/indice.json). En las
    // páginas de eje, las notas, el visor y el resto, el campo busca directo en todo el sitio.
    var LISTAS = { documentos: "biblioteca/", productos: "productos/", hojas: "hojas-de-seguridad/", inversores: "inversores/",
      legajo: "proveedores/", proveedores: "proveedores/", prensa: "sala-de-prensa/", notas: "novedades/" };
    function lugar() {
      var sc = document.querySelector('script[src*="buscador/alcance.js"]'), d = sc ? sc.dataset : {}, pa = window.PF_ALCANCE || {};
      var id = "seccion" in pa ? pa.seccion || "" : d.seccion || "", nombre = pa.nombre || d.nombre || "";
      var aca = location.pathname.replace(/\/?$/, "/") === new URL(LISTAS[id] || "-", R).pathname;
      return id && aca && d.modo !== "previa" ? { id: id, nombre: nombre, en: pa.en || d.en || nombre } : null;
    }
    function textoCampo() { return amplio || !LUGAR ? "Buscá en todo el sitio" : "Buscá en " + LUGAR.en; }
    function campo() {
      LUGAR = lugar(); amplio = !LUGAR;
      if (LUGAR && idx && !idx.grupos.some(function (g) { return g.id === LUGAR.id; })) { LUGAR = null; amplio = true; }
      var t = textoCampo();
      // El interruptor va debajo del campo, plegado: se despliega recién al apoyar el dedo en el campo.
      var sw = LUGAR ? '<div class="pf-nl-alc" role="group" aria-label="Dónde buscar"><div class="pf-nl-alc__in"><div class="pf-nl-alc__fila">' +
        '<button type="button" data-alc="lugar" aria-pressed="true" tabindex="-1">' + esc(LUGAR.nombre) + "</button>" +
        '<button type="button" data-alc="sitio" aria-pressed="false" tabindex="-1">Todo el sitio</button></div></div></div>' : "";
      return linea('<span class="pf-nl-bq"><label class="pf-nl-bq__campo">' + LUPA +
        '<input class="pf-nl-bq__q" type="search" autocomplete="off" spellcheck="false" enterkeyhint="search" placeholder="' + esc(t) + '" aria-label="' + esc(t) + '"></label>' +
        '<button class="pf-nl-bq__x" type="button" tabindex="-1" aria-label="Cerrar la búsqueda"><span class="pf-nl-bq__xc"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7l10 10M17 7 7 17"/></svg></span></button></span>') + sw;
    }
    // El nivel del eje.
    function panelDos(s) {
      i = 0;
      var volver = '<button class="pf-nl-volver" type="button" data-volver>' + linea('<span class="pf-nl-volver__in">' + ATRAS + "Volver</span>") + "</button>";
      var cab = '<a class="pf-nl-portada"' + portada(s) + ">" + linea(rueda(esc(s.nombre), portada(s) ? FL : "")) + "</a>";
      return '<div class="pf-nl-panel pf-nl-p2" data-eje="' + s.id + '">' + volver + cab + paginas(s) + "</div>";
    }
    /* Escritorio: la fila de pastillas, las tarjetas del eje y el pie. Las pastillas y los accesos quedan quietos al
       cambiar de eje; las tarjetas y el paso a la portada se reemplazan. */
    function fila() {
      return '<div class="pf-nl-fila">' + M.secciones.map(function (s) {
        return hoja(s) ? '<a class="pf-nl-pild"' + portada(s) + ">" + esc(s.nombre) + "</a>"
          : '<button type="button" class="pf-nl-pild" data-eje="' + s.id + '">' + esc(s.nombre) + "</button>";
      }).join("") + '<span class="pf-nl-capa" aria-hidden="true">' + M.secciones.map(function (s) { return "<span>" + esc(s.nombre) + "</span>"; }).join("") + "</span></div>";
    }
    function tarjetas(s) {
      i = 0;
      return '<div class="pf-nl-panel pf-nl-tjs" data-eje="' + s.id + '" style="--k:' + s.items.length + '">' + s.items.map(function (it, k) {
        // Las hijas van en la versión B y, en cualquier versión, con el dedo (sin cursor no hay otra forma de llegar).
        var hs = B || conDedo || !conHover.matches ? hijas(it) : [];
        // Con hijas, la tarjeta no puede ser un link entero (no van links adentro de un link): el link de la página
        // cubre la tarjeta por debajo y el texto va encima, con las hijas en una lista que se abre al pasar el cursor.
        if (hs.length) {
          return '<div class="pf-nl-tj pf-nl-tj--h" style="--j:' + k + '"><img src="' + R + it.f + '" alt=""><span class="pf-nl-tj__sombra"></span>' +
            (it.r || it.e ? '<a class="pf-nl-tj__ir"' + L(it) + aca(it) + ' aria-label="' + esc(it.n) + '"></a>' : "") +
            '<span class="pf-nl-tj__txt"><span class="pf-nl-tj__n">' + linea(rueda(esc(it.n), it.e ? EXT : "")) + "</span>" +
            '<span class="pf-nl-tj__h"><ul>' + hs.map(function (h, m) {
              return '<li style="--m:' + m + '"><a' + L(h) + '><span class="pf-nl-tj__m"><span>' + esc(h.n) + (h.e ? EXT : "") + "</span></span></a></li>";
            }).join("") + "</ul></span></span></div>";
        }
        return '<a class="pf-nl-tj"' + L(it) + aca(it) + ' style="--j:' + k + '"><img src="' + R + it.f + '" alt="">' +
          '<span class="pf-nl-tj__n">' + linea(rueda(esc(it.n), it.e ? EXT : "")) + "</span></a>";
      }).join("") + "</div>";
    }
    function ir(s) {
      return '<a class="pf-nl-ir"' + portada(s) + ">" + rueda("Ir a " + esc(s.nombre), FL) + "</a>";
    }
    function mega(s) {
      var acc = M.utilidad.map(function (u) { return "<a" + L(u) + ">" + esc(u.n) + "</a>"; }).join("");
      return fila() + '<div class="pf-nl-megas">' + tarjetas(s) + "</div>" +
        '<div class="pf-nl-pie"><span class="pf-nl-ir-caja">' + ir(s) + '</span><span class="pf-nl-acc">' + acc + "</span></div>";
    }
    function marcarPild(id) {
      var elegida = null;
      cuerpo.querySelectorAll(".pf-nl-pild[data-eje]").forEach(function (b) {
        if (b.dataset.eje === id) { b.setAttribute("aria-current", "true"); elegida = b; } else b.removeAttribute("aria-current");
      });
      // La pastilla azul se recorta a la elegida. Si no estaba, aparece en su lugar sin deslizarse. Los bordes derecho e
      // inferior van desde el 100%, así el recorte no depende del ancho de la fila mientras la caja crece.
      var capa = cuerpo.querySelector(".pf-nl-capa");
      if (!capa) return;
      if (!elegida) { capa.style.opacity = "0"; return; }
      var venia = capa.style.opacity === "1";
      if (!venia) capa.classList.add("pf-quieto");
      capa.style.clipPath = "inset(" + elegida.offsetTop + "px calc(100% - " + (elegida.offsetLeft + elegida.offsetWidth) + "px) calc(100% - " +
        (elegida.offsetTop + elegida.offsetHeight) + "px) " + elegida.offsetLeft + "px round 999px)";
      if (!venia) { capa.offsetWidth; capa.classList.remove("pf-quieto"); }
      capa.style.opacity = "1";
    }
    var seccion = function (id) { return M.secciones.filter(function (x) { return x.id === id; })[0]; };
    var enMega = function () { return escritorio.matches && !!cuerpo.querySelector(".pf-nl-megas"); };

    // Marca lo que se va, con cuántas líneas tiene, para que bajen de la última a la primera.
    function salir(el) {
      el.style.setProperty("--n", el.querySelectorAll(".pf-nl-l").length);
      el.classList.add.apply(el.classList, ["pf-nl-sale"].concat([].slice.call(arguments, 1)));
    }

    /* ---------- Medidas ---------- */
    // La caja arranca y termina en la cápsula que se ve: Menú hasta 980 px, el menú completo arriba de eso.
    // origen: desde dónde se abrió, si no fue la cápsula (en el celular, la lupa de la barra). La caja sale de ahí y vuelve ahí.
    var origen = null;
    // Celular: el cajón alcanzó a abrirse en esta búsqueda (hubo resultados, o empezó en el cajón). Si no, desde la lupa
    // la búsqueda se cierra como se abrió: el campo se va hacia la lupa, a la derecha, apagándose. Si sí, como el cajón.
    var crecio = false;
    // Celular: la caja abierta (desde la lupa o desde Menú) queda siempre en el mismo lugar, en la fila de la barra: su
    // borde derecho junto a la lupa y el buscador a la altura de la lupa, con 8 px de aire arriba y a los costados. Así el
    // buscador está siempre en el mismo sitio, y desde la lupa se estira desde ella hacia la izquierda.
    var AIRE = 8;   // lo que separa el campo del borde de la caja (padding del cuerpo, pieza menu)
    var BORDE = 1;  // el borde (transparente) de la caja: el aire se cuenta desde adentro
    function alCampo() {
      var r = (lupa || abrir).getBoundingClientRect(), w = anchos().w;
      var der = Math.max(r.right, nav.getBoundingClientRect().right) + AIRE + BORDE;
      nl.style.setProperty("--pf-nl-x", px(der - w / 2));
      nl.style.setProperty("--pf-nl-y", px(r.top + r.height / 2 - 23 - AIRE - BORDE));
    }
    function medirCapsula() {
      var r = (origen || (escritorio.matches ? capsula : abrir)).getBoundingClientRect();
      // Desde la lupa, la caja (invisible) es la lupa más el aire del cuerpo: así el campo, que va adentro, sale y vuelve
      // exactamente a la lupa, sin correrse para abajo.
      var a = origen ? AIRE + BORDE : 0;
      nl.style.setProperty("--pf-nl-x", px(r.left + r.width / 2));
      nl.style.setProperty("--pf-nl-y", px(r.top - a));
      nl.style.setProperty("--pf-nl-pw", px(r.width + 2 * a));
      nl.style.setProperty("--pf-nl-ph", px(r.height + 2 * a));
    }
    function anchos() {
      if (!escritorio.matches) {
        // El buscador ocupa el ancho de la barra (sus 16 px de margen): la caja, 8 px más de cada lado.
        // (el ancho de la barra, no el de la ventana: el body tiene su propio scroll).
        var w = Math.min(nav.getBoundingClientRect().width + 2 * (AIRE + BORDE), 578);
        return { w: w, w1: w, w2: 0 };
      }
      if (enMega()) { var wm = Math.min(920, innerWidth - 48); return { w: wm, w1: wm, w2: 0 }; }
      var w1 = 420, w2 = 380;
      return eje ? { w: w1 + w2 + 40 + 44, w1: w1, w2: w2 } : { w: w1 + 44, w1: w1, w2: w2 };
    }
    // Con el teclado abierto (buscando), lo que queda a la vista es el alto del visualViewport, no el de la ventana.
    // Estirada (buscando, tirando hacia abajo), la caja llega hasta abajo con el mismo margen que a los costados.
    var estirada = false;
    function tope() {
      // El menú (sin buscar) no se achica con el teclado: el teclado le pasa por encima, como a las hojas de iOS.
      var alto = window.visualViewport && buscandoMenu ? Math.min(innerHeight, visualViewport.height + visualViewport.offsetTop) : innerHeight;
      return alto - nl.getBoundingClientRect().top - 12 - (buscandoMenu ? 0 : 72);
    }
    // Lleva la caja al tamaño de lo que tiene adentro.
    // La caja de búsqueda vacía (solo el campo, y el interruptor si lo hay): sin resultados que mostrar.
    function vacia() {
      var p1 = buscandoMenu && cuerpo.querySelector(".pf-nl-p1:not(.pf-nl-fuera)"), res = p1 && p1.querySelector(".pf-nl-res");
      return !!res && !res.hidden && !res.innerHTML;
    }
    // El radio de la caja. Vacía, concéntrico con el campo: el radio del campo (23) más lo que lo separa del borde (17),
    // así el aire alrededor del campo se ve parejo. Si no, el de las tarjetas.
    function radio() {
      if (origen && raiz.classList.contains("pf-nl-solo")) return 31;
      return vacia() && !escritorio.matches ? 31 : parseFloat(getComputedStyle(raiz).getPropertyValue("--radio-tarjeta")) || 26;
    }
    function ajustar() {
      // Vacía no queda estirada: si se borra lo escrito, la caja vuelve a su alto.
      if (estirada && vacia()) estirada = false;
      var a = anchos();
      inn.style.setProperty("--pf-nl-w", px(a.w));
      nl.style.setProperty("--pf-nl-w1", px(a.w1));
      nl.style.setProperty("--pf-nl-w2", px(a.w2));
      inn.style.setProperty("--pf-nl-max", px(tope()));
      v.style.width = px(a.w);
      v.style.height = px(estirada ? tope() : Math.min(altoNatural(), tope()));
      if (abierto && !(tiro && tiro.activo)) v.style.borderRadius = px(radio());
      nl.classList.toggle("pf-nl-estirada", estirada);
    }
    // El alto de lo que queda en pie: los paneles que se van (afuera del flujo) no cuentan.
    function altoNatural() {
      if (enMega()) return cuerpo.scrollHeight;
      var cs = getComputedStyle(cuerpo);
      var h = Math.max.apply(null, [0].concat([].map.call(cuerpo.querySelectorAll(".pf-nl-panel:not(.pf-nl-fuera)"), function (p) { return p.offsetHeight; })));
      return h + parseFloat(cs.paddingTop) + parseFloat(cs.paddingBottom);
    }

    /* ---------- Abrir y cerrar ---------- */
    var busca = nav.querySelector(".pf-barra__busca"), lupa = nav.querySelector(".pf-barra__lupa");
    var q = busca && busca.querySelector("input"), qCerrar = nav.querySelector(".pf-barra__cerrar");
    // La lupa de la caja (celular): la barra queda debajo, así que la caja trae la suya, con el mismo ícono. Tocarla es
    // tocar la de la barra, en el mismo gesto (así el iPhone saca el teclado).
    var lupaCaja = null;
    if (lupa) {
      lupaCaja = document.createElement("button");
      lupaCaja.type = "button"; lupaCaja.className = "pf-nl-lupa";
      lupaCaja.setAttribute("aria-label", lupa.getAttribute("aria-label") || "Buscar");
      lupaCaja.innerHTML = lupa.innerHTML;
      v.append(lupaCaja);
      lupaCaja.addEventListener("click", function () { lupa.click(); });
    }
    function abrirMenu(id, desde) {
      if (abierto) return;
      abierto = true;
      origen = desde || null;
      crecio = false;
      eje = null;
      var sm = escritorio.matches && id ? seccion(id) : null;
      raiz.classList.remove("pf-nl-cerrando", "pf-nl-hacia-busca", "pf-nl-a-busca", "pf-nl-solo", "pf-nl-cierra-res");
      // Desde la lupa la caja se arma distinta (pieza menu): va antes de medirla.
      raiz.classList.toggle("pf-nl-desde-lupa", !!desde);
      // Desde la lupa, la cruz espera afuera hasta que la caja tiene lugar (se suelta en el primer cuadro, abajo): si no,
      // al arrancar el campo y la cruz no entran en el ancho de la lupa y asoman apretados.
      raiz.classList.toggle("pf-nl-campo-entra", !!desde);
      // Desde la lupa, Menú sube y se va en vez de apagarse (pieza menu): la marca va junto con la apertura.
      raiz.classList.toggle("pf-nl-menu-sube", !!desde);
      raiz.classList.add("pf-nl-abierto", "pf-nl-bloqueo");
      barra.setAttribute("data-lenis-prevent", "");
      nl.classList.remove("pf-nl-con-eje");
      abrir.setAttribute("aria-expanded", "true");
      buscandoMenu = false; estirada = false; nl.classList.remove("pf-nl-buscando", "pf-nl-estirada"); clearTimeout(tBusca);
      cuerpo.innerHTML = sm ? mega(sm) : panelUno();
      // Desde la lupa, la caja se arma ya buscando antes de medirla: así crece una sola vez, directo a su tamaño final.
      // Sin nada escrito es solo el campo (.pf-nl-solo, la marca pintarRes): sin fondo, sin velo y sin el interruptor.
      var P0 = desde ? partes() : null;
      if (P0) {
        buscandoMenu = true;
        nl.classList.add("pf-nl-buscando");
        P0.menu.hidden = true; P0.res.hidden = false; tipoRes = "";
        pintarRes(true);
      }
      if (!escritorio.matches) setTimeout(cargarIdx, 700);   // el índice, de antemano: al escribir ya está
      nl.classList.toggle("pf-nl-mega", !!sm);
      if (sm) eje = sm.id;
      expCapsula(sm ? sm.id : null);
      inn.hidden = false;
      if (sm) marcarPild(sm.id);   // con la caja ya visible, para poder medir la pastilla
      inn.classList.remove("pf-nl-ve", "pf-nl-tirando");
      cuerpo.style.removeProperty("--pf-nl-p");
      inn.style.setProperty("--pf-nl-d", "var(--pf-nl-texto)");
      cuerpo.scrollTop = 0;
      // La caja salta a la lupa sin viajar desde donde quedó (la marca desde-lupa ya trae la transición de lugar).
      nl.style.transition = "none";
      medirCapsula();
      nl.offsetWidth; nl.style.transition = "";
      quietoDesde = performance.now(); ultimo = null;
      nl.classList.add("pf-nl-quieto");
      v.offsetWidth;
      nl.classList.remove("pf-nl-quieto");
      v.style.width = px(v.offsetWidth); v.style.height = px(v.offsetHeight);
      v.offsetWidth;
      // Desde la lupa (celular): la caja nace en la lupa y se estira hacia la izquierda, en la fila de la barra.
      if (!escritorio.matches) { nl.offsetWidth; alCampo(); }
      // Ahora sí, con la caja en la cápsula, se suelta la transición hacia el tamaño de la lista.
      ajustar();
      v.style.borderRadius = px(radio());
      requestAnimationFrame(function () { inn.classList.add("pf-nl-ve"); raiz.classList.remove("pf-nl-campo-entra"); });
    }

    // Celular: la búsqueda que se cierra como el cajón se vacía como el menú. Bajan solo las líneas que se ven, de la
    // última a la primera y terminando en el campo, en el mismo tiempo que los ejes: así la caja queda en blanco a mitad
    // de camino. Las que no se ven ya están abajo. Los resultados que se reemplazaron quietos al escribir
    // (.pf-nl-quieta) también bajan.
    function bajarBusqueda() {
      var P = partes();
      if (!P || P.res.hidden) return;
      P.res.classList.remove("pf-nl-quieta");
      P.res.style.removeProperty("--n");
      var piso = cuerpo.getBoundingClientRect().bottom, k = 0, fuera = [];
      [].forEach.call(P.p1.querySelectorAll(".pf-nl-l"), function (l) {
        if (P.menu.contains(l)) return;
        var r = l.getBoundingClientRect();
        if (P.res.contains(l) && (r.bottom <= 0 || r.top >= piso || !r.height)) fuera.push(l);
        else l.style.setProperty("--i", k++);
      });
      fuera.forEach(function (l) { l.style.setProperty("--i", k + 60); });
      P.p1.style.setProperty("--n", k);
      // Con muchas líneas a la vista, la cascada dura lo mismo que la del menú (unas 10 líneas): el paso se achica.
      var paso = parseFloat(getComputedStyle(nl).getPropertyValue("--pf-nl-paso-sale")) || 16;
      if (k > 10) P.p1.style.setProperty("--pf-nl-paso-sale", (paso * 9 / (k - 1)).toFixed(1) + "ms");
    }

    var cierre;
    // Primero bajan los textos; la caja arranca un instante después, cuando ya casi no se ven. Tirando hacia arriba
    // (desdeTiro) la caja ya viene achicándose, y yendo al buscador va a la par del teclado: no esperan.
    var ESPERA = 140;
    function cerrarMenu(desdeTiro) {
      if (!abierto) return;
      abierto = false;
      // Celular: si el cajón alcanzó a abrirse (desde la lupa o desde el cajón), la búsqueda se cierra como el cajón:
      // la caja se achica hasta Menú y su texto baja desde arriba. Si no, sigue de largo y el campo vuelve a la lupa.
      var comoCajon = origen && crecio && !escritorio.matches;
      if (comoCajon) { origen = null; raiz.classList.remove("pf-nl-desde-lupa", "pf-nl-menu-sube", "pf-nl-solo", "pf-nl-cierra-res"); }
      // Pasar el mouse por un eje no mueve el foco. Al cerrar, solo devolverlo si
      // se navegó dentro de la caja con teclado. El botón que la abrió con Enter
      // ya conserva el foco si no se llegó a entrar en la caja.
      var devolverFoco = internaEmpresa || !escritorio.matches ||
        (nl.contains(document.activeElement) && document.activeElement.matches(":focus-visible"));
      var foco = escritorio.matches && eje ? capsula.querySelector('[data-eje="' + eje + '"]') : null;
      eje = null;
      expCapsula(null);
      clearTimeout(tBusca); estirada = false; nl.classList.remove("pf-nl-estirada");
      var qm = cuerpo.querySelector(".pf-nl-bq__q"); if (qm) qm.blur();
      // Desde la lupa, el contenedor vuelve al campo y el campo se achica hacia la lupa, de costado (pieza menu).
      // Con resultados a la vista, primero el contenedor vuelve al campo y después el campo se va (.pf-nl-cierra-res).
      if (origen) { raiz.classList.toggle("pf-nl-cierra-res", !raiz.classList.contains("pf-nl-solo")); raiz.classList.add("pf-nl-solo"); }
      if (desdeTiro !== true) cuerpo.querySelectorAll(".pf-nl-panel").forEach(function (p) { salir(p); });
      if (comoCajon && desdeTiro !== true) bajarBusqueda();
      inn.classList.remove("pf-nl-ve");
      abrir.setAttribute("aria-expanded", "false");
      var caja = function () {
        if (abierto) return;
        // Vuelve a la lupa o a Menú (en el celular la caja abierta no está donde nació).
        if (origen || (!escritorio.matches && !raiz.classList.contains("pf-nl-hacia-busca"))) medirCapsula();
        nl.classList.remove("pf-nl-con-eje");
        v.style.width = ""; v.style.height = ""; v.style.borderRadius = "";
        raiz.classList.remove("pf-nl-abierto", "pf-nl-bloqueo");
        barra.removeAttribute("data-lenis-prevent");
      };
      raiz.classList.add("pf-nl-cerrando");
      var espera = desdeTiro === true || origen || raiz.classList.contains("pf-nl-hacia-busca") || raiz.classList.contains("pf-nl-a-busca") || matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : ESPERA;
      if (espera) setTimeout(caja, espera); else caja();
      clearTimeout(cierre);
      cierre = setTimeout(function () {
        raiz.classList.remove("pf-nl-cerrando");
        if (!abierto) raiz.classList.remove("pf-nl-desde-lupa", "pf-nl-menu-sube", "pf-nl-solo", "pf-nl-cierra-res");
        if (!abierto) { inn.hidden = true; cuerpo.innerHTML = ""; inn.classList.remove("pf-nl-tirando"); cuerpo.style.removeProperty("--pf-nl-p"); }
      }, T + espera);
      if (devolverFoco && !raiz.classList.contains("pf-nl-hacia-busca")) (foco || abrir).focus({ preventScroll: true });
    }

    /* ---------- Abrir un eje ----------
       Celular: push. Escritorio: el nivel del eje entra al costado y la caja se ensancha; al cambiar de eje, solo
       cambian las palabras. */
    function abrirEje(id) {
      var s = M.secciones.filter(function (x) { return x.id === id; })[0];
      if (!s || eje === id) return;
      if (enMega()) return cambiarMega(s);
      eje = id;
      nl.classList.add("pf-nl-con-eje");
      cuerpo.querySelectorAll(".pf-nl-eje").forEach(function (b) { if (b.dataset.eje === id) b.setAttribute("aria-current", "true"); else b.removeAttribute("aria-current"); });
      if (!escritorio.matches) {
        var viejo = cuerpo.querySelector(".pf-nl-p1");
        cuerpo.insertAdjacentHTML("beforeend", panelDos(s));
        var nuevo = cuerpo.lastElementChild;
        nuevo.classList.add("pf-nl-quieta", "pf-nl-arriba");
        pasar(nuevo, viejo, 1);
        return;
      }
      cuerpo.querySelectorAll(".pf-nl-p2").forEach(function (p) { salir(p, "pf-nl-fuera"); setTimeout(function () { p.remove(); }, 420); });
      cuerpo.insertAdjacentHTML("beforeend", panelDos(s));
      cuerpo.lastElementChild.style.setProperty("--pf-nl-d", "200ms");
      ajustar();
    }

    // Escritorio: cambian las tarjetas y el paso a la portada; la caja no se mueve.
    function cambiarMega(s) {
      eje = s.id;
      expCapsula(s.id);
      marcarPild(s.id);
      var megas = cuerpo.querySelector(".pf-nl-megas");
      megas.querySelectorAll(".pf-nl-tjs:not(.pf-nl-fuera)").forEach(function (p) { salir(p, "pf-nl-fuera"); setTimeout(function () { p.remove(); }, 420); });
      megas.insertAdjacentHTML("beforeend", tarjetas(s));
      megas.lastElementChild.style.setProperty("--pf-nl-d", "120ms");
      var caja = cuerpo.querySelector(".pf-nl-ir-caja");
      caja.innerHTML = ir(s);
    }

    // El push: la pantalla nueva entra desde un costado y la vieja se corre un tercio hacia el otro y se apaga.
    // dir 1 = hacia adentro (la nueva viene de la derecha), -1 = volver (la nueva viene de la izquierda, por debajo).
    function pasar(nuevo, viejo, dir) {
      var fuera = function (el, x, op) { el.style.transform = "translateX(" + x + ")"; el.style.opacity = op; };
      // La vieja queda suelta (no ocupa alto) pero exactamente donde estaba: se mide antes y después y se corrige.
      if (viejo) {
        var r0 = viejo.getBoundingClientRect();
        viejo.classList.add("pf-nl-fuera"); if (dir < 0) viejo.classList.add("pf-nl-arriba");
        cuerpo.scrollTop = 0;
        var r1 = viejo.getBoundingClientRect(), cs = getComputedStyle(viejo);
        viejo.style.left = px(parseFloat(cs.left) + r0.left - r1.left);
        viejo.style.top = px(parseFloat(cs.top) + r0.top - r1.top);
        viejo.style.right = "auto"; viejo.style.width = px(r0.width);
      } else cuerpo.scrollTop = 0;
      if (dir > 0) fuera(nuevo, "104%", "1"); else fuera(nuevo, "-30%", "0");
      ajustar();
      nuevo.offsetWidth;
      [nuevo, viejo].forEach(function (el) { if (el) el.classList.add("pf-nl-desliza"); });
      fuera(nuevo, "0", "1");
      if (viejo) { if (dir > 0) fuera(viejo, "-30%", "0"); else fuera(viejo, "104%", "1"); }
      var ms = parseFloat(getComputedStyle(nl).getPropertyValue("--pf-nl-push")) || 460;
      setTimeout(function () {
        if (viejo) viejo.remove();
        nuevo.classList.remove("pf-nl-desliza", "pf-nl-arriba");
        nuevo.style.transform = ""; nuevo.style.opacity = "";
      }, ms + 30);
    }

    function volver() {
      if (!eje) return;
      eje = null;
      nl.classList.remove("pf-nl-con-eje");
      if (!escritorio.matches) {
        var viejo = cuerpo.querySelector(".pf-nl-p2");
        cuerpo.insertAdjacentHTML("afterbegin", panelUno());
        var nuevo = cuerpo.firstElementChild;
        nuevo.classList.add("pf-nl-quieta");
        pasar(nuevo, viejo, -1);
        return;
      }
      cuerpo.querySelectorAll(".pf-nl-p2").forEach(function (p) { salir(p, "pf-nl-fuera"); setTimeout(function () { p.remove(); }, 420); });
      cuerpo.querySelectorAll(".pf-nl-eje").forEach(function (b) { b.removeAttribute("aria-current"); });
      ajustar();
    }

    /* ---------- Celular: las hijas de una página ----------
       Se despliegan debajo de su madre, dentro del mismo nivel: la caja crece con la misma curva y al mismo tiempo que
       se abre el hueco, y las hijas suben desde su recorte como las demás líneas. Una abierta a la vez: abrir otra
       cierra la anterior en el mismo movimiento. */
    function desplegar(btn) {
      var li = btn.closest(".pf-nl-conh"), panel = btn.closest(".pf-nl-panel");
      if (!li || !panel) return;
      var abre = btn.getAttribute("aria-expanded") !== "true";
      var cs = getComputedStyle(nl), reposo = matchMedia("(prefers-reduced-motion: reduce)").matches;
      var dur = parseFloat(cs.getPropertyValue("--pf-nl-t")) || 500, curva = cs.getPropertyValue("--pf-nl-c").trim() || "ease";
      var cierran = (abre ? [].slice.call(panel.querySelectorAll('.pf-nl-conh [aria-expanded="true"]')) : [btn]).map(function (b) {
        var s = b.closest(".pf-nl-conh").querySelector(".pf-nl-subs");
        return { b: b, s: s, h: s.offsetHeight };
      });
      cierran.forEach(function (x) {
        x.b.setAttribute("aria-expanded", "false");
        x.b.closest(".pf-nl-conh").classList.remove("pf-nl-desplegada");
        x.s.getAnimations().forEach(function (a) { a.cancel(); });
        x.s.hidden = true;
      });
      var sub = li.querySelector(".pf-nl-subs");
      if (abre) {
        btn.setAttribute("aria-expanded", "true"); li.classList.add("pf-nl-desplegada");
        sub.getAnimations().forEach(function (a) { a.cancel(); });
        sub.hidden = false;
      }
      ajustar();   // la caja va a su alto nuevo con su propia transición
      if (reposo) return;
      // Las que se cierran siguen a la vista mientras se achican, a la par de la caja.
      cierran.forEach(function (x) {
        x.s.hidden = false;
        var a = x.s.animate({ height: [x.h + "px", "0px"], opacity: [1, 0] }, { duration: dur, easing: curva });
        a.onfinish = function () { if (x.b.getAttribute("aria-expanded") !== "true") x.s.hidden = true; };
      });
      if (abre) {
        sub.animate({ height: ["0px", sub.offsetHeight + "px"] }, { duration: dur, easing: curva });
        var paso = parseFloat(cs.getPropertyValue("--pf-nl-paso")) || 34, sube = parseFloat(cs.getPropertyValue("--pf-nl-sube")) || 560;
        var cs2 = cs.getPropertyValue("--pf-nl-sube-c").trim() || "ease-out";
        sub.querySelectorAll(".pf-nl-l__in").forEach(function (l, k) {
          l.animate({ transform: ["translateY(110%)", "none"] }, { duration: sube, easing: cs2, delay: 80 + k * paso, fill: "backwards" });
        });
      }
    }

    /* ---------- Celular: tirar la caja hacia arriba la cierra ---------- */
    var tiro = null;
    /* Un solo gesto, que puede cambiar de sentido sin soltar. d es cuánto se movió el borde de abajo desde el alto de
       reposo de la caja (H): positivo estira, negativo achica. Hacia arriba la caja va atada al dedo hasta la cápsula
       (el ancho y el radio acompañan, y los textos bajan a su recorte); hacia abajo se estira con resistencia (buscando,
       sin resistencia hasta el pie de la pantalla). El dedo puede ir y volver: es siempre la misma cuenta.
       Vale también desde el velo (lo oscuro debajo de la caja). Un toque en el velo, sin arrastrar, la cierra. */
    var GOMA = 80;                                                          // cuánto cede, como mucho, hacia abajo
    function goma(d) { return GOMA * (1 - Math.exp(-d / 200)); }
    function gomaInv(x) { return x <= 0 ? 0 : x >= GOMA - .5 ? 1200 : -200 * Math.log(1 - x / GOMA); }
    // Vacía (buscando, sin nada escrito): no se estira hasta abajo, solo cede con resistencia y vuelve.
    function estirable() { return buscandoMenu && !estirada && !vacia(); }
    function tiroPintar(d) {
      var cs = getComputedStyle(nl), pw = parseFloat(cs.getPropertyValue("--pf-nl-pw")), ph = parseFloat(cs.getPropertyValue("--pf-nl-ph"));
      var H = tiro.H;
      if (d >= 0) {
        var hh;
        if (estirable()) { var tot = tope(); hh = H + d; if (hh > tot) hh = tot + (hh - tot) * .25; }
        else hh = H + goma(d);
        inn.style.setProperty("--pf-nl-max", px(Math.max(H, hh)));
        v.style.height = px(hh);
        v.style.width = px(tiro.w); v.style.borderRadius = px(tiro.r);
        velo.style.opacity = "";
        cuerpo.style.setProperty("--pf-nl-p", 0);
        return;
      }
      var p = Math.min(1, -d / (H - ph));
      v.style.height = px(Math.max(ph, H + d));
      v.style.width = px(tiro.w + (pw - tiro.w) * p);
      v.style.borderRadius = px(tiro.r + (ph / 2 - tiro.r) * p);
      velo.style.opacity = String(1 - p);
      cuerpo.style.setProperty("--pf-nl-p", p.toFixed(3));
    }
    var tVuelta;
    function tiroEmpieza(e) {
      if (escritorio.matches || !abierto || e.touches.length > 1) { tiro = null; return; }
      var t = e.touches[0];
      // H: el alto de reposo (el destino de la caja, aunque todavía esté rebotando). c: el que tiene ahora.
      var H = parseFloat(v.style.height) || v.offsetHeight, c = v.getBoundingClientRect().height;
      tiro = { x: t.clientX, y: t.clientY, d0: c >= H ? (estirable() ? c - H : gomaInv(c - H)) : c - H, d: 0, m: [], activo: false,
        velo: e.currentTarget === velo, H: H, w: parseFloat(v.style.width) || v.offsetWidth, r: radio() };
    }
    function tiroMueve(e) {
      if (!tiro) return;
      var t = e.touches[0], dx = t.clientX - tiro.x, dy = t.clientY - tiro.y;
      if (!tiro.activo) {
        if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
        var alFinal = cuerpo.scrollTop + cuerpo.clientHeight >= cuerpo.scrollHeight - 1, arriba = cuerpo.scrollTop <= 0;
        // Sobre la caja manda el scroll de la lista: el gesto toma la caja solo si la lista ya no tiene para dónde ir.
        var puede = Math.abs(dy) > Math.abs(dx) && (tiro.velo || (dy > 0 ? arriba : alFinal));
        if (!puede) { tiro = null; return; }
        tiro.activo = true; tiro.y = t.clientY;
        // Si la caja estaba rebotando, el dedo la toma donde está, sin salto y sin que la transición siga corriendo.
        clearTimeout(tVuelta);
        v.style.transition = velo.style.transition = "none";
        cuerpo.querySelectorAll(".pf-nl-panel").forEach(function (p) { p.style.setProperty("--n", p.querySelectorAll(".pf-nl-l").length); });
        cuerpo.style.transition = "none";
        inn.classList.add("pf-nl-tirando");
      }
      e.preventDefault();
      var ahora = performance.now(), d = tiro.d0 + t.clientY - tiro.y;
      tiro.d = d; tiro.m.push([ahora, d]);
      while (tiro.m.length > 2 && ahora - tiro.m[0][0] > 80) tiro.m.shift();   // la velocidad, de los últimos ~80 ms
      tiroPintar(d);
    }
    v.addEventListener("touchstart", tiroEmpieza, { passive: true });
    velo.addEventListener("touchstart", tiroEmpieza, { passive: true });
    v.addEventListener("touchmove", tiroMueve, { passive: false });
    velo.addEventListener("touchmove", tiroMueve, { passive: false });
    function tiroSoltar(e) {
      if (!tiro || !tiro.activo) { tiro = null; return; }
      if (e.cancelable) e.preventDefault();   // sin clic al soltar sobre un link (ni sobre el velo, que cerraría)
      var d = tiro.d, H = tiro.H, w0 = tiro.w, r0 = tiro.r, m = tiro.m, estiraba = estirable(); tiro = null;
      var p0 = m[0] || [0, 0], ult = m[m.length - 1] || [0, 0];
      var vel = performance.now() - ult[0] > 100 ? 0 : (ult[1] - p0[1]) / Math.max(1, ult[0] - p0[0]);   // quieto antes de soltar = sin impulso
      cuerpo.style.transition = velo.style.transition = "";
      velo.style.opacity = "";
      // Cerrar: lo que decide es dónde y cómo se suelta, no hacia dónde arrancó.
      if (d < 0 && (d < -H / 3 || vel < -.45)) {
        v.style.transition = "";
        cuerpo.style.setProperty("--pf-nl-p", 1);
        cerrarMenu(true);
        return;
      }
      // Buscando, estirar hasta abajo: un tercio del camino que falta, o un tirón rápido hacia abajo.
      if (estiraba && d > 0 && (d > (tope() - H) / 3 || vel > .45)) {
        estirada = true;
        v.style.transition = "";
        inn.classList.remove("pf-nl-tirando"); cuerpo.style.setProperty("--pf-nl-p", 0);
        ajustar();
        return;
      }
      // Si no, vuelve a su alto con un rebote corto, venga de arriba o de abajo. Los textos vuelven a su lugar y la
      // entrada queda dada por terminada.
      cuerpo.style.setProperty("--pf-nl-p", 0);
      v.style.transition = "height 620ms cubic-bezier(.3, 1.45, .5, 1), width 520ms var(--pf-nl-c), border-radius 520ms var(--pf-nl-c)";
      v.offsetWidth;
      v.style.width = px(w0); v.style.height = px(H); v.style.borderRadius = px(r0);
      inn.style.setProperty("--pf-nl-max", px(tope()));
      clearTimeout(tVuelta);
      tVuelta = setTimeout(function () {
        if (tiro && tiro.activo) return;
        v.style.transition = "";
        if (!abierto) return;
        inn.style.setProperty("--pf-nl-d", "-10s");
        inn.classList.remove("pf-nl-tirando");
      }, 640);
    }
    [v, velo].forEach(function (el) { el.addEventListener("touchend", tiroSoltar); el.addEventListener("touchcancel", tiroSoltar); });

    /* ---------- Eventos ---------- */
    // En el celular, un link queda apretado (más oscuro y un poco hundido, base.css) y se va enseguida, con la persiana del
    // sitio si la página la tiene: el clic ya cancelado la saltearía.
    function irConRueda(a, e) {
      if (conHover.matches || !a.getAttribute("href") || a.target === "_blank") return;
      e.preventDefault();
      a.classList.add("pf-nl-apretado");
      setTimeout(function () { if (window.PF_TR && PF_TR.ir) PF_TR.ir(a.href); else location.href = a.href; }, 140);
    }
    // La marca de apretado aparece apenas se apoya el dedo; si el dedo se arrastra (scroll), se va.
    cuerpo.addEventListener("pointerdown", function (e) {
      if (e.pointerType === "mouse") return;
      var a = e.target.closest("a[href]");
      if (!a) return;
      a.classList.add("pf-toque");
      var suelta = function () { a.classList.remove("pf-toque"); ["pointerup", "pointercancel"].forEach(function (t) { a.removeEventListener(t, suelta); }); };
      ["pointerup", "pointercancel"].forEach(function (t) { a.addEventListener(t, suelta); });
    });
    // Al volver con el botón del navegador, la página congelada no queda con un link apretado.
    addEventListener("pageshow", function (e) {
      if (e.persisted) cuerpo.querySelectorAll(".pf-nl-apretado, .pf-toque").forEach(function (a) { a.classList.remove("pf-nl-apretado", "pf-toque"); });
    });

    abrir.addEventListener("click", function () { if (abierto) cerrarMenu(); else abrirMenu(); });
    capsula.addEventListener("click", function (e) {
      var b = e.target.closest("[data-eje]");
      if (!b) return;
      abrirMenu(b.dataset.eje);
      if (!enMega()) abrirEje(b.dataset.eje);
    });
    velo.addEventListener("click", cerrarMenu);

    /* Con el menú abierto la página no se mueve. No se toca el overflow de la página (ver base.css): se frenan la rueda,
       el dedo y las teclas de scroll. Adentro de la caja, la lista scrollea mientras tenga para dónde ir; en el borde,
       el gesto no pasa a la página. */
    function frenaScroll(e) {
      if (!abierto) return;
      var c = e.target.closest ? e.target.closest(".pf-nl-cuerpo") : null;
      if (c && c.scrollHeight > c.clientHeight + 1) {
        if (e.type !== "wheel") return;   // con el dedo, overscroll-behavior: contain ya lo frena en el borde
        var arriba = c.scrollTop <= 0, abajo = c.scrollTop + c.clientHeight >= c.scrollHeight - 1;
        if ((e.deltaY < 0 && arriba) || (e.deltaY > 0 && abajo)) e.preventDefault();
        return;
      }
      if (e.cancelable) e.preventDefault();
    }
    addEventListener("wheel", frenaScroll, { passive: false });
    addEventListener("touchmove", frenaScroll, { passive: false });
    var TECLAS = { " ": 1, PageUp: 1, PageDown: 1, Home: 1, End: 1, ArrowUp: 1, ArrowDown: 1 };
    addEventListener("keydown", function (e) {
      if (!abierto || !TECLAS[e.key] || e.target.closest("input, textarea, select, button, [contenteditable]")) return;   // la barra espaciadora en un botón lo aprieta
      var c = e.target.closest(".pf-nl-cuerpo");
      if (!c || c.scrollHeight <= c.clientHeight + 1) e.preventDefault();
    });

    // Versión B, escritorio con mouse: pasar por un eje de la cápsula abre el menú en ese eje, con una pausa corta para
    // que cruzar la barra no lo dispare. Salir de la caja no lo cierra (ver "Escritorio: qué cierra el menú").
    if (B) {
      var tAbre;
      var conMouse = function (e) { return e.pointerType === "mouse" && escritorio.matches && conHover.matches; };
      capsula.addEventListener("pointerover", function (e) {
        if (!conMouse(e) || abierto) return;
        var b = e.target.closest("[data-eje]");
        clearTimeout(tAbre);
        if (b) tAbre = setTimeout(function () { if (!abierto) abrirMenu(b.dataset.eje); }, 120);
      });
      capsula.addEventListener("pointerleave", function () { clearTimeout(tAbre); });
    }

    /* Escritorio: qué cierra el menú. Solo un clic afuera de la caja (la página, el velo o la barra fuera de la
       cápsula), un clic en un link que lleva a otra página, Escape o la lupa. Sacar el cursor, la rueda o cambiar de
       pastilla no lo cierran, y tampoco lo que despliega algo adentro (pastillas, botones). La cápsula queda afuera de
       la cuenta: sus ejes abren o cambian el eje. */
    /* Escritorio sin cursor (tablet en horizontal): las tarjetas con hijas las muestran al pasar el cursor, y con el
       dedo no hay paso del cursor. El primer toque en una de esas tarjetas la despliega (las hijas quedan a la vista y
       tocables) en vez de ir a su página; con la tarjeta ya desplegada, tocarla lleva a la página. Una desplegada a la
       vez. Vale si el último toque no fue con mouse, aunque el aparato diga que tiene cursor. */
    // En todo el documento: el toque en la cápsula que abre el menú ya cuenta para armar las tarjetas.
    addEventListener("pointerdown", function (e) { conDedo = e.pointerType !== "mouse"; nl.classList.toggle("pf-nl-dedo", conDedo); }, true);
    function tarjetaConDedo(e) {
      if (!conDedo && conHover.matches) return false;
      var tj = e.target.closest(".pf-nl-tj--h");
      if (!tj || e.target.closest(".pf-nl-tj__h a") || tj.classList.contains("pf-nl-tj--abierta")) return false;
      e.preventDefault(); e.stopPropagation();
      tj.parentNode.querySelectorAll(".pf-nl-tj--abierta").forEach(function (o) { o.classList.remove("pf-nl-tj--abierta"); });
      tj.classList.add("pf-nl-tj--abierta");
      return true;
    }
    document.addEventListener("click", function (e) {
      if (!abierto || !escritorio.matches) return;
      var t = e.target;
      if (nl.contains(t)) {
        if (tarjetaConDedo(e)) return;
        var a = t.closest("a[href]");
        if (a && a.getAttribute("role") !== "button") cerrarMenu();
        return;
      }
      if (capsula.contains(t) || (lupa && lupa.contains(t))) return;
      cerrarMenu();
    }, true);

    /* ---------- Buscador ----------
       Lo abre y lo cierra el buscador del sitio (../buscador/alcance.js) o la página. Acá solo convive con el menú:
       tocar la lupa con el menú abierto lo cierra (en el celular, la caja se mete en el campo) y abrir el menú cierra
       el buscador. */
    var buscando = function () { return !!busca && busca.classList.contains("pf-abierto"); };
    var haciaFin, aBuscaFin;
    // La caja termina donde va a quedar el campo abierto: se mide con el campo ya estirado, sin transición, y se vuelve.
    function haciaBusca() {
      var t = busca.style.transition;
      busca.style.transition = "none"; busca.style.translate = "none"; busca.classList.add("pf-abierto");
      var r = busca.getBoundingClientRect();
      busca.classList.remove("pf-abierto"); busca.style.translate = ""; busca.offsetWidth; busca.style.transition = t;
      nl.style.setProperty("--pf-nl-x", px(r.left + r.width / 2));
      nl.style.setProperty("--pf-nl-y", px(r.top));
      nl.style.setProperty("--pf-nl-pw", px(r.width));
      nl.style.setProperty("--pf-nl-ph", px(r.height));
      raiz.classList.add("pf-nl-hacia-busca");
      clearTimeout(haciaFin);
      haciaFin = setTimeout(function () { raiz.classList.remove("pf-nl-hacia-busca"); }, T + ESPERA + 40);
    }
    if (lupa) {
      // Antes que el buscador: si el menú está abierto, se cierra.
      lupa.addEventListener("click", function () {
        if (!abierto) return;
        if (!escritorio.matches && q) haciaBusca();
        // Escritorio: el menú se va rápido y apagándose (pieza menu, .pf-nl-a-busca), sin esperar a los textos, para
        // que mande la entrada del buscador y la caja no le pase por encima.
        if (escritorio.matches) {
          raiz.classList.add("pf-nl-a-busca");
          clearTimeout(aBuscaFin);
          aBuscaFin = setTimeout(function () { if (!abierto) raiz.classList.remove("pf-nl-a-busca"); }, T);
        }
        cerrarMenu();
      }, true);
      // Después del buscador (burbujea hasta la barra): el foco en el mismo toque, para que el iPhone saque el teclado.
      nav.addEventListener("click", function (e) { if (q && lupa.contains(e.target) && buscando()) q.focus({ preventScroll: true }); });
    }
    // Al apretar, Menú y la lupa crecen (pieza menu de base.css): la marca dura lo que el dedo está apoyado.
    [abrir, lupa, lupaCaja].forEach(function (el) {
      if (!el) return;
      var suelta = function () { el.classList.remove("pf-toque"); };
      el.addEventListener("pointerdown", function (e) { if (e.pointerType !== "mouse") el.classList.add("pf-toque"); });
      ["pointerup", "pointercancel", "pointerleave"].forEach(function (t) { el.addEventListener(t, suelta); });
    });
    var cerrarBusca = function () { if (buscando() && qCerrar) qCerrar.click(); };
    abrir.addEventListener("click", cerrarBusca, true);
    capsula.addEventListener("click", cerrarBusca, true);

    /* ---------- Celular: la lupa de la barra abre este mismo buscador ----------
       Así hay un solo buscador en el celular. La caja sale de la lupa ya buscando: sin los ejes, con el campo y el
       interruptor, y el foco en el campo en el mismo toque (así el iPhone saca el teclado). Va antes que el buscador
       de la barra (captura en la barra), que en el celular no se abre. */
    function abrirBuscando() {
      abrirMenu(null, lupa);
      var P = partes();
      if (!P) return;
      cargarIdx();
      P.q.focus({ preventScroll: true });
    }
    if (lupa) nav.addEventListener("click", function (e) {
      if (escritorio.matches || !lupa.contains(e.target)) return;
      e.preventDefault(); e.stopPropagation();
      if (!abierto) abrirBuscando();
    }, true);

    /* ---------- Celular: el buscador dentro de la caja ---------- */
    var buscandoMenu = false, tBusca, tPinta, tAlc, idx = null, cargandoIdx = null, tipoRes = "", LUGAR = null, amplio = true;
    var ORDEN = ["paginas", "productos", "notas", "documentos", "hojas", "inversores", "legajo", "proveedores", "prensa"];
    function plano(t) { return String(t).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase(); }
    function coincide(texto, q) { return window.PF_BUSCA ? PF_BUSCA.coincide(texto, q) : plano(q).split(/\s+/).filter(Boolean).every(function (t) { return texto.indexOf(t) !== -1; }); }
    function marcar(texto, q) { return window.PF_BUSCA ? PF_BUSCA.resaltar(texto, q) : esc(texto); }
    // El índice de todo el sitio (el mismo del buscador de la barra) y la regla de búsqueda, si la página no la trae.
    function cargarIdx() {
      if (idx || cargandoIdx) return cargandoIdx;
      if (!window.PF_BUSCA && !document.querySelector('script[src*="buscador/regla.js"]')) {
        var sc = document.createElement("script"); sc.src = R + "buscador/regla.js"; document.head.append(sc);
      }
      cargandoIdx = fetch(R + "buscador/indice.json").then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }).then(function (d) {
        d.grupos.forEach(function (g) {
          g.items = g.items.map(function (it) { var tt = plano(it[0]); return { t: it[0], u: new URL(it[1], R).href, r: it[2] || "", nt: tt, nh: tt + " " + plano(it[2] || "") }; });
        });
        d.grupos.sort(function (a, b) { return ORDEN.indexOf(a.id) - ORDEN.indexOf(b.id); });
        idx = d;
        if (LUGAR && !d.grupos.some(function (g) { return g.id === LUGAR.id; })) {
          LUGAR = null; amplio = true;
          var P0 = partes(), sw0 = P0 && P0.p1.querySelector(".pf-nl-alc");
          if (sw0) sw0.remove();
          if (P0) P0.q.placeholder = textoCampo();
        }
        if (buscandoMenu) pintarRes();
      }).catch(function () { cargandoIdx = null; });
      return cargandoIdx;
    }
    function partes() {
      var p1 = cuerpo.querySelector(".pf-nl-p1:not(.pf-nl-fuera)");
      return p1 && p1.querySelector(".pf-nl-res") ? { p1: p1, menu: p1.querySelector(".pf-nl-menu"), res: p1.querySelector(".pf-nl-res"), q: p1.querySelector(".pf-nl-bq__q") } : null;
    }
    function elegirAlcanceQuieto(P) {
      amplio = false;
      P.p1.querySelectorAll("[data-alc]").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.alc === "lugar")); });
      P.q.placeholder = textoCampo(); P.q.setAttribute("aria-label", textoCampo());
    }
    function elegirAlcance(sitio) {
      var P = partes();
      if (!P || !LUGAR || amplio === sitio) return;
      amplio = sitio;
      P.p1.querySelectorAll("[data-alc]").forEach(function (b) { b.setAttribute("aria-pressed", String((b.dataset.alc === "sitio") === amplio)); });
      P.q.placeholder = textoCampo(); P.q.setAttribute("aria-label", textoCampo());
      tipoRes = ""; pintarRes();
    }
    function entrarBusqueda() {
      var P = partes();
      if (buscandoMenu || !P) return;
      buscandoMenu = true;
      nl.classList.add("pf-nl-buscando");
      cargarIdx();
      // Celular: una vez que se escribió en el cajón, la búsqueda es la misma que desde la lupa. Si se borra todo,
      // queda solo el campo y la cruz sobre la página (el papel se recoge hasta el campo y el velo se va), y la cruz
      // o Escape cierran todo, de vuelta a Menú (cerrarMenu).
      if (!escritorio.matches && !origen && lupa) { origen = lupa; crecio = true; raiz.classList.add("pf-nl-desde-lupa", "pf-nl-menu-sube"); }
      // Los ejes y los accesos bajan a su recorte, de la última línea a la primera, como al cerrar.
      var n = P.menu.querySelectorAll(".pf-nl-l").length;
      P.menu.style.setProperty("--n", n + 1);
      P.menu.classList.add("pf-nl-sale");
      var baja = parseFloat(getComputedStyle(nl).getPropertyValue("--pf-nl-baja")) || 400;
      clearTimeout(tBusca);
      tBusca = setTimeout(function () {
        if (!buscandoMenu) return;
        P.menu.hidden = true; P.res.hidden = false; tipoRes = "";
        pintarRes();
      }, matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : baja + 60);
    }
    function salirBusqueda() {
      var P = partes();
      if (!buscandoMenu || !P) return;
      buscandoMenu = false; estirada = false;
      clearTimeout(tBusca); clearTimeout(tPinta);
      nl.classList.remove("pf-nl-buscando");
      P.q.value = ""; P.q.blur();
      if (LUGAR) elegirAlcanceQuieto(P);
      var vuelve = function () {
        if (buscandoMenu) return;
        P.res.hidden = true; P.res.innerHTML = ""; P.res.classList.remove("pf-nl-sale");
        // Los ejes vuelven a subir, uno cada 34 ms, como al abrir.
        P.menu.hidden = false; P.menu.style.setProperty("--pf-nl-d", "0ms"); P.menu.classList.remove("pf-nl-sale");
        ajustar();
      };
      if (P.res.hidden) return vuelve();
      P.res.style.setProperty("--n", P.res.querySelectorAll(".pf-nl-l").length);
      P.res.classList.remove("pf-nl-quieta"); P.res.classList.add("pf-nl-sale");
      tBusca = setTimeout(vuelve, 260);
    }
    // quieto: solo arma el contenido, sin acomodar la caja (al abrir, la mide abrirMenu).
    function pintarRes(quieto) {
      var P = partes();
      if (!P || !buscandoMenu || P.res.hidden) return;
      var q = P.q.value.trim(), h = "", tipo;
      i = 0;
      if (!q) {
        tipo = "nada";
        // Sin aviso: el campo (y el interruptor, si lo hay) ya dicen dónde se busca.
        h = "";
      } else if (!idx) {
        tipo = "cargando";
        h = linea('<span class="pf-nl-aviso">Buscando…</span>');
        cargarIdx();
      } else {
        var b = plano(q), total = 0, enSitio = 0;
        var grupos = amplio ? idx.grupos : idx.grupos.filter(function (g) { return g.id === LUGAR.id; });
        // En el lugar, cuántos hay en todo el sitio: si en el lugar no hay nada, el aviso ofrece ampliar.
        if (!amplio) idx.grupos.forEach(function (g) { g.items.forEach(function (it) { if (coincide(it.nh, q)) enSitio++; }); });
        grupos.forEach(function (g) {
          var hall = [];
          g.items.forEach(function (it, k) {
            if (!coincide(it.nh, q)) return;
            var p = it.nt.indexOf(b) === 0 ? 0 : it.nt.indexOf(b) !== -1 ? 1 : coincide(it.nt, q) ? 2 : 3;
            hall.push({ it: it, p: p, k: k });
          });
          if (!hall.length) return;
          hall.sort(function (x, y) { return x.p - y.p || x.k - y.k; });
          total += hall.length;
          var cuantos = !amplio ? 6 : g.lista ? 3 : 5;
          h += '<section class="pf-nl-rg">' + linea('<span class="pf-nl-rg__t">' + esc(g.nombre) + '<span class="pf-nl-rg__n">' + hall.length + "</span></span>") + "<ul>" +
            hall.slice(0, cuantos).map(function (x) {
              var ext = x.it.u.indexOf(R) !== 0;
              return '<li><a class="pf-nl-ri" href="' + esc(x.it.u) + '"' + (ext ? ' target="_blank" rel="noopener"' : "") + ">" +
                linea('<span class="pf-nl-ri__t">' + marcar(x.it.t, q) + (ext ? EXT : "") + "</span>") +
                (x.it.r ? linea('<span class="pf-nl-ri__r">' + esc(x.it.r) + "</span>") : "") + "</a></li>";
            }).join("") + "</ul>" +
            (g.lista && hall.length > cuantos ? '<a class="pf-nl-rver" href="' + esc(new URL(g.lista + encodeURIComponent(q), R).href) + '">' + linea("Ver " + g.art + " " + hall.length + " " + esc(g.varios) + FL) + "</a>" : "") +
            "</section>";
        });
        tipo = total ? "hay" : "vacio";
        if (!total) h = linea('<span class="pf-nl-aviso">No encontramos nada con «' + esc(q) + "»" + (amplio ? "" : " en " + esc(LUGAR.en)) + (enSitio ? "." : ". Probá con otra palabra.") + "</span>") +
          (!amplio && enSitio ? linea('<button class="pf-nl-ampliar" type="button" data-alc="sitio">Buscar en todo el sitio (' + enSitio + ")" + FL + "</button>") : "");
      }
      // Cuando cambia lo que se muestra (aviso, resultados, sin resultados), las líneas suben en cascada; mientras se
      // escribe y solo cambian los resultados, se reemplazan quietas.
      P.res.classList.toggle("pf-nl-quieta", tipo === tipoRes);
      P.res.style.setProperty("--pf-nl-d", "0ms");
      tipoRes = tipo;
      // Desde la lupa, el contenedor aparece recién cuando hay algo escrito, como en escritorio.
      var eraSolo = raiz.classList.contains("pf-nl-solo");
      raiz.classList.toggle("pf-nl-solo", !!origen && tipo === "nada");
      if (origen && tipo !== "nada") crecio = true;
      // El interruptor se pliega o se despliega con su transición: al terminar, la caja se vuelve a medir. Si no, queda
      // con el alto de antes (y, sin nada escrito, tapando la página debajo del campo).
      if (origen && eraSolo !== raiz.classList.contains("pf-nl-solo")) { clearTimeout(tAlc); tAlc = setTimeout(function () { if (abierto) ajustar(); }, 500); }
      P.res.innerHTML = h;
      cuerpo.scrollTop = 0;
      if (quieto !== true) ajustar();
    }
    // En el cajón, entrar al campo no cambia nada: el menú sigue a la vista hasta que se escribe. Recién ahí se van
    // los ejes y aparece la búsqueda; si después se borra todo, no vuelve el menú: queda el campo solo, como desde la
    // lupa (entrarBusqueda).
    cuerpo.addEventListener("pointerdown", function (e) {
      // Tocar el interruptor no le saca el foco al campo: el teclado queda.
      if (e.target.closest("[data-alc]")) e.preventDefault();
    });
    cuerpo.addEventListener("input", function (e) {
      if (!e.target.classList.contains("pf-nl-bq__q")) return;
      if (!buscandoMenu) { if (!e.target.value.trim()) return; entrarBusqueda(); }
      clearTimeout(tPinta); tPinta = setTimeout(pintarRes, 60);
    });
    cuerpo.addEventListener("keydown", function (e) {
      if (!e.target.classList.contains("pf-nl-bq__q") || e.key !== "Enter") return;
      e.preventDefault();
      var a = cuerpo.querySelector(".pf-nl-res a[href]");
      if (a) { if (a.target === "_blank") window.open(a.href, "_blank", "noopener"); else { a.classList.add("pf-nl-apretado"); if (window.PF_TR && PF_TR.ir) PF_TR.ir(a.href); else location.href = a.href; } }
    });
    // Con el teclado, la caja se acomoda al alto que queda a la vista.
    if (window.visualViewport) visualViewport.addEventListener("resize", function () { if (abierto && !escritorio.matches) ajustar(); });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && abierto && buscandoMenu) return origen ? cerrarMenu() : salirBusqueda();
      if (e.key !== "Escape" || buscando() || !abierto) return;
      if (eje && !escritorio.matches) volver(); else cerrarMenu();
    });

    cuerpo.addEventListener("click", function (e) {
      // Abierta desde la lupa, la cruz cierra todo: se vino a buscar, no al menú.
      if (e.target.closest(".pf-nl-bq__x")) return origen ? cerrarMenu() : salirBusqueda();
      var alc = e.target.closest("[data-alc]");
      if (alc) return elegirAlcance(alc.dataset.alc === "sitio");
      if (e.target.closest("[data-volver]")) return volver();
      var mas = e.target.closest(".pf-nl-conh [aria-expanded]");
      if (mas) return desplegar(mas);
      var pild = e.target.closest(".pf-nl-pild[data-eje]");
      if (pild) return abrirEje(pild.dataset.eje);
      var ej = e.target.closest(".pf-nl-eje");
      // Escritorio: el clic va a la portada. Celular: abre el nivel del eje.
      if (ej && !ej.classList.contains("pf-nl-hoja")) {
        if (escritorio.matches && conHover.matches && ej.getAttribute("href")) return;
        e.preventDefault();
        return abrirEje(ej.dataset.eje);
      }
      var a = e.target.closest("a");
      if (a) irConRueda(a, e);
    });

    // Escritorio: pasar por un eje ya lo abre, con una pausa corta para que cruzar la lista no lo dispare.
    // Recién abierta, la lista aparece debajo del cursor: hasta que el cursor se mueva, no cuenta.
    var espera, quietoDesde = 0, ultimo = null;
    cuerpo.addEventListener("pointermove", function (e) {
      if (e.pointerType !== "mouse" || !escritorio.matches || performance.now() - quietoDesde < 500) return;
      var b = e.target.closest(".pf-nl-p1 .pf-nl-eje:not(.pf-nl-hoja), .pf-nl-pild[data-eje]");
      if (b === ultimo) return;
      clearTimeout(espera);
      ultimo = b;
      if (b) espera = setTimeout(function () { abrirEje(b.dataset.eje); }, eje ? 90 : 160);
    });
    cuerpo.addEventListener("pointerleave", function () { clearTimeout(espera); });

    // Pasar de escritorio a celular (o al revés) con el menú abierto lo cierra: son dos cajas distintas.
    escritorio.addEventListener("change", function () { if (abierto) cerrarMenu(); });

    // Escritorio: las fotos de las tarjetas se piden de antemano, para que la caja no se abra con huecos.
    if (escritorio.matches) (window.requestIdleCallback || setTimeout)(function () {
      M.secciones.forEach(function (s) { (s.items || []).forEach(function (it) { new Image().src = R + it.f; }); });
    });

    medirCapsula();
    (document.fonts ? document.fonts.ready : Promise.resolve()).then(medirCapsula);
    requestAnimationFrame(function () { nl.classList.remove("pf-nl-quieto"); });

    // En el celular la ventana cambia de alto sola (el teclado, la barra de Safari que se esconde), a veces en plena
    // apertura. Con la caja abierta eso no la toca (el teclado lo atiende visualViewport, más arriba): congelarla o
    // volver a medirla corta su transición y la deja corrida mientras su lugar sigue viajando. Solo un cambio de ancho
    // (girar el teléfono, achicar la ventana) la vuelve a medir.
    var tr, anchoVentana = innerWidth;
    addEventListener("resize", function () {
      clearTimeout(tr);
      tr = setTimeout(function () {
        var otroAncho = innerWidth !== anchoVentana;
        anchoVentana = innerWidth;
        if (abierto && !otroAncho) return;
        medirCapsula();
        if (abierto && !escritorio.matches) alCampo();
        if (!abierto) return;
        nl.classList.add("pf-nl-quieto"); ajustar(); requestAnimationFrame(function () { nl.classList.remove("pf-nl-quieto"); });
      }, 120);
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", iniciar);
  else iniciar();
})();
