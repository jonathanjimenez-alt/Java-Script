"use strict";
/*
 * EJERCICIO 19 - Formateador de resultados seguro (Result / encapsulacion de fallo)
 * Temas: clases, manejo de errores (try/catch), objetos.
 * Enunciado:
 * 1. Crea una clase CalculadoraSegura con metodos dividir(a, b) y raizCuadrada(n) que lancen Error ante entradas invalidas.
 * 2. Crea un metodo ejecutarSeguro(fn, ...args) que envuelva la llamada en try/catch y devuelva { ok: true, valor } o { ok: false, error }.
 * 3. Prueba ambos caminos y muestra los resultados en consola.
 */
