"use strict";
/*
 * EJERCICIO 17 - Restricciones de nombres reservados en strict mode
 * Temas: strict mode, variables, comentarios.
 * Enunciado:
 * 1. Lista en un comentario 5 palabras reservadas en strict mode (ej. implements, interface, package, private, public).
 * 2. Declara variables validas con camelCase que representen esos mismos conceptos y muestralas en consola.
 */

/*
    - Las palabras reservadas (reserved words o keywords) son identificadores que forman parte de la sintaxis oficial de JavaScript y tienen un significado o función especial ya definida por el lenguaje. Por esa razón, no puedes usarlas como nombres de variables, funciones, parámetros o clases (let const = 5; o function return() {} provocan un error de sintaxis).
*/

/*
    Palabras reservadas en strict mode:
    implements, interface, package, private, public
*/

/*
    1. implements
        - Qué es y qué significa: Palabra reservada del futuro en JS; en lenguajes como TypeScript o Java significa "cumple el contrato de esta interfaz".
        - Para qué se usa: Exigir que una clase implemente ciertas propiedades o métodos definidos previamente.
        - Cómo se usa / Cómo funciona: En JS estándar no existe como keyword activa y no se puede usar como nombre de variable en strict mode. En TypeScript se escribe `class MiClase implements MiInterfaz {}` y el compilador valida que existan los miembros requeridos.
        - Cuándo conviene usarlo: En TypeScript cuando tienes contratos compartidos entre varias clases; en JS puro no conviene intentarlo como keyword, sino usar validaciones o JSDoc.

    2. interface
        - Qué es y qué significa: Palabra reservada del futuro en JS; significa "interfaz" o contrato que describe la forma de un objeto o clase.
        - Para qué se usa: Definir qué propiedades o métodos debe tener una estructura de datos o un objeto.
        - Cómo se usa / Cómo funciona: En JS puro no existe como declaración de lenguaje. En TypeScript se declara con `interface Usuario { nombre: string; }` y sirve para chequeo estático en tiempo de compilación.
        - Cuándo conviene usarlo: En TypeScript al modelar objetos, respuestas de API o contratos entre módulos; en JS puro conviene apoyarse en JSDoc (`@typedef`) o esquemas de validación en runtime.

    3. package
        - Qué es y qué significa: Palabra reservada del futuro en JS; en otros lenguajes remite a "paquete" o agrupación de módulos/clases.
        - Para qué se usa: Agrupar o distribuir unidades de código (en JS ese rol lo cumplen los módulos ES con `import`/`export` y los paquetes/proyectos con `package.json`).
        - Cómo se usa / Cómo funciona: En JS no es una instrucción activa para empaquetar código, pero está reservada para evitar colisiones futuras y restringida en strict mode.
        - Cuándo conviene usarlo: Como keyword activa, en JS no se usa; para organizar o distribuir código en JS se usan módulos ES y herramientas/archivos de paquetes como `package.json`.

    4. private
        - Qué es y qué significa: Palabra reservada del futuro en JS; significa "privado" (acceso restringido al interior de una clase o ámbito).
        - Para qué se usa: Evitar que código externo lea o modifique directamente propiedades o métodos internos.
        - Cómo se usa / Cómo funciona: En JS estándar no funciona como modificador de acceso (`private x` no es sintaxis válida de JS); la privacidad real de campos de clase en JS moderno se hace con `#` (por ejemplo, `#saldo`). En lenguajes como TypeScript o Java sí existe como modificador de acceso.
        - Cuándo conviene usarlo: En TypeScript/Java para restringir acceso a nivel de lenguaje/compilador; en JavaScript puro conviene usar campos privados con `#` o cierres (closures) según el caso.

    5. public
        - Qué es y qué significa: Palabra reservada del futuro en JS; significa "público" (accesible desde fuera).
        - Para qué se usa: Indicar que un miembro o método es accesible externamente (en JS el acceso por defecto ya es público).
        - Cómo se usa / Cómo funciona: En JS puro no existe como keyword; por defecto, las propiedades y métodos de objetos y clases ya son públicos sin escribir `public`. En TypeScript o Java se usa como modificador explícito (a menudo por claridad o convención de estilo).
        - Cuándo conviene usarlo: En TypeScript/Java cuando tu estilo de equipo prefiere explicitar la visibilidad; en JS puro no hace falta ni existe como palabra clave.
*/

const implementaInterfaz = true;
const interfazUsuario = "PerfilBasico";
const paqueteNombre = "modulo-auth";
const esPrivado = false;
const esPublico = true;

console.log({
    implementaInterfaz,
    interfazUsuario,
    paqueteNombre,
    esPrivado,
    esPublico,
});