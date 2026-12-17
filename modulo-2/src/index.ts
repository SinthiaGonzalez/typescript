import { generarReporte } from "./domain/reporte.js";
import { esAsignatura, esEstudiante, esListaDe } from "./domain/validadores.js";
import { ErrorAPI, obtenerRecurso } from "./services/api-client.js";

console.log("=== GET /estudiantes ===");
const respuestaEstudiantes = await obtenerRecurso("/estudiantes", esListaDe(esEstudiante));
// T se deduce del validador: respuestaEstudiantes.datos es Estudiante[].
for (const estudiante of respuestaEstudiantes.datos) {
  console.log(`- ${estudiante.nombreCompleto} (${estudiante.id})`);
  console.log(`  ${generarReporte(estudiante.matricula)}`);
}

console.log("\n=== GET /asignaturas ===");
const respuestaAsignaturas = await obtenerRecurso("/asignaturas", esListaDe(esAsignatura));
for (const asignatura of respuestaAsignaturas.datos) {
  console.log(`- ${asignatura.nombre}: ${asignatura.creditos} créditos`);
}

console.log("\n=== GET /estudiantes/EST-003 ===");
const respuestaLucia = await obtenerRecurso("/estudiantes/EST-003", esEstudiante);
console.log(respuestaLucia);

console.log("\n=== Errores ===");
const peticionesConError = [
  { endpoint: "estudiantes", descripcion: "Endpoint mal escrito" },
  { endpoint: "/profesores", descripcion: "Recurso inexistente" },
  { endpoint: "/estudiantes/EST-999", descripcion: "Datos que no cumplen el contrato" },
];

// Se lanzan las tres peticiones a la vez y se espera a que terminen todas.
const resultados = await Promise.allSettled(
  peticionesConError.map(({ endpoint }) => obtenerRecurso(endpoint, esEstudiante)),
);

resultados.forEach((resultado, indice) => {
  const { descripcion } = peticionesConError[indice];
  if (resultado.status === "rejected" && resultado.reason instanceof ErrorAPI) {
    const { codigoEstado, errores } = resultado.reason.respuesta;
    console.log(`${descripcion} -> ${codigoEstado}: ${errores?.join(" ")}`);
  }
});
