console.log("---------------------------- Comentarios en JavaScript y TypeScript ----------------------------");

// Comentarios en JavaScript y TypeScript

/*
    ¿Qué son los Comentarios?:
- Son anotaciones de texto que escribes dentro del código para explicar cómo funciona, por qué se tomó una decisión o dejar notas para ti y otros programadores.
- Para qué sirven: documentar decisiones de negocio o técnicas, aclarar entradas/salidas o tipos, marcar pendientes y aislar código al probar.
- Cómo funcionan: el motor de JavaScript y el compilador/verificador de TypeScript los descartan durante el análisis del código. No se ejecutan, no afectan el rendimiento en runtime, no cambian el resultado y no validan datos por sí solos.
- Cómo se declaran: con // para una línea, con /* ... *\/ para bloques/multilínea y con /** ... *\/ (doble asterisco) para JSDoc.

    Tipos y Sintaxis de Comentarios:
- Comentario de una sola línea (//): Todo lo que escribas después de las dos barras inclinadas hasta el final de esa misma línea queda comentado. Se usa para notas cortas, aclaraciones rápidas o desactivar una línea puntual.
- Comentario multilínea o de bloque (/* ... *\/): Empieza con /* y termina con *\/. Permite escribir explicaciones largas que ocupan varias líneas o comentar bloques enteros de código.
- Comentario de documentación / JSDoc (/** ... *\/): Es un comentario de bloque especial que empieza con doble asterisco (/**). Los editores como VS Code lo leen para mostrar ayuda emergente (como un tooltip al pasar el cursor), autocompletar, describir parámetros, tipos y valores de retorno, o apoyar el chequeo de tipos.

    Conceptos y Etiquetas Nuevas:
- @type {Tipo}: se coloca justo encima de una variable o expresión para indicar su tipo esperado (ej: {number}, {string | null}, {string[]}). Sirve para autocompletado y revisión estática; no convierte valores en ejecución.
- @param {Tipo} nombre - descripción: documenta cada parámetro de una función. Si el parámetro es opcional o tiene valor por defecto, suele escribirse entre corchetes, como [iva=0.19].
- @returns {Tipo} descripción (o @return): indica el valor y tipo que devuelve la función.
- Etiquetas de seguimiento (TODO, FIXME, NOTE): convenciones en texto dentro de comentarios para organizar el código:
  * TODO: tarea pendiente o mejora futura por implementar.
  * FIXME: algo que falla o es frágil y necesita corregirse.
  * NOTE: advertencia o detalle importante a tener en cuenta.
- Directivas de TypeScript y VS Code:
  * // @ts-check: se pone al inicio de un archivo .js para activar la comprobación de tipos en ese archivo.
  * // @ts-ignore: ignora errores de tipo en la línea siguiente (usar con cautela; no avisa si el error desaparece).
  * // @ts-expect-error: indica que se espera un error de tipo en la línea siguiente (útil en pruebas; avisa si la línea deja de tener error).

    ¿Cómo y Cuándo se Usan?:
- Explicar el "por qué", no lo obvio: No comentes lo que el código ya dice literalmente (ej: // suma 1 al contador en contador++), sino la razón de negocio o técnica detrás (ej: // Se suma 1 porque el índice base empieza en 1 en esta API).
- Documentar funciones reutilizables (JSDoc): Útil para explicar qué recibe una función (@param), qué devuelve (@returns) y qué hace sin tener que leer toda su implementación.
- Advertencias o tareas pendientes: Usa TODO, FIXME o NOTE de forma clara y accionable.
- Depuración temporal: Desactivar una o varias líneas mientras pruebas algo (recuerda borrar los comentarios de pruebas antes de terminar).

    Reglas y Detalles Importantes:
- No se pueden anidar comentarios de bloque: Si abres un /* y dentro abres otro /*, el primer *\/ que aparezca cerrará todo el bloque y el resto quedará fuera como código activo, causando errores de sintaxis.
- Mantenerlos actualizados: Un comentario desactualizado que dice algo distinto a lo que hace el código confunde más que no tener comentario.
*/

// ----------------------------------------- Ejemplos -----------------------------------------

// 1. Comentario de una sola línea, @type y etiqueta NOTE

/** @type {number} */
const TASA_DESCUENTO = 0.15; // NOTE: 15% aplicado solo a clientes frecuentes

/** @type {number} */
let precioBase = 20000;

// precioBase = 50000; <-- Línea desactivada temporalmente para pruebas

console.log(precioBase * (1 - TASA_DESCUENTO));

console.log("----------------------------------------------------------------------");

// 2. Comentario multilínea
/*
    Este bloque calcula el envío gratis.
    Solo aplica cuando el carrito supera los $100.000
    y el destino es dentro de la misma ciudad.
*/
/** @type {number} */
const totalCarrito = 120000;

/** @type {boolean} */
const envioGratis = totalCarrito > 100000;

console.log(envioGratis);

console.log("----------------------------------------------------------------------");

// 3. Comentario de documentación (JSDoc) y etiquetas TODO / FIXME

/**
 * Calcula el precio final de un producto aplicando IVA.
 * @param {number} precio - Valor neto del producto sin impuestos.
 * @param {number} [iva=0.19] - Porcentaje de IVA en decimal (por defecto 19%).
 * @returns {number} Precio total con impuesto incluido.
 */
function calcularPrecioConIva(precio, iva = 0.19) {
    // TODO: Agregar validación para evitar precios negativos
    // FIXME: Revisar redondeo decimal con tasas fraccionarias largas
    return precio + (precio * iva);
}

console.log(calcularPrecioConIva(10000));

console.log("----------------------------------------------------------------------");

// ---------------------------------------------------------------------------------------------------------------------------