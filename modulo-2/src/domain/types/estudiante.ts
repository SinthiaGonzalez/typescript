import type { EstadoMatricula } from "./matricula.js";

/** Un estudiante de la universidad. */
export interface Estudiante {
  readonly id: string; // El identificador no cambia tras la creación.
  nombreCompleto: string;
  email: string;
  anioIngreso: number;
  matricula: EstadoMatricula;
}
