"use strict";
/*
 * EJERCICIO 10 - Plantillas de texto y formateo en consola
 * Temas: strings/template literals, variables, consola.
 * Enunciado:
 * 1. Declara constantes para producto, precio unitario y cantidad.
 * 2. Construye un recibo multilinea usando template literals (` `) y muestralo en consola.
 */

/*

    - template literal (literal de plantilla) es una forma de escribir cadenas de texto (string) en JavaScript usando comillas invertidas (`) 
    - Interpolación es el mecanismo de insertar variables o expresiones dentro de ese texto mediante ${...}.

*/

const producto = 'Leche';
const precio = 7000;
const cantidad = 8;

const recibo = `
    Producto:  ${producto}
    Precio:    $ ${precio}
    Cantidad:  ${cantidad} uni
    Total:     $ ${precio * cantidad}
`;

console.log(recibo);
