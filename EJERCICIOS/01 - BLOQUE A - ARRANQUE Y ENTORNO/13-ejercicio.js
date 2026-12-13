"use strict";
/*
 * EJERCICIO 13 - Niveles de severidad en logs
 * Temas: consola (log, info, warn, error), variables, comentarios.
 * Enunciado:
 * 1. Simula el arranque de una aplicacion declarando variables de estado (memoriaLibre, conexionBD, version).
 * 2. Usa console.info, console.warn y console.error segun corresponda a cada dato.
 */


/*
    - Una variable de estado (o simplemente estado) es una variable que guarda información sobre la situación actual de un programa o componente en un momento dado y que puede cambiar con el tiempo a medida que ocurren eventos (como clics, respuestas de red, pasos de un proceso o cambios de configuración).

    - console.info() es un método del objeto console en JavaScript que imprime un mensaje informativo en la consola del navegador o del entorno de ejecución (como Node.js). En la mayoría de entornos modernos funciona igual que console.log(), pero comunica semánticamente que el mensaje es un dato o aviso informativo, y en muchos navegadores permite filtrarlo por nivel de severidad o mostrar un pequeño ícono de información (i).
*/

let version = '3.14.16';
let memoriaLibre = 32;
let conexionDB = false;

console.info(`La Aplicación se incio en la versión ${version}.`);

if (memoriaLibre < 256) {
    console.warn(`ADVERTENCIA: Memoria Libre Baja (${memoriaLibre} MB Disponibles).`); 
}

if (!conexionDB) {
    console.error("Error Crítico: No se pudo establecer la conexión con la base se datos. ");
}