"use strict";
/*
 * EJERCICIO 19 - Auditoria de tipos de entrada
 * Temas: tipos de datos, variables, consola (console.group, console.table).
 * Enunciado:
 * 1. Declara 5 variables que representen datos recibidos de un formulario (nombre, correo, edadTexto, aceptaTerminos, telefonoOpcional).
 * 2. Muestra en un grupo de consola cada dato, su tipo actual y el tipo esperado.
 */

let nombre = 'Jonathan';
let correo = 'jonathancorreo@example.com';
let edadTexto = '20';
let aceptaTerminos = true;
let telefonoOpcional = '3001234567';

console.group("Auditoría de tipos de entrada del formulario");

const auditoriaEntrada = [
    {
        campo: "nombre",
        valor: nombre,
        tipoActual: typeof nombre,
        tipoEsperado: "string",
    },
    {
        campo: "correo",
        valor: correo,
        tipoActual: typeof correo,
        tipoEsperado: "string",
    },
    {
        campo: "edadTexto",
        valor: edadTexto,
        tipoActual: typeof edadTexto,
        tipoEsperado: "string (o number tras convertir)",
    },
    {
        campo: "aceptaTerminos",
        valor: aceptaTerminos,
        tipoActual: typeof aceptaTerminos,
        tipoEsperado: "boolean",
    },
    {
        campo: "telefonoOpcional",
        valor: telefonoOpcional,
        tipoActual: typeof telefonoOpcional,
        tipoEsperado: "string o null",
    },
];

console.table(auditoriaEntrada);
console.groupEnd();