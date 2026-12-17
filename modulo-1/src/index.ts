import {
  calcularDesviacionEstandar,
  calcularMedia,
  calcularMediana,
  filtrarAtipicos,
} from "./math-utils.js";

// Tiempos de respuesta de un servidor, en milisegundos.
// El último valor (980) es un pico anómalo.
const tiemposRespuesta: number[] = [120, 130, 125, 118, 122, 127, 119, 124, 121, 980];
const listaVacia: number[] = [];
const valoresIguales: number[] = [7, 7, 7];

/** Muestra un número con 2 decimales, o un aviso si no hay valor. */
function formatear(valor: number | null): string {
  if (valor === null) {
    return "sin datos";
  }
  return valor.toFixed(2);
}

console.log("=== Tiempos de respuesta ===");
console.log("Datos:      ", tiemposRespuesta);
console.log("Media:      ", formatear(calcularMedia(tiemposRespuesta)));
console.log("Mediana:    ", formatear(calcularMediana(tiemposRespuesta)));
console.log("Desviación: ", formatear(calcularDesviacionEstandar(tiemposRespuesta)));

const sinAtipicos = filtrarAtipicos(tiemposRespuesta, 2);
console.log("Sin atípicos (límite 2):", sinAtipicos);
console.log("Media sin atípicos:     ", formatear(calcularMedia(sinAtipicos)));

console.log("\n=== Casos límite ===");
console.log("Media de []:          ", formatear(calcularMedia(listaVacia)));
console.log("Mediana de []:        ", formatear(calcularMediana(listaVacia)));
console.log("Atípicos de []:       ", filtrarAtipicos(listaVacia, 2));
console.log("Mediana par [1,3,5,7]:", formatear(calcularMediana([1, 3, 5, 7])));
console.log("Atípicos de [7,7,7]:  ", filtrarAtipicos(valoresIguales, 2));

try {
  filtrarAtipicos(tiemposRespuesta, -1);
} catch (error) {
  // En modo estricto, 'error' es 'unknown': hay que comprobar su tipo antes de usarlo.
  if (error instanceof RangeError) {
    console.log("Límite negativo:      ", error.message);
  }
}
