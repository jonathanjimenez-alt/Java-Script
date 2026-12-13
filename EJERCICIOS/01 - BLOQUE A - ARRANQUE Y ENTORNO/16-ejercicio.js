"use strict";
/*
 * EJERCICIO 16 - Contador de llamadas con console.count
 * Temas: consola (console.count / console.countReset), variables, strict mode.
 * Enunciado:
 * 1. Simula tres eventos de "clic_boton" y dos de "carga_pagina" usando console.count().
 * 2. Reinicia el contador de "clic_boton" con console.countReset() y registra una llamada mas.
 */

/*
    - console.count() es un método del objeto console en JavaScript que lleva la cuenta de cuántas veces se ha ejecutado esa misma línea o etiqueta e imprime el número acumulado en la consola.
    - console.countReset() es un método complementario de console.count() que reinicia a cero el contador interno asociado a una etiqueta específica en la consola.
*/

const eventoClic = "clic_boton";
const eventoCarga = "carga_pagina";

console.count(eventoCarga); 
console.count(eventoClic);  
console.count(eventoClic);  
console.count(eventoCarga); 
console.count(eventoClic);  

console.countReset(eventoClic);
console.count(eventoClic);  