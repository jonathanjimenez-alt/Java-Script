"use strict";
/*
 * EJERCICIO 01 - Ficha de entorno y tipos primitivos
 * Temas: strict mode, comentarios, variables (const/let), tipos primitivos, consola.
 * Enunciado:
 * 1. Declara constantes para nombre, edad, si esta activo (boolean) y un valor null/undefined.
 * 2. Usa console.table() para mostrar cada variable junto con su operador typeof.
 * 3. Documenta con comentarios de una linea por que typeof null devuelve "object".
 */

/*
    "use strict" es una directiva de JavaScript que activa un modo de ejecución riguroso diseñado para eliminar la permisividad histórica del lenguaje y obligar al programador a escribir código explícito y seguro. 
    
    Su función principal es transformar descuidos o prácticas propensas a fallos —como usar variables sin declarar, duplicar parámetros o modificar propiedades protegidas— en errores explícitos que detienen la ejecución al instante en lugar de fallar en silencio. 
    
    Funciona colocando la instrucción "use strict"; al inicio de un archivo o función (aunque ya viene activado por defecto en los módulos modernos de JavaScript), lo que indica al motor del lenguaje que aplique reglas más estrictas y evite comportamientos ambiguos antes de que se conviertan en problemas difíciles de rastrear.
*/

const NOMBRE = 'Jonathan';
console.log(NOMBRE);

const EDAD = 20;
console.log(EDAD);

let estaActivo = true;
console.log(estaActivo);

let vacio = null;
console.log(vacio);

/*
    console.table() es un método que muestra datos estructurados (como arrays u objetos) en forma de tabla visual dentro de la consola del navegador o de Node.js, haciendo que sea mucho más fácil leerlos y compararlos que con un console.log() tradicional.
*/

console.table( {NOMBRE, EDAD, estaActivo, vacio} );

// typeof null devuelve "object" por un error histórico de diseño en la primera versión de JavaScript (donde null y los objetos compartían la misma marca interna en memoria) que nunca se corrigió para no romper páginas web antiguas.

console.log(typeof null);