// Variables 

// Una variable es un nombre simbólico asociado a un espacio en memoria donde guardas un dato para leerlo, transformarlo o reutilizarlo más adelante en tu programa. Se piensa en ella como una caja con etiqueta: el nombre es la etiqueta y el valor guardado es lo que hay dentro.

/*
    Alcance / Scope: 
        - El alcance (o scope / ámbito) de una variable es la zona del código donde esa variable existe, se puede ver y se puede leer o modificar. Si se intenta usar fuera de su alcance, el programa suele dar error o no la reconoce.

        Tipos de Alcance:
            - Alcance Global: Es cuando se declara una variable fuera de toda función o estructura, funcionando como un dato compartido al que puedes leer o modificar desde cualquier parte del programa.
            - Alcance Local: Es cuando se crea una variable dentro de una función, por lo que nace al ejecutarse dicha función y se destruye al terminar, sin que el código externo pueda verla.
            - Alcance de Bloque: Es cuando se define una variable dentro de llaves { } (como en un if o un ciclo for), limitando su existencia únicamente a esas líneas internas y borrándola apenas cierra el bloque.

    Declaración o Redeclaración:
        - Declarar: Es el acto de crear una variable por primera vez en el código, reservando un espacio en memoria y asignándole un nombre (y a veces un tipo de dato), como let edad; o int edad;.
        - Redeclarar: Es intentar crear de nuevo una variable con el mismo nombre dentro del mismo alcance donde ya existía; muchos lenguajes modernos como let en JavaScript o C# lo bloquean con un error para evitar sobrescribir datos por accidente.

    Asignar:
        - Significa guardar o vincular un valor a un nombre de variable ya declarado usando el operador = (por ejemplo, let edad = 20; o puntaje = 100;), de modo que luego puedas leer, usar o modificar ese dato desde memoria a través de su identificador.

    Temporal Dead Zone / Zona De Muerte Temporal:

    Es el lapso de tiempo (o espacio en el código) desde que inicia un bloque hasta la línea exacta donde se declara e inicializa una variable con let o const. Aunque el motor de JavaScript ya sabe que la variable existe en ese bloque, la mantiene bloqueada y no dejara usarla antes de su declaración, lanzando un error (ReferenceError) si intentas acceder a ella antes de tiempo.

        - Funciona así: 
        
        Antes de ejecutar tu código, JavaScript lee todo el bloque y aparta el nombre de la variable, pero la deja bloqueada y sin valor; si se intenta usar en las líneas de arriba antes de que llegue el turno de su let o const (o de la variable), el programa choca con esa barrera y lanza un error porque la variable aún no está lista para usarse o practicamente aún no esta declarada.

    Hoisting:

    Es el comportamiento de JavaScript por el cual, antes de ejecutar el código, "sube" mentalmente las declaraciones de variables al inicio de su alcance. 
    
        - Funciona así: 
    
        Si se usa var, la declaración sube y se inicializa automáticamente como undefined (puedes llamarla antes sin error, pero estará vacía); en cambio, con let y const también sube, pero queda atrapada en la Temporal Dead Zone y lanza error si la llamas antes.
*/

// Existen 3 tipos de Variables 
/*
    - let: Es una variable con un alcance de bloque y sin redeclaración en el mismo ámbito; permite reasignar su valor y empieza en temporal dead zone antes de declararse.

        - Uso: (Cuando el Valor Cambia) Se usa cuando se necesite reasignar la variable dentro de un bloque o función, como contadores de bucles (for), acumuladores (total += precio), banderas de estado (let encontrado = false) o referencias que vayan a apuntar a otro valor/objeto.

    - const: Constante con alcance de bloque y sin redeclaración; impide reasignar la variable, aunque el objeto, array, Map o Set al que apunte sí puede mutar.

        - Uso: (Uso Por Defecto) Se usa siempre que el identificador no vaya a reasignarse. Sirve para valores fijos (configuraciones, tasas, URLs), resultados de cálculos o funciones, y referencias a estructuras como arrays, objetos, Map, Set o RegExp (incluso cuando se agregue o modifique elementos dentro de ellas).

    - var: Es una declaración antigua con alcance de función, redeclarable y con hoisting inicializado en undefined; se evita en código actual por filtrar fuera de bloques.

        - Uso: (Solo Código Heredado o Compatibilidad Antigua): Se usa únicamente al mantener o editar bases de código antiguas que dependan de su alcance de función o de su hoisting; en código nuevo de JavaScript o TypeScript no se recomienda.
*/

console.log("Teoría Fundamental     ");

// ----------------------------------------- Ejemplos -----------------------------------------

// Const

console.log("----------------------------------------------------------------------");

const TASA_CAMBIO_USD = 4150;

const carrito = new Set(["teclado", "raton"]);
carrito.add("audifonos");

const calcularDescuento = (precio, porcentaje) => precio - (precio * porcentaje) / 100;

console.log(TASA_CAMBIO_USD);
console.log(carrito);
console.log(calcularDescuento);

console.log("----------------------------------------------------------------------");

// Let 
let intentos = 0;
intentos += 1;

let sesionActiva = false;
sesionActiva = true;

let resultadoActual = null;
resultadoActual = { ok: true, total: 120 };

console.log(intentos);
console.log(sesionActiva);
console.log(resultadoActual);

console.log("----------------------------------------------------------------------");

// Var
var nombre = "Carlos";

var puntos = 10;
puntos = 25;       
var puntos = 50;   

if (true) {
    var activo = true;
}

console.log(nombre);
console.log(puntos);
console.log(activo);

console.log("----------------------------------------------------------------------");

// ---------------------------------------------------------------------------------------------------------------------------

// Complemento de Variables

console.log("Complemento")

/*
    Inicialización:
        - Asignar el primer valor a una variable al crearla o después de declararla (por ejemplo: let contador = 0;).
        - Regla clave: const exige un valor inicial obligatorio al declararse (const x; da SyntaxError); en cambio, let y var pueden declararse sin valor y quedan en undefined hasta que se les asigne uno.

    Reasignación vs. Mutabilidad:
        - Reasignar es cambiar a qué valor o referencia apunta el nombre de la variable usando el operador = (con const da TypeError; con let y var se permite).
        - Mutar es modificar el contenido interno de un objeto, array, Map o Set sin cambiar su referencia en memoria (const sí lo permite).

    Shadowing (Ocultamiento por ámbito):
        - Sucede cuando declaras una variable con el mismo nombre dentro de un bloque o función interna que ya existe en un ámbito exterior.
        - La variable interna "oculta" a la externa solo dentro de ese ámbito, sin modificar ni borrar el valor de la variable de afuera.

    Ámbito de Módulo vs. Objeto Global:
        - En módulos modernos (ES Modules o TypeScript), las variables declaradas en la parte superior viven en el ámbito del módulo y no se agregan automáticamente al objeto global (globalThis / window).
        - En scripts clásicos fuera de funciones, var sí puede quedar como propiedad del objeto global y generar colisiones con nombres existentes.

    Reglas y Convenciones de Nombres:
        - Reglas obligatorias: No pueden empezar con un número, no pueden usar palabras reservadas del lenguaje (como let, const, if, return, class) y son sensibles a mayúsculas y minúsculas (total es distinto de Total).
        - Convenciones habituales: camelCase para variables y funciones normales (precioUnitario, estaActivo), y UPPER_SNAKE_CASE para constantes fijas de configuración (IVA_PORCENTAJE, LIMITE_INTENTOS).

    Detalles en TypeScript:
        - Tipado explícito vs. inferido: Puedes escribir anotaciones como let edad: number = 20; o dejar que TypeScript infiera el tipo automáticamente según el valor inicial.
        - Inferencia literal en const: Si escribes const estado = "activo";, TypeScript lo toma como el tipo literal "activo", mientras que con let estadoActual = "activo"; lo toma como string general.

    Errores Comunes:
        - ReferenceError: Intentar leer una variable antes de su declaración (dentro de la TDZ con let/const) o fuera del alcance donde existe.
        - TypeError: Intentar reasignar una variable declarada con const o usar mal un valor que no es del tipo esperado.
        - SyntaxError: Redeclarar let o const en el mismo ámbito o escribir const sin inicializar.
*/

// ----------------------------------------- Ejemplos -----------------------------------------

// Inicialización y Reasignación vs. Mutabilidad

// const sin valor inicial daría error: const sinValor;
let sinValorInicial; // undefined
sinValorInicial = "Ya tiene valor";

const perfil = { usuario: "andres", nivel: 1 };
perfil.nivel = 2; // Mutación permitida aunque `perfil` sea const
// perfil = { usuario: "otro" }; // Error (TypeError): no se puede reasignar una const

console.log(sinValorInicial);
console.log(perfil);

console.log("----------------------------------------------------------------------");

// Shadowing

const moneda = "COP";

function mostrarPrecio(monto) {
    const moneda = "USD"; // Oculta la `moneda` exterior solo aquí dentro
    console.log(`${monto} ${moneda}`);
}

mostrarPrecio(50);
console.log(moneda); // Sigue siendo "COP"

console.log("----------------------------------------------------------------------");

// Convenciones de nombres y TypeScript (sintaxis ilustrativa)

const LIMITE_CONEXIONES = 5;
let conexionesActivas = 0;
conexionesActivas += 1;

// En TypeScript:
// const rolPorDefecto: "usuario" = "usuario";
// let cantidadItems: number = 3;

console.log(LIMITE_CONEXIONES);
console.log(conexionesActivas);

console.log("----------------------------------------------------------------------");

// ---------------------------------------------------------------------------------------------------------------------------

// Buenas Prácticas con Variables

console.log("Buenas Prácticas");

/*
    1. Usa `const` por defecto y `let` solo cuando sea necesario:
        - Empieza declarando todo con `const` para evitar reasignaciones accidentales y dejar claro que esa referencia no cambiará.
        - Cambia a `let` únicamente si el valor realmente se va a reasignar (contadores, acumuladores o estados). Evita `var`.

    2. Elige nombres claros y descriptivos:
        - El nombre debe explicar qué representa el dato sin necesidad de leer todo el código (usa `precioConDescuento` en lugar de `p` o `dato1`).
        - Para booleanos, usa prefijos que indiquen pregunta o estado: `esValido`, `tienePermiso`, `estaCargando` (o en inglés `isValid`, `hasAccess`).

    3. Inicializa las variables al declararlas:
        - Dale un valor inicial claro desde el principio (`let total = 0;`, `let mensaje = "";`) para evitar errores con `undefined` más adelante.
        - Si una variable aún no tiene un objeto o dato asignado, usa `null` de forma explícita en lugar de dejarla sin inicializar.

    4. Mantén el alcance (scope) lo más reducido posible:
        - Declara las variables justo dentro del bloque o función donde se van a usar, no en el ámbito global si no es indispensable.
        - Esto evita colisiones de nombres, facilita leer el código y permite que la memoria se libere antes.

    5. Una variable por cada propósito:
        - No reutilices la misma variable para guardar cosas distintas en diferentes partes de una función (por ejemplo, usar `temp` primero para un nombre y luego para un cálculo).
        - Crea variables separadas con nombres acordes a cada paso.

    6. Evita "números o textos mágicos" sueltos:
        - Si un valor fijo se repite o tiene un significado especial en la lógica (como un porcentaje de impuesto o un límite de intentos), guárdalo en una `const` con nombre explicativo en `UPPER_SNAKE_CASE`.

    7. No mutes objetos o arrays si puedes evitar efectos secundarios:
        - Aunque `const` permite mutar estructuras internas, en funciones complejas o manejo de estado es más seguro crear copias (`[...lista]`, `{ ...usuario }`) para no alterar datos que otras partes del programa estén leyendo.

    8. En TypeScript, aprovecha la inferencia y evita `any`:
        - No hace falta escribir el tipo cuando es obvio (`const edad = 20;` ya se infiere como `number`), pero sí es buena práctica tipar variables que empiezan vacías o nulas (`let usuarioActual: Usuario | null = null;`).
*/

// ----------------------------------------- Ejemplos -----------------------------------------

// Buenas Prácticas vs. Malas Prácticas

console.log("----------------------------------------------------------------------");

// 1. Nombres descriptivos y constantes para valores fijos
const IVA_COLOMBIA = 0.19;
const MAX_INTENTOS_LOGIN = 3;

let intentosFallidos = 0;
let estaBloqueado = false;

intentosFallidos += 1;
if (intentosFallidos >= MAX_INTENTOS_LOGIN) {
    estaBloqueado = true;
}

console.log(IVA_COLOMBIA);
console.log(intentosFallidos);
console.log(estaBloqueado);

console.log("----------------------------------------------------------------------");

// 2. Alcance reducido y un propósito por variable
function calcularTotalCompra(subtotal) {
    const valorImpuesto = subtotal * IVA_COLOMBIA;
    const totalFinal = subtotal + valorImpuesto;
    return totalFinal;
}

const totalOrden = calcularTotalCompra(100000);
console.log(totalOrden);

console.log("----------------------------------------------------------------------");

// 3. Evitar mutaciones inesperadas creando copias
const etiquetasOriginales = ["js", "ts"];
const etiquetasActualizadas = [...etiquetasOriginales, "node"];

console.log(etiquetasOriginales);   // ["js", "ts"] (intacto)
console.log(etiquetasActualizadas); // ["js", "ts", "node"]

console.log("----------------------------------------------------------------------");

// ---------------------------------------------------------------------------------------------------------------------------