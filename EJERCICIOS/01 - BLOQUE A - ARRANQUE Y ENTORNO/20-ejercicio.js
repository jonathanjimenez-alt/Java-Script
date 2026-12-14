"use strict";
/*
 * EJERCICIO 20 - Integrador del Bloque A: Perfil de configuracion inicial
 * Temas: strict mode, comentarios, variables, tipos primitivos, consola completa.
 * Enunciado:
 * 1. Crea un script limpio en modo estricto que simule la configuracion inicial de un sistema.
 * 2. Declara constantes y variables con los 7 tipos primitivos (string, number, boolean, undefined, null, bigint, symbol).
 * 3. Mide el tiempo de ejecucion, agrupa la salida en consola y presenta un resumen tabular final.
 */

console.time("configuracion-inicial");

console.group("Perfil de Configuración Inicial del Sistema:");

const entorno = "desarrollo";
const puertoBase = 3000;
const modoEstrictoActivo = true;
const limiteMemoriaBytes = 8589934592n;
const idPerfil = Symbol("perfil-sistema");

let hostConfigurado = undefined;
let ultimoErrorArranque = null;

hostConfigurado = "localhost";

console.log(`Entorno: ${entorno}`);
console.log(`Host ${hostConfigurado} | Puerto: ${puertoBase}`);
console.log(`Modo Estricto: ${modoEstrictoActivo}`);
console.log(`Límite de memoria (bytes): ${limiteMemoriaBytes}`);
console.log(`Identificador de Perfil: ${idPerfil.description}`);
console.log(`Último Error de Arranque: ${ultimoErrorArranque}`);

console.groupEnd();

const resumenConfiguracion = [
    {
        Ajuste: "entorno", 
        Valor: entorno, 
        Tipo: typeof entorno
    },
    {
        Ajuste: "puertoBase", 
        Valor: puertoBase, 
        Tipo: typeof puertoBase
    },
    {
        Ajuste: "modoEstrictoActivo",
        Valor: modoEstrictoActivo,
        Tipo: typeof modoEstrictoActivo
    },
    {
        Ajuste: "hostConfigurado",
        Valor: hostConfigurado,
        Tipo: typeof hostConfigurado
    },
    {
        Ajuste: "ultimoErrorArranque",
        Valor: ultimoErrorArranque,
        Tipo: typeof ultimoErrorArranque
    },
    {
        Ajuste: "limiteMemoriaBytes",
        Valor: limiteMemoriaBytes,
        Tipo: typeof limiteMemoriaBytes
    },
    {
        Ajuste: "idPerfil",
        Valor: idPerfil.toString(),
        Tipo: typeof idPerfil
    }
];

console.group("Resumen Tabular del Sistema:");
console.table(resumenConfiguracion);
console.groupEnd();

console.timeEnd("configuracion-inicial");