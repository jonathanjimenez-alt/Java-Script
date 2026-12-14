"use strict";
/*
 * EJERCICIO 18 - Formateo de numeros y decimales
 * Temas: tipos de datos (Number), variables, consola.
 * Enunciado:
 * 1. Declara un precio con muchos decimales (ej. 19.98765) y un impuesto (0.19).
 * 2. Calcula el total y muestralo formateado a 2 decimales (toFixed) verificando que tipo devuelve toFixed().
 */

/*
    - toFixed() es un método de los números (Number.prototype.toFixed()) en JavaScript que formatea un número usando notación de punto fijo con una cantidad específica de decimales y devuelve el resultado como un string (texto).
*/

let precio = 19.98765;
let impuesto = 0.19;

let total = precio + precio * impuesto;
let totalFormateado = total.toFixed(2);

console.log(`El Total del impuesto aplicado a ${precio} es de ${total.toFixed(2)}`);

console.log(typeof totalFormateado);