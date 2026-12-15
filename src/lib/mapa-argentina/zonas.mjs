// Atención regional. Los polígonos del mapa publicado (imagen de 701 × 800, hotspots-image-15936)
// están ajustados al viewBox de mapa.mjs. Los cortes internos son orientativos. Cuando el límite
// coincide con una provincia usamos su contorno, también para el área que responde al toque.
// https://www.profertil.com.ar/index.php/productos-y-servicios/atencion-regional
// Cada punto identifica una zona en el dibujo, no la ubicación de una oficina.
export const ZONAS = {
  1: { punto: [674, 449], izquierda: true, provincias: ["W", "N", "E"] },
  2: { punto: [665, 721] },
  3: { punto: [552, 798], izquierda: true },
  4: { punto: [754, 945], izquierda: true },
  5: { punto: [460, 673], izquierda: true, provincias: ["D"] },
  6: { punto: [401, 210], izquierda: true, provincias: ["Y", "A", "T", "K", "G", "F", "J"] },
  7: { punto: [678, 857] },
  8: { punto: [550, 605] },
};

// Bordes comunes de las zonas vecinas, de norte a sur o de oeste a este.
const cordoba = [[529, 442], [517, 516], [521, 596], [516, 680], [508, 703], [510, 732]];
const rosario = [[581, 442], [573, 512], [586, 530], [568, 592], [589, 646], [649, 659]];
const santaFe = [[649, 659], [614, 683], [589, 708], [576, 745]];
const norte = [[576, 745], [620, 755], [650, 759], [687, 748], [720, 758]];
const oeste = [[466, 876], [518, 859], [545, 839], [565, 831], [588, 830], [638, 810], [675, 809], [720, 758]];
const sudeste = [[560, 997], [579, 991], [599, 974], [587, 946], [628, 922], [644, 930],
  [687, 935], [715, 924], [752, 921], [755, 906], [784, 902], [794, 858], [850, 851]];
const vuelta = (borde) => [...borde].reverse();

// El recorte con las provincias evita que los trazos se salgan a la costa o a otra jurisdicción.
export const RECORTES = [
  { provincias: ["M"], areas: { 6: [[100, 580], [370, 580], [370, 836], [100, 836]] } },
  { provincias: ["X", "S", "L", "B", "C"], areas: {
    1: [[590, 350], ...rosario, [665, 679], [728, 710], [780, 710], [780, 350]],
    2: [...santaFe, ...norte, [748, 714], [728, 710], [665, 679]],
    3: [[510, 732], ...norte, ...vuelta(oeste), [466, 778], [495, 778], [504, 766]],
    4: [...sudeste, [850, 1050], [590, 1060]],
    5: [[390, 442], ...cordoba, [504, 766], [495, 778], [466, 778], [466, 836], [390, 836]],
    7: [...oeste, [748, 714], [850, 714], ...vuelta(sudeste), [503, 1010], [460, 1017]],
    8: [...cordoba, ...vuelta(santaFe), ...vuelta(rosario)],
  } },
];
