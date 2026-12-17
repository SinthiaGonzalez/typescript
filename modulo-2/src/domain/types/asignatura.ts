/** Una asignatura del plan de estudios. */
export interface Asignatura {
  readonly id: string; // El identificador no cambia tras la creación.
  nombre: string;
  creditos: number;
  profesor: string;
}
