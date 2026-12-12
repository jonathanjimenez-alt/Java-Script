// Strict Mode / Modo Estricto

/*
    ¿Qué es el Strict Mode?:
        - Es un modo de ejecución más estricto que se introdujo en ECMAScript 5 (ES5) para corregir comportamientos inseguros, antiguos o confusos de JavaScript.
        - Su función principal es convertir errores silenciosos (cosas que antes fallaban sin avisar o creaban bugs ocultos) en errores reales y visibles (`ReferenceError`, `TypeError`, `SyntaxError`) para detectarlos de inmediato.

    ¿Cómo se Activa?:
        - De forma global en un archivo: Escribiendo `"use strict";` (o `'use strict';`) exactamente en la primera línea del archivo, antes de cualquier otra instrucción.
        - De forma local en una función: Escribiendo `"use strict";` en la primera línea dentro de una función para que solo aplique ahí dentro.
        - De forma automática (sin escribirlo): Los módulos modernos de JavaScript (`ES Modules` con `import`/`export`), las `class` y el código compilado por **TypeScript** ya activan el modo estricto por defecto.

    Cambios y Reglas Principales en Strict Mode:
        - Prohíbe variables sin declarar: En modo normal, si escribes `edad = 25;` sin `let`, `const` o `var`, JavaScript crea una variable global accidental. En modo estricto lanza un `ReferenceError` obligatorio.
        - `this` en funciones sueltas es `undefined`: En modo normal, si llamas a una función suelta fuera de un objeto, `this` apunta al objeto global (`window` / `globalThis`), lo que puede modificar variables globales por error. En modo estricto, `this` vale `undefined`.
        - Prohíbe modificar propiedades de solo lectura: Intentar sobrescribir propiedades no editables (como un objeto congelado con `Object.freeze()` o `NaN` / `undefined`) lanza un `TypeError` en lugar de ignorarse en silencio.
        - Prohíbe parámetros duplicados en funciones: Escribir `function sumar(a, a) {}` lanza un `SyntaxError` porque dos parámetros no pueden llamarse igual.
        - Prohíbe eliminar variables, funciones o parámetros con `delete`: Intentar hacer `delete miVariable;` lanza un `SyntaxError`.
        - Prohíbe números octales antiguos con cero inicial: Escribir `010` lanza error; se debe usar la sintaxis moderna `0o10`.
        - Reserva palabras clave futuras: Impide usar nombres como `implements`, `interface`, `let`, `package`, `private`, `protected`, `public`, `static` o `yield` como nombres de variables.

    ¿Por qué es Importante?:
        - Evita contaminar el ámbito global por errores de tipeo en nombres de variables.
        - Hace que el código sea más seguro, predecible y fácil de depurar.
        - Permite que los motores de JavaScript (como V8 en Chrome/Node.js) optimicen mejor la velocidad de ejecución del código.
*/

// ----------------------------------------- Ejemplos -----------------------------------------

// Activación y comportamiento en Strict Mode

console.log("----------------------------------------------------------------------");

// 1. Prohíbe usar variables sin declarar
function ejemploSinDeclarar() {
    "use strict";
    let mensaje = "Correcto: declarada con let";
    // errorSinDeclarar = "Hola"; // ReferenceError: errorSinDeclarar is not defined
    console.log(mensaje);
}

ejemploSinDeclarar();

console.log("----------------------------------------------------------------------");

// 2. Valor de `this` en una función suelta
function mostrarThis() {
    "use strict";
    console.log(this); // undefined (en modo no estricto sería window / globalThis)
}

mostrarThis();

console.log("----------------------------------------------------------------------");

// 3. Error explícito al intentar modificar un objeto congelado
function ejemploObjetoCongelado() {
    "use strict";
    const config = Object.freeze({ tema: "oscuro" });
    // config.tema = "claro"; // TypeError: Cannot assign to read only property 'tema'
    console.log(config.tema);
}

ejemploObjetoCongelado();

console.log("----------------------------------------------------------------------");

// 4. Parámetros duplicados bloqueados (ejemplo ilustrativo)
// function calcular(x, x) { "use strict"; return x + x; } // SyntaxError: Duplicate parameter name not allowed in this context

// ---------------------------------------------------------------------------------------------------------------------------