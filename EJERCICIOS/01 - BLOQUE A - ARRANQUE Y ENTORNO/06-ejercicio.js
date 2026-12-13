"use strict";
/*
 * EJERCICIO 06 - Precision numerica, NaN e Infinity
 * Temas: tipos de datos (Number, BigInt), variables, consola (console.warn).
 * Enunciado:
 * 1. Declara una division por cero, una operacion invalida (0 / 0) y un entero gigante con BigInt.
 * 2. Muestra los resultados en consola y usa console.warn() para advertir cuando un valor sea NaN o Infinity.
 */

/*
    - NaN es un valor especial de tipo number que representa un resultado numérico inválido o indefinido (como 0 / 0 o Number("abc")); sirve para señalar fallos de cálculo sin romper el flujo y se evalúa con Number.isNaN() en lugar de ===.

    - Infinity (y -Infinity) es un valor numérico especial que indica un número fuera de rango o una división entre cero (como 10 / 0); sirve para representar límites infinitos o desbordamientos sin lanzar error automático y se verifica con Number.isFinite().

    - console.warn() es un método de consola diseñado para emitir advertencias resaltadas sobre situaciones anómalas o datos sospechosos que requieren atención sin detener la ejecución; se invoca pasando mensajes o variables de forma similar a console.log().

*/

const divisionPorCero = 3 / 0; // Infinity
const operacionInvalida = 0 / 0; // NaN
const enteroGigante = 9007199254740993n; // BigInt

console.group("División por Cero:");

console.table({
    "Division por Cero: ": {Valor: divisionPorCero, Tipo: typeof divisionPorCero},
    "Operación Inválida: ": {Valor: operacionInvalida, Tipo: typeof operacionInvalida},
    "Entero Gigante: ": {Valor: enteroGigante, Tipo: typeof enteroGigante}
});

console.groupEnd();

if (divisionPorCero === Infinity || divisionPorCero === -Infinity) {
    console.warn("Advertencia: el valor es infinito:", divisionPorCero);
}

if (Number.isNaN(operacionInvalida)) {
    console.warn("Advertencia: el valor es NaN (operación numérica inválida):", operacionInvalida);
}

