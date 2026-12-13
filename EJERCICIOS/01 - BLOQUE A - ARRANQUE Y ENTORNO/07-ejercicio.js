"use strict";
/*
 * EJERCICIO 07 - Ambito de bloque (Block Scope) con let y const
 * Temas: variables, strict mode, consola.
 * Enunciado:
 * 1. Declara una variable let externa y otra interna con el mismo nombre dentro de un bloque { }.
 * 2. Imprime el valor dentro y fuera del bloque demostrando que no se sobreescriben.
 */

let nombre = "Jonathan";

console.log(`Hola ${nombre}, estamos desde fuera del bloque.`);

{
    let nombre = 'Jonathan Jimenez';
    let lenguaje = 'JavaScript';
    console.log(`Hola ${nombre}, estas aprendiendo ${lenguaje} desde dentro del bloque.`);
}

console.log(`Hola ${nombre}, estamos de nuevo fuera del bloque.`);