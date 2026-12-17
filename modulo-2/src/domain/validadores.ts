import type { Asignatura, EstadoMatricula, Estudiante } from "./types/index.js";

/**
 * Guardas de tipo (type guards). Comprueban en tiempo de ejecución que un
 * valor `unknown` tiene la forma de una interfaz. Si devuelven true,
 * TypeScript trata el valor como ese tipo, sin necesidad de usar `as`.
 */

/** Un validador comprueba si un valor desconocido es de tipo T. */
export type Validador<T> = (valor: unknown) => valor is T;

function esObjeto(valor: unknown): valor is Record<string, unknown> {
  return typeof valor === "object" && valor !== null && !Array.isArray(valor);
}

export function esAsignatura(valor: unknown): valor is Asignatura {
  return (
    esObjeto(valor) &&
    typeof valor.id === "string" &&
    typeof valor.nombre === "string" &&
    typeof valor.creditos === "number" &&
    typeof valor.profesor === "string"
  );
}

export function esEstadoMatricula(valor: unknown): valor is EstadoMatricula {
  if (!esObjeto(valor)) {
    return false;
  }
  switch (valor.tipo) {
    case "ACTIVA":
      return Array.isArray(valor.asignaturas) && valor.asignaturas.every(esAsignatura);
    case "SUSPENDIDA":
      return typeof valor.motivo === "string";
    case "FINALIZADA":
      return typeof valor.notaMedia === "number";
    default:
      return false;
  }
}

export function esEstudiante(valor: unknown): valor is Estudiante {
  return (
    esObjeto(valor) &&
    typeof valor.id === "string" &&
    typeof valor.nombreCompleto === "string" &&
    typeof valor.email === "string" &&
    typeof valor.anioIngreso === "number" &&
    esEstadoMatricula(valor.matricula)
  );
}

/** Crea un validador de listas a partir del validador de un elemento. */
export function esListaDe<T>(validarElemento: Validador<T>): Validador<T[]> {
  return (valor: unknown): valor is T[] => Array.isArray(valor) && valor.every(validarElemento);
}
