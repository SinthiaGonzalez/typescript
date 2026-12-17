/**
 * Forma estándar de todas las respuestas de la API.
 * `T` es el tipo de los datos, que cambia según el recurso pedido.
 */
export interface RespuestaAPI<T> {
  codigoEstado: number;
  exito: boolean;
  datos: T;
  errores?: string[];
}
