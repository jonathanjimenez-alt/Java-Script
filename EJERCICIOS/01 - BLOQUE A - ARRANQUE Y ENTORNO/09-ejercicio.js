"use strict";
/*
 * EJERCICIO 09 - Validacion rapida con console.assert
 * Temas: consola (console.assert), variables, tipos de datos.
 * Enunciado:
 * 1. Declara variables para simular una configuracion (puerto = 3000, entorno = "produccion").
 * 2. Usa console.assert() para verificar que el puerto sea de tipo "number" y lanza una alerta si el entorno es "desarrollo".
 */

/*
    console.assert(condicion, ...mensajes) es un método de depuración de console que comprueba si una expresión o condición es verdadera (truthy); si es falsa (falsy), imprime un mensaje de error/aserción en la consola, y si es verdadera, no imprime nada.
*/

const puerto = '3000';
let entorno = "desarrollo";

console.assert(typeof puerto === "number",` se esperaba un valor de tipo number, pero se recibió: ${typeof puerto}`);


if (entorno === "desarrollo") {
    console.warn("Alerta: el sistema está corriendo en entorno de 'desarrollo'.");
}