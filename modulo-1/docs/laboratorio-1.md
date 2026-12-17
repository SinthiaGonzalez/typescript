# Laboratorio 1: inicialización y lógica pura

## Objetivo
Crear desde cero un proyecto TypeScript en modo estricto con un módulo de funciones estadísticas tipadas, ejecutarlo con `tsx` y compilarlo con `tsc`.

## Estructura

```text
modulo-1/
  src/
    math-utils.ts   funciones estadísticas
    index.ts        datos de prueba y salida por consola
  dist/             JavaScript generado por tsc (no se sube a Git)
  docs/
  tsconfig.json
  package.json
```

## Comandos

| Comando | Qué hace |
|---|---|
| `npm install` | Instala TypeScript y tsx |
| `npm run dev` | Ejecuta `src/index.ts` con tsx, sin compilar |
| `npm run typecheck` | Revisa los tipos sin generar archivos (`tsc --noEmit`) |
| `npm run build` | Compila `src/` a JavaScript en `dist/` |
| `npm start` | Ejecuta el JavaScript compilado con Node |

## Funciones de `math-utils.ts`

| Función | Firma | Lista vacía |
|---|---|---|
| `calcularMedia` | `(datos: number[]) => number \| null` | `null` |
| `calcularMediana` | `(datos: number[]) => number \| null` | `null` |
| `calcularDesviacionEstandar` | `(datos: number[]) => number \| null` | `null` |
| `filtrarAtipicos` | `(datos: number[], limite: number) => number[]` | `[]` |

### Decisiones

- **`number | null` en vez de `0` o `NaN`.** La media de una lista vacía no existe. Devolver `0` parecería un resultado real, y `NaN` se propaga sin avisar. Con `null` en el tipo de retorno, el modo estricto obliga a quien llama a tratar ese caso antes de usar el número.
- **`filtrarAtipicos` devuelve `number[]`, nunca `null`.** Quitar atípicos de una lista vacía da una lista vacía, que es un resultado válido.
- **Significado de `limite`.** Es el número de desviaciones estándar permitidas respecto a la media. Con `limite = 2` se descarta todo valor `x` con `|x - media| > 2 · desviación`. Un límite que no sea un número positivo lanza un `RangeError`, porque es un error de quien llama y no un dato vacío.
- **Sin mutaciones.** `calcularMediana` ordena una copia (`[...datos]`) porque `sort` modifica el array original. `filtrarAtipicos` usa `filter`, que también devuelve una lista nueva.
- **`sort((a, b) => a - b)`.** Sin la función de comparación, `sort` ordena como texto y colocaría `10` antes que `2`.

### Limitación del método
Con muy pocos datos, un valor extremo infla la desviación estándar y puede no superar el límite. Por eso los datos de prueba tienen 10 valores. Con listas pequeñas sería más fiable un método basado en la mediana, como el rango intercuartílico.

## Qué hace `tsc` con el código
Al comparar `src/math-utils.ts` con `dist/math-utils.js`, los tipos desaparecen: `calcularMedia(datos: number[]): number | null` pasa a ser `calcularMedia(datos)`. TypeScript solo comprueba el código antes de ejecutarlo; lo que se ejecuta es JavaScript normal, sin coste extra de rendimiento.
