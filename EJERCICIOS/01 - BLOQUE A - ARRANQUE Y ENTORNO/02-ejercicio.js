"use strict";
/*
 * EJERCICIO 02 - Proteccion contra variables globales accidentales
 * Temas: strict mode, variables, consola (console.error).
 * Enunciado:
 * 1. Intenta asignar un valor a una variable no declarada dentro de un bloque comentado y explica el error.
 * 2. Declara correctamente la variable con let y reasigna su valor mostrando el antes y el despues.
 */

/*
    Al tener "use strict" activo, JavaScript lanza un ReferenceError ("nombreProducto is not defined"). Esto evita que se cree una variable global accidentalmente por olvidar la palabra clave let o const.

    nombre = 'Jonathan';
*/

console.error("Error simulado: ReferenceError - No puedes asignar un valor a 'nombre' sin declararla antes.");

let nombre = "jonathan";
console.log("Antes de reasignar:", nombre);

nombre = "JONATHAN";
console.log("Después de reasignar:", nombre);