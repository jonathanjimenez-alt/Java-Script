"use strict";
/*
 * EJERCICIO 05 - Agrupacion de logs de diagnostico
 * Temas: consola (console.group / console.groupEnd), variables, tipos de datos.
 * Enunciado:
 * 1. Crea dos grupos en consola: "Datos de Usuario" y "Estado del Sistema".
 * 2. Dentro de cada grupo muestra variables con distintos tipos primitivos y sus etiquetas claras.
 */

// console.group() abre un bloque indentado con título para organizar mensajes en consola 
// console.groupEnd() lo cierra; sirven para agrupar logs, anidarse y mantener la salida ordenada al depurar, emparejando siempre cada apertura con su cierre.

console.group("Datos de Usuario:");

console.log("-------------------- Hola desde Console.group() --------------------");

const nombreUsuario = "Jonathan";
const edadUsuario = 20; 
const cuentaActiva = true;

console.table({
  "Nombre": { Valor: nombreUsuario, Tipo: typeof nombreUsuario },
  "Edad": { Valor: edadUsuario, Tipo: typeof edadUsuario },
  "Cuenta activa": { Valor: cuentaActiva, Tipo: typeof cuentaActiva }
});

console.groupEnd();

console.log("-------------------- Hola desde Fuera de Console.group() --------------------");

console.group("Estado del Sistema:");

console.log("-------------------- Hola desde Console.group() --------------------");

const ultimoError = null; 
const tokenPendiente = undefined; 

console.table({
    "Ultimo error": {Valor: ultimoError, Tipo: typeof ultimoError},
    "Token Pendiente": {Valor: tokenPendiente, Tipo: typeof tokenPendiente}
});

console.groupEnd();