# Cursor del sitio

Un punto que sigue al mouse y un halo más transparente que lo persigue con un poco de retraso, tomados del punto del
mapa de Ubicación y logística. Al pasar sobre algo tocable el halo crece y el punto se achica; al hacer clic sale una
onda desde el punto. El punto nunca sale del halo: si el halo se queda atrás, el punto lo arrastra.

- Código: `cursor.css` y `cursor.js` en esta carpeta. El HTML de las páginas no lleva nada.
- Probador: `/profertil/cursor/` (todas las variantes y fondos, con ajustes en vivo y el CSS de lo que cambió).
- Solo con mouse (`hover: hover` y `pointer: fine`). En celulares y tabletas no se arma.
- Con movimiento reducido el halo no se estira ni se retrasa.

## Estado

Es un experimento: hoy va solo en el probador. Para llevarlo a todo el sitio, en `src/middleware.mjs`:

```js
const CURSOR_EN_TODO_EL_SITIO = true;
```

El middleware lo suma en línea al final del `<head>` de cada página que arma Astro. Las páginas que se publican tal
cual desde `profertil/` (experimentos, librería) no pasan por ahí: si alguna lo necesita, carga los dos archivos.

## Variantes y dónde van

El cursor mira lo que hay bajo el mouse. Manda, en este orden:

1. `data-cursor="<variante>"` en el elemento o en un padre.
2. La lista `VARIANTES` de `cursor.js` (selectores de abajo).
3. Los links: con `download` o con extensión de archivo, **descargar**; a otro dominio, **externo**.
4. Lo tocable (`TOCA`): **toca**.

| Variante | Qué hace | Dónde va hoy |
|---|---|---|
| toca | Halo crece con aro, punto se achica | Links, botones, `summary`, `label`, `select`, roles de botón y pestaña; tarjetas de documento (`.pf-doc`), cabeceras de la Sala de prensa (`.pf-ct-cab`), zonas de contacto (`.pq-zonas [data-zona]`), mapa de lugares |
| arrastrar | Halo grande de vidrio con flechas | Carrusel de filas (`.pq-carrusel__tira`), slider de las páginas de eje (`.pq-sl__ventana`), bolsa 3D de Productos (`.pr-bolsa3d`), hero de Novedades (`#pf-dest`). Al apretar el halo se cierra |
| ampliar | Halo grande de vidrio con un más | Fotos de la Sala de prensa (`.pf-fo__b`) |
| descargar | Halo de vidrio con flecha hacia abajo | Links con `download` o a un archivo (PDF, ZIP, imágenes, planillas) |
| externo | Halo de vidrio con flecha en diagonal | Links a otro dominio |
| copiar | Halo de vidrio con dos hojas; al hacer clic pasa a tilde 1,4 s | `.pf-copiar` (contactos de las portadas, Sala de prensa), `.pf-v-copiar` (visor de la Biblioteca), botones con `aria-label` que empieza con "Copiar" (Nota, visor, Sala de prensa) |
| info | Halo de vidrio con una i | Cuadrados de los ODS en las filas de enlaces (`.pq-fila__ods-i`) |
| texto | El punto pasa a una línea vertical del alto de la letra (1,4 veces el cuerpo), sin halo | Campos de texto y áreas (no casillas, radios, rangos ni botones), `contenteditable`, texto del visor de PDF (`.textLayer span`) |
| oculto | No se ve | `iframe`, `video` con controles y el pie Urea que revela (`.pf-pie__revela`), que dibuja su propio círculo |
| imán | El punto se va hacia el lugar más cercano del mapa | Mapa de Ubicación y logística, cuando marca un lugar (`.pq-mapa__punto.pq-mapa--encima`) |

Una variante nueva: su clase `pf-cur--<nombre>` en `cursor.css`, su ícono en `ICONOS` si lleva y su selector en
`VARIANTES`. Para una pieza puntual alcanza con `data-cursor` en el HTML.

### Lugares revisados que podrían sumar variante

- Videos de fondo sin controles: hoy van como fondo de foto (vidrio); si alguno se pudiera pausar, podría llevar un ícono de reproducir.
- Persiana del menú y cajón: van de vidrio (ver abajo); no llevan variante propia.

## Color y fondo

- **Color de la sección**: el punto y el halo toman `--sel-fondo`, `--pe-1` o el azul, en ese orden.
- **Sobre color**: si no contrasta con el fondo (menos de 2,2), pasa a tiza o a tinta, la que contraste más. Lee
  también la capa que pintan los botones en el hover (`::before` o `::after`).
- **Vidrio**: tiza con halo esmerilado y sin sombra. Va sobre fotos, video y fondos con imagen (también fotos que no
  reciben el mouse, como las de los carruseles), siempre en el menú (`.pf-barra`, `.pf-nl`) y en todas las variantes
  con ícono. Cualquier otra zona lo pide con `data-cursor-fondo="vidrio"`.
- **Modo blanco** (`data-cursor-modo="blanco"` en `<html>`): blanco con fusión por diferencia en los fondos lisos.
  Sobre fotos, menú e íconos sigue de vidrio, porque invertido sobre tonos medios desaparece. No calcula contraste.
- Durante la transición entre páginas el cursor no se ve.

## Ajustes

Variables de `.pf-cur` en `cursor.css` (el probador las mueve en vivo):

| Variable | Valor | Qué regula |
|---|---|---|
| `--pf-cur-punto` | 10px | Diámetro del punto |
| `--pf-cur-halo` | 34px | Diámetro del halo en reposo |
| `--pf-cur-halo-alfa` | .18 | Relleno del halo |
| `--pf-cur-crece` | 1.75 | Halo sobre algo tocable |
| `--pf-cur-achica` | .7 | Punto sobre algo tocable |
| `--pf-cur-grande` | 2 | Halo con ícono |
| `--pf-cur-retraso` | 70 | Cuánto tarda el halo en alcanzar al punto (ms) |
| `--pf-cur-masa` | .5 | Cuánto se estira el halo al moverse (0: nada) |
| `--pf-cur-vidrio-blur` | 6px | Desenfoque del vidrio |
| `--pf-cur-vidrio-tinte` | .29 | Relleno tiza del vidrio |
| `--pf-cur-vidrio-luz` | 1 | Brillo de lo que queda detrás |
| `--pf-cur-vidrio-sat` | 1 | Saturación de lo que queda detrás |
| `--pf-cur-vidrio-aro` | .7 | Aro del vidrio |

## Rendimiento

Medido con el procesador 6 veces más lento en Ubicación (mapa), Servicios (fotos y slider) y Novedades (hero), con el
mouse en zigzag: 59 a 60 cuadros por segundo con y sin cursor, 0,1% de cuadros lentos como máximo. El bucle se apaga
con el mouse quieto, solo reescribe lo que cambió y no usa variables CSS por cuadro. El fondo se mide al entrar a un
elemento y cada 90 ms mientras el mouse se mueve, no en cada cuadro.
