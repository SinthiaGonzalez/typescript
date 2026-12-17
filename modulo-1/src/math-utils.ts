/**
 * Calcula la media aritmética de una lista de números.
 * Devuelve null si la lista está vacía, porque la media no existe.
 */
export function calcularMedia(datos: number[]): number | null {
  if (datos.length === 0) {
    return null;
  }
  let suma = 0;
  for (const dato of datos) {
    suma += dato;
  }
  return suma / datos.length;
}

/**
 * Calcula la mediana: el valor central de la lista ordenada.
 * Con una cantidad par de elementos, devuelve la media de los dos centrales.
 * No modifica la lista original. Devuelve null si está vacía.
 */
export function calcularMediana(datos: number[]): number | null {
  if (datos.length === 0) {
    return null;
  }

  const ordenados = [...datos].sort((a, b) => a - b);
  const mitad = Math.floor(ordenados.length / 2);

  if (ordenados.length % 2 === 0) {
    return (ordenados[mitad - 1] + ordenados[mitad]) / 2;
  }
  return ordenados[mitad];
}

/**
 * Calcula la desviación estándar poblacional: cuánto se alejan
 * los datos de la media, de promedio. Devuelve null si la lista está vacía.
 */
export function calcularDesviacionEstandar(datos: number[]): number | null {
  const media = calcularMedia(datos);
  if (media === null) {
    return null;
  }

  let sumaCuadrados = 0;
  for (const dato of datos) {
    sumaCuadrados += (dato - media) ** 2;
  }
  return Math.sqrt(sumaCuadrados / datos.length);
}

/**
 * Devuelve los datos sin los valores atípicos.
 * Un valor es atípico si se aleja de la media más de `limite`
 * desviaciones estándar (por ejemplo, limite = 2).
 * No modifica la lista original.
 */
export function filtrarAtipicos(datos: number[], limite: number): number[] {
  if (!Number.isFinite(limite) || limite <= 0) {
    throw new RangeError(`El límite debe ser un número mayor que 0 y se recibió: ${limite}`);
  }

  const media = calcularMedia(datos);
  const desviacion = calcularDesviacionEstandar(datos);

  // Lista vacía: no hay nada que filtrar.
  if (media === null || desviacion === null) {
    return [];
  }
  // Todos los valores son iguales: ninguno es atípico.
  if (desviacion === 0) {
    return [...datos];
  }

  return datos.filter((dato) => Math.abs(dato - media) <= limite * desviacion);
}
