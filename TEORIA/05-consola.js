// Consola (`console`) en JavaScript y TypeScript

/*
    ¿Qué es la Consola (`console`)?:
        - Es un objeto proporcionado por el entorno de ejecución (navegador o Node.js), no forma parte del núcleo del lenguaje ECMAScript en sí, aunque todos los entornos modernos la implementan.
        - Sirve para inspeccionar valores, depurar errores, medir tiempos de ejecución, agrupar registros y mostrar información legible mientras desarrollas o inspeccionas un programa.

    Métodos de Registro Básicos:
        - `console.log(...)`: Muestra mensajes generales, variables, objetos o cadenas de texto en la salida estándar.
        - `console.info(...)`: Muestra mensajes informativos (en muchos navegadores luce igual que `log` o con un icono de información).
        - `console.warn(...)`: Muestra advertencias (normalmente resaltadas en amarillo) para avisar de algo anómalo que no rompe el programa.
        - `console.error(...)`: Muestra errores (normalmente en rojo, a menudo con *stack trace*) para señalar fallos graves o excepciones capturadas.

    Métodos de Inspección y Organización:
        - `console.table(datos)`: Dibuja arrays de objetos o arreglos/objetos simples en forma de tabla ordenada por columnas y filas, ideal para revisar listas de registros.
        - `console.dir(objeto)`: Muestra una representación interactiva de las propiedades internas de un objeto o elemento DOM (útil para inspeccionar propiedades de nodos HTML en el navegador).
        - `console.group(etiqueta)` y `console.groupEnd()`: Agrupan varios `console.log()` bajo un título desplegable; `console.groupCollapsed(etiqueta)` inicia el grupo cerrado por defecto.

    Métodos de Medición, Conteo y Comprobación:
        - `console.time(etiqueta)` y `console.timeEnd(etiqueta)`: Miden cuánto tiempo (en milisegundos) tarda en ejecutarse un bloque o proceso entre ambas llamadas usando la misma etiqueta.
        - `console.count(etiqueta)` y `console.countReset(etiqueta)`: Cuentan cuántas veces se ha ejecutado una línea o bloque con esa etiqueta; `countReset` reinicia el contador a cero.
        - `console.assert(condicion, mensaje)`: Solo imprime el mensaje de error si `condicion` es *falsy* (`false`, `0`, `null`, `undefined`, `""`, `NaN`). Si la condición es verdadera, no imprime nada.
        - `console.trace(etiqueta)`: Imprime la pila de llamadas (*call stack*) hasta el punto actual para rastrear qué funciones llamaron a otra.
        - `console.clear()`: Limpia la consola (en algunos entornos o herramientas puede comportarse de forma limitada o mostrar un aviso).

    ¿Cómo y Cuándo se Usan?:
        - Durante el desarrollo y depuración: Para ver qué valores tienen las variables en distintos pasos o verificar si una función se está ejecutando.
        - Para revisar colecciones: `console.table()` hace mucho más legible un array de objetos que un `console.log()` largo.
        - Para medir rendimiento rápido: `console.time()` / `console.timeEnd()` ayuda a detectar cuellos de botella de forma sencilla antes de usar herramientas avanzadas de *profiling*.
        - En producción: Conviene evitar dejar `console.log()` sueltos o datos sensibles expuestos; en proyectos reales se suelen usar *loggers* estructurados o herramientas de monitoreo.
*/

// ----------------------------------------- Ejemplos -----------------------------------------

// 1. Registro básico: log, info, warn y error
console.log("----------------------------------------------------------------------");

const usuario = { nombre: "Camila", rol: "admin", activo: true };
console.log("Usuario actual:", usuario);
console.info("Proceso de inicio completado.");
console.warn("La clave de caché está próxima a expirar.");
console.error("No se pudo conectar con el servicio externo.");

console.log("----------------------------------------------------------------------");

// 2. Inspección tabular y agrupación
const productos = [
    { id: 1, nombre: "Teclado", precio: 85000 },
    { id: 2, nombre: "Ratón", precio: 45000 },
    { id: 3, nombre: "Monitor", precio: 620000 }
];

console.table(productos);

console.group("Detalles del pedido #104");
console.log("Cliente: Camila");
console.log("Cantidad de productos:", productos.length);
console.groupCollapsed("Notas internas");
console.log("Empaque estándar");
console.groupEnd(); // Cierra "Notas internas"
console.groupEnd(); // Cierra "Detalles del pedido #104"

console.log("----------------------------------------------------------------------");

// 3. Medición de tiempo, conteo, assert y trace
console.time("bucle-suma");
let suma = 0;
for (let i = 0; i < 100000; i++) {
    suma += i;
}
console.timeEnd("bucle-suma");

function registrarIntento() {
    console.count("intento-acceso");
}
registrarIntento();
registrarIntento();
console.countReset("intento-acceso");
registrarIntento(); // Vuelve a empezar en 1

const stockDisponible = 2;
const cantidadSolicitada = 5;
console.assert(cantidadSolicitada <= stockDisponible, "Error lógico: se pidió más stock del disponible.");

function pasoB() {
    console.trace("Rastreo desde pasoB");
}
function pasoA() {
    pasoB();
}
pasoA();

console.log("----------------------------------------------------------------------");

// ---------------------------------------------------------------------------------------------------------------------------