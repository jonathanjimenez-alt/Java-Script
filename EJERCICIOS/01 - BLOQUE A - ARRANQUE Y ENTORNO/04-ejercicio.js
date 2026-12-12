"use strict";
/*
 * EJERCICIO 04 - Medicion de tiempo de ejecucion
 * Temas: consola (console.time / console.timeEnd), variables, comentarios.
 * Enunciado:
 * 1. Inicia un temporizador con console.time("proceso").
 * 2. Declara varias variables de distintos tipos (BigInt, Symbol, String, Number) y realiza operaciones simples.
 * 3. Finaliza el temporizador con console.timeEnd("proceso").
 */

/*
    console.time() es un método que inicia un cronómetro en la consola para medir exactamente cuánto tiempo tarda en ejecutarse un bloque de código, y se detiene llamando a console.timeEnd() con el mismo nombre.
*/

console.time("proceso");

let numGrande1 = BigInt("43434");
let numGrande2 = BigInt("23131");

console.log(numGrande1 + numGrande2);
console.log(numGrande1 - numGrande2);
console.log(numGrande1 * numGrande2);
console.log(numGrande1 / numGrande2);

const mySymbolo1 = Symbol('Hola desde mySymbolo');
const mySymbolo2 = Symbol('Hola a Todos');
const mySymbolo3 = Symbol(2);

console.log(mySymbolo1 === mySymbolo2);
console.log(mySymbolo1 == mySymbolo2);

console.log(mySymbolo1.description);
console.log(mySymbolo2.description);
console.log(mySymbolo3.description);

let texto = "Hola, JavaScript!!!";

console.log(texto.toUpperCase());
console.log(texto.replace("Hola", "Adiós"));
console.log(texto.length);

let numero = 34;

console.log(numero + 16);
console.log(numero % 2 === 0);
console.log(numero ** 2);

console.timeEnd("proceso");