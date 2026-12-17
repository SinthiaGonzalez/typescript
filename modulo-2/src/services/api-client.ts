import type { RespuestaAPI } from "../domain/types/index.js";
import type { Validador } from "../domain/validadores.js";
import { baseDeDatos } from "./base-de-datos.js";

/** Error de la API. Lleva la respuesta completa, que también cumple RespuestaAPI. */
export class ErrorAPI extends Error {
  readonly respuesta: RespuestaAPI<null>;

  constructor(codigoEstado: number, errores: string[]) {
    super(`Error ${codigoEstado}: ${errores.join(" ")}`);
    this.name = "ErrorAPI";
    this.respuesta = { codigoEstado, exito: false, datos: null, errores };
  }
}

export interface OpcionesPeticion {
  /** Retardo simulado de la red, en milisegundos. */
  latenciaMs?: number;
}

/** Devuelve una promesa que se resuelve pasados `ms` milisegundos. */
function esperar(ms: number): Promise<void> {
  return new Promise((resolver) => setTimeout(resolver, ms));
}

/**
 * Simula una petición GET a la base de datos.
 *
 * Es genérica: `T` es el tipo del recurso pedido, y `validar` comprueba en
 * tiempo de ejecución que los datos lo cumplen. Así el tipo de la respuesta
 * es fiable sin usar `as`.
 *
 * - Éxito: se resuelve con una `RespuestaAPI<T>`.
 * - Error: se rechaza con un `ErrorAPI` (400, 404 o 500).
 */
export async function obtenerRecurso<T>(
  endpoint: string,
  validar: Validador<T>,
  { latenciaMs = 300 }: OpcionesPeticion = {},
): Promise<RespuestaAPI<T>> {
  await esperar(latenciaMs);

  if (!endpoint.startsWith("/")) {
    throw new ErrorAPI(400, [`El endpoint "${endpoint}" debe empezar por "/".`]);
  }
  if (!(endpoint in baseDeDatos)) {
    throw new ErrorAPI(404, [`No existe el recurso "${endpoint}".`]);
  }

  const datos: unknown = baseDeDatos[endpoint];
  if (!validar(datos)) {
    throw new ErrorAPI(500, [`Los datos de "${endpoint}" no cumplen el contrato esperado.`]);
  }

  // A partir de aquí, TypeScript sabe que 'datos' es de tipo T.
  return { codigoEstado: 200, exito: true, datos };
}
