"use strict";
/*
 * EJERCICIO 11 - Diferencia entre null y undefined en estados iniciales
 * Temas: tipos de datos (null, undefined), variables, comentarios.
 * Enunciado:
 * 1. Declara una variable sin inicializar (undefined) y otra intencionalmente vacia (null).
 * 2. Imprime su tipo con typeof y documenta cuando usar cada una en codigo real.
 */

let pendiente;
let respuesta = null;

console.table([
    {Variable: 'pendiente', Valor: pendiente, Tipo: typeof pendiente},
    {Variable: 'respuesta', Valor: respuesta, Tipo: typeof respuesta}
]);


/*
    Cuándo usar cada una en código real:
        - `undefined`: aparece de forma natural cuando algo aún no tiene valor asignado, un parámetro de función no se pasa, o se consulta una propiedad inexistente. En general, se deja que JavaScript lo asigne; no suele asignarse a mano.
        - `null`: se asigna explícitamente para indicar "ausencia intencional de valor" o "vacío por ahora" (por ejemplo, un usuario no autenticado, un modal cerrado, o un campo de formulario/filtro aún sin selección).
*/