/* Cifras clave: tres o cuatro números con el año siempre visible. La variante Palabras lleva ícono, palabra y línea, para
   cuando no hay números que digan algo. */
(function () {
  // 04 · Paleta del Master: Dominante, Complementario, Tercero, Tinta, Tinta tercero, y el texto sobre el Dominante.
  var PALETAS = {
    azul:     { dom: "var(--azul)", comp: "var(--celeste)", ter: "var(--verde)", tinta: "var(--azul)", tinter: "var(--tiza)", sobre: "var(--tiza)" },
    verde:    { dom: "var(--verde)", comp: "var(--verde-claro)", ter: "var(--amarillo)", tinta: "var(--verde)", tinter: "var(--verde)", sobre: "var(--tiza)" },
    amarillo: { dom: "var(--amarillo)", comp: "var(--naranja)", ter: "var(--verde)", tinta: "var(--naranja)", tinter: "var(--tiza)", sobre: "var(--azul)" },
    naranja:  { dom: "var(--naranja)", comp: "var(--terra)", ter: "var(--amarillo)", tinta: "var(--naranja)", tinter: "var(--naranja)", sobre: "var(--tiza)" }
  };
  var DATOS = [
    ["Producción", "128", "miles de toneladas por año"],
    ["Presencia", "24", "provincias con distribuidores"],
    ["Equipo", "900", "personas en planta y oficinas"],
    ["Cultivos", "12", "cultivos con recomendación"]
  ];

  // Variante Palabras: contenido de muestra. Los íconos son de la librería Profertil (Hugeicons).
  var PALABRAS = [
    ['<svg viewBox="0 0 29 29" aria-hidden="true"><g stroke-width="1.833"><path d="M21.75 8.45855C19.7309 7.69971 17.22 7.25021 14.5 7.25021C11.78 7.25021 9.26912 7.69971 7.25 8.45855M8.45833 8.45855V10.5429C8.45833 12.7095 9.57121 14.7177 11.3922 15.833L12.0133 16.2136C12.7612 16.6734 13.622 16.9168 14.5 16.9168C15.378 16.9168 16.2388 16.6734 16.9867 16.2136L17.609 15.833C18.509 15.2751 19.251 14.496 19.7644 13.5699C20.2778 12.6439 20.5454 11.6018 20.5417 10.5429V8.45855"/><path d="M8.45898 9.66686V7.19703C8.45898 5.57182 9.57186 4.06624 11.3928 3.23007L12.0139 2.9449C13.5449 2.24165 15.4577 2.24165 16.9874 2.9449L17.6097 3.23007C19.4282 4.06624 20.5423 5.57061 20.5423 7.19703V9.66686"/><path d="M18.1253 15.7085L19.3337 19.3335M19.3337 19.3335L17.6794 20.7775C16.1642 22.1018 15.4078 22.7628 14.5003 22.7628C13.5929 22.7628 12.8365 22.1018 11.3212 20.7775L9.66699 19.3335M19.3337 19.3335L21.4289 20.032C22.6348 20.4343 23.2378 20.6361 23.7731 20.9455C24.2972 21.2496 24.7725 21.6309 25.1832 22.0765C25.6025 22.532 26.5837 24.1669 26.5837 26.5835M9.66699 19.3335L10.8753 15.7085M9.66699 19.3335L7.57174 20.032C6.36582 20.4343 5.76287 20.6361 5.22758 20.9455C4.70348 21.2496 4.22811 21.6309 3.81745 22.0765C3.39816 22.532 2.41699 24.1669 2.41699 26.5835"/></g></svg>', "Seguridad", "Cuidamos a todos los que participan del trabajo."],
    ['<svg viewBox="0 0 33 33" aria-hidden="true"><path d="M30.25 9.28125H26.4151C25.5888 9.28125 25.1749 9.28125 24.7857 9.163C24.3966 9.04475 24.0515 8.8165 23.364 8.35725C22.3328 7.66975 21.1558 6.886 20.5714 6.70725C19.987 6.53125 19.3669 6.53125 18.1266 6.53125C16.4409 6.53125 15.3546 6.53125 14.5956 6.84475C13.8394 7.15963 13.2426 7.755 12.0491 8.9485L11 9.99625C10.7319 10.2657 10.5971 10.4005 10.5146 10.5325C10.3644 10.7726 10.292 11.0532 10.3073 11.3359C10.3225 11.6187 10.4247 11.8899 10.5999 12.1124C10.6961 12.2348 10.8446 12.3544 11.1403 12.5922C12.2348 13.4722 13.8119 13.3842 14.8032 12.3874L16.5 10.681H17.875L26.125 18.9805C26.489 19.3486 26.6932 19.8454 26.6932 20.3631C26.6932 20.8807 26.489 21.3775 26.125 21.7456C25.9448 21.9269 25.7306 22.0707 25.4946 22.1689C25.2586 22.267 25.0056 22.3176 24.75 22.3176C24.4944 22.3176 24.2414 22.267 24.0054 22.1689C23.7694 22.0707 23.5552 21.9269 23.375 21.7456L22.6875 21.0554M22.6875 21.0554L18.5625 16.9056M15.8125 19.6872L18.5625 22.4373L19.9375 23.8205C20.1177 24.0018 20.3319 24.1456 20.5679 24.2438C20.8039 24.3419 21.0569 24.3925 21.3125 24.3925C21.5681 24.3925 21.8211 24.3419 22.0571 24.2438C22.2931 24.1456 22.5073 24.0018 22.6875 23.8205C23.0515 23.4524 23.2557 22.9556 23.2557 22.4379C23.2557 21.9203 23.0515 21.4235 22.6875 21.0554M13.0625 22.4373L13.75 23.1289L15.8125 25.2037C15.9927 25.385 16.2069 25.5289 16.4429 25.627C16.6789 25.7252 16.9319 25.7757 17.1875 25.7757C17.4431 25.7757 17.6961 25.7252 17.9321 25.627C18.1681 25.5289 18.3823 25.385 18.5625 25.2037C18.9269 24.8356 19.1313 24.3385 19.1313 23.8205C19.1313 23.3025 18.9269 22.8054 18.5625 22.4373M13.75 23.1289C14.1144 23.497 14.3188 23.9941 14.3188 24.5121C14.3188 25.0301 14.1144 25.5272 13.75 25.8954C13.5698 26.0766 13.3556 26.2205 13.1196 26.3186C12.8836 26.4168 12.6306 26.4673 12.375 26.4673C12.1194 26.4673 11.8664 26.4168 11.6304 26.3186C11.3944 26.2205 11.1802 26.0766 11 25.8954L7.117 21.9326C6.3195 21.1186 5.92075 20.7103 5.40925 20.4958C4.89913 20.2813 4.3285 20.2812 3.18863 20.2812H2.75"/><path d="M30.25 20.2812H26.8125M11.6875 9.28125H2.75"/></svg>', "Respeto", "Trato cordial e información clara, a tiempo."],
    ['<svg viewBox="0 0 35 32" aria-hidden="true"><g fill="currentColor" stroke="none"><path d="M25.6825 29.427H18.5433V8.86718C20.0849 8.48974 21.2987 7.29894 21.6835 5.78653H30.592C31.1691 5.78653 31.6351 5.32934 31.6351 4.76318C31.6351 4.19702 31.1691 3.73984 30.592 3.73984H21.6835C21.2147 1.89783 19.5214 0.528946 17.5002 0.528946C15.479 0.528946 13.7856 1.89783 13.3169 3.73984H4.40835C3.83125 3.73984 3.36523 4.19702 3.36523 4.76318C3.36523 5.32934 3.83125 5.78653 4.40835 5.78653H13.3169C13.7016 7.29894 14.9154 8.48974 16.457 8.86718V29.427H9.31778C8.74068 29.427 8.27466 29.8842 8.27466 30.4504C8.27466 31.0165 8.74068 31.4737 9.31778 31.4737H25.6825C26.2596 31.4737 26.7257 31.0165 26.7257 30.4504C26.7257 29.8842 26.2596 29.427 25.6825 29.427ZM15.2703 4.76318C15.2703 3.55644 16.2701 2.57563 17.5002 2.57563C18.7302 2.57563 19.73 3.55644 19.73 4.76318C19.73 5.96993 18.7302 6.95074 17.5002 6.95074C16.2701 6.95074 15.2703 5.96993 15.2703 4.76318Z"/><path d="M11.9971 19.2361C11.9971 19.1617 11.9916 19.0846 11.9781 19.0102C11.9618 18.9358 11.9402 18.864 11.9104 18.7976L7.8273 9.18614C7.66474 8.80605 7.28542 8.55619 6.86547 8.55619H5.22899C4.80903 8.55619 4.42701 8.80339 4.26716 9.18614L0.181384 18.7976C0.151581 18.8667 0.127196 18.9384 0.11094 19.0129C0.0946833 19.0873 0.0892645 19.1644 0.0919739 19.2388C0.0973927 20.7884 0.717845 22.245 1.83412 23.3428C2.95852 24.4459 4.4541 25.0546 6.04452 25.0546C7.63494 25.0546 9.12782 24.4459 10.2549 23.3455C11.3739 22.2477 11.9916 20.7911 11.9971 19.2415V19.2361ZM5.91989 10.6029H6.16644L9.38792 18.1889H2.69841L5.91989 10.6029ZM8.7783 21.8942C8.04677 22.6118 7.0768 23.0052 6.04452 23.0052C5.01224 23.0052 4.03957 22.6118 3.31074 21.8942C2.83388 21.4264 2.49521 20.8575 2.3191 20.2356H9.76723C9.59112 20.8575 9.25516 21.4264 8.77559 21.8942H8.7783Z"/><path d="M34.8863 19.0102C34.87 18.9358 34.8484 18.864 34.8159 18.7949L30.7328 9.18349C30.5702 8.80339 30.1909 8.55354 29.771 8.55354H28.1345C27.7145 8.55354 27.3325 8.80073 27.1726 9.18349L23.0896 18.7949C23.0598 18.864 23.0354 18.9358 23.0191 19.0102C23.0029 19.0846 22.9975 19.1617 23.0002 19.2362C23.0056 20.7858 23.626 22.2424 24.745 23.3401C25.8694 24.4432 27.365 25.0493 28.9527 25.0493C30.5404 25.0493 32.0387 24.4406 33.1631 23.3375C34.2821 22.2397 34.8999 20.7831 34.9053 19.2335C34.9053 19.1591 34.8999 19.0846 34.8863 19.0076V19.0102ZM28.8308 10.6029H29.0774L32.2988 18.1889H25.6093L28.8308 10.6029ZM31.6892 21.8942C30.9577 22.6118 29.9877 23.0052 28.9554 23.0052C27.9232 23.0052 26.9532 22.6118 26.2217 21.8942C25.7448 21.4264 25.4061 20.8575 25.23 20.2356H32.6809C32.5047 20.8575 32.1661 21.4264 31.6892 21.8942Z"/></g></svg>', "Transparencia", "Competencia justa y honesta entre proveedores."],
    ['<svg viewBox="0 0 33 33" aria-hidden="true"><path d="M25.7249 4.80562C23.1234 3.51175 19.9375 2.75 16.5 2.75C13.0625 2.75 9.878 3.51175 7.27512 4.80562C5.99912 5.44087 5.36113 5.7585 4.74375 6.75675C4.12638 7.755 4.125 8.72025 4.125 10.6535V15.4522C4.125 23.2664 10.3703 27.61 13.9879 29.4718C14.9971 29.9901 15.5004 30.25 16.5 30.25C17.4996 30.25 18.0029 29.9901 19.0121 29.4718C22.6284 27.61 28.875 23.265 28.875 15.4509V10.6535C28.875 8.72025 28.875 7.755 28.2562 6.75675C27.6375 5.7585 27.0009 5.44087 25.7249 4.80562Z"/><path d="M13.75 13.75V11.6875C13.75 10.9582 14.0397 10.2587 14.5555 9.74296C15.0712 9.22723 15.7707 8.9375 16.5 8.9375C17.2293 8.9375 17.9288 9.22723 18.4445 9.74296C18.9603 10.2587 19.25 10.9582 19.25 11.6875V13.75M13.75 13.75H19.25M13.75 13.75C13.203 13.75 12.6784 13.9673 12.2916 14.3541C11.9048 14.7409 11.6875 15.2655 11.6875 15.8125V17.875C11.6875 18.422 11.9048 18.9466 12.2916 19.3334C12.6784 19.7202 13.203 19.9375 13.75 19.9375H19.25C19.797 19.9375 20.3216 19.7202 20.7084 19.3334C21.0952 18.9466 21.3125 18.422 21.3125 17.875V15.8125C21.3125 15.2655 21.0952 14.7409 20.7084 14.3541C20.3216 13.9673 19.797 13.75 19.25 13.75"/></svg>', "Confianza", "La información del trabajo queda entre nosotros."]
  ];
  var NUMEROS = ["tarjeta", "color", "tiza"];   // las variantes con número

  Libreria.sumar({
    id: "cifras", nombre: "Cifras clave", grupo: "Datos", alto: "auto",
    bajada: "Tres o cuatro números que cuentan escala, con el año siempre visible. Si no hay números que digan algo, palabras con ícono.",
    nota: "El número cuenta con el animador cifra (animadores.css y animadores.js); sin ellos queda el valor final.",
    variantes: [["tarjeta", "Tarjeta", "Caja marfil con radio. Para fondos de color o fotos."], ["color", "Sobre color", "La caja toma el Dominante de la paleta. Para bloques de énfasis."], ["tiza", "Sobre tiza", "Sin caja, con una línea fina arriba. Para páginas de fondo claro."], ["palabras", "Palabras", "Ícono en su contenedor, una palabra y una línea, en una tarjeta de vidrio. Para ir sobre una foto.", { radio: 30 }]],
    tamano: "ancha",
    claves: ["El año va siempre visible: una cifra sin año no se publica.", "Palabras es para cuando los números no aportan. Cada palabra, hasta 13 letras, para que entre en el celular; la línea, hasta 48 caracteres.", "En Palabras los contenedores alternan Dominante y Complementario. El ícono dice el tema: no se usa una Forma.", "En las portadas de eje las tarjetas de Palabras se alternan a los costados y la Forma baja por el medio (cifras.tipo: \"palabras\").", "Tres o cuatro cifras por bloque. En mobile van de a dos por fila.", "El número cuenta de 0 a su valor una sola vez, al entrar en pantalla, con la curva de salida del animador cifra.", "El tamaño del número en mobile es el 69% del de desktop.", "Los colores salen de 04 · Paleta y 05 · Combinación del Master; sobre amarillo el texto va en azul."],
    accesibilidad: "Con movimiento reducido el número aparece directo en su valor final. El valor real está en el HTML: lectores de pantalla y buscadores lo leen sin esperar la animación. En Palabras, cada palabra es un título y el ícono es decorativo.",
    controles: [
      { id: "paleta", tipo: "seg", etiqueta: "Paleta", def: "azul", aplica: { attr: "data-paleta" }, opciones: [["azul", "Azul"], ["verde", "Verde"], ["amarillo", "Amarillo"], ["naranja", "Naranja"]], desc: "Modo de 04 · Paleta: define Dominante, Complementario y Tinta." },
      { id: "comb", tipo: "seg", etiqueta: "Combinación del dato", solo: NUMEROS, def: "secundaria", aplica: { attr: "data-comb" }, opciones: [["secundaria", "Secundaria"], ["terciaria", "Terciaria"]], desc: "Colores de la pastilla del año (05 · Combinación)." },
      { id: "cant", tipo: "seg", etiqueta: "Cantidad", def: 4, aplica: { var: "--cols" }, opciones: [[2, "2"], [3, "3"], [4, "4"]], desc: "Columnas en desktop." },
      "---",
      { id: "num", tipo: "rango", etiqueta: "Número", solo: NUMEROS, unidad: "px", min: 32, max: 120, def: 64, aplica: { var: "--num", unidad: "px" }, desc: "Cuerpo del número en desktop." },
      { id: "pastilla", tipo: "rango", etiqueta: "Pastilla del año (S 22 · M 27 · L 32)", solo: NUMEROS, unidad: "px", min: 16, max: 40, def: 27, aplica: { var: "--pastilla", unidad: "px" }, desc: "Alto de la pastilla; el texto y el radio escalan con él." },
      { id: "radio", tipo: "rango", etiqueta: "Radio", solo: ["tarjeta", "color", "palabras"], unidad: "px", min: 0, max: 40, def: 26, aplica: { var: "--radio", unidad: "px" }, desc: "Radio de la caja." },
      { id: "palabra", tipo: "rango", etiqueta: "Palabra", solo: ["palabras"], unidad: "px", min: 24, max: 56, def: 42, aplica: { var: "--palabra", unidad: "px" }, desc: "Cuerpo máximo; baja solo si la tarjeta es angosta." },
      { id: "contenedor", tipo: "rango", etiqueta: "Contenedor del ícono", solo: ["palabras"], unidad: "px", min: 48, max: 96, def: 76, aplica: { var: "--contenedor", unidad: "px" }, desc: "Lado en desktop; en mobile es el 63%. El ícono ocupa el 66%." },
      { id: "aire", tipo: "rango", etiqueta: "Separación", unidad: "px", min: 0, max: 48, def: 16, aplica: { var: "--aire", unidad: "px" }, desc: "Separación entre cifras." },
      { id: "anio", tipo: "texto", etiqueta: "Año", solo: NUMEROS, def: "2025", aplica: { texto: ".pf-cifra__anio" }, desc: "Año de los datos." },
      "---",
      { id: "contar", tipo: "interr", etiqueta: "Contar al entrar", solo: NUMEROS, def: true, desc: "Agrega data-anim=\"cifra\" al número." },
      { id: "dur", tipo: "rango", etiqueta: "Duración del conteo", solo: NUMEROS, unidad: "ms", min: 400, max: 3000, paso: 100, def: 1400, desc: "Duración del conteo (data-dur)." }
    ],
    css: function () {
      return [
        ".pf-cifras {",
        "  --num: 64px; --pastilla: 27px; --radio: var(--radio-tarjeta); --aire: 16px; --cols: 4; --palabra: 42px; --contenedor: 76px;",
        "  --card: var(--tiza); --linea: var(--line); --texto-2: var(--ink-2);",
        "  container-type: inline-size; max-width: 1160px; margin: 0 auto;",
        "  font-family: var(--f-body);",
        "}",
        Object.keys(PALETAS).map(function (k) {
          var p = PALETAS[k];
          return '.pf-cifras[data-paleta="' + k + '"] { --c-dom: ' + p.dom + '; --c-comp: ' + p.comp + '; --c-ter: ' + p.ter + '; --c-tinta: ' + p.tinta + '; --c-tinta-ter: ' + p.tinter + '; --c-sobre: ' + p.sobre + '; }';
        }).join("\n"),
        '.pf-cifras[data-comb="secundaria"] { --c-dato: var(--c-comp); --c-dato-tinta: var(--tiza); }',
        '.pf-cifras[data-comb="terciaria"] { --c-dato: var(--c-ter); --c-dato-tinta: var(--c-tinta-ter); }',
        ".pf-cifras__lista { display: grid; grid-template-columns: repeat(var(--cols), minmax(0, 1fr)); gap: var(--aire); }",
        ".pf-cifras__lista > .pf-cifra:nth-child(n + 5) { display: none; }",
        ".pf-cifras[style*=\"--cols: 2\"] .pf-cifra:nth-child(n + 3), .pf-cifras[style*=\"--cols: 3\"] .pf-cifra:nth-child(n + 4) { display: none; }",
        ".pf-cifra { display: flex; flex-direction: column; gap: 12px; min-width: 0; color: var(--c-tinta); }",
        ".pf-cifra__cab { display: flex; justify-content: space-between; align-items: center; gap: 8px; }",
        ".pf-cifra__rotulo { font-size: var(--texto-chico); line-height: 16px; color: var(--texto-2); }",
        ".pf-cifra__anio { display: inline-flex; align-items: center; height: var(--pastilla); padding: 0 calc(var(--pastilla) * .37); border-radius: calc(var(--pastilla) * .32); background: var(--c-dato); color: var(--c-dato-tinta); font-size: calc(var(--pastilla) * .48); line-height: 1; white-space: nowrap;  text-box: trim-both cap alphabetic; }",
        ".pf-cifra__n { font: 500 var(--num)/1 var(--f-display); letter-spacing: -.047em; font-variant-numeric: tabular-nums; }",
        ".pf-cifra__desc { margin: 0; font-size: var(--texto-cuerpo); line-height: 20px; color: var(--texto-2); }",
        "/* Tarjeta marfil */",
        '.pf-cifras[data-variante="tarjeta"] .pf-cifra { padding: 20px 22px 24px; border-radius: var(--radio); background: var(--card); }',
        "/* Sobre color: el fondo es el Dominante de la paleta */",
        '.pf-cifras[data-variante="color"] .pf-cifra { padding: 20px 22px 24px; border-radius: var(--radio); background: var(--c-dom); color: var(--c-sobre); }',
        '.pf-cifras[data-variante="color"] .pf-cifra__rotulo, .pf-cifras[data-variante="color"] .pf-cifra__desc { color: var(--c-sobre); }',
        "/* Sobre tiza: sin caja, línea fina arriba */",
        '.pf-cifras[data-variante="tiza"] .pf-cifra { padding: 16px 0 8px; border-top: 1px solid var(--linea); }',
        "/* Palabras: tarjeta de vidrio sobre foto, con ícono, palabra y línea */",
        '.pf-cifras[data-variante="palabras"] .pf-cifra { align-items: center; gap: 18px; padding: 30px 16px 26px; border: 1px solid var(--foto-borde); border-radius: var(--radio); background: var(--foto-fondo); -webkit-backdrop-filter: blur(14px); backdrop-filter: blur(14px); color: var(--tiza); text-align: center; }',
        ".pf-cifra__icono { display: grid; place-items: center; flex: none; width: var(--contenedor); height: var(--contenedor); border-radius: 32.4%; background: var(--c-dom); color: var(--c-comp); }",
        ".pf-cifra:nth-child(even) .pf-cifra__icono { background: var(--c-comp); color: var(--c-dom); }",
        ".pf-cifra__icono svg { display: block; width: 66%; height: 66%; fill: none; stroke: currentColor; stroke-width: 2.0625; stroke-linecap: round; stroke-linejoin: round; }",
        ".pf-cifra__palabra { margin: 0; font: 600 min(var(--palabra), 12cqi / var(--cols))/1 var(--f-display); letter-spacing: -.03em; white-space: nowrap; }",
        '.pf-cifras[data-variante="palabras"] .pf-cifra__desc { max-width: 260px; text-wrap: balance; color: var(--foto-texto); }',
        "/* Mobile: 2 por fila. Responde al ancho del componente. */",
        "@container (max-width: 720px) {",
        "  .pf-cifras__lista { grid-template-columns: repeat(min(var(--cols), 2), minmax(0, 1fr)); gap: calc(var(--aire) * .56); }",
        "  .pf-cifra { gap: 8px; } .pf-cifra__n { font-size: calc(var(--num) * .69); }",
        "  .pf-cifra__rotulo { font-size: var(--texto-mini); } .pf-cifra__desc { font-size: var(--texto-chico); line-height: 17px; }",
        '  .pf-cifras[data-variante="tarjeta"] .pf-cifra, .pf-cifras[data-variante="color"] .pf-cifra { padding: 16px 16px 18px; border-radius: calc(var(--radio) * .77); }',
        '  .pf-cifras[data-variante="palabras"] .pf-cifra { gap: 12px; padding: 18px 8px 16px; border-radius: calc(var(--radio) * .67); }',
        "  .pf-cifra__icono { width: calc(var(--contenedor) * .63); height: calc(var(--contenedor) * .63); }",
        "  .pf-cifra__palabra { font-size: min(var(--palabra) * .72, 6cqi); }",
        "}"
      ].join("\n");
    },
    html: function (s) {
      // La foto de atrás es de la muestra: en el sitio la pone la página, con un filtro negro parejo.
      if (s.variante === "palabras") return '<div style="padding: clamp(20px, 5vw, 64px); border-radius: 26px; background: linear-gradient(rgb(0 0 0 / .3), rgb(0 0 0 / .3)), url(media/equipo.jpg) 50% 50% / cover">\n<section class="pf-cifras" data-c="cifras">\n  <div class="pf-cifras__lista">\n' + PALABRAS.map(function (d) {
        return '    <article class="pf-cifra">\n      <span class="pf-cifra__icono" aria-hidden="true">' + d[0] + '</span>\n' +
          '      <h3 class="pf-cifra__palabra">' + d[1] + '</h3>\n      <p class="pf-cifra__desc">' + d[2] + '</p>\n    </article>';
      }).join("\n") + '\n  </div>\n</section>\n</div>';
      return '<section class="pf-cifras" data-c="cifras">\n  <div class="pf-cifras__lista">\n' + DATOS.map(function (d) {
        return '    <article class="pf-cifra">\n' +
          '      <div class="pf-cifra__cab"><span class="pf-cifra__rotulo">' + d[0] + '</span><span class="pf-cifra__anio">' + s.anio + '</span></div>\n' +
          '      <strong class="pf-cifra__n"' + (s.contar ? ' data-anim="cifra" data-dur="' + s.dur + '"' : '') + '>' + d[1] + '</strong>\n' +
          '      <p class="pf-cifra__desc">' + d[2] + '</p>\n    </article>';
      }).join("\n") + '\n  </div>\n</section>';
    }
  });
})();
