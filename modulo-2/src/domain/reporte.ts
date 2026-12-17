import type { EstadoMatricula } from "./types/index.js";

/**
 * Devuelve un texto que describe el estado de una matrícula.
 * El `switch` usa el discriminante `tipo`: dentro de cada `case`,
 * TypeScript sabe exactamente qué propiedades existen.
 */
export function generarReporte(estado: EstadoMatricula): string {
  switch (estado.tipo) {
    case "ACTIVA": {
      // Aquí 'estado' es MatriculaActiva: 'asignaturas' existe.
      const creditos = estado.asignaturas.reduce((total, asignatura) => total + asignatura.creditos, 0);
      const nombres = estado.asignaturas.map((asignatura) => asignatura.nombre).join(", ");
      return `Matrícula activa: ${estado.asignaturas.length} asignaturas (${creditos} créditos): ${nombres}.`;
    }
    case "SUSPENDIDA":
      // Aquí 'estado' es MatriculaSuspendida: 'motivo' existe.
      return `Matrícula suspendida. Motivo: ${estado.motivo}.`;
    case "FINALIZADA":
      // Aquí 'estado' es MatriculaFinalizada: 'notaMedia' existe.
      return `Estudios finalizados con una nota media de ${estado.notaMedia.toFixed(2)}.`;
    default: {
      // Análisis exhaustivo: si todos los casos están cubiertos, aquí 'estado'
      // es de tipo 'never'. Si alguien añade un estado nuevo a EstadoMatricula
      // y olvida su 'case', esta asignación da un error de compilación.
      const comprobacionExhaustiva: never = estado;
      throw new Error(`Estado de matrícula no contemplado: ${JSON.stringify(comprobacionExhaustiva)}`);
    }
  }
}
