/**
 * Base de datos simulada. Cada clave es un endpoint.
 * Los valores son `unknown` a propósito: igual que una base de datos o una
 * API real, no garantizan su forma, y por eso el cliente los valida.
 */

const programacion = { id: "ASG-101", nombre: "Programación I", creditos: 6, profesor: "Laura Méndez" };
const bases = { id: "ASG-102", nombre: "Bases de datos", creditos: 6, profesor: "Iván Torres" };
const redes = { id: "ASG-201", nombre: "Redes", creditos: 4.5, profesor: "Marta Ruiz" };

const estudiantes = [
  {
    id: "EST-001",
    nombreCompleto: "Ana García",
    email: "ana.garcia@universidad.es",
    anioIngreso: 2024,
    matricula: { tipo: "ACTIVA", asignaturas: [programacion, bases] },
  },
  {
    id: "EST-002",
    nombreCompleto: "Carlos Pérez",
    email: "carlos.perez@universidad.es",
    anioIngreso: 2023,
    matricula: { tipo: "SUSPENDIDA", motivo: "Tasas de matrícula pendientes de pago" },
  },
  {
    id: "EST-003",
    nombreCompleto: "Lucía Martín",
    email: "lucia.martin@universidad.es",
    anioIngreso: 2020,
    matricula: { tipo: "FINALIZADA", notaMedia: 8.45 },
  },
];

export const baseDeDatos: Record<string, unknown> = {
  "/asignaturas": [programacion, bases, redes],
  "/estudiantes": estudiantes,
  ...Object.fromEntries(estudiantes.map((estudiante) => [`/estudiantes/${estudiante.id}`, estudiante])),
  // Registro dañado a propósito, para probar la validación.
  "/estudiantes/EST-999": { id: "EST-999", nombreCompleto: "Registro dañado" },
};
