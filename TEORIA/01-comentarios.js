console.log("---------------------------- Comentarios en JavaScript y TypeScript ----------------------------");

// Comentarios en JavaScript y TypeScript

/*
    ¿Qué son los Comentarios?:
        - Son anotaciones de texto que escribes dentro del código para explicar cómo funciona, por qué se tomó una decisión o dejar notas para ti y otros programadores.
        - El motor de JavaScript (y el compilador de TypeScript) los ignora por completo al ejecutar el programa: no afectan el rendimiento, no ocupan memoria en ejecución ni cambian el resultado.

    Tipos de Comentarios:
        - Comentario de una sola línea (//): Todo lo que escribas después de las dos barras inclinadas hasta el final de esa misma línea queda comentado. Se usa para notas cortas, aclaraciones rápidas o desactivar una línea puntual.
        - Comentario multilínea o de bloque (/* ... *\/): Empieza con /* y termina con *\/. Permite escribir explicaciones largas que ocupan varias líneas o comentar bloques enteros de código.
        - Comentario de documentación / JSDoc (/** ... *\/): Es un comentario de bloque especial que empieza con doble asterisco (/**). Los editores como VS Code lo leen para mostrar ayuda emergente, describir parámetros, tipos y valores de retorno al pasar el cursor sobre una función o variable.

    ¿Cómo y Cuándo se Usan?:
        - Explicar el "por qué", no lo obvio: No comentes lo que el código ya dice literalmente (ej: // suma 1 al contador en contador++), sino la razón de negocio o técnica detrás (ej: // Se suma 1 porque el índice base empieza en 1 en esta API).
        - Documentar funciones reutilizables (JSDoc): Útil para explicar qué recibe una función (@param), qué devuelve (@returns) y qué hace sin tener que leer toda su implementación.
        - Advertencias o tareas pendientes: Etiquetas estándar como TODO (algo por hacer), FIXME (algo que falla y hay que corregir) o NOTE (advertencia importante).
        - Depuración temporal: Desactivar una o varias líneas mientras pruebas algo (recuerda borrar los comentarios de pruebas antes de terminar).

    Reglas y Detalles Importantes:
        - No se pueden anidar comentarios de bloque: Si abres un /* y dentro abres otro /*, el primer *\/ que aparezca cerrará todo el bloque y el resto quedará fuera como código activo, causando errores de sintaxis.
        - Mantenerlos actualizados: Un comentario desactualizado que dice algo distinto a lo que hace el código confunde más que no tener comentario.
        - En TypeScript: Además de los comentarios normales y JSDoc, existen directivas especiales como // @ts-ignore o // @ts-expect-error para silenciar errores de tipos en la línea siguiente (se usan solo en casos muy puntuales).
*/

// ----------------------------------------- Ejemplos -----------------------------------------

// 1. Comentario de una sola línea

const TASA_DESCUENTO = 0.15; // 15% aplicado solo a clientes frecuentes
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
const totalCarrito = 120000;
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
    return precio + (precio * iva);
}

console.log(calcularPrecioConIva(10000));

console.log("----------------------------------------------------------------------");

// ---------------------------------------------------------------------------------------------------------------------------