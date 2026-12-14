"use strict";
/*
 * EJERCICIO 01 - Clasificador de edades y acceso
 * Temas: operadores de comparacion y logicos, condicionales (if/else if/else).
 * Enunciado:
 * 1. Declara variables para edad y tienePermiso.
 * 2. Evalua si es menor de edad (< 18), adulto (18 a 64) o adulto mayor (>= 65).
 * 3. Determina si puede ingresar a un evento restringido (mayor de 18 o menor con permiso).
 */

let nombre = "John";
let edad = 17;
let tienePermiso = false;
let categoriaEdad;

if (edad < 18) {
    categoriaEdad = "Menor de Edad";
    console.warn("ADVERTENCIA: Eres menor de edad.");
    console.log(`Permiso registrado: ${tienePermiso}`);
} else if (edad >= 18 && edad <= 64) {
    categoriaEdad = "Adulto";
} else {
    categoriaEdad = "Adulto Mayor";
}

const puedeIngresar = edad >= 18 || tienePermiso;

if (puedeIngresar) {
    console.log("Puedes ingresar al evento.");
} else {
    console.log("Lo siento, no puedes ingresar al evento.");
}

const datosUsuario = {
    Nombre: nombre,
    Edad: edad,
    "Tiene Permiso": tienePermiso,
    "Categoria de Edad": categoriaEdad,
    "Puede Ingresar": puedeIngresar,
};

console.group("Datos del Usuario");
console.table([datosUsuario]);
console.groupEnd();