/* Menú del sitio: las secciones, lo que hay adentro de cada una y a qué página va cada link. Sigue el mapa de
   arquitectura v1 (seis ejes y Novedades; la barra de utilidad, aparte).
   Es la única fuente: la leen la barra de las páginas (src/componentes/Barra.astro), la de la portada de eje y la
   navegación en dock (profertil/navegacion/). Cambiando acá, cambia en todas.

   r   la ruta, desde /profertil/. La sección que todavía no tiene portada lleva a su página principal.
   e   dirección externa: abre en otra pestaña.
   Sin r ni e, la página no tiene prototipo todavía: queda como texto.
   breve es la bajada de una línea del menú en el celular; f, la foto, también desde /profertil/. */
(function () {
  var F = "sala-de-prensa/fotos/", N = "novedades/fotos/mini/";
  var PL = F + "planta-ingeniero-white/", CA = F + "profertil-en-el-campo/", BA = F + "oficinas-de-buenos-aires/",
    TN = F + "terminales-norte/", UR = F + "urea/", VI = F + "vida-para-tierra/";
  function nota(t, fe, ar) { return { t: t, fe: fe, f: N + ar + ".webp", r: "novedades/" + ar + "/" }; }

  window.MENU_SITIO = {
    secciones: [
      { id: "empresa", nombre: "Empresa", bajada: "Quiénes somos, cómo y dónde producimos, y las reglas con las que trabajamos.", breve: "Quiénes somos y cómo producimos.", foto: BA + "01.webp",
        items: [
          { n: "Quiénes somos", d: "Nuestra historia, el propósito y el equipo directivo.", f: BA + "02.webp", r: "empresa/quienes-somos/" },
          { n: "Producción", d: "El proceso, la planta de Ingeniero White y su capacidad.", f: PL + "14.webp", r: "empresa/produccion/" },
          { n: "Ubicación y logística", d: "Plantas, puertos y cómo llega el producto.", f: TN + "01.webp", r: "empresa/ubicacion-y-logistica/" },
          { n: "Personas, Cultura y Tecnología", d: "Cómo trabajamos y quiénes lo hacen posible.", f: PL + "07.webp", r: "empresa/personas-cultura-y-tecnologia/" },
          { n: "Compliance", d: "Integridad, ética y canales de denuncia.", f: BA + "03.webp", r: "empresa/compliance/", h: [{ n: "Código de conducta ética para terceros", r: "biblioteca/proveedores-codigo-de-conducta-etica/" }] }
        ] },
      { id: "comercial", nombre: "Comercial", bajada: "Nuestros productos, cómo se usan y con quién hablar en cada zona.", breve: "Productos, servicios y clientes.", foto: CA + "04.webp", r: "productos/",
        items: [
          { n: "Productos", d: "El catálogo para el agro y la industria, por línea y por cultivo.", f: UR + "03.webp", r: "productos/", h: [{ n: "Agro", r: "productos/" }, { n: "Industrial", r: "productos/#industrial" }] },
          { n: "Servicios", d: "Acompañamiento técnico para usar mejor cada producto.", f: CA + "05.webp", r: "comercial/servicios/" },
          { n: "Hojas de seguridad (MSDS)", d: "La ficha de datos de seguridad de cada producto.", f: PL + "16.webp", r: "hojas-de-seguridad/" },
          { n: "Clientes", d: "El portal, la gestión de transportistas y la atención por zona.", f: VI + "19.webp", r: "portada-eje/comercial/#clientes",
            h: [{ n: "Portal de clientes", e: "https://profertilprd.cpp.cfapps.eu10.hana.ondemand.com/site/PortalClientes" }, { n: "Gestión de transportistas", e: "https://logistica.profertil.com.ar/logistica/pages/login.php" }, { n: "Atención regional", r: "comercial/atencion-regional/" }] },
          { n: "Innovación y desarrollo", d: "Ensayos, publicaciones técnicas y herramientas para el campo.", f: VI + "16.webp", r: "comercial/innovacion-y-desarrollo/",
            h: [{ n: "Red de ensayos", e: "https://fauno.ai/ensayos/?company=Profertil" }, { n: "Biblioteca Virtual", r: "biblioteca/" }, { n: "AgroHub", r: "comercial/agrohub/" }] }
        ] },
      { id: "sostenibilidad", nombre: "Sostenibilidad", bajada: "El cuidado del ambiente, el suelo y la comunidad que nos rodea.", breve: "Ambiente, suelo y comunidad.", foto: VI + "15.webp",
        items: [
          { n: "Reporte de Sostenibilidad", d: "Los resultados y compromisos del último año.", f: VI + "01.webp", e: "https://rs.profertil.com.ar/" },
          { n: "Certificaciones", d: "Las normas y programas que avalan cómo trabajamos.", f: PL + "15.webp", r: "sostenibilidad/certificaciones/" },
          { n: "Cuidado ambiental", d: "Energía, seguridad y reutilización de packaging.", f: VI + "04.webp", r: "sostenibilidad/cuidado-ambiental/" },
          { n: "Comunidad", d: "Programas con escuelas, huertas y vecinos.", f: N + "segunda-edicion-programa-de-huertas.webp", r: "sostenibilidad/comunidad/",
            h: [{ n: "Club de Huertas", r: "sostenibilidad/club-de-huertas/" }, { n: "Visitas a Planta", r: "sostenibilidad/visitas-a-planta/" }, { n: "Creciendo en Comunidad" }, { n: "Mesa de Proyectos", r: "sostenibilidad/mesa-de-proyectos/" }] }
        ] },
      { id: "empleo", nombre: "Empleo y Formación", bajada: "Trabajar en Profertil, con becas, beneficios y búsquedas abiertas.", breve: "Becas, beneficios y búsquedas.", foto: PL + "06.webp",
        items: [
          { n: "Becas", d: "Programas para estudiar y hacer las primeras prácticas.", f: N + "educar-para-transformar.webp", r: "empleo-y-formacion/becas/", h: [{ n: "Educar para Transformar" }, { n: "Experiencia UP" }] },
          { n: "Beneficios empleados", d: "Lo que suma trabajar en Profertil.", f: PL + "08.webp", r: "portada-eje/empleo-y-formacion/#beneficios" },
          { n: "Portal de empleo", d: "Las búsquedas abiertas y cómo postularte.", f: PL + "19.webp", e: "https://profertil.hiringroom.com/jobs" }
        ] },
      { id: "finanzas", nombre: "Finanzas", bajada: "Los balances, el gobierno societario y los títulos de deuda de la compañía.", breve: "Balances, gobierno y deuda.", foto: BA + "04.webp", r: "inversores/",
        items: [
          { n: "Situación financiera", d: "Balances anuales y trimestrales.", f: PL + "09.webp", r: "inversores/#situacion-financiera" },
          { n: "Gobierno societario", d: "Estatuto y documentos de la sociedad.", f: BA + "04.webp", r: "inversores/#gobierno-societario" },
          { n: "Títulos de deuda", d: "Emisiones y calificaciones.", f: PL + "05.webp", r: "inversores/#titulos-de-deuda" },
          { n: "Memoria y balances", d: "Las memorias de cada ejercicio.", f: CA + "01.webp" }
        ] },
      { id: "proveedores", nombre: "Proveedores", bajada: "Cómo registrarte, la documentación y los accesos para trabajar con nosotros.", breve: "Registro, documentación y accesos.", foto: TN + "02.webp", r: "proveedores/",
        items: [
          { n: "Quiero ser proveedor", d: "El alta y las condiciones para trabajar con nosotros.", f: PL + "01.webp", r: "proveedores/#quiero-ser-proveedor" },
          { n: "Legajo impositivo", d: "Las constancias nacionales y provinciales al día.", f: PL + "06.webp", r: "proveedores/#legajo-impositivo" },
          { n: "Certronic", d: "Documentación de tu personal y tu empresa.", f: PL + "13.webp", e: "https://certronic.io/portal/pages/login.php" },
          { n: "Checkpagos", d: "El estado de tus facturas y pagos.", f: BA + "02.webp", e: "https://checkpagos.com/" }
        ] },
      { id: "novedades", nombre: "Novedades", bajada: "Lo último de la empresa, el campo y la comunidad.", breve: "Empresa, campo y comunidad.", r: "novedades/",
        notas: [
          nota("¡Ya está disponible nuestro Reporte de Sostenibilidad 2025!", "31 jul 2026", "comunicacion-institucional--ya-esta-disponible-nuestro-reporte-de-sostenibilidad-2025"),
          nota("La urea granulada de Profertil obtiene la Verificación de su Huella de carbono", "30 jul 2026", "la-urea-granulada-de-profertil-obtiene-la-verificacion-de-su-huella-de-carbono"),
          nota("Profertil recibió a su visitante número 60.000", "30 jun 2026", "profertil-recibio-a-su-visitante-numero-60-000"),
          nota("Donación al CFP N°401 que fortalece la formación en oficios", "23 abr 2026", "donacion-al-cfp-n401-que-fortalece-la-formacion-en-oficios")
        ] }
    ],
    utilidad: [{ n: "Sala de prensa", r: "sala-de-prensa/" }, { n: "Contacto directo", r: "contacto/contacto-directo/" }],

    // Los atributos del link de un ítem; raiz es la URL de /profertil/. Sin página todavía, ninguno: un <a> sin destino.
    link: function (x, raiz) {
      if (x.e) return ' href="' + x.e + '" target="_blank" rel="noopener"';
      return x.r ? ' href="' + raiz + x.r + '"' : "";
    },
    // Los ítems de la barra del sitio. actual: el id de la sección donde se está; pagina: la URL de la página.
    // En la página principal de la sección el ítem es texto; más adentro, lleva a ella.
    barra: function (raiz, actual, pagina) {
      var L = this.link;
      return this.secciones.map(function (s) {
        var aca = s.id === actual, es = aca && raiz + s.r === pagina;
        var marca = aca ? ' aria-current="' + (es ? "page" : "true") + '"' : "";
        return s.r && !es ? "<a" + L(s, raiz) + marca + ">" + s.nombre + "</a>" : "<span" + marca + ">" + s.nombre + "</span>";
      }).join("");
    }
  };
})();
