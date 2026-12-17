# Laboratorio 2: arquitectura de acceso a datos

## Estructura

```text
modulo-2/src/
  domain/
    types/
      asignatura.ts      interface Asignatura
      estudiante.ts      interface Estudiante
      matricula.ts       unión discriminada EstadoMatricula
      respuesta-api.ts   interface genérica RespuestaAPI<T>
      index.ts           reexporta todos los tipos
    reporte.ts           generarReporte(estado)
    validadores.ts       guardas de tipo (type guards)
  services/
    base-de-datos.ts     datos simulados
    api-client.ts        obtenerRecurso<T>(endpoint, validar)
  index.ts               demostración
```

`domain/` contiene el modelo y las reglas del negocio y no sabe nada de cómo se obtienen los datos. `services/` es la capa de acceso a datos. Si mañana la base de datos simulada pasa a ser una API real, solo cambia `services/`.

## Modelo de datos

```text
Estudiante
  ├─ id (readonly), nombreCompleto, email, anioIngreso
  └─ matricula: EstadoMatricula
        ├─ MatriculaActiva      { tipo: "ACTIVA", asignaturas: Asignatura[] }
        ├─ MatriculaSuspendida  { tipo: "SUSPENDIDA", motivo: string }
        └─ MatriculaFinalizada  { tipo: "FINALIZADA", notaMedia: number }

Asignatura { id (readonly), nombre, creditos, profesor }
```

## Decisiones de diseño

### `interface` para las entidades, `type` para las uniones
- **`Estudiante`, `Asignatura` y las tres matrículas son `interface`.** Describen la forma de objetos del dominio, que es el uso para el que existen las interfaces. Además, los mensajes de error del compilador muestran su nombre en vez de toda la estructura, y se pueden ampliar con `extends`.
- **`EstadoMatricula` es `type`.** Una unión (`A | B | C`) no se puede declarar con `interface`, solo con un alias de tipo. Lo mismo ocurre con `TipoMatricula` (`EstadoMatricula["tipo"]`) y con `Validador<T>`, que es el tipo de una función.

### `readonly` en los identificadores
El `id` identifica la entidad para siempre. Con `readonly`, asignarle un valor nuevo después de crearla es un error de compilación y no un fallo silencioso en producción.

### Unión discriminada en vez de propiedades opcionales
La alternativa ingenua sería:

```typescript
interface Matricula {
  estado: string;
  asignaturas?: Asignatura[];
  motivo?: string;
  notaMedia?: number;
}
```

Ese tipo permite estados imposibles, como una matrícula suspendida con nota media o una activa sin asignaturas, y obliga a comprobar cada propiedad antes de usarla. Con la unión discriminada, solo se pueden representar estados válidos. La propiedad literal `tipo` permite a TypeScript saber, dentro de cada `case` del `switch` de `generarReporte`, qué propiedades existen. Escribir `estado.motivo` en el caso `"ACTIVA"` es un error de compilación.

### Genéricos en las respuestas de red
`RespuestaAPI<T>` define una sola vez la forma de cualquier respuesta (`codigoEstado`, `exito`, `datos`, `errores`) y deja como parámetro el tipo de `datos`. Una lista de estudiantes es `RespuestaAPI<Estudiante[]>` y una asignatura es `RespuestaAPI<Asignatura>`, sin repetir la estructura.

`obtenerRecurso<T>` aplica la misma idea a la lógica: una sola función sirve para cualquier recurso, y el tipo del resultado se conserva. En `index.ts`, `respuesta.datos` es `Estudiante[]` sin escribirlo, porque TypeScript deduce `T` del validador recibido.

### Validación en tiempo de ejecución en vez de `as`
Los tipos desaparecen al compilar, así que TypeScript no puede comprobar los datos que llegan de una base de datos o de la red. Una versión que solo recibiera el endpoint tendría que mentir al compilador:

```typescript
return { codigoEstado: 200, exito: true, datos: datos as T }; // T sin comprobar
```

Por eso `obtenerRecurso` recibe además un **validador** (`Validador<T>`), una guarda de tipo que comprueba la forma de los datos mientras el programa se ejecuta. Si la comprobación pasa, TypeScript estrecha `unknown` a `T` de forma segura. Si falla, el cliente responde con un error 500 en lugar de devolver datos corruptos con un tipo falso. El registro `/estudiantes/EST-999` de la base de datos simulada demuestra este caso.

### Errores
Toda respuesta cumple `RespuestaAPI<T>`:
- **Éxito:** la promesa se resuelve con `{ codigoEstado: 200, exito: true, datos }`.
- **Error:** la promesa se rechaza con un `ErrorAPI`, que contiene una `RespuestaAPI<null>` con el código (400 si el endpoint está mal escrito, 404 si no existe, 500 si los datos no cumplen el contrato) y los mensajes en `errores`.

Así, quien usa el cliente maneja los errores con `try/catch`, igual que con `fetch` y la mayoría de clientes HTTP.

## Mejora del laboratorio 3: análisis exhaustivo con `never`

`generarReporte` tiene un bloque `default` que asigna `estado` a una variable de tipo `never`:

```typescript
default: {
  const comprobacionExhaustiva: never = estado;
  throw new Error(`Estado de matrícula no contemplado: ${JSON.stringify(comprobacionExhaustiva)}`);
}
```

Mientras los tres `case` cubren los tres estados, TypeScript descarta uno a uno los tipos de la unión y, al llegar al `default`, no queda ninguno: `estado` es `never`, y la asignación es válida.

Si mañana se añade un cuarto estado, por ejemplo `MatriculaAnulada` con `tipo: "ANULADA"`, y se olvida su `case`, al `default` llega ese tipo y la compilación falla en la línea exacta:

```text
error TS2322: Type 'MatriculaAnulada' is not assignable to type 'never'.
```

Sin el `default`, TypeScript también protesta en este caso, pero de forma indirecta ("Function lacks ending return statement"), y solo porque la función declara que devuelve `string`. En una función que no devuelve nada (`void`), el olvido pasaría en silencio. El `never` hace la comprobación explícita y la mantiene en cualquier tipo de función. El `throw` cubre además los datos que lleguen de fuera sin validar, en tiempo de ejecución.

## Cómo ejecutarlo

```bash
npm install
npm run dev
```
