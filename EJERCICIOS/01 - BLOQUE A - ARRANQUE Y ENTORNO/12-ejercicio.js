"use strict";
/*
 * EJERCICIO 12 - Inmutabilidad de referencia vs reasignacion
 * Temas: variables (const vs let), strict mode, consola.
 * Enunciado:
 * 1. Declara una constante primitiva y documenta que ocurre si intentas reasignarla en strict mode.
 * 2. Declara una variable con let que cambie de estado tres veces mostrando cada transicion en consola.
 */

const IVA = 0.19;
console.log(`IVA: ${IVA}`);

/*
    Si intentamos reasignar una constante (por ejemplo: `IVA = 0.16;`), JavaScript lanza un `TypeError: Assignment to constant variable.` tanto en strict mode como en modo no estricto. En strict mode, además, cualquier intento de asignar a una variable no declarada lanza un `ReferenceError` en lugar de crear una variable global por accidente. Nota: `const` impide reasignar el identificador (el enlace/referencia); si `const` apunta a un objeto o arreglo, sus propiedades o elementos sí pueden mutar, pero no puedes reasignar la variable a otro objeto o valor.
*/

let estadoPedido = "pendiente";
console.log("Estado inicial:", estadoPedido);

estadoPedido = "preparando";
console.log("Transición 1:", estadoPedido);

estadoPedido = "enviado";
console.log("Transición 2:", estadoPedido);

estadoPedido = "entregado";
console.log("Transición 3:", estadoPedido);