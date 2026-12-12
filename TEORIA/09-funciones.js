console.log('---------------------- Funciones ----------------------');

// Funciones

/*
    Las funciones son bloques de código reutilizables diseñados para realizar una tarea específica, agrupar instrucciones bajo un nombre (o como expresión/flecha) y ejecutarse cada vez que se las invoca. Sirven para evitar repetir lógica, organizar un programa en piezas pequeñas y manejables, recibir datos de entrada (parámetros) y devolver un resultado (con return) que puede usarse en otras partes del código. En términos de significado, representan una acción o proceso encapsulado —como «calcular impuesto», «formatear fecha» o «validar correo»— donde lo importante es qué recibe y qué entrega o hace, sin tener que reescribir sus pasos internos cada vez. Se usan en el momento en que una operación se repite, necesita ejecutarse bajo demanda (por ejemplo, ante un evento, una petición o una condición) o merece aislarse para mejorar la claridad, el mantenimiento y las pruebas del proyecto. En JavaScript y TypeScript existen principalmente funciones declaradas (function), expresiones de función, funciones flecha (=>), funciones asíncronas (async) y funciones de orden superior que reciben o devuelven otras funciones.
*/

// ===========================================================================================================================
// 1. FORMAS PRINCIPALES DE DEFINIR FUNCIONES
// ===========================================================================================================================

console.log('---------------------- 1.1 Declaración de Función ----------------------');

/*
    1.1 Declaración de función (function declaration):
        - Qué es y qué hace: Se define con la palabra clave function y un nombre; soporta hoisting, lo que permite invocarla antes de su línea de declaración en el mismo ámbito.
        - Para qué sirve y cómo se utiliza: Sirve para funciones de propósito general con nombre claro; se escribe function nombre(parametros) { return valor; }.
        - En qué momento se utiliza y cuándo es recomendable usarla: Es ideal para utilidades o funciones principales de un módulo cuando buscas claridad de lectura y flexibilidad en el orden de definición.
*/

console.log('---------- function declaration ----------');

// Declaración de función con hoisting
console.log("---- function ----");

let fun_1 = sumarBase(4, 6);

function sumarBase(a, b) {
    return a + b;
}

console.log(fun_1);

console.log('---------------------- 1.2 Expresión de Función ----------------------');

/*
    1.2 Expresión de función (function expression):
        - Qué es y qué hace: Crea una función (anónima o con nombre) y la asigna a una variable; no soporta hoisting de su asignación, por lo que solo puede llamarse después de declararse.
        - Para qué sirve y cómo se utiliza: Sirve para tratar una función como valor asignable a una constante o variable; se escribe const restar = function(a, b) { return a - b; };.
        - En qué momento se utiliza y cuándo es recomendable usarla: Úsala cuando quieras garantizar que la función exista solo tras su asignación o cuando pases/asignes funciones de forma explícita.
*/

console.log('---------- function expression ----------');

// Expresión de función asignada a constante
console.log("---- const fn = function ----");

const restarBase = function (a, b) {
    return a - b;
};

let fun_2 = restarBase(15, 5);
console.log(fun_2);

console.log('---------------------- 1.3 Función Flecha ----------------------');

/*
    1.3 Función flecha (arrow function):
        - Qué es y qué hace: Sintaxis compacta con => con retorno implícito en una sola expresión; no tiene su propio this ni objeto arguments y no puede usarse como constructora con new.
        - Para qué sirve y cómo se utiliza: Sirve para escribir funciones cortas y preservar el this léxico del ámbito exterior; se escribe (a, b) => a * b o con llaves si hay varias líneas.
        - En qué momento se utiliza y cuándo es recomendable usarla: Es recomendable en callbacks cortos, métodos de arrays (map, filter) y funciones que deben heredar el this del contexto padre.
*/

console.log('---------- arrow function ----------');

// Función flecha con retorno implícito
console.log("---- => ----");

const multiplicarBase = (a, b) => a * b;

let fun_3 = multiplicarBase(3, 7);
console.log(fun_3);

console.log('---------------------- 1.4 Función Anónima ----------------------');

/*
    1.4 Función anónima:
        - Qué es y qué hace: Función definida sin identificador propio, habitualmente pasada directamente como argumento a otra función o asignada a una expresión.
        - Para qué sirve y cómo se utiliza: Sirve para escribir lógica puntual en el lugar donde se necesita sin inventar nombres extra; se pasa como (x) => ... o function(x) { ... }.
        - En qué momento se utiliza y cuándo es recomendable usarla: Úsala en callbacks breves y directos; si la lógica crece o se reutiliza, dale un nombre o extráela a una función con identidad.
*/

console.log('---------- función anónima ----------');

// Función anónima en callback de array
console.log("---- anónima ----");

const numerosBase = [1, 2, 3, 4];
let fun_4 = numerosBase.filter((n) => n % 2 === 0);
console.log(fun_4);

console.log('---------------------- 1.5 Función Asíncrona ----------------------');

/*
    1.5 Función asíncrona (async function):
        - Qué es y qué hace: Se declara con async, siempre devuelve una Promise y habilita el uso de await dentro de su cuerpo para esperar promesas sin bloquear el hilo principal.
        - Para qué sirve y cómo se utiliza: Sirve para escribir flujo asíncrono secuencial y legible; se antepone async a la función y se usa await frente a promesas o llamadas asíncronas.
        - En qué momento se utiliza y cuándo es recomendable usarla: Úsala en peticiones HTTP, acceso a archivos, temporizadores o consultas a bases de datos donde el resultado llega en el futuro.
*/

console.log('---------- async function ----------');

// Función asíncrona con await
console.log("---- async / await ----");

async function consultarEstadoServicio() {
    const respuesta = await Promise.resolve('Servicio en línea');
    return respuesta;
}

consultarEstadoServicio().then((resultado) => {
    let fun_5 = resultado;
    console.log(fun_5);
});

console.log('---------------------- 1.6 Función de Orden Superior y Callback ----------------------');

/*
    1.6 Función de orden superior (higher-order function) y callback:
        - Qué es y qué hace: Una función de orden superior recibe otra función como argumento o devuelve una función; la función pasada como argumento se denomina callback.
        - Para qué sirve y cómo se utiliza: Sirve para parametrizar comportamientos, transformar colecciones o fabricar funciones especializadas; se pasa la función interna sin ejecutarla o se retorna desde otra función.
        - En qué momento se utiliza y cuándo es recomendable usarla: Úsala al filtrar o mapear arreglos, configurar manejadores o crear funciones configurables con lógica reutilizable.
*/

console.log('---------- higher-order function & callback ----------');

// Función de orden superior con callback
console.log("---- HOF / callback ----");

function aplicarOperacion(valor, callback) {
    return callback(valor);
}

const duplicar = (n) => n * 2;
let fun_6 = aplicarOperacion(9, duplicar);
console.log(fun_6);

console.log('---------------------- 1.7 Método de Objeto o Clase ----------------------');

/*
    1.7 Método de objeto o clase:
        - Qué es y qué hace: Es una función definida dentro de un objeto literal o de una clase, asociada a ese objeto o instancia y capaz de acceder a su estado mediante this.
        - Para qué sirve y cómo se utiliza: Sirve para agrupar comportamientos propios de una entidad o instancia; en objetos se define como saludar() {} y en clases como método dentro de class.
        - En qué momento se utiliza y cuándo es recomendable usarla: Úsala cuando la operación pertenezca al estado o responsabilidad directa de un objeto o instancia de clase.
*/

console.log('---------- método de objeto y clase ----------');

// Método en objeto y en clase
console.log("---- método ----");

class Contador {
    constructor(inicio = 0) {
        this.valor = inicio;
    }

    incrementar(paso = 1) {
        this.valor += paso;
        return this.valor;
    }
}

const contadorPrincipal = new Contador(10);
let fun_7 = contadorPrincipal.incrementar(5);
console.log(fun_7);

// ===========================================================================================================================
// 2. ENTRADA, SALIDA, ÁMBITO Y VARIABLES EN FUNCIONES
// ===========================================================================================================================

console.log('---------------------- 2.1 Parámetros ----------------------');

/*
    2.1 Parámetros:
        - Qué es y qué hace: Son las variables declaradas entre paréntesis en la definición de una función para recibir los datos que se le enviarán al ejecutarla.
        - Para qué sirve y cómo se utiliza: Definen qué entradas necesita la función para trabajar en lugar de depender de valores fijos; se escriben en la firma, por ejemplo function sumar(a, b).
        - En qué momento se utiliza y cuándo es recomendable usarlos: Úsalos siempre que la función deba operar sobre datos variables que cambian entre llamadas (como montos, textos o configuraciones).
*/

console.log('---------- parámetros de función ----------');

// Definición de parámetros en la firma
console.log("---- parámetros ----");

function calcularTotal(precioUnitario, unidades) {
    return precioUnitario * unidades;
}

let fun_8 = calcularTotal(12, 3);
console.log(fun_8);

console.log('---------------------- 2.2 Argumentos ----------------------');

/*
    2.2 Argumentos:
        - Qué es y qué hace: Son los valores o expresiones reales que pasas a una función al invocarla; si envías menos argumentos que parámetros, los restantes valen undefined.
        - Para qué sirve y cómo se utiliza: Alimentan a los parámetros en cada llamada concreta; se pasan entre paréntesis al invocar, por ejemplo calcularTotal(12, 3).
        - En qué momento se utiliza y cuándo es recomendable usarlos: Úsalos cada vez que invoques una función que requiera datos específicos para esa ejecución en particular.
*/

console.log('---------- argumentos al invocar ----------');

// Paso de argumentos reales a una función
console.log("---- argumentos ----");

const precioBase = 20;
const cantidadPedida = 4;
let fun_9 = calcularTotal(precioBase, cantidadPedida);
console.log(fun_9);

console.log('---------------------- 2.3 Instrucción return ----------------------');

/*
    2.3 Instrucción return:
        - Qué es y qué hace: Envía un valor de salida desde la función hacia quien la llamó y termina de inmediato su ejecución; si no hay return (o está vacío), devuelve undefined.
        - Para qué sirve y cómo se utiliza: Permite reutilizar el resultado de una operación en otras variables o expresiones, o cortar la función antes de tiempo; se escribe return expresion;.
        - En qué momento se utiliza y cuándo es recomendable usarla: Úsala cuando necesites devolver un resultado útil o aplicar retornos tempranos (guard clauses) al validar datos inválidos.
*/

console.log('---------- return y retorno temprano ----------');

// Retorno de valor y corte temprano
console.log("---- return ----");

function dividirSeguro(dividendo, divisor) {
    if (divisor === 0) {
        return null;
    }
    return dividendo / divisor;
}

let fun_10 = dividirSeguro(20, 4);
console.log(fun_10);

console.log('---------------------- 2.4 Parámetros Predeterminados ----------------------');

/*
    2.4 Parámetros predeterminados:
        - Qué es y qué hace: Son valores por defecto asignados directamente a un parámetro en la firma de la función, usados cuando el argumento se omite o vale undefined (no cuando vale null).
        - Para qué sirve y cómo se utiliza: Evitan valores undefined inesperados en entradas opcionales; se escriben con = en la firma, por ejemplo function saludar(nombre = 'Invitado').
        - En qué momento se utiliza y cuándo es recomendable usarlos: Úsalos cuando un parámetro tenga un valor inicial seguro o habitual (como límite de registros, moneda o rol por defecto).
*/

console.log('---------- parámetros predeterminados ----------');

// Parámetro con valor por defecto si se omite o es undefined
console.log("---- param = valor ----");

function formatearEtiqueta(texto, prefijo = '[INFO]') {
    return `${prefijo} ${texto}`;
}

let fun_11 = formatearEtiqueta('Proceso iniciado');
console.log(fun_11);

console.log('---------------------- 2.5 Parámetros Rest y Desestructuración ----------------------');

/*
    2.5 Parámetros rest (...args) y desestructuración de parámetros:
        - Qué es y qué hace: El parámetro rest (...args) agrupa los argumentos restantes en un array real; la desestructuración extrae propiedades de un objeto o valores de un array directo en la firma.
        - Para qué sirve y cómo se utiliza: Simplifica funciones con número variable de entradas o configuración con objeto; se escribe (...items) o ({ nombre, rol = 'lector' }).
        - En qué momento se utiliza y cuándo es recomendable usarlos: Úsalos cuando recibas múltiples valores sueltos para operar en lote o cuando pases objetos de opciones/configuración con claridad.
*/

console.log('---------- rest y desestructuración en parámetros ----------');

// Parámetro rest y desestructuración en la firma
console.log("---- ...rest / { prop } ----");

function sumarLista(...valores) {
    return valores.reduce((acumulado, actual) => acumulado + actual, 0);
}

function describirPerfil({ usuario, nivel = 'Básico' }) {
    return `${usuario} (${nivel})`;
}

let fun_12 = sumarLista(10, 20, 30);
console.log(fun_12);

let fun_13 = describirPerfil({ usuario: 'Sofia' });
console.log(fun_13);

console.log('---------------------- 2.6 Scope (Ámbito o Alcance) ----------------------');

/*
    2.6 Scope (Ámbito o Alcance):
        - Qué es y qué hace: Determina dónde son visibles y accesibles las variables, constantes, parámetros y funciones según dónde están declarados en el código (ámbito léxico).
        - Para qué sirve y cómo se utiliza: Evita colisiones de nombres y controla el ciclo de vida de los identificadores en ámbitos global, de función o de bloque ({ ... } con let y const).
        - En qué momento se utiliza y cuándo es recomendable usarlos: Tenlo en cuenta en toda función para saber qué variables exteriores puedes leer y por qué las variables internas no existen fuera de su bloque o función.
*/

console.log('---------- scope léxico y de bloque ----------');

// Visibilidad según ámbito de función y bloque
console.log("---- scope ----");

const factorGlobal = 2;

function calcularConBloque(base) {
    let resultadoLocal = base * factorGlobal;
    if (resultadoLocal > 10) {
        const bonoBloque = 5;
        resultadoLocal += bonoBloque;
    }
    return resultadoLocal;
}

let fun_14 = calcularConBloque(8);
console.log(fun_14);

console.log('---------------------- 2.7 Variables Locales y Globales ----------------------');

/*
    2.7 Variables locales y globales:
        - Qué es y qué hace: Las variables locales nacen dentro de una función o bloque y solo existen ahí; las globales se declaran en el nivel superior/exterior y son accesibles desde distintos ámbitos.
        - Para qué sirve y cómo se utiliza: Las locales aíslan el estado temporal de cada llamada; las globales comparten valores comunes cuando realmente es necesario.
        - En qué momento se utiliza y cuándo es recomendable usarlos: Prefiere siempre variables locales dentro de tus funciones y evita depender de variables globales mutables que dificulten el seguimiento y las pruebas.
*/

console.log('---------- variables locales y globales ----------');

// Variable local aislada frente a dato externo
console.log("---- local vs global ----");

const monedaPredeterminada = 'COP';

function crearResumenCompra(total) {
    const monedaLocal = monedaPredeterminada;
    return `${total} ${monedaLocal}`;
}

let fun_15 = crearResumenCompra(45000);
console.log(fun_15);

// ===========================================================================================================================
// 3. COMPORTAMIENTO, PATRONES Y RECURSIVIDAD
// ===========================================================================================================================

console.log('---------------------- 3.1 Función Pura e Impura ----------------------');

/*
    3.1 Función pura e impura (clasificación por comportamiento):
        - Qué es y qué hace: Una función pura siempre devuelve lo mismo para las mismas entradas y no causa efectos secundarios; una impura lee o modifica estado externo, muta datos o depende de fuentes variables (fecha, azar, red).
        - Para qué sirve y cómo se utiliza: Distingue lógica predecible de operaciones con efectos; las puras solo operan sobre sus argumentos y retornan un valor nuevo sin mutar entradas.
        - En qué momento se utiliza y cuándo es recomendable usarla: Prioriza funciones puras para cálculos, transformaciones y reglas de negocio fáciles de probar; aísla las impuras en los bordes (E/S, red, estado global).
*/

console.log('---------- función pura e impura ----------');

// Función pura sin mutaciones ni efectos externos
console.log("---- pura / impura ----");

const calcularSubtotalPuro = (precio, cantidad) => precio * cantidad;

let fun_16 = calcularSubtotalPuro(25, 3);
console.log(fun_16);

console.log('---------------------- 3.2 Clausuras (Closures) ----------------------');

/*
    3.2 Clausuras (Closures):
        - Qué es y qué hace: Es la capacidad de una función para recordar y acceder a las variables de su ámbito léxico exterior incluso después de que la función externa haya terminado de ejecutarse.
        - Para qué sirve y cómo se utiliza: Permite encapsular estado privado y crear fábricas de funciones configuradas; se retorna una función interna que referencia variables de la función contenedora.
        - En qué momento se utiliza y cuándo es recomendable usarlos: Úsalos cuando necesites mantener un estado interno protegido sin exponerlo globalmente o generar funciones con configuración fija.
*/

console.log('---------- clausura / closure ----------');

// Función interna que conserva el estado de su ámbito exterior
console.log("---- closure ----");

function crearAcumulador(valorInicial = 0) {
    let total = valorInicial;
    return function (monto) {
        total += monto;
        return total;
    };
}

const acumularSaldo = crearAcumulador(100);
let fun_17 = acumularSaldo(50);
console.log(fun_17);

console.log('---------------------- 3.3 Recursividad Introductoria ----------------------');

/*
    3.3 Recursividad introductoria:
        - Qué es y qué hace: Una función se llama a sí misma para resolver un problema reduciéndolo en pasos más pequeños hasta cumplir una condición de parada o caso base.
        - Para qué sirve y cómo se utiliza: Permite resolver problemas divididos en subcasos o estructuras anidadas; siempre requiere un caso base para detener las llamadas y evitar desbordamiento de pila.
        - En qué momento se utiliza y cuándo es recomendable usarla: Úsala en estructuras jerárquicas o casos simples de ejemplo (como factorial o suma hasta n) cuando la recursión sea clara y tenga caso base garantizado.
*/

console.log('---------- recursividad introductoria ----------');

// Función recursiva con caso base de parada
console.log("---- recursividad ----");

function calcularFactorial(n) {
    if (n <= 1) {
        return 1;
    }
    return n * calcularFactorial(n - 1);
}

let fun_18 = calcularFactorial(5);
console.log(fun_18);

// ===========================================================================================================================
// 4. CASOS ESPECÍFICOS Y AVANZADOS (JS Y TYPESCRIPT)
// ===========================================================================================================================

console.log('---------------------- 4.1 Función Constructora ----------------------');

/*
    4.1 Función constructora (constructor function):
        - Qué es y qué hace: Función pensada para invocarse con new e inicializar propiedades en this sobre el nuevo objeto creado antes de la sintaxis moderna de class.
        - Para qué sirve y cómo se utiliza: Sirve para crear instancias con prototipo compartido; se define con inicial mayúscula por convención y se llama con new Nombre(...).
        - En qué momento se utiliza y cuándo es recomendable usarla: Hoy es preferible usar class en código nuevo, reservando funciones constructoras para mantenimiento de código heredado o prototipos específicos.
*/

console.log('---------- constructor function ----------');

// Función constructora invocada con new
console.log("---- new fn() ----");

function ProductoBase(nombre, precio) {
    this.nombre = nombre;
    this.precio = precio;
}

const itemConstruido = new ProductoBase('Teclado', 45);
let fun_19 = itemConstruido.nombre;
console.log(fun_19);

console.log('---------------------- 4.2 IIFE ----------------------');

/*
    4.2 IIFE (Immediately Invoked Function Expression):
        - Qué es y qué hace: Función que se define como expresión y se ejecuta de inmediato en el mismo punto donde se escribe, aislando variables locales dentro de su propio ámbito.
        - Para qué sirve y cómo se utiliza: Sirve para encapsular ejecución inmediata sin contaminar el ámbito exterior; se envuelve entre paréntesis y se invoca al final con ().
        - En qué momento se utiliza y cuándo es recomendable usarla: Históricamente se usaba antes de los módulos ES; hoy se emplea poco, salvo scripts aislados o inicializaciones inmediatas puntuales.
*/

console.log('---------- IIFE ----------');

// Función autoejecutable inmediata
console.log("---- (() => {})() ----");

let fun_20 = (function () {
    const codigoTemporal = 'INIT_OK';
    return codigoTemporal;
})();

console.log(fun_20);

console.log('---------------------- 4.3 Función Generadora ----------------------');

/*
    4.3 Función generadora (generator function):
        - Qué es y qué hace: Se declara con function* y emplea yield para pausar su ejecución y entregar valores bajo demanda mediante un objeto iterador con método next().
        - Para qué sirve y cómo se utiliza: Sirve para producir secuencias perezosas o iterables personalizados; se llama a next() para avanzar hasta el siguiente yield.
        - En qué momento se utiliza y cuándo es recomendable usarla: Úsala cuando necesites generar valores de forma gradual o trabajar con secuencias grandes sin construir todo el arreglo de golpe.
*/

console.log('---------- generator function ----------');

// Función generadora con yield
console.log("---- function* / yield ----");

function* generarSecuenciaIds() {
    yield 'ID-1';
    yield 'ID-2';
    yield 'ID-3';
}

const iteradorIds = generarSecuenciaIds();
let fun_21 = iteradorIds.next().value;
console.log(fun_21);

console.log('---------------------- 4.4 Función Generadora Asíncrona ----------------------');

/*
    4.4 Función generadora asíncrona (async generator function):
        - Qué es y qué hace: Combina async function* con yield y await para emitir valores de forma asíncrona en el tiempo, consumibles mediante bucles for await...of.
        - Para qué sirve y cómo se utiliza: Sirve para procesar flujos o lotes asíncronos progresivos; se itera con for await (const item of generadorAsync()).
        - En qué momento se utiliza y cuándo es recomendable usarla: Úsala en lectura paginada de APIs, streams de datos o eventos asíncronos secuenciales.
*/

console.log('---------- async generator function ----------');

// Función generadora asíncrona consumida con for await...of
console.log("---- async function* / for await ----");

async function* emitirLotes() {
    yield await Promise.resolve('Lote A');
    yield await Promise.resolve('Lote B');
}

(async () => {
    const lotesRecibidos = [];
    for await (const lote of emitirLotes()) {
        lotesRecibidos.push(lote);
    }
    let fun_22 = lotesRecibidos.join(', ');
    console.log(fun_22);
})();

console.log('---------------------- 4.5 Tipado de Funciones en TypeScript ----------------------');

/*
    4.5 Tipado de funciones en TypeScript:
        - Qué es y qué hace: Añade anotaciones de tipo a parámetros, valor de retorno y firmas de función para que el compilador verifique tipos antes de ejecutar el código.
        - Para qué sirve y cómo se utiliza: Previene errores al pasar o devolver tipos incorrectos; se anota (a: number, b: number): number o mediante tipos de función (x: number) => string.
        - En qué momento se utiliza y cuándo es recomendable usarlos: Úsalo siempre en TypeScript en funciones públicas, callbacks, servicios y lógica de negocio para asegurar contratos claros de entrada y salida.
*/

console.log('---------- tipado de funciones en TypeScript ----------');

// Firma tipada de función en TypeScript (comentada para ejecución directa en JS)
console.log("---- (a: number): number ----");

// En TypeScript:
// type FormateadorPrecio = (monto: number, moneda?: string) => string;
// const formatearPrecio: FormateadorPrecio = (monto, moneda = 'USD') => `${moneda} ${monto.toFixed(2)}`;

function formatearPrecioBase(monto, moneda = 'USD') {
    return `${moneda} ${Number(monto).toFixed(2)}`;
}

let fun_23 = formatearPrecioBase(49, 'USD');
console.log(fun_23);

console.log('---------------------- 4.6 Sobrecargas y Genéricos en TypeScript ----------------------');

/*
    4.6 Sobrecargas y genéricos en TypeScript:
        - Qué es y qué hace: Las sobrecargas declaran múltiples firmas de entrada/salida para una función; los genéricos (<T>(item: T): T) parametrizan tipos para conservar la relación entre entrada y salida sin perder tipado.
        - Para qué sirve y cómo se utiliza: Sirven en TypeScript para tipar con precisión funciones flexibles; las sobrecargas listan firmas y una implementación, y los genéricos declaran <T> en la firma.
        - En qué momento se utiliza y cuándo es recomendable usarla: Úsalos cuando una función acepte distintos tipos manteniendo inferencia exacta o cuando distintas combinaciones de parámetros devuelvan tipos distintos.
*/

console.log('---------- sobrecargas y genéricos (TS) ----------');

// Ejemplo en JS/TS de función genérica conceptual
console.log("---- <T> / overloads (TS) ----");

function envolverValor(valor) {
    return { dato: valor };
}

let fun_24 = envolverValor('Token-2026');
console.log(fun_24);

console.log("----------------------------------");

console.log('---------------------- 4.7 Contexto this, call, apply y bind ----------------------');

/*
    4.7 Contexto this y métodos .call(), .apply() y .bind():
        - Qué es y qué hace: En funciones tradicionales, this depende de cómo se invoca la función (y en arrow functions se hereda del ámbito léxico); .call() y .apply() invocan fijando this (con argumentos separados o en array), mientras .bind() devuelve una nueva función con this fijado.
        - Para qué sirve y cómo se utiliza: Sirve para controlar el contexto de ejecución en métodos o callbacks; se escribe fn.call(ctx, a, b), fn.apply(ctx, [a, b]) o const boundFn = fn.bind(ctx).
        - En qué momento se utiliza y cuándo es recomendable usarlos: Usa arrow functions para conservar el this léxico en callbacks y recurre a .bind(), .call() o .apply() cuando integres funciones clásicas con un contexto específico o APIs heredadas.
*/

console.log('---------- this, call, apply y bind ----------');

// Vinculación explícita de contexto con bind y call
console.log("---- bind / call / apply ----");

const perfilServicio = { prefijo: 'API-v2' };

function construirEndpoint(recurso) {
    return `${this.prefijo}/${recurso}`;
}

const endpointUsuarios = construirEndpoint.bind(perfilServicio);
let fun_25 = endpointUsuarios('usuarios');
console.log(fun_25);

let fun_26 = construirEndpoint.call(perfilServicio, 'productos');
console.log(fun_26);

console.log('---------------------- 4.8 Paso por Valor vs. Paso por Referencia ----------------------');

/*
    4.8 Paso por valor vs. paso por referencia:
        - Qué es y qué hace: Los tipos primitivos (number, string, boolean, etc.) se pasan por copia de valor, por lo que reasignar el parámetro no altera el dato original; los objetos y arrays pasan su referencia, así que mutar sus propiedades o elementos sí afecta al original fuera de la función.
        - Para qué sirve y cómo se utiliza: Explica por qué una función puede modificar un objeto o array recibido si no se clona o se devuelve uno nuevo; se evita mutación copiando con spread (...obj, [...arr]) o devolviendo un nuevo valor.
        - En qué momento se utiliza y cuándo es recomendable usarlos: Tenlo siempre presente al pasar arreglos u objetos a funciones; prefiere no mutar entradas para mantener el código predecible.
*/

console.log('---------- paso por valor vs referencia ----------');

// Primitivo copiado vs objeto/array no mutado
console.log("---- valor / referencia ----");

function intentarIncrementar(numero) {
    return numero + 1;
}

function agregarEtiquetaSinMutar(lista, nuevaEtiqueta) {
    return [...lista, nuevaEtiqueta];
}

const contadorBase = 10;
let fun_27 = intentarIncrementar(contadorBase);
console.log(fun_27);
console.log(contadorBase);

const etiquetasBase = ['js'];
let fun_28 = agregarEtiquetaSinMutar(etiquetasBase, 'ts');
console.log(fun_28);
console.log(etiquetasBase);

console.log('---------------------- 4.9 Objeto arguments y Parámetros Rest ----------------------');

/*
    4.9 Objeto arguments:
        - Qué es y qué hace: Es un objeto similar a un array (array-like) disponible dentro de funciones declaradas o expresiones clásicas con los argumentos recibidos, pero no existe en arrow functions ni tiene métodos nativos de array como .map() o .filter().
        - Para qué sirve y cómo se utiliza: Permite inspeccionar entradas dinámicas en funciones tradicionales; hoy se reemplaza casi siempre por parámetros rest (...args), que sí son un array real.
        - En qué momento se utiliza y cuándo es recomendable usarlos: Prefiere siempre ...args en código moderno por claridad y tipado; usa arguments solo al revisar o mantener código antiguo.
*/

console.log('---------- objeto arguments ----------');

// Lectura de arguments en función clásica vs rest moderno
console.log("---- arguments ----");

function contarArgumentosClasica() {
    return arguments.length;
}

let fun_29 = contarArgumentosClasica('a', 'b', 'c');
console.log(fun_29);

console.log('---------------------- 4.10 Parámetros Opcionales en TypeScript ----------------------');

/*
    4.10 Parámetros opcionales en TypeScript (param?: tipo):
        - Qué es y qué hace: Marca un parámetro como no obligatorio en la firma de TypeScript usando ?, permitiendo omitirlo al llamar a la función y asignándole el tipo tipo | undefined.
        - Para qué sirve y cómo se utiliza: Indica de forma explícita qué datos pueden faltar sin obligar a pasar undefined; se escribe function buscar(termino: string, limite?: number).
        - En qué momento se utiliza y cuándo es recomendable usarlos: Úsalos en TypeScript cuando un parámetro pueda omitirse legítimamente y combínalos con valores por defecto o validaciones internas cuando necesites un valor seguro.
*/

console.log('---------- parámetros opcionales (TS) ----------');

// Parámetro opcional en TypeScript (comentado para ejecución directa en JS)
console.log("---- param?: tipo (TS) ----");

// En TypeScript:
// function crearMensaje(texto: string, etiqueta?: string): string {
//     return etiqueta ? `[${etiqueta}] ${texto}` : texto;
// }

function crearMensajeBase(texto, etiqueta) {
    return etiqueta ? `[${etiqueta}] ${texto}` : texto;
}

let fun_30 = crearMensajeBase('Guardado correcto');
console.log(fun_30);