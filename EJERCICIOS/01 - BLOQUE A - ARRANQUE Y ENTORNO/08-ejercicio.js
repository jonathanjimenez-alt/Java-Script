"use strict";
/*
 * EJERCICIO 08 - Identificadores unicos con Symbol
 * Temas: tipos de datos (Symbol), variables, consola.
 * Enunciado:
 * 1. Crea dos Symbol con exactamente la misma descripcion ("id_sesion").
 * 2. Imprime ambos en consola y verifica si son iguales o distintos, explicandolo en un comentario.
 */

const primerSimbolo = Symbol("id_sesion");
const segundoSimbolo = Symbol("id_sesion");

console.log(primerSimbolo == segundoSimbolo);
console.log(primerSimbolo === segundoSimbolo);

console.log(typeof Symbol())

// Cada llamada a Symbol() genera un identificador único e irrepetible en memoria, por lo que dos símbolos distintos siempre dan false en == y === aunque compartan la misma descripción y contenido.