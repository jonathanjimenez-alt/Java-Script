"use strict";
/*
 * EJERCICIO 03 - Conversion explicita e implicita de tipos
 * Temas: tipos de datos, variables, consola.
 * Enunciado:
 * 1. Declara un string numerico ("45.8"), un booleano (true) y un numero entero (10).
 * 2. Conviertelos explicitamente usando Number(), String() y Boolean().
 * 3. Muestra en consola los resultados y sus tipos antes y despues de convertir.
 */

let numeroStr = "45.8";
let bool = false;
let numeroInt = 10;

console.log('Variables Antes --------------');

/*

    Se usa corchetes [] (arrays) cuando tengas una lista ordenada de elementos (como varios productos o filas de una tabla). 
    Se usa llaves {} (objetos) cuando quieras describir una sola cosa con sus propiedades (como un usuario con su nombre, edad y rol) o buscar datos por un nombre clave.

*/

console.log('FORMA 1 ----------- ARRAY -----------');

console.table([
    {
        variable: 'numeroStr',
        valor: numeroStr, 
        tipo: typeof numeroStr
    },
    {
        variable: 'bool',
        valor: bool,
        tipo: typeof bool
    },
    {
        variable: 'numeroInt',
        valor: numeroInt,
        tipo: typeof numeroInt
    }
]);

console.log('FORMA 2 ----------- OBJETO -----------');

console.table({
    1: {
        variable: 'numeroStr',
        valor: numeroStr, 
        tipo: typeof numeroStr
    },
    2: {
        variable: 'bool',
        valor: bool,
        tipo: typeof bool
    },
    3: {
        variable: 'numeroInt',
        valor: numeroInt,
        tipo: typeof numeroInt
    }
});

console.log('VARIABLES DESPUES ------------');

// Number(), String(), Boolean()

// numeroStr = "45.8";
// bool = true;
// numeroInt = 10;

// String()
bool = String(bool);
numeroInt = String(numeroInt);

console.log('FORMA 1 ----------- ARRAY -----------');

console.table([
    {
        variable: 'numeroStr',
        valor: numeroStr,
        tipo: typeof numeroStr
    },
    {
        variable: 'bool',
        valor: bool,
        tipo: typeof bool
    },
    {
        variable: 'numeroInt',
        valor: numeroInt,
        tipo: typeof numeroInt
    }
]);

console.log('FORMA 1 ----------- OBJETO -----------');

console.table({
    1: {
        variable: 'numeroStr',
        valor: numeroStr,
        tipo: typeof numeroStr
    },
    2: {
        variable: 'bool',
        valor: bool,
        tipo: typeof bool
    },
    3: {
        variable: 'numeroInt',
        valor: numeroInt,
        tipo: typeof numeroInt
    }
});

// Number()
numeroStr = Number(numeroStr);
bool = Number(bool);
numeroInt = Number (numeroInt);

console.log('FORMA 1 ----------- ARRAY -----------');

console.table([
    {
        variable: 'numeroStr',
        valor: numeroStr,
        tipo: typeof numeroStr
    },
    {
        variable: 'bool',
        valor: bool,
        tipo: typeof bool
    },
    {
        variable: 'numeroInt',
        valor: numeroInt,
        tipo: typeof numeroInt
    }
]);

console.log('FORMA 1 ----------- OBJETO -----------');

console.table({
    1: {
        variable: 'numeroStr',
        valor: numeroStr,
        tipo: typeof numeroStr
    },
    2: {
        variable: 'bool',
        valor: bool,
        tipo: typeof bool
    },
    3: {
        variable: 'numeroInt',
        valor: numeroInt,
        tipo: typeof numeroInt
    }
});

// Boolean()
numeroStr = Boolean(numeroStr);
bool = Boolean(bool);
numeroInt = Boolean(numeroInt);

console.log('FORMA 1 ----------- ARRAY -----------');

console.table([
    {
        variable: 'numeroStr',
        valor: numeroStr,
        tipo: typeof numeroStr
    },
    {
        variable: 'bool',
        valor: bool,
        tipo: typeof bool
    },
    {
        variable: 'numeroInt',
        valor: numeroInt,
        tipo: typeof numeroInt
    }
]);

console.log('FORMA 1 ----------- OBJETO -----------');

console.table({
    1: {
        variable: 'numeroStr',
        valor: numeroStr,
        tipo: typeof numeroStr
    },
    2: {
        variable: 'bool',
        valor: bool,
        tipo: typeof bool
    },
    3: {
        variable: 'numeroInt',
        valor: numeroInt,
        tipo: typeof numeroInt
    }
});

