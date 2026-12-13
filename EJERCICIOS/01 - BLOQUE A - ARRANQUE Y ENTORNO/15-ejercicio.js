"use strict";
/*
 * EJERCICIO 15 - Documentacion estilo JSDoc basica
 * Temas: comentarios multilinea JSDoc, variables, tipos de datos.
 * Enunciado:
 * 1. Escribe comentarios con etiquetas @type {string}, @type {number} y @type {boolean} antes de declarar 3 variables.
 * 2. Verifica en tu editor (VS Code) como te muestra el tipo al pasar el cursor encima.
 */

// /** @type {Tipo} */

/*
    La anotación JSDoc  es un comentario estructurado que permite especificar el tipo de dato esperado para una variable, parámetro o expresión en JavaScript puro sin migrar a TypeScript. Se coloca justo encima de la declaración utilizando tipos primitivos, uniones o estructuras complejas entre llaves ({string}, {number | null}, {string[]}), lo que habilita el autocompletado inteligente en editores como VS Code, documenta el contrato de datos para otros desarrolladores y permite detectar inconsistencias de tipo antes de ejecutar el código (al activar // @ts-check), aunque en tiempo de ejecución sigue siendo ignorado por el motor de JavaScript y no reemplaza las validaciones reales en runtime.
*/

/** @type {string} */
const nombreServicio = "API de Inventario";

/** @type {number} */
let reintentosMaximos = 3;

/** @type {boolean} */
let modoMantenimiento = false;

console.log({ nombreServicio, reintentosMaximos, modoMantenimiento });

console.log({
    nombreServicio: nombreServicio,
    reintentosMaximos: reintentosMaximos,
    modoMantenimiento: modoMantenimiento,
});