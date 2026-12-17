/* Chip de ejes: una pastilla fija abajo, al centro, para pasar de un eje al otro. Reusa el chip "Menú" de la barra
   (pastilla de vidrio, 999 de radio, texto chico) pero sobre vidrio claro, así el color del eje se lee arriba de la
   foto y del marfil. Adentro: flecha al eje anterior, el ícono y el nombre del eje donde se está (los dos en su
   color) y flecha al siguiente, también en el color del eje. Las flechas dan la vuelta (de Proveedores a Empresa).

   Lo cargan las páginas internas de eje (src/paginas/pagina-eje-capas/Plantilla.astro) y las portadas de eje
   (profertil/portada-eje/index.html). El eje sale de data-eje en el <script> o, si no está, en <html>. Un eje que no
   está en la lista (Contacto, por ejemplo) no lleva chip. El orden y los nombres son los del menú del sitio
   (menu-sitio.js); cada eje lleva a su portada. Con ?colores (el dock de prueba de la portada) no se arma, porque
   ocupan el mismo lugar. Cuando llega el pie, el chip baja y se va, para no tapar sus links. */
(function () {
  var yo = document.currentScript;
  if (!yo || /[?&]colores\b/.test(location.search)) return;
  var raiz = new URL("../", yo.src).pathname;   // /…/profertil/
  var actual = yo.dataset.eje || document.documentElement.dataset.eje;

  // Íconos del kit de marca (src/lib/iconos-eje), en trazo; la hoja de Sostenibilidad, dibujada con el mismo trazo.
  var T = ' stroke="currentColor" stroke-width="2.0625" stroke-linecap="round" stroke-linejoin="round"';
  var EJES = [
    { id: "empresa", nombre: "Empresa", color: "#003DA5", r: "portada-eje/empresa/",
      i: '<svg viewBox="0 0 32 32" fill="none"><path d="M21.1208 13.1999L23.9588 14.0513C25.7711 14.5951 26.678 14.867 27.1994 15.5693C27.7208 16.2689 27.7208 17.2166 27.7208 19.1082V29.0399" stroke="currentColor" stroke-width="1.98" stroke-linejoin="round"/><path d="M2.64014 29.0397H29.0401" stroke="currentColor" stroke-width="1.98" stroke-linecap="round"/><path d="M3.96002 29.0398V8.86621C3.96002 5.55301 3.96002 3.89509 5.00414 3.07273C6.04826 2.25037 7.58606 2.69785 10.663 3.59017L17.263 5.50549C19.1189 6.04405 20.0469 6.31333 20.5828 7.04857C21.12 7.78249 21.12 8.78173 21.12 10.7829V29.0398" stroke="currentColor" stroke-width="1.98" stroke-linecap="round" stroke-linejoin="round"/><path d="M15.8397 29.0397V25.0797C15.8397 23.835 15.8397 23.2132 15.4529 22.8265C15.0662 22.4397 14.4444 22.4397 13.1997 22.4397H11.8797C10.6349 22.4397 10.0132 22.4397 9.62645 22.8265C9.23969 23.2132 9.23969 23.835 9.23969 25.0797V29.0397" stroke="currentColor" stroke-width="1.98" stroke-linejoin="round"/><path d="M10.5596 11.8795H14.5196M10.5596 17.1595H14.5196" stroke="currentColor" stroke-width="1.98" stroke-linecap="round" stroke-linejoin="round"/></svg>' },
    { id: "comercial", nombre: "Comercial", color: "#2D8035", r: "portada-eje/comercial/",
      i: '<svg viewBox="0 0 33 33" fill="none"><path d="M2.75201 11.6874L2.75064 19.2457C2.74926 23.7832 2.74789 26.0534 4.15726 27.4641C5.56663 28.8749 7.83538 28.8749 12.3756 28.8749H20.6256C25.1631 28.8749 27.4305 28.8749 28.8399 27.4655C30.2493 26.0561 30.2506 23.7874 30.2506 19.2512L30.252 11.6874M11.6868 8.93736C11.6868 7.00686 11.6868 6.04024 12.1501 5.34724C12.3504 5.04697 12.6079 4.78907 12.9078 4.58824C13.6021 4.12486 14.5674 4.12486 16.5006 4.12486C18.4311 4.12486 19.3964 4.12486 20.0894 4.58824C20.3903 4.78879 20.6487 5.04671 20.8498 5.34724C21.3131 6.04024 21.3131 7.00686 21.3131 8.93736" stroke="currentColor" stroke-width="2.06409" stroke-linecap="round" stroke-linejoin="round"/><path d="M13.7481 17.1876V18.5626C13.7481 19.202 13.7481 19.521 13.8169 19.7836C13.9108 20.1332 14.095 20.4519 14.3511 20.7078C14.6072 20.9636 14.9261 21.1475 15.2757 21.2411C15.5384 21.3126 15.8587 21.3126 16.4981 21.3126C17.1375 21.3126 17.4565 21.3126 17.7191 21.2425C18.0685 21.1487 18.3872 20.9647 18.643 20.7088C18.8988 20.453 19.0829 20.1344 19.1766 19.785C19.2481 19.5223 19.2481 19.202 19.2481 18.5626V17.1876M27.4967 8.93759H5.49674C4.7674 8.93759 4.06792 9.22732 3.5522 9.74305C3.03647 10.2588 2.74674 10.9582 2.74674 11.6876C2.74674 12.41 2.88905 13.1253 3.16554 13.7927C3.44202 14.46 3.84727 15.0664 4.35814 15.5772C4.86901 16.0879 5.47549 16.493 6.14294 16.7693C6.81039 17.0456 7.52573 17.1878 8.24812 17.1876H24.7467C26.2054 17.1876 27.6044 16.6081 28.6358 15.5767C29.6673 14.5452 30.2467 13.1463 30.2467 11.6876C30.2467 10.9582 29.957 10.2588 29.4413 9.74305C28.9256 9.22732 28.2261 8.93759 27.4967 8.93759Z" stroke="currentColor" stroke-width="2.06409" stroke-linecap="round" stroke-linejoin="round"/></svg>' },
    { id: "sostenibilidad", nombre: "Sostenibilidad", color: "#2D8035", r: "portada-eje/",
      i: '<svg viewBox="0 0 33 33" fill="none"><path d="M7.56 25.44C6.4 15.6 12.2 6.9 27.5 5.5c.9 14.2-5.9 21.6-16.4 20.9"' + T + '/><path d="M4.81 28.19c4.6-6.4 9.4-10.9 15.13-14.44"' + T + '/></svg>' },
    { id: "empleo", nombre: "Empleo y Formación", color: "#E57F19", r: "portada-eje/empleo-y-formacion/",
      i: '<svg viewBox="0 0 33 33" fill="none"><path d="M21.6726 5.41791C22.6041 5.41764 23.5074 5.7374 24.2312 6.32363C24.9551 6.90986 25.4555 7.72698 25.6488 8.63816C25.8421 9.54934 25.7164 10.4993 25.2929 11.3289C24.8694 12.1585 24.1738 12.8174 23.3224 13.1953M23.9942 17.6082C24.7566 17.6082 25.5115 17.7584 26.2158 18.0501C26.9201 18.3419 27.5601 18.7695 28.0992 19.3085C28.6383 19.8476 29.0659 20.4876 29.3576 21.1919C29.6494 21.8962 29.7995 22.6511 29.7995 23.4135C29.7995 24.6962 28.7606 25.7351 27.4779 25.7351M10.8368 5.41791C9.90537 5.41764 9.0021 5.7374 8.27826 6.32363C7.55442 6.90986 7.05396 7.72698 6.86068 8.63816C6.66739 9.54934 6.79303 10.4993 7.21654 11.3289C7.64005 12.1585 8.33572 12.8174 9.18707 13.1953M5.03154 25.7351C4.41582 25.7351 3.82531 25.4905 3.38993 25.0551C2.95455 24.6197 2.70996 24.0292 2.70996 23.4135C2.70996 22.6511 2.86012 21.8962 3.15186 21.1919C3.44361 20.4876 3.87122 19.8476 4.41029 19.3085C4.94936 18.7695 5.58933 18.3419 6.29366 18.0501C6.99799 17.7584 7.75289 17.6082 8.51525 17.6082M20.3182 10.8358C20.3182 11.9135 19.8901 12.9471 19.128 13.7091C18.366 14.4711 17.3324 14.8993 16.2547 14.8993C15.177 14.8993 14.1435 14.4711 13.3815 13.7091C12.6194 12.9471 12.1913 11.9135 12.1913 10.8358C12.1913 9.75813 12.6194 8.72458 13.3815 7.96254C14.1435 7.2005 15.177 6.77239 16.2547 6.77239C17.3324 6.77239 18.366 7.2005 19.128 7.96254C19.8901 8.72458 20.3182 9.75813 20.3182 10.8358ZM18.5763 18.9627H13.9332C13.1708 18.9627 12.4159 19.1128 11.7116 19.4046C11.0072 19.6963 10.3673 20.1239 9.8282 20.663C9.28913 21.2021 8.86152 21.8421 8.56977 22.5464C8.27803 23.2507 8.12787 24.0056 8.12787 24.768C8.12787 26.0507 9.16676 27.0896 10.4494 27.0896H22.06C23.3427 27.0896 24.3816 26.0507 24.3816 24.768C24.3816 24.0056 24.2314 23.2507 23.9397 22.5464C23.648 21.8421 23.2203 21.2021 22.6813 20.663C22.1422 20.1239 21.5022 19.6963 20.7979 19.4046C20.0936 19.1128 19.3387 18.9627 18.5763 18.9627Z" stroke="currentColor" stroke-width="2.03172" stroke-linecap="round" stroke-linejoin="round"/></svg>' },
    { id: "finanzas", nombre: "Finanzas", color: "#003DA5", r: "portada-eje/finanzas/",
      i: '<svg viewBox="0 0 31 31" fill="none"><path d="M4.44197 15.8651V24.7497C4.44197 25.3412 4.44197 25.6369 4.53844 25.8705C4.66753 26.1809 4.91448 26.4273 5.22509 26.5559C5.45863 26.6536 5.75436 26.6536 6.34582 26.6536C6.93728 26.6536 7.23301 26.6536 7.46655 26.5571C7.77693 26.428 8.02342 26.1811 8.15194 25.8705C8.24967 25.6369 8.24967 25.3412 8.24967 24.7497V15.8651C8.24967 15.2737 8.24967 14.9779 8.15321 14.7444C8.02411 14.434 7.77717 14.1875 7.46655 14.059C7.23301 13.9613 6.93728 13.9613 6.34582 13.9613C5.75436 13.9613 5.45863 13.9613 5.22509 14.0577C4.91471 14.1868 4.66822 14.4338 4.53971 14.7444C4.44197 14.9779 4.44197 15.2737 4.44197 15.8651ZM13.3266 18.4036V24.7497C13.3266 25.3399 13.3266 25.6357 13.4231 25.8692C13.5519 26.1801 13.7988 26.427 14.1097 26.5559C14.3432 26.6536 14.639 26.6536 15.2304 26.6536C15.8219 26.6536 16.1176 26.6536 16.3512 26.5559C16.6613 26.4271 16.9078 26.1806 17.0366 25.8705C17.1343 25.6357 17.1343 25.3399 17.1343 24.7497V18.4036C17.1343 17.8121 17.1343 17.5164 17.0378 17.2829C16.9087 16.9725 16.6618 16.726 16.3512 16.5975C16.1176 16.4997 15.8219 16.4997 15.2304 16.4997C14.639 16.4997 14.3432 16.4997 14.1097 16.5962C13.7993 16.7253 13.5528 16.9722 13.4243 17.2829C13.3266 17.5164 13.3266 17.8121 13.3266 18.4036ZM22.2112 13.3267V24.7497C22.2112 25.3412 22.2112 25.6369 22.3077 25.8705C22.4368 26.1809 22.6837 26.4273 22.9943 26.5559C23.2279 26.6536 23.5236 26.6536 24.1151 26.6536C24.7065 26.6536 25.0022 26.6536 25.2358 26.5571C25.5462 26.428 25.7927 26.1811 25.9212 25.8705C26.0189 25.6369 26.0189 25.3412 26.0189 24.7497V13.3267C26.0189 12.7352 26.0189 12.4395 25.9224 12.2059C25.7933 11.8956 25.5464 11.6491 25.2358 11.5206C25.0022 11.4228 24.7065 11.4228 24.1151 11.4228C23.5236 11.4228 23.2279 11.4228 22.9943 11.5193C22.6839 11.6484 22.4375 11.8953 22.3089 12.2059C22.2112 12.4395 22.2112 12.7352 22.2112 13.3267Z" stroke="currentColor" stroke-width="1.90385" stroke-linecap="square" stroke-linejoin="round"/><path d="M8.17732 8.77242L13.4002 10.265M16.8842 9.84238L22.4625 6.65661M8.24967 8.2495C8.24967 8.75443 8.04908 9.23868 7.69204 9.59572C7.335 9.95276 6.85075 10.1533 6.34582 10.1533C5.84089 10.1533 5.35664 9.95276 4.9996 9.59572C4.64256 9.23868 4.44197 8.75443 4.44197 8.2495C4.44197 7.74457 4.64256 7.26032 4.9996 6.90328C5.35664 6.54623 5.84089 6.34565 6.34582 6.34565C6.85075 6.34565 7.335 6.54623 7.69204 6.90328C8.04908 7.26032 8.24967 7.74457 8.24967 8.2495ZM26.0189 5.71104C26.0189 6.21597 25.8183 6.70022 25.4613 7.05726C25.1042 7.4143 24.62 7.61488 24.1151 7.61488C23.6101 7.61488 23.1259 7.4143 22.7688 7.05726C22.4118 6.70022 22.2112 6.21597 22.2112 5.71104C22.2112 5.2061 22.4118 4.72185 22.7688 4.36481C23.1259 4.00777 23.6101 3.80719 24.1151 3.80719C24.62 3.80719 25.1042 4.00777 25.4613 4.36481C25.8183 4.72185 26.0189 5.2061 26.0189 5.71104ZM17.1343 10.788C17.1343 11.2929 16.9337 11.7771 16.5767 12.1342C16.2196 12.4912 15.7354 12.6918 15.2304 12.6918C14.7255 12.6918 14.2413 12.4912 13.8842 12.1342C13.5272 11.7771 13.3266 11.2929 13.3266 10.788C13.3266 10.283 13.5272 9.79878 13.8842 9.44174C14.2413 9.0847 14.7255 8.88411 15.2304 8.88411C15.7354 8.88411 16.2196 9.0847 16.5767 9.44174C16.9337 9.79878 17.1343 10.283 17.1343 10.788Z" stroke="currentColor" stroke-width="1.90385"/></svg>' },
    { id: "proveedores", nombre: "Proveedores", color: "#E57F19", r: "portada-eje/proveedores/",
      i: '<svg viewBox="0 0 33 33" fill="none"><path d="M29.5625 10.3125L27.841 7.44288C26.6667 5.48625 26.081 4.50862 25.1336 3.97237C24.189 3.4375 23.0477 3.4375 20.7666 3.4375H12.3104C10.0788 3.4375 8.96225 3.4375 8.03 3.95312C7.09775 4.47012 6.50512 5.41613 5.32125 7.30813L3.4375 10.3125V18.5625C3.4375 23.7476 3.4375 26.3409 5.049 27.951C6.6605 29.5611 9.25238 29.5625 14.4375 29.5625H18.5625C23.7476 29.5625 26.3409 29.5625 27.951 27.951C29.5611 26.3395 29.5625 23.7476 29.5625 18.5625V10.3125ZM3.4375 10.3125H29.5625M16.5 10.3125V3.4375M8.25 24.75H15.125M8.25 20.625H12.375" stroke="currentColor" stroke-width="2.0625" stroke-linecap="round" stroke-linejoin="round"/></svg>' }
  ];
  var n = -1;
  EJES.forEach(function (e, k) { if (e.id === actual) n = k; });
  if (n < 0) return;
  var eje = EJES[n], ant = EJES[(n + EJES.length - 1) % EJES.length], sig = EJES[(n + 1) % EJES.length];
  // En la portada del eje el nombre es texto; en una página de adentro, lleva a la portada.
  var enPortada = location.pathname.replace(/index\.html$/, "") === raiz + eje.r;

  var css = document.createElement("style");
  css.textContent =
    ".pf-ejes { --eje: #003DA5; position: fixed; z-index: 55; left: 50%; bottom: max(16px, calc(env(safe-area-inset-bottom, 0px) + 8px));" +
    "  display: flex; align-items: center; gap: 2px; padding: 4px; border-radius: 999px; color: var(--eje);" +
    "  background: var(--glass, rgba(255, 254, 239, .78)); border: 1px solid rgb(10 30 74 / .1);" +
    "  backdrop-filter: blur(16px) saturate(1.4); -webkit-backdrop-filter: blur(16px) saturate(1.4);" +
    "  box-shadow: var(--sombra-flotante, 0 24px 60px -24px rgba(10, 30, 74, .5));" +
    "  font: 500 var(--texto-chico, 15px)/1.2 var(--f-body, system-ui, sans-serif); -webkit-font-smoothing: antialiased;" +
    "  transform: translate(-50%, 0); transition: transform 420ms cubic-bezier(.2, .8, .2, 1), opacity 260ms ease; }" +
    ".pf-ejes--fuera { transform: translate(-50%, calc(100% + 32px)); opacity: 0; pointer-events: none; }" +
    ".pf-ejes a, .pf-ejes span { color: inherit; text-decoration: none; -webkit-tap-highlight-color: transparent; }" +
    ".pf-ejes__flecha { display: grid; place-items: center; width: 40px; height: 40px; flex: none; border-radius: 999px; transition: background 200ms ease, scale 200ms ease; }" +
    ".pf-ejes__flecha svg { width: 18px; height: 18px; fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }" +
    ".pf-ejes__eje { display: inline-flex; align-items: center; gap: 8px; height: 40px; padding: 0 12px 0 10px; border-radius: 999px; white-space: nowrap; transition: background 200ms ease; }" +
    ".pf-ejes__eje svg { width: 20px; height: 20px; flex: none; }" +
    ".pf-ejes__flecha:active, a.pf-ejes__eje:active { background: color-mix(in srgb, var(--eje) 12%, transparent); scale: .94; }" +
    "@media (hover: hover) and (pointer: fine) { .pf-ejes__flecha:hover, a.pf-ejes__eje:hover { background: color-mix(in srgb, var(--eje) 10%, transparent); } }" +
    ".pf-ejes :focus-visible { outline: 2px solid var(--eje); outline-offset: 1px; }" +
    "@media (prefers-reduced-motion: reduce) { .pf-ejes { transition: opacity 200ms ease; } .pf-ejes--fuera { transform: translate(-50%, 0); } }";
  document.head.appendChild(css);

  var flecha = function (d) { return '<svg viewBox="0 0 18 18" aria-hidden="true"><path d="' + d + '"/></svg>'; };
  var nav = document.createElement("nav");
  nav.className = "pf-ejes";
  nav.setAttribute("aria-label", "Ejes del sitio");
  nav.style.setProperty("--eje", eje.color);
  var centro = eje.i.replace("<svg", '<svg aria-hidden="true"') + "<b style=\"font-weight: inherit\">" + eje.nombre + "</b>";
  nav.innerHTML =
    '<a class="pf-ejes__flecha" href="' + raiz + ant.r + '" aria-label="Eje anterior: ' + ant.nombre + '">' + flecha("M11 4 6 9l5 5") + "</a>" +
    (enPortada ? '<span class="pf-ejes__eje" aria-current="page">' + centro + "</span>"
      : '<a class="pf-ejes__eje" href="' + raiz + eje.r + '" aria-label="Portada de ' + eje.nombre + '">' + centro + "</a>") +
    '<a class="pf-ejes__flecha" href="' + raiz + sig.r + '" aria-label="Eje siguiente: ' + sig.nombre + '">' + flecha("M7 4l5 5-5 5") + "</a>";

  function montar() {
    document.body.appendChild(nav);
    // Cuando el pie entra en pantalla, el chip se va; al volver a subir, reaparece.
    var pie = document.querySelector(".pf-pie");
    if (pie && "IntersectionObserver" in window) new IntersectionObserver(function (es) {
      nav.classList.toggle("pf-ejes--fuera", es[0].isIntersecting);
    }, { rootMargin: "0px 0px -40px 0px" }).observe(pie);
  }
  // El pie de las portadas se arma con un script después de este: se busca cuando la página terminó de leerse.
  if (document.readyState === "loading") addEventListener("DOMContentLoaded", montar); else montar();
})();
