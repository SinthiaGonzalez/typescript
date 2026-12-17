import type { Asignatura } from "./asignatura.js";

/** El estudiante está cursando estas asignaturas. */
export interface MatriculaActiva {
  tipo: "ACTIVA";
  asignaturas: Asignatura[];
}

/** La matrícula está bloqueada temporalmente. */
export interface MatriculaSuspendida {
  tipo: "SUSPENDIDA";
  motivo: string;
}

/** El estudiante terminó sus estudios. */
export interface MatriculaFinalizada {
  tipo: "FINALIZADA";
  notaMedia: number;
}

/**
 * Unión discriminada: la propiedad `tipo` (el discriminante) indica
 * en qué estado está la matrícula y, con ello, qué propiedades existen.
 */
export type EstadoMatricula = MatriculaActiva | MatriculaSuspendida | MatriculaFinalizada;

/** Los valores posibles del discriminante: "ACTIVA" | "SUSPENDIDA" | "FINALIZADA". */
export type TipoMatricula = EstadoMatricula["tipo"];
