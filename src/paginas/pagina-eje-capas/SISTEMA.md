# Plantilla E (capas): el sistema

Las páginas internas de cada eje se arman con piezas. Una página es una lista de bloques en
`src/lib/paginas-eje/contenido.mjs`; la plantilla pone el hero, la hoja y la apertura, arma cada bloque con el
componente de su tipo y cierra con "Seguí explorando". Cada pieza vive en un solo lugar: si cambia, cambia en todas
las páginas.

```
pagina-eje-capas/
  Plantilla.astro     la página: cabeza, Hero, Hoja (Apertura, bloques, Cierre), pie y el JS que mide
  SISTEMA.md          este documento
  paginas.mjs         lo propio de cada página: fotos, cortes de renglón, bloques que no lleva
  bloques.mjs         el registro de tipos de bloque (y los que faltan)
  sistema/
    tokens.css        todos los tokens: grilla, columnas, aire, tipografía, radios, color y movimiento
    base.css          la grilla, el aire entre bloques, la barra y el pie
  piezas/
    Revela.astro      Revelado con scroll, variante Sube (+ revela.mjs, revela.css)
    Hero.astro        foto del eje y nombre de la página (+ hero.css)
    Hoja.astro        la hoja que sube sobre el hero (+ hoja.css)
    Apertura.astro    nombre, frase y nota (+ apertura.css)
    Seccion.astro     envoltorio de sección: grilla y titular fijo (+ seccion.css)
    Marco.astro       foto en su marco (+ marco.css)
  bloques/
    Filas.astro       filas: cards de foto y texto, el bloque azul (+ filas.css)
    FilasPantalla.astro filas/pantalla: Fotos a pantalla completa, como en las portadas de eje (+ filas-pantalla.css)
    Anios.astro       secuencia/anios: la historia (+ anios.css)
    Valores.astro     valores, con sus variantes en prueba (+ valores.css)
    Personas.astro    fichas/personas: el equipo (+ personas.css)
    Cifras.astro      cifras: números grandes sobre un filete (+ cifras.css)
    Pasos.astro       secuencia/pasos: un proceso como recorrido (+ pasos.css)
    Contactos.astro   fichas/contactos: canales con su dato completo (+ contactos.css)
    Desplegables.astro desplegables: el detalle que se abre (+ desplegables.css)
    Docs.astro        docs: una hoja por documento (+ docs.css)
    Lugares.astro     fichas/lugares: una pila de fichas con cabecera (+ lugares.css)
    Mapa.astro        fichas/mapa: mapa de provincias y lugares en acordeón, sincronizados (+ mapa.css)
    Lista.astro       lista: piezas con ícono, nombre y línea (+ lista.css)
    NormasMarcas.astro lista/normas-marcas: normas ISO con su marca de certificación (+ normas-marcas.css)
    Formulario.astro  formulario: turno, inscripción, contacto o interferencias (+ formulario.css)
    Pila.astro        pila: una tarjeta a pantalla completa por pieza, que se apilan, con indicador fijo (+ pila.css)
    Galeria.astro     galeria: las fotos de un programa en el Carrusel de fotos de la librería (+ galeria.css)
    Hitos.astro       hitos: lista de hitos con foto flotante (+ hitos.css)
    Secciones.astro   secciones: las secciones del sitio en acordeón, de la librería (c/secciones-acordeon.js)
    Cierre.astro      "Seguí explorando", al final de toda página (+ cierre.css)
```

El CSS de la página se arma en este orden: tokens, base, piezas, bloques (en el orden del registro) y cierre. Cada
archivo trae lo suyo para escritorio, tablet y celular, y sus variantes.

## Reglas que no se negocian

1. Todo texto lleva el Revelado con scroll, variante Sube: se pone con `<Revela>`, nunca a mano. La bajada de la
   apertura sube por tiempo, con la entrada de la página (ver Primera pantalla).
2. En cada bloque hay al menos dos planos a distinta velocidad (un titular fijo y el contenido que pasa, una foto que
   se desliza en su marco, tarjetas que suben escalonadas).
3. Todo lo que se mueve con el scroll lo mueve el navegador, con `animation-timeline` (`scroll()` o `view-timeline`).
   El JS solo mide los renglones del revelado, el alto de la barra y el de la primera pantalla, y otra vez solo si
   cambia el ancho. Nada de alturas ni posiciones por JS cuadro a cuadro: en Safari tironea.
7. Primera pantalla: la hoja asoma el nombre y la bajada con el mismo aire arriba y abajo; la foto se queda con el
   resto. Vale para toda página, tenga la bajada los renglones que tenga (ver Primera pantalla).
4. Scroll suave con Lenis en escritorio; con el dedo y con movimiento reducido, el nativo.
5. Sin soporte de `animation-timeline`, o con movimiento reducido, todo queda en su lugar y a la vista.
6. Los componentes usan los tokens de `sistema/tokens.css`. Un valor del sistema (un tamaño de letra, un margen, un
   radio, una curva) no se escribe a mano en un componente.

## Grilla

Cuatro columnas, margen 32 y medianil 16, medidos a 1440 de ancho:

| Ancho | Margen | Medianil | Columna | Col. 2 a 4 | Col. 3 y 4 |
|---|---|---|---|---|---|
| 1440 | 32 | 16 | 332 | 1028 | 680 |
| 1920 | 42,7 | 21,3 | 442,7 | 1370,7 | 906,7 |
| 393 (celular) | 20 | 12 | una columna de 353 | | |

Qué columnas usa cada cosa (tokens `--pq-col-*`):

- **Columna 1** (`--pq-col-titulo`): el titular de cada sección, fijo mientras pasa el contenido.
- **Columnas 2 a 4** (`--pq-col-contenido`): el contenido de los bloques (listas, tarjetas, años en la pila).
- **Columnas 3 y 4** (`--pq-col-frase`): las frases (la apertura) y los textos de las cards, con la foto en la 1 y
  la 2.
- **Todo el ancho** (`--pq-col-toda`): lo que es un momento de la página (la línea de tiempo, el cierre).

Por qué funciona: la columna 1 queda libre de contenido y hace de lomo de la página. Los titulares se pegan ahí
mientras el contenido pasa al lado, y eso da el primer plano de profundidad sin agregar nada. Las frases en las dos
últimas columnas tienen una medida de lectura de unos 680 (20 em a 34 px, unas 10 a 12 palabras por renglón) y
alinean con el texto de las cards, así que la página tiene dos ejes verticales que se repiten bloque a bloque.

### Enroque de columnas (ejemplo: Línea de Conducta Ética, en Compliance)

Cuando un bloque es una línea que explica más unos pocos datos para usar (contactos), todo va en las columnas 3 y 4:
la línea arriba y la lista debajo, en el mismo eje. La columna 2 queda vacía a propósito.

- **Un solo eje de lectura**: la línea, los rótulos y los datos arrancan en el mismo borde; el ojo baja en vertical sin
  saltar entre ejes.
- **El titular gana peso por singularidad**: solo en la columna 1 y con aire alrededor, se lee como una marca, sin
  subir de tamaño.
- **Jerarquía por tamaño y rol**: línea en `--pq-t-texto` (DM Sans 400), rótulo en `--pq-t-rotulo` (mayúscula, color
  del eje), dato en `--pq-t-texto` con `--f-display` 500 y color del eje. Los datos son para usar: completos, con
  enlace y flecha.
- Solo en escritorio. Hasta 1024 la lista vuelve a todo el ancho. Zonas, que reusa la lista con personas de a dos,
  sigue en las columnas 2 a 4 porque necesita el ancho.

### Escala

El diseño es de 1440. `--u` vale 1px hasta 1440 y desde ahí 1/1440 del ancho: todo lo que se mide en `--u` crece en
proporción, sin tope, como una página editorial. Los textos crecen en `vw` con un piso en px, así que a 1440 son los
del diseño, más chicos nunca bajan de un tamaño de lectura y más grandes siguen la proporción. La barra del sitio no
escala.

### Tablet y celular

- **Hasta 1024**: el titular de sección deja la columna 1 y se pega arriba, debajo de la barra, a todo el ancho y con
  el fondo de la página; el contenido pasa por debajo. Las listas de la historia y del equipo toman todo el ancho; la
  frase de la apertura pasa a las columnas 2 a 4.
- **Hasta 760 (celular)**: una sola columna, margen 20 y medianil 12. Todo lo de la grilla va en esa columna. Los
  tamaños de letra son fijos (ver la tabla de abajo), el aire entre bloques es 96 y los titulares fijos llevan un
  filete abajo, dentro de los márgenes. Las cards del bloque azul van foto arriba y texto abajo; la historia, a dos
  columnas (tipo e ícono en una angosta, año y texto en la ancha) y sin fotos; el equipo, de a dos; el cierre, un mazo
  de tarjetas que se pegan debajo del titular.
- Los titulares fijos no tienen fondo hasta que el borde redondeado de su sección pasó debajo de la barra (en Safari de
  iPhone el título fijo va en una capa propia y taparía la curva).

## Aire

- `--pq-aire`: entre bloques, una idea por pantalla. 13,9 vw (200 a 1440) con piso de 96; 96 en celular.
- `--pq-aire-apertura` y `--pq-aire-apertura-fin`: arriba y abajo de la apertura (44 y 172; 40 y 96 en celular).
- `--pq-aire-arriba`: el aire de arriba de cada bloque (`base.css`). Vale `--pq-aire` y el cierre lo cambia por
  `--pq-aire-cierre`. El margen y todo lo que tiene que medir lo mismo (el relleno de fondo de Se apila, en `filas.css` y
  `solapes.css`) leen esta variable: un bloque con otro aire cambia la variable, nunca el margen solo, o el relleno
  queda más alto que el margen y tapa el final del bloque de arriba.
- `--pq-aire-cierre`: antes del cierre ("Seguí explorando"), menos que entre bloques: un noveno del ancho (160 a 1440) con piso de 96;
  96 en celular. Lo pone el margen del cierre o, si el bloque de arriba lleva su aire adentro (formulario, documentos
  después de reconocimientos), su relleno de abajo. Después del slider sigue la mitad del aire. El bloque que queda
  justo antes del cierre no suma aire propio abajo: cada componente lo resetea con `.pq-bloque:has(+ .pq-cierre)` en su
  CSS (simple, hitos en escritorio, pasos). No se resetea lo que sostiene algo: un filete de abajo (contactos, hitos en
  celular), el recorrido de una animación (filas que se apilan) o el relleno de una tarjeta.
- `--pq-aire-hoja-fin`: al final de la hoja, antes del pie (160). Si la página termina con el cierre, no va.
- `--pq-hoja-sube`: cuánto sube la hoja sobre el hero (80).
- Mapa del sitio (bloque `sitemap`, como la vista Sitemap del mapa de arquitectura, sobre la hoja): `--pq-radio-fila` (13) para tarjetas y pastillas, `--pq-pliega` (24) para la flecha que pliega una sección, `--pq-dur-rapido` (.2 s) para los cambios chicos al señalar, `--pq-eje-velo-1`, `-2` y `-3` (el color del eje al 6, 11 y 18 %) para pastillas, secciones y el estado al señalar, y `--pq-eje-linea` para las líneas que unen el inicio con las secciones.
- `--pq-banner-alto`: alto del banner con campo de las páginas sin foto, sin contar lo que sube la hoja (`max(280px, 42svh)`, más bajo que el hero). El campo es el de la Sala de prensa y la Biblioteca (`src/compartido/campo/campo.js`); cada página elige su Forma y su tema en `campo` (capas o `e`). Sin `campo`, el banner queda como franja corta lisa.
- `--pq-e-1` a `--pq-e-10`: los espacios adentro de un componente (gap, márgenes, rellenos). 4, 8, 12, 16, 20, 24,
  32, 40, 48 y 56 a 1440, medidos en `--u`: valen eso en celular y crecen por encima de 1440. En celular, el componente
  que aprieta elige un paso más chico en su `@media`; no se escribe un número suelto. Los bordes de foco
  (`outline-offset`) y los filetes quedan en px fijos. Por rol: título de una pieza a su bajada `--pq-titulo-bajada` (`--pq-e-2`; el interlineado suma unos 4 px a la vista, y
  los títulos grandes, como los de las pantallas o los hitos en escritorio, llevan más); fila con
  filete `--pq-e-6` arriba y abajo; entre grupos de un bloque `--pq-e-10`; entre piezas chicas (ícono y texto, barras
  del indicador) `--pq-e-2`; filas de listas en celular `--pq-e-4`. El interior de los controles (campos, botones,
  chips) y las correcciones ópticas de 2 o 3 px no usan la escala.
- `--pq-primera`: el alto de la primera pantalla de la hoja (aire + nombre y bajada + el mismo aire). Lo mide
  `Apertura.astro`; no se escribe a mano. `--pq-hero-min` (40 svh) es el piso de la foto.

## Primera pantalla

Al cargar, la hoja muestra solo el nombre de la página y la bajada, con el mismo aire arriba y abajo, y la foto se
queda con el resto. Así no queda espacio muerto debajo de la bajada, sea de uno o de seis renglones, en escritorio o
en celular.

- Cómo: `Apertura.astro` mide desde el primer texto (el nombre, sin su relleno) hasta el último renglón de la bajada,
  le suma dos veces el aire de arriba y lo deja en `--pq-primera` del hero, con la clase `pq-hero--mide`. El hero
  mide `max(--pq-hero-min, 100svh - --pq-primera + --pq-hoja-sube)`. Se mide con `offsetTop` (no ve las animaciones)
  y se vuelve a medir solo si la apertura cambia de alto (ancho, llegada de la fuente) y la hoja todavía está abajo.
- La nota y los logos no cuentan: quedan debajo del borde y aparecen al bajar, con el revelado de siempre.
- La bajada no se revela con el scroll sino con la entrada de la página (renglones escalonados, 90 ms entre uno y
  otro): entera arriba del borde, atada al scroll quedaría a medio subir en reposo.
- Sin JS, el hero queda con el alto de cabecera del sitio (`--pf-campo-alto` + lo que sube la hoja).
- Con `100svh` la cuenta usa la pantalla con las barras del navegador a la vista: en el celular, al esconderse,
  sobra un poco de aire abajo, nunca falta.
- Las distancias internas de un componente se escriben en `--u` (`calc(12 * var(--u))`), así escalan con el resto.

## Tipografía

Titulares en Familjen Grotesk (`--f-display`), textos en DM Sans (`--f-body`). Un token por rol:

| Token | Rol | 1440 | Celular |
|---|---|---|---|
| `--pq-t-hero` | nombre sobre la foto (`?titulo-foto`) | 72 | 46 |
| `--pq-t-titular` | titulares fijos, de cards, de tarjetas del cierre | 20 | 18 |
| `--pq-t-titular-seccion` | titulares que abren un tramo (historia, cierre) | 32 | 26 |
| `--pq-t-seccion` | nombre de una sección del sitio en su panel (`secciones`) | 52 | 32 |
| `--pq-t-frase` | frase de la apertura, texto de las cards | 34 | 24 |
| `--pq-t-frase-2` | textos grandes que bajan en celular (años, frase de valores) | 34 | 20 |
| `--pq-t-texto` | textos de lectura | 24 | 17 |
| `--pq-t-nota` | nota de la apertura | 20 | 17 |
| `--pq-t-cifra` | años grandes | 64 | 40 |
| `--pq-t-cifra-chica` | años en la cabecera de la línea de tiempo | 32 | 28 |
| `--pq-t-cifra-grande` | cifras de un bloque de datos | 88 | 56 |
| `--pq-t-palabra` | palabras grandes (valores) | 72 | 36 |
| `--pq-t-rotulo` | rótulos en mayúscula y numeración | 14 | 13 |
| `--pq-t-interfaz` | textos de la interfaz (el indicador de posición de la pila) | 10 | 10 |
| `--pq-t-nombre` / `--pq-t-cargo` | persona | 16 / 14 | 14 / 12 |
| `--pq-t-legal` | el texto legal y su bajada | 15,5 | 15,5 |
| `--pq-t-ayuda` / `--pq-t-ayuda-t` | textos de ayuda que se abren al señalar algo (el cartel de los ODS) y su título (también los apartados del texto legal), en Familjen (a igual cuerpo se ve más chica que DM Sans) | 14 / 16 | 14 / 16 |

Tracking: `--pq-tracking-display` (-0,04 em) en tamaños grandes, `--pq-tracking-titular` (-0,03 em) en titulares,
`--pq-tracking-frase` (-0,01 em) en frases. Interlínea de frase: `--pq-interlinea-frase` (1,18). Texto legal: `--pq-interlinea-legal` (1,3), renglones juntos para leerlo en bloque.

## Velo

- `--pq-velo`: negro parejo al 20% sobre las fotos a sangre que llevan texto blanco (la pila). Nada de degradados del
  color del eje.
- `--pq-velo-degradado`: negro de abajo hacia arriba, para fotos muy claras. En prueba (`?velo=degradado`).

## Radios

- `--pq-radio`: superficies (la hoja, el bloque azul, la sección que sube encima). El radio de tarjeta del sitio, 26.
- `--pq-radio-foto`: fotos sueltas. El radio de media del sitio, 19.
- Fijos: no escalan desde 1440.
- Una foto dentro de una superficie toma el radio óptico: el de la superficie menos media calle (en el bloque azul,
  26 - 26 / 2 = 13). La cuenta geométrica (menos la calle entera) da casi 0 y la foto queda recta.

## Movimiento

- **Revelado Sube** (`--pq-rv-*`): cada renglón arranca cuando el texto asomó 4 svh, tarda 22 svh de scroll y el
  siguiente sale 4,5 svh después. De a palabras (titulares grandes, clase `pq-rv--palabras`): desde 15 svh, de a 5 svh,
  20 svh cada una. El segundo texto de una pieza llega `--pq-rv-segundo` (9 svh) después del primero.
- **Curvas**: `--pq-curva-sube` (revelado), `--pq-curva-entra` (fotos que llegan a su lugar), `--pq-curva-columna`
  (tarjetas que suben escalonadas), `--pq-curva-pega` con `--pq-dur-pega` (títulos que acompañan a la barra).
- **Planos**: el hero va a 0,15 de la velocidad de la página; las fotos se deslizan dentro de su marco; los titulares
  se pegan; las pilas (historia, lugares, cierre en celular) se apilan con la mecánica de la Lista apilada. Las
  animaciones `pq-prende` y `pq-apaga` de las pilas (encender el que llega, apagar el anterior) viven en
  `sistema/base.css`: cada pila declara su `--apagado` y sus rangos.
- **Entradas y alturas que cambian.** Una entrada atada al scroll (algo que sube, prende o crece al asomar) se calcula
  por dónde está el elemento en pantalla, no por si ya entró. Si algo de arriba cambia de alto con la página ya
  scrolleada (un desplegable que se abre, un acordeón, una imagen que carga tarde), lo de abajo baja, el navegador lo
  toma como si se hubiera vuelto a subir y la entrada se deshace: el texto se esconde a medias, las tarjetas bajan y
  queda un hueco. Pasa en todos los navegadores y en Safari se nota más. Acotar el `animation-range` no lo arregla.
  Cómo se procede (es lo que hace `fijarEntradas` en el JS de `Plantilla.astro` al tocar un desplegable):
  - Antes de cambiar el alto, las entradas de lo que sigue que ya empezaron (progreso mayor a 0) se cancelan con
    `animation.cancel()`: quedan en su estado final y ya no se atan al scroll. Las que todavía no asomaron siguen igual.
  - Las de recorrido continuo (paralaje de fotos, `pq-apaga`, pilas) no se tocan.
  - Se reconocen por el nombre del keyframe: tiene que llevar `sube`, `prende`, `crece`, `entra`, `filete`, `llega`,
    `traza`, `punto`, `riel` o `aleja` (la lista `ENTRADA` del JS). Una entrada nueva con otro nombre no queda fija:
    renombrarla o sumar la palabra a la lista.
  - Lo de adentro del bloque que crece se libera entero al primer toque (`pq-desplegables__lista--usada`).
  Un bloque que cambie de alto después de cargar llama a esto mismo antes del cambio: si tiene su propio script,
  con `window.pqFijarEntradas(el)`, donde `el` es lo que crece (así lo hace el acordeón del mapa). En Chrome el
  problema casi no se ve porque el navegador compensa el scroll (scroll anchoring); Safari no lo hace: probar ahí, o en
  Chrome con `overflow-anchor: none` en `html` y `body`.
  - Si hay una segunda tarjeta de color, ver [Acordeones y paralaje en Becas](#acordeones-y-paralaje-en-becas).
- **Límites de los fondos.** En las páginas de Comercial, Sostenibilidad, Empleo y Contacto,
  `sistema/solapes.css` deja el espacio de la apertura móvil en la bajada. Un margen inferior
  en el título fijo deja ver esa cantidad de texto cuando se suelta. El fondo que rellena el
  espacio entre bloques mide exactamente `--pq-aire` para respetar el borde de la última fila.
- **La foto del hero que salta en el iPhone.** En algunas páginas, en Safari y Chrome de iPhone, la foto del hero salta
  de a ratos al bajar: por uno a tres cuadros se dibuja en otro lugar y vuelve, mientras la hoja y la barra quedan
  quietas. Suele pasar en los primeros cientos de píxeles, mientras Safari esconde su barra de abajo. En escritorio no
  se ve. El código ubica bien la foto (medido cuadro a cuadro): es el iPhone el que arma mal, al cargar la página, la
  capa que la mueve con el scroll (`animation-timeline: scroll(root)`). Cualquier cambio en los estilos apenas termina
  de leerse la página la vuelve a armar bien; hecho más tarde, ya no sirve. Qué tiene una página para que le pase y
  otra no, no se encontró: no depende del contenido de los bloques, las fotos, el largo de la página, la barra ni las
  reglas `:has`. Cómo se procede:
  - Se arregla sin tocar el hero: en `DOMContentLoaded`, agregar y sacar una regla vacía (`insertRule` y `deleteRule`
    en la última hoja de estilos). No cambia nada de lo que se ve. Lo hace `Plantilla.astro`, así que lo tienen todas
    las páginas: no repetirlo en los bloques. Si estuviera en un bloque, solo lo tendrían las páginas que lo usan (pasó
    con el slider: Servicios andaba y las demás saltaban).
  - Para confirmar que es este caso, probar primero ese cambio vacío solo, como placebo. Cualquier prueba que borre o
    cambie reglas por JS al cargar también lo arregla y apunta a una causa falsa: la prueba que vale es la que deja los
    estilos como están.
  - Evitar `:root:has(...)` o `html:has(...)` en reglas que toquen la barra: junto con el fondo de la barra que baja,
    alcanza para que vuelva el salto aunque esté el cambio vacío al cargar. Marcar la página con una clase desde el JS
    del bloque (así lo hace la pila con `.pq-con-pila`).
  - El parpadeo solo se ve en el teléfono: probar en el iPhone, con un número nuevo en la dirección (`?v=N`) en cada
    prueba, porque Safari guarda la página anterior.

### Acordeones y paralaje en Becas

Al abrir o cerrar el primer acordeón cambia la posición de Experiencia UP. Aunque el marco acompañe
a la tarjeta, el navegador recalcula el paralaje y la imagen puede saltar dentro del marco. En WebKit
se vio al cerrar la primera respuesta, incluso con soporte para `interpolate-size`.

En páginas con `filas-segunda`, `Plantilla.astro` coordina tres movimientos.

- **Entrada del marco.** Si el toque interrumpe la entrada de la foto, los textos o el cierre,
  `fijarEntradas` termina el recorrido desde la posición visible con la curva y el tiempo del acordeón.
  Cada superposición conserva su propia línea de tiempo (`--pq-tapa` y `--pq-tapa-2`).
- **Alto del acordeón.** `moverDetalle` anima el alto real del `<details>` durante `--pq-dur-pega`
  (400 ms). `bloques/filas-segunda.css` desactiva la transición de `::details-content` para evitar
  un segundo cierre. Con movimiento reducido se conserva el comportamiento nativo.
- **Encuadre de la foto.** Antes de cambiar el alto, `moverDetalle` lee el `translate` visible de la
  imagen del bloque siguiente. Desde ahí vuelve al paralaje en 600 ms (1,5 veces la duración del
  acordeón, con `ease-in-out`). El último fotograma vacío deja que el scroll determine el encuadre
  final. Si hay otro toque durante la transición, se retoma desde el encuadre de ese instante.

Con el acordeón cerrado, el naranja del primer bloque puede rellenar las esquinas de la segunda
tarjeta aunque el radio sea correcto. `filas-segunda.css` prolonga el fondo marfil un radio detrás
de la curva con una sombra sin desenfoque.

**Cómo comprobarlo.** A 390 × 844, dejar el borde superior de `#datos-beca` a 90 px del borde de
la pantalla. Abrir y cerrar la primera respuesta. En cada cuadro, restar la posición vertical del
marco a la de la imagen. Esa diferencia debe cambiar suavemente. En la prueba de WebKit, el mayor
cambio al cerrar pasó de 10,16 a 0,57 px por cuadro. Comprobar las dos esquinas a simple vista,
el título fijo, dos toques rápidos y que el paralaje siga al scroll en ambos sentidos.

## Fotos

Las fotos propias de estas páginas viven en `profertil/pagina-eje-capas/media/`, en WebP, con nombre `<página>-<uso>`:

| Uso | Medida | Calidad | Ejemplo |
|---|---|---|---|
| Hero | 2400 × 1600 | 76 | `comunidad-hero.webp` |
| Hero en celular | 1000 × 667, se declara como `heroChica` en `capas/<eje>.mjs` | 72 | `comunidad-hero-chica.webp` |
| Card de filas | 1600 × 1778 | 76 | `comunidad-creciendo.webp`, `comunidad-mesa.webp` |

- El marco de la card recorta más que la foto (la foto entra con zoom y se corre con el scroll): el motivo va al centro
  y nada importante en el borde de arriba. Una foto con algo clave arriba (una mano levantada, un cartel) pierde eso.
- Para los programas comunitarios (Educar para Transformar, Mesa de Proyectos, Creciendo en Comunidad) las fotos salen
  del banco de los cuadernos 2026, no de la Sala de prensa: son actividades reales de cada programa. Club de Huertas
  sigue con las fotos de la huerta (`huerta-*.webp`).
- Página Comunidad (15/12/2026): hero con el encuentro de los 10 años de la Mesa de Proyectos, card de Creciendo en
  Comunidad con el grupo alrededor del mapa del barrio y card de Mesa de Proyectos con vecinas de las organizaciones.
  Reemplazan fotos genéricas de planta, oficina y campo. Desde el 16/12/2026 la card de Visitas a Planta usa
  `comunidad-visitas` (el grupo con cascos alrededor de la guía, en el depósito), en lugar de la de la Sala de prensa.
- Visitas a Planta: `visitas-01` (llegada en el colectivo), `visitas-02` (sala de control) y `visitas-03` (recorrida
  con cascos en el depósito), a 2000 de ancho y calidad 76, tal como llegaron (no hay originales más grandes).
  `comunidad-visitas` es el recorte vertical de `visitas-03` para la card: 1200 × 1333, sin agrandar.
- Mesa de Proyectos en Comunidad: desde el 16/12/2026 la card usa el brindis de las organizaciones (`mesa-brindis`,
  2000 × 1334, guardada tal cual llegó, ya en WebP). `comunidad-mesa` es su recorte vertical, 1200 × 1334, y reemplazó
  a la foto anterior de vecinas de las organizaciones (queda en el historial de git).
- Club de Huertas: `huertas-01` (el encuentro de docentes alrededor del fuego, vista de arriba), 2000 de ancho y calidad
  70 (con 76 pasaba los 400 KB por el detalle). `comunidad-huertas` es su recorte vertical para la card de Comunidad,
  1200 × 1333, que reemplaza a `huerta-cosecha` ahí (la página Club de Huertas sigue con sus `huerta-*`).
  `huertas-hero(-chica)` es el hero de la página (el encuentro con el cartel del Club y las papas en vasos): el original
  tiene 2000 de ancho, así que el hero quedó en 2000 × 1333 y no se agrandó a 2400.
- Visitas a Planta: `visitas-hero(-chica)` sale de `planta-052-planta-completa` (vista aérea con el cartel Profertil, el
  depósito y la ría) de la tanda Planta, a 2400 × 1600 y calidad 72 (con 76 pasaba los 400 KB).
  La card "Qué vas a conocer" pasa cinco fotos: `visitas-06` (grupo caminando), `visitas-04` (grupo con la guía),
  `visitas-02` (sala de control), `visitas-05` (celular en el micro) y `planta-ingeniero-white/18`. Las nuevas van a 2000 de
  ancho, calidad 76; los originales, en `01 Profertil/Fotos/Visitas a Planta/`.
- Becas ya usa fotos de Educar para Transformar (`becas-hero`, `becas-educar`).
- Mesa de Proyectos: `mesa-hero(-chica)`, `mesa-galeria-NN` (2000 de ancho, el número es el de la foto en el banco) y
  `mesa-hito-<año o tema>` (1200 de ancho, para la ventana de los hitos). Carteles, muro verde, plazas con juegos y el
  mural salen de los raw images del cuaderno en Figma (fotos reales que el banco no tenía). El mural va recortado a la
  pared pintada, sin la persona. El anfiteatro usa la foto real de la obra del escenario (la del cuaderno con el piso
  terminado es generada). Los cestos de residuos no tienen foto real y quedaron afuera de la lista.
- Creciendo en Comunidad: fotos del banco de los cuadernos, desde los originales de 4096 de ancho. `creciendo-hero(-chica)`
  (el grupo alrededor de la mesa con las hojas de colores) y cuatro `creciendo-pantalla-<tema>` para las fotos a pantalla
  completa, a 2400 × 1600 y calidad 76. El texto va a la izquierda: "encuentro" y "hoy" van recortadas para que las caras
  queden a la derecha, y tienen su versión vertical `-chica` (1200 × 1800, calidad 72) con la cara arriba del texto.
  "crecer-juntos" lleva en la `-chica` otra foto (cuatro mujeres abrazadas, recortada a las del medio): la tarjeta de la
  horizontal no entra en un recorte vertical. Como son dos fotos distintas, va sin `alt`. Los textos de estas fotos, hasta
  unos 175 caracteres, como en las portadas de eje: en celular quedan debajo de las caras.
  `creciendo-recorrido-primer-paso` y `creciendo-recorrido-mesa` (1600 × 1067) abren las dos piezas del recorrido. La del
  grupo con el mapa del barrio queda solo en la card de Comunidad (`comunidad-creciendo`).

**Las fotos de un programa, en dos formas.** `galeria` cuando hay muchas fotos variadas que se miran solas (Mesa de
Proyectos: obras, plazas y encuentros). `filas/pantalla` cuando son pocas y parecidas entre sí (Creciendo en Comunidad:
todas de encuentros en salón): cada una ocupa la pantalla y acompaña una idea del programa, con su Forma.

## Piezas

| Pieza | Recibe | Qué hace |
|---|---|---|
| `Revela` | `as`, `texto`, `corte?`, `class?`, `id?`, `aria-hidden?` | Revelado Sube. Pone `pq-rv`. |
| `Hero` | `titulo`, `foto`, `fotoChica?` | Foto lenta y nombre. Su alto sale de la primera pantalla. |
| `Hoja` | slot | La hoja marfil; contiene la página. |
| `Apertura` | `titulo`, `frase`, `nota?` | Nombre en la columna 1, frase y nota en la 3 y la 4. Mide la primera pantalla. |
| `Seccion` | `clase`, `titulo`, `id`, `grande?`, `style?`, slot | Grilla con el titular fijo; el contenido va en el slot. |
| `Marco` | `src`, `class?`, `provisoria?` | Foto que se desliza en su marco. |

## Sumar un tipo de bloque

Las páginas que vienen pueden traer tipos que todavía no tienen diseño en esta plantilla (hoy, ninguno).
Están en `PENDIENTES` de `bloques.mjs`: mientras estén ahí, una página que los use no se arma y el build dice cuál
falta.

Para sumar uno:

1. **Componente**: `bloques/<Nombre>.astro`. Recibe dos props:
   - `b`: el bloque de `contenido.mjs` (`tipo`, `id`, `titulo`, `variante?`, `items` y lo que el tipo traiga).
   - `e`: lo propio de la página en `paginas.mjs` (fotos y ajustes por página).

   Devuelve lo de adentro de la sección. La plantilla ya pone
   `<section class="pq-bloque pq-bloque--<tipo>" id="<id>" aria-labelledby="<id>-t">`, así que el bloque necesita un
   elemento con id `<id>-t`: su titular con `<Seccion>` (lo normal) o un título oculto (`class="pf-oculto"`).
2. **Estilo**: `bloques/<nombre>.css`, con solo los tokens. Lleva escritorio, tablet (1024) y celular (760), el
   movimiento dentro de `@media (prefers-reduced-motion: no-preference) { @supports (animation-timeline: view()) {...} }`
   y nada que dependa de una altura medida por JS. Las clases del bloque empiezan con `pq-` y su nombre.
3. **Registro**: una línea en `BLOQUES` de `bloques.mjs`, `{ tipo, variante?, componente, css }`, y sacarlo de
   `PENDIENTES`. Con `variante`, el registro solo sirve para esa variante (`secuencia/pasos` no usa el de los años).

Lo que tiene que cumplir:

- Todos sus textos con `<Revela>`; sus fotos con `<Marco>`.
- Tamaños, espacios, radios y colores con tokens (`tokens.css`): espacios internos con `--pq-e-*` según el rol (ver
  Aire), sin números sueltos. Si el bloque deja aire propio abajo, lo resetea cuando va antes del cierre
  (`.pq-bloque:has(+ .pq-cierre)`).
- Dos planos como mínimo, atados al scroll por CSS.
- Columnas con `--pq-col-*`: si el bloque tiene titular, va con `<Seccion>` y el contenido en `--pq-col-contenido`.
- Un comportamiento definido en celular (una columna) y con movimiento reducido (todo a la vista).
- Si cambia de alto después de cargar (abre, despliega, carga algo), fija las entradas de lo que sigue antes del
  cambio, como los desplegables (ver Movimiento, "Entradas y alturas que cambian"). Las entradas que suma llevan en el
  nombre del keyframe una de las palabras de `ENTRADA`.
- Si una página necesita algo propio (fotos, un corte de renglón), va en su entrada de `paginas.mjs`, no en el
  componente.

## Cambiar algo en todas las páginas

| Quiero cambiar | Dónde |
|---|---|
| Márgenes, medianil, columnas, aire, tamaños de letra, radios, curvas | `sistema/tokens.css` |
| Cómo se revela el texto | `piezas/revela.css` (y `revela.mjs` para cómo se parte) |
| El hero o la hoja | `piezas/Hero.astro`, `hero.css`, `Hoja.astro`, `hoja.css` |
| El titular de sección, su filete, cómo se pega | `piezas/Seccion.astro`, `seccion.css` |
| Las fotos en su marco | `piezas/Marco.astro`, `marco.css` |
| Un tipo de bloque | `bloques/<Nombre>.astro` y su CSS |
| "Seguí explorando" (hasta cinco enlaces, una fila; seis, 3 y 3; siete, 3 y 4 con las hijas abajo) | `bloques/Cierre.astro`, `cierre.css` |
| Fotos o ajustes de una sola página | `paginas.mjs` |

## Tipos de bloque

| Tipo | Qué trae (`b`) | Cómo se ve | Planos |
|---|---|---|---|
| `filas` | `items: [{ t, p, f }]`; `f` (o `e.fotos[t]`) puede ser una lista | el bloque azul: foto y texto, alternando. Con una lista de fotos, la card las pasa dentro de su marco: flechas redondas del color del eje, una a cada lado a media altura (las de los mapas), la que se va se achica y la que llega entra agrandada y se asienta, arrastre de costado (la mecánica del slider), sin fin y siempre para el mismo lado (cada foto se ubica con su distancia a la activa, como el slider); la que se va se achica antes de salir; fondo verde claro del eje (`--pe-2`) y fotos con el radio del marco; cada foto con su paralaje | foto fija que se desliza, texto que pasa, Se apila al irse |
| `filas/pantalla` | `items: [{ t, p, f, forma?, foco?, fChica?, alt? }]` | el componente Fotos a pantalla completa de la librería (modo Como páginas), el mismo de las portadas de eje con `data-fotos="paginas"` (Empleo y Formación): cada foto ocupa la pantalla con un filtro negro parejo y encima, centrados a la izquierda, la Forma con fondo (`forma`, de `src/lib/formas-con-fondo.mjs`, en `--pe-1`/`--pe-2` alternados), el título y el texto en tiza. Foto y texto son `position: fixed` y cada página es una ventana (`clip-path: inset(0)`) que los recorta: por eso el bloque no lleva la salida apilada de `filas` (moverlo soltaría lo fijo) ni el aire de 30svh que `filas` deja en celular antes de la sección siguiente, y nada que lo contenga puede llevar transform, filter ni contain. `foco` es el `object-position` de la foto. `fChica` (opcional) es una foto vertical para tablet y celular (hasta 900, el corte del bloque), cuando el recorte de la apaisada deja la cara detrás del texto; `alt` (opcional) describe la foto. En una misma página no va seguido de otro bloque `filas`: las dos transiciones usan la misma línea de tiempo y el segundo queda sin verse. Hoy, Cuidado ambiental y Creciendo en Comunidad (en lugar de la galería) | foto fija con paralaje al 20% del scroll, el borde de cada página cambia foto y texto por los siguientes, la sección siguiente sube encima |
| `secuencia/anios` | `items: [{ n, p, tipo?, icono? }]` | la historia: línea de tiempo a pantalla completa | pila de años con cabeceras como índice |
| `secuencia/pasos` | `items: [{ t, p }]` | un riel vertical de punto a punto; número en la col 2, paso en la 3 y la 4 | titular fijo, riel que se llena, punto y número que se encienden a mitad de pantalla |
| `valores` | `items`, `linea` | una fila por valor con filete: palabra a la izquierda y su número a la derecha, del mismo tamaño (otras variantes en prueba con `?valores=`) | titular fijo, la fila que cruza la mitad de la pantalla se enciende |
| `cifras` | `items: [{ n, t, fuente? }]` | una cifra por fila sobre un filete del color del eje: número en las cols 2 y 3, texto en la 4; en celular el filete va abajo (el titular ya lleva el suyo) | titular fijo, filete que se dibuja, número que llega más lento que su texto |
| `fichas/personas` | `items: [{ t, s, f? }]` | tarjetas con retrato, de a cuatro | tarjetas que suben escalonadas, retrato en su marco |
| `fichas/contactos` | `linea?`, `items: [{ s, t, href, externo?, mas? }]` | la línea en las cols 3 y 4, datos y línea en tamaño de texto de lectura; una fila por canal: rótulo en la col 2, dato grande con enlace en la 3 y la 4 | titular fijo, filas que suben escalonadas |
| `fichas/lugares` | `items: [{ t, s, c?, d?, tel?, href? }]` | pila de fichas: cabecera (qué es y nombre) y cuerpo (dirección, teléfono, capacidad). Variante `?lugares=mapa`: mapa al lado y todas las fichas a la vista, en letra chica y sin pila | pila con cabeceras como índice, la que llega se enciende |
| `fichas/mapa` | `items: [{ t, s, geo: [lat, lon], prov, c?, d?, tel?, href?, ajuste? }]` | mapa en las cols 2 y 3 (provincias del centro y el norte, `src/lib/mapa-argentina`, de Natural Earth, dominio público, sin atribución) y los lugares en la 4 como acordeón de un solo abierto: cerrado, qué es y nombre; abierto, capacidad, dirección y teléfono en `--pq-t-dato`. Tocar el mapa abre el lugar más cercano; abrir un lugar tiñe su provincia y marca su punto. Abrir es `grid-template-rows` 0fr a 1fr (anda en Safari, sin medir). Sin JS, todos abiertos. Flechas para pasar al lugar anterior o siguiente (solo con JS): en desktop y tablet juntas debajo del mapa, que se achica para dejarles lugar (`--pasos`); en celular a los costados; aparecen con el scroll al entrar en pantalla. En desktop la lista va un paso más chica en letra y aire, medida aprobada (a 1440: rótulo 12, nombre 16, dato 14, filas con 14 arriba y abajo, 4 entre líneas, 16 debajo de los datos; todo en `--u`). En celular, mapa arriba y lista debajo | titular fijo, lista fija al lado del mapa, contorno que se dibuja, puntos que aparecen de a uno, filas que suben |
| `desplegables` | `items: [{ t, p, i? }]` | `<details>` nativo: ícono (`i`, de `src/lib/iconos-eje/`) o número, tema y signo más; con ícono, el tema y el texto van pegados al ícono; sin ícono, el texto en las cols 3 y 4. El filete de abajo es una fila aparte | Titular fijo y filas que suben. Al primer toque se libera la lista del scroll y se fijan las entradas que ya empezaron. El alto pasa a `auto` con CSS. Sin `interpolate-size`, el JS usa desplazamiento y recorte. En [Becas](#acordeones-y-paralaje-en-becas) se animan el alto real y el encuadre de la foto. |
| `docs` | `items: [{ t, u? }]` | una hoja por documento, de a tres; sin `u` no es enlace y queda punteada (`data-sin-archivo`) | titular fijo, hojas que suben de izquierda a derecha |
| `lista` | `items: [{ t, p, i?, r?, e? }]` | una pieza por columna sobre un filete del color del eje: ícono, nombre, línea y flecha si es enlace; en celular el filete va abajo. Variante `datos`: de a dos en las columnas 3 y 4, con la línea en tamaño dato (datos prácticos cortos, como en Visitas a Planta) | titular fijo, piezas que suben de izquierda a derecha, filete que se dibuja |
| `lista/fotos` | `items: [{ t, p, f, r?, e? }]` | la lista de a tres con una foto chica (2:1, sin filete) que abre cada pieza: tres arriba y dos abajo entran en una pantalla (campañas de AgroHub). Con dos piezas queda libre la última columna (el recorrido de Creciendo en Comunidad). Mismo componente que `lista` más `lista-fotos.css`. En celular la foto va cuadrada al lado del nombre, en el lugar del ícono, y el filete abajo | los de la lista, más la foto que se desliza en su marco |
| `lista/normas-marcas` | `items: [{ marca: { src, alt, ancho, alto }, normas: [{ t, p }], alcance? }]` | un grupo por marca de certificación, en las cols 3 y 4 sobre un filete: la marca a la izquierda y, al lado, sus normas y el alcance. Ver [Marcas de certificación](#marcas-de-certificación) | titular fijo, grupos que suben, filete que se dibuja |
| `formulario` | `variante` (`turno`, `inscripcion`, `contacto`, `interferencias`), `linea?`, `gracias`, `boton?`, `campos?` | en escritorio, la página partida: a la izquierda el titular (`--pq-t-titular-seccion`, Familjen 600, el de los títulos que abren un tramo) y la línea, fijos; a la derecha los campos en dos columnas. Cada campo es una caja con un tinte del eje, sin borde, la etiqueta en mayúscula arriba y el control abajo (60 de alto mínimo); los grupos llevan un subtítulo chico. Calles iguales a lo ancho y a lo alto (8 a 1440): la ayuda y el error suman su margen solo cuando están. Los campos de cada variante están en el componente (`CAMPOS`); `campos` con objetos los pisa, una lista de nombres no. Controles del sistema: foco con borde de 2 en el color del eje (sin aro ni sombra), opciones de 2 o 3 valores con el Selector (radios reales, siempre una elegida, el indicador se ubica por CSS; la elegida se marca con el color del eje, sin negrita, para que al elegir no salte nada), aceptar términos con el Interruptor (casilla real), botón UI/Botón L en el color del eje. Validación nativa con mensajes propios junto a cada campo (`aria-describedby`, `aria-invalid`), solo al enviar y después al salir de cada campo; el foco va al primero con error. Sin envío real: al enviar bien, el mensaje de `gracias` (anunciado con `role=status`, recibe el foco) reemplaza al formulario. Errores y gracias cambian el alto: desde el primer intento las filas dejan de atarse al scroll (`pq-fo--usado`) y llama a `pqFijarEntradas`. El aire hasta la sección siguiente es relleno del formulario, no margen: el botón sube adentro sin que lo recorte la sección ni lo tape la siguiente, y con Se apila no asoma lo de atrás. En celular, una columna y el botón a todo el ancho | titular fijo, filas que suben escalonadas y el botón atado a la última fila (llega con los últimos campos) |
| `pila` | `items: [{ t, p, f, i? }]` (hasta seis) | pocas piezas del mismo peso (los servicios), sin titular a la vista (queda para lectores de pantalla). La sección es una superficie del color del eje (`--pe-1`) con las esquinas redondeadas (`--pq-radio`) y el margen de la grilla arriba y abajo. En una página con pila la barra no lleva fondo en ningún momento (la franja del color nunca baja; la clase `.pq-con-pila` que pone el JS de la pila en `<html>`, en `pila.css`, y no `:root:has(...)`: ver "La foto del hero que salta en el iPhone". Con `cards: "slider"` no hay pila y la barra baja como en las demás) y las tarjetas se pegan justo debajo de la barra, sin pisarla, hasta un margen del borde de abajo. Una tarjeta por pieza del alto de la pantalla menos la barra y el margen de abajo, a todo el ancho entre márgenes, con el radio de superficie: foto a sangre con el velo (`--pq-velo`, negro al 20%; `?velo=degradado` prueba `--pq-velo-degradado`), el título (`--pq-t-titular-seccion`) y el texto (`--pq-t-dato`) en tiza abajo en las cols 3 y 4. Arriba, centrado y fijo mientras dura la pila, el indicador: una barra por pieza, del ancho de su nombre (12 de aire a cada lado y 6 entre barras, a 1440) (vidrio claro, `--radio-control`, 24 de alto) con su ícono (`i`, de `src/lib/iconos-eje/`) y su nombre adentro, en `--pq-t-interfaz` y en caja baja; el indicador mide lo mismo que una tarjeta y se pega igual (la lista sube lo que mide), así se va con la última, que se llena de tiza mientras su tarjeta está arriba; el lleno lleva el mismo texto en el color del eje y se descubre con `clip-path`, así el color cambia justo en el borde. Tocar una barra lleva a su tarjeta (JS: solo el scroll, con el lugar de su marca; Lenis iría a la tarjeta pegada). Cada tarjeta tiene una marca quieta en su lugar sin pegar: la tarjeta pegada no avanza su línea de tiempo, la marca sí, y de ella salen el revelado del texto, el lleno y cómo se va la de abajo (`timeline-scope`). En celular el texto en una columna y las barras solo con el ícono. Sin líneas de tiempo o con movimiento reducido, tarjetas una debajo de otra y sin indicador | tarjetas que se pegan y se apilan (la de abajo se achica y se oscurece mientras sube la siguiente), texto que se revela al llegar, indicador quieto que se llena, foto que se desliza en su marco |
| `galeria` | `linea?`, `items: [{ f, alt, tono?, pos? }]` | el Carrusel de fotos de la librería (`c/carrusel.js`) a sangre de la hoja, debajo del titular y de su línea (cols 3 y 4). Su CSS y su JS salen de la librería al armar (`registro/carrusel.mjs`, `pieza("carrusel-fotos")`): un ajuste allá llega acá en el próximo build. Del sistema toma el radio de las fotos (`--pq-radio-foto`) y la pastilla "Arrastrá" en el color del eje. `tono` es el color promedio de la foto, que se ve mientras carga. El carrusel agranda cada foto (132% del marco) y recorta arriba y abajo: el encuadre va al 30% de alto para no cortar caras, y `pos` lo corrige foto por foto. Una galería por página (con dos, el JS del carrusel arrancaría dos veces cada una) | titular fijo, carrusel que sube al entrar, paralaje de cada foto en su marco al arrastrar |
| `hitos` | `linea?`, `items: [{ n?, t, p?, f?, tono? }]` | ver [Hitos con foto flotante](#hitos-con-foto-flotante) | titular fijo, filas que suben con su filete que se dibuja, ventana con la foto en un plano propio |
| `secciones` | `titulo`, `sin?: [ids]` | ver [Secciones en acordeón](#secciones-en-acordeón) | escena fija que el scroll hace avanzar de a una sección, foto que se abre por tiempo mientras la anterior se cierra, imagen que se corre en su marco |

## Piezas compartidas entre bloques

- **Hover**: solo con mouse (`@media (hover: hover)`), el color del eje se oscurece
  (`color-mix(in srgb, var(--pe-1) 72%, var(--ink))`, como en las portadas de eje). Sin subrayado.
- **Filetes de listas**: van en el elemento que sube con el scroll (no en el `li` quieto), así se mueven con su texto.
- **Recortes**: la hoja no recorta (`overflow`) nada. En el iPhone, lo pegado (sticky) dentro de una caja que recorta y
  tiene radio tiembla. Si un bloque necesita recortar, recorta su propia lista (como `cifras`).
- **Íconos**: `src/lib/iconos-eje/<nombre>.svg`, del kit de marca, con `currentColor` y ids con prefijo.

- `--pq-t-cifra-grande` (88 a 1440, 56 en celular): los números de `cifras`.
- `pq-prende` y `pq-apaga` (`sistema/base.css`): encender y apagar en las pilas (historia y lugares).
- Después del bloque azul con Se apila, todo bloque va encima del azul y con fondo, también en el aire entre bloques
  (`filas.css`): si la sección que lo tapa es más corta que una pantalla, el azul sigue quieto abajo y asomaba.
- La corrección de aire del bloque que sigue a la historia mira solo la historia (`.pq-bloque--secuencia:has(> .pq-hitos)`):
  un bloque que sigue a `secuencia/pasos` tiene el aire de siempre.
- **Nunca dos filetes juntos debajo de un titular.** En celular el titular fijo lleva su filete, así que la lista que
  viene abajo no arranca con otro. Dos maneras, según el bloque:
  - Filas con borde (contactos, desplegables, valores): la primera fila no lleva el de arriba.
  - Filetes que se dibujan con el scroll (`cifras`, `lista`): en celular el filete pasa abajo de cada pieza
    (`::before` con `top: auto; bottom: 0`), así la última cierra la lista. Abajo, el dibujo arranca cuando asoma el
    filete y no la pieza (`animation-range: contain 0% contain 40%`): si no, llega a la pantalla ya dibujado.
  En escritorio el titular va en la columna 1 sin filete, y los filetes quedan arriba de cada pieza. Todo bloque nuevo
  con filetes tiene que resolver esto en celular.

## Marcas de certificación

Bloque `lista/normas-marcas`, en Certificaciones. Sigue el manual de uso de la marca de Bureau Veritas Certification
(versión 13, 27/10/2023).

- **Archivo**: el SVG sale del PDF vectorial que entrega Bureau Veritas, con los colores de su PNG y recortado al borde
  del marco. El fondo blanco es parte de la marca: no se quita ni se funde con el marfil. Solo rojo y gris.
- **Una marca, varias normas**: ISO 9001, 14001 y 45001 vienen en una sola pieza. No se divide, no se recorta y no se
  repite por norma.
- **Tamaño**: 200 px de ancho y hasta 250 en pantallas grandes (a 1440, 200; desde 1800, 250). No se achica en tablet
  ni en celular.
- **Zona de protección**: un décimo del ancho de la marca (20 px a 200) libre de texto y filetes. El manual la escribe
  como la mitad del alto del bloque rojo y la dibuja como un décimo del ancho: se respeta la mayor.
- **Alcance**: si la certificación no cubre toda la organización, los procesos y sitios van escritos al lado de la
  marca, sin desplegables ni enlaces. El texto tiene que coincidir con el certificado vigente.
- **Nunca**: logos de organismos de acreditación, enlaces en la marca, ni la marca en fichas o fotos de producto.

## Hitos con foto flotante

Bloque `hitos` (`bloques/Hitos.astro`, `hitos.css`, registrado en `registro/programas.mjs`). Nació para las páginas de
programas comunitarios (Mesa de Proyectos primero), que tienen que leerse distintas al resto de las páginas de eje.

**Qué es.** Titular fijo y un hito por fila sobre un filete, como `simple`: el año en la columna 2 (`--pq-t-cifra-chica`,
Familjen, color del eje) y en la 3 y la 4 el hito (`--pq-t-frase`) y su texto (`--pq-t-nota`). Si el hito no tiene
año (`n`), va su número como rótulo, para que no se lea como una fecha. La foto de cada hito no está en la fila: aparece
en una ventana chica (4:3, 200 de ancho y nunca menos de 160 px, `--pq-radio-foto`) para acompañar la lectura sin taparla. Las fotos se
piden al cargar la página (sin `loading="lazy"`): si esperaran a verse, la ventana aparecería vacía. Cada hito
lleva foto real; si no hay, el hito no va (una ventana que a veces no aparece se lee como una foto rota).

**Con mouse** (`(hover: hover) and (pointer: fine)`):
- Al entrar en la lista aparece la ventana junto al cursor (crece de .6 a 1 y se funde, desde la esquina de abajo).
- Sigue al cursor con retardo: 16% del camino por cuadro, medido en tiempo (igual a 60 o 120 Hz). Va 20 arriba del
  cursor y centrada en él, pero encerrada en la columna del año: en horizontal no sale de entre el borde de la lista y
  24 antes del texto, así nunca tapa el hito ni su bajada. Con el cursor sobre el texto queda apoyada contra ese borde.
  Si arriba no entra, pasa abajo del cursor; nunca va debajo de la barra.
- Se inclina hasta 6° según hacia dónde y qué tan rápido va (`dx * .05`), y vuelve a 0 al frenar.
- Al pasar al hito siguiente la ventana se queda donde está: solo cambia la foto. La nueva entra de abajo hacia arriba
  (`clip-path`) sobre la anterior, con un leve acercamiento (1,12 a 1), 560 ms con `--pq-curva-entra`.
- Un hito sin foto esconde la ventana mientras está activo; vuelve con el siguiente que tenga.
- El hito activo se enciende en el color del eje (nombre y filete) y los demás bajan a .32 de opacidad.
- Con la rueda, el cursor queda quieto y la lista pasa por debajo: el hito activo se vuelve a elegir con
  `elementFromPoint` una vez por cuadro de scroll (solo elige, no mueve nada).
- La ventana vive en `<body>` mientras dura este modo: `position: fixed` no puede quedar dentro de algo que se
  transforma (la hoja, las filas que suben).

**Con el dedo** (sin hover), el equivalente táctil:
- El hito activo es el que cruza la mitad de la pantalla (`IntersectionObserver` con `rootMargin: -50% 0 -50% 0`). Se
  enciende igual que con mouse y los demás se apagan.
- La ventana va al final de la lista, en las columnas 3 y 4 alineada a la derecha (46% del ancho, hasta 220), y se pega
  abajo de la pantalla con `position: sticky; bottom: 20px` (más el área segura). La mueve el navegador, no el JS (regla
  del celular: nada que acompañe al scroll lo mueve el código).
- Cambia de foto igual que con mouse. Antes de que la lista llegue a la mitad de la pantalla, escondida; después de la
  última fila queda en su lugar, debajo de la lista, con la última foto.
- Se eligió esto y no tocar para abrir la foto en la fila porque no cambia el alto de nada (no hay que fijar entradas,
  ver Movimiento) y funciona solo leyendo, sin pedirle un gesto a nadie.

**Sin JS** no hay ventana: la lista se lee entera. **Con movimiento reducido** la ventana va pegada al cursor, sin
inclinarse ni crecer, y la foto cambia sin animar. La ventana es decorativa (`aria-hidden`): el texto del hito ya dice
lo que muestra.

**Planos**: titular fijo; filas que suben atadas al scroll (`pq-hf-sube`, 12 svh, 48 px en celular) con el filete que
se dibuja (`pq-hf-filete`); la ventana, encima de todo. En celular el filete va abajo de cada hito (regla de filetes).

**Contenido** (Mesa de Proyectos, `contenido/sostenibilidad.mjs`): los hitos y textos salen del cuaderno Mesa de
Proyectos 2026 en Figma (`Xq4XYTaJsvoO00gooFClZF`, páginas 02 a 17). Los años que el cuaderno no da salen de las notas
de Novedades (anfiteatro 2017, monumento 2024, diez años 2025). Lo que no tiene fecha en ninguna fuente va en un
segundo bloque `hitos` sin `n`, numerado ("Más proyectos de la Mesa"): no se inventan años.

## Secciones en acordeón

Bloque `secciones` (`bloques/Secciones.astro`, `registro/secciones.mjs`). Es el componente Secciones en acordeón de la
librería (`c/secciones-acordeon.js`), una variante `split-sticky` de la ficha de abajo. Sirve para presentar todas las
secciones del sitio en un solo momento de la página.

- **Contenido**: sale de `menu-sitio.js` (nombre, bajada breve, foto, páginas y links). No se escribe en la página. El
  color de cada sección, su portada y la foto de Novedades están arriba del componente.
- **Grilla**: panel en las columnas 1 y 2, fotos en la 3 y la 4, con el margen de la grilla en los cuatro lados y pegado
  debajo de la barra. En celular, fotos arriba (46% del alto) y panel abajo.
- **Fotos**: la pila siempre mide lo mismo. La abierta mide el alto de la pila menos las tiras (5svh cada una) y las
  calles (`--pq-e-2`). Lo que cede una es lo que
  gana la otra. Nada anima el alto: se ubican con `translate` y se recortan con `clip-path`. Las cerradas llevan un velo
  negro al 45%.
- **Movimiento**: por tiempo, no atado al scroll. Cada 55svh de scroll cambia la sección y la animación corre sola hasta
  el final (900 ms, `--ease`): donde se frene, hay una sección completa. Se anima un solo valor, `--pf-se-a` (la sección
  activa, registrada con `@property`), y de él salen fotos, velo y anillo: si el cambio se interrumpe, sigue desde donde
  está y las calles no se abren ni se pisan.
- **Texto**: no lleva `<Revela>`, porque la escena está quieta y no hay scroll que lo revele. Cambia por tiempo (520 ms,
  `--curva-vista`) junto con la foto y el color del panel: el nombre sale hacia arriba, las páginas hacia abajo, y el botón no se mueve.
- **JS**: elige la sección con `IntersectionObserver` y lleva el scroll a una sección al tocar su tira. No mide por cuadro.
- **Con movimiento reducido o sin JS**: una sección debajo de otra, foto y texto completos.

# Ficha Técnica: Carruseles Sticky con Scroll Transforms (Framer Motion)

> **En esta plantilla.** La ficha está escrita en términos de Framer Motion (`useScroll`, `useTransform`, `useSpring`),
> pero la plantilla E no carga React ni librerías en el navegador, y la regla 3 pide que lo que se mueve con el scroll
> lo mueva el navegador. Acá cada variante se arma con CSS: `useScroll` sobre la pista es `view-timeline` (o
> `scroll()`) en el contenedor exterior, `useTransform` es un `@keyframes` con `animation-timeline` y
> `animation-range`, y el suavizado de `useSpring` ya lo da Lenis en escritorio. El JS solo mide (por ejemplo, el
> ancho del track para el recorrido de `horizontal-rail`) y solo si cambia el ancho. Las invariantes 1 a 4 valen tal
> cual; la 2 coincide con "la hoja no recorta" de Piezas compartidas entre bloques.

## 1. Propósito del Módulo
Definir patrones de carruseles y secuencias de cards impulsadas por scroll vertical (`useScroll` + `useTransform`) sobre contenedores fijados (`position: sticky`), asegurando comportamiento predecible, rendimiento en GPU y compatibilidad con sistemas de plantillas web.

---

## 2. Variantes Soportadas (Taxonomía Modular)

| Variante | Comportamiento de cards | Uso recomendado | Parámetros clave |
| :--- | :--- | :--- | :--- |
| **`horizontal-rail`** | Track horizontal se desplaza (`x`) mientras la sección está fijada (`sticky top-0 h-screen`). | Galerías, portafolios, tiras de casos o colecciones con lectura lateral. | Altura de pista (`h-[...vh]`), rango de `x` (`0%` a `-N%` o píxeles calculados). |
| **`stacked-deck`** | Cards superpuestas (`sticky` con offset `top` o capas absolutas) que escalan (`scale`), rotan o salen por tramos. | *Features*, pasos narrativos, historias o comparativas secuenciales. | Rangos `[start, mid, end]` por índice, `scale`, `rotate`, `opacity`. |
| **`split-sticky`** | Columna lateral fija (título, índice, copy o indicador) mientras la columna o track opuesto avanza con el scroll. | Secciones editoriales, metodologías, *showcases* con contexto persistente. | Columna `sticky` + contenedor de cards con `useScroll` sobre el padre. |
| **`viewport-scrub`** | Transformaciones continuas (`rotate`, `scale`, `x`, `y`) según la posición de cada card dentro del *viewport*. | Micro-dinámica en cards individuales sin bloquear todo el bloque en `sticky`. | `target` en la card/sección + `offset: ["start end", "end start"]`. |

---

## 3. Reglas Arquitectónicas (Invariantes Obligatorias)

1. **Separar pista y *viewport* fijo:**
   * Contenedor exterior (`trackRef`): define la duración del scroll (`h-[250vh]`–`h-[500vh]`, `position: relative`).
   * Contenedor interior (`sticky top-0 h-screen`): ancla la escena visible durante el recorrido.
2. **Prohibido `overflow: hidden` en ancestros de `sticky`:**
   * Ningún padre externo al elemento `sticky` debe tener `overflow: hidden` o `overflow-x: hidden` (rompe el *stickiness*).
   * Colocar `overflow-hidden` o `overflow-x-clip` **solo** en el wrapper `sticky` o en un contenedor interno.
3. **Propiedades animables prioritarias:**
   * Priorizar `x`, `y`, `scale`, `rotate` y `opacity` (`will-change-transform` cuando aplique).
   * Evitar animar `width`, `height`, `top`/`left` en cada *frame* de scroll.
4. **Cálculo de recorrido sin huecos finales:**
   * En `horizontal-rail`, calibrar la distancia de `x` según el ancho total de las cards, gaps y ancho visible del contenedor, ajustando la altura (`vh`) para que la velocidad de avance se sienta natural y no acelerada.
5. **Suavizado opcional:**
   * Si se busca amortiguar micro-saltos en trackpads, encadenar `useSpring(scrollYProgress, ...)` antes de `useTransform`.

---

## 4. Contrato de Props para Plantillas Web

Cada componente de carrusel *sticky* en el sistema de plantillas debería aceptar una interfaz limpia y desacoplada del contenido:

```ts
export interface StickyCarouselItem {
  id: string;
  title: string;
  description?: string;
  mediaSrc?: string;
  meta?: string;
}

export interface StickyCarouselConfig {
  variant: "horizontal-rail" | "stacked-deck" | "split-sticky";
  items: StickyCarouselItem[];
  scrollHeightVh?: number; // Ej: 280, 360
  smoothScroll?: boolean;   // Aplica useSpring sobre scrollYProgress
}
```
