"use strict";
/*
 * EJERCICIO 14 - Coercion booleana (Valores Truthy y Falsy)
 * Temas: tipos de datos (Boolean), variables, consola (console.table).
 * Enunciado:
 * 1. Declara 6 variables con valores: 0, "", "0", null, undefined y NaN.
 * 2. Convierte cada una con Boolean(valor) y muestra una tabla comparando valor original vs resultado booleano.
 */

/*
    - La coerción de tipos (type coercion) es la conversión de un valor de un tipo de dato a otro (por ejemplo, de string a number, o de number a boolean) en JavaScript.
*/

// 1. Variables
const cero = 0;
const cadenaVacia = "";
const cadenaCero = "0";
const nulo = null;
const noDefinido = undefined;
const noEsNumero = NaN;

// 2. Conversión explícita con Boolean()
const boolCero = Boolean(cero);
const boolCadenaVacia = Boolean(cadenaVacia);
const boolCadenaCero = Boolean(cadenaCero);
const boolNulo = Boolean(nulo);
const boolNoDefinido = Boolean(noDefinido);
const boolNoEsNumero = Boolean(noEsNumero);

// Tabla de comparacion valor original vs. resultado booleano
console.group("Coerción booleana (Truthy vs. Falsy)");
console.table([
    { Variable: "cero", ValorOriginal: cero, TipoOriginal: typeof cero, ResultadoBooleano: boolCero },
    { Variable: "cadenaVacia", ValorOriginal: cadenaVacia, TipoOriginal: typeof cadenaVacia, ResultadoBooleano: boolCadenaVacia },
    { Variable: "cadenaCero", ValorOriginal: cadenaCero, TipoOriginal: typeof cadenaCero, ResultadoBooleano: boolCadenaCero },
    { Variable: "nulo", ValorOriginal: nulo, TipoOriginal: typeof nulo, ResultadoBooleano: boolNulo },
    { Variable: "noDefinido", ValorOriginal: noDefinido, TipoOriginal: typeof noDefinido, ResultadoBooleano: boolNoDefinido },
    { Variable: "noEsNumero", ValorOriginal: noEsNumero, TipoOriginal: typeof noEsNumero, ResultadoBooleano: boolNoEsNumero },
]);
console.groupEnd();