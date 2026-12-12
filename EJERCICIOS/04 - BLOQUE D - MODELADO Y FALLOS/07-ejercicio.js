"use strict";
/*
 * EJERCICIO 07 - Propagacion de errores entre funciones y clases
 * Temas: manejo de errores (propagacion en call stack, try/catch en capa superior), clases.
 * Enunciado:
 * 1. Crea una clase Repositorio con un metodo buscarPorId(id) que lance Error si id <= 0.
 * 2. Crea un Servicio que llame a buscarPorId(id) sin envolverlo en try/catch.
 * 3. Captura y formatea el error en el punto de entrada (nivel superior) con try/catch.
 */
