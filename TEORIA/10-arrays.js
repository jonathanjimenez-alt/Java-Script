console.log('---------------------- Arrays en JavaScript y TypeScript ----------------------');

// Arrays (Arreglos)

/*
    Un array (arreglo) es una estructura de datos ordenada e indexada que almacena una colección de elementos (primitivos, objetos, funciones, otros arrays o valores tipados en TypeScript) bajo una sola referencia. Sirve para agrupar secuencias de datos, recorrerlos, transformarlos, buscar coincidencias, agregar o quitar elementos y modelar listas o colecciones dinámicas. En términos de significado, representa un conjunto ordenado de elementos donde la posición (índice) importa y cada elemento ocupa un lugar secuencial a partir de 0. Se utiliza siempre que trabajes con colecciones de datos —como listados de productos, resultados de consultas, filas, colas, pilas o flujos de transformación—, eligiendo métodos mutables o inmutables según convenga a la previsibilidad y buenas prácticas del código. En JavaScript y TypeScript los arrays son objetos especiales con la propiedad .length, métodos prototipo heredados de Array.prototype y tipado estricto (T[] o Array<T>) en TypeScript.
*/

// ===========================================================================================================================
// 1. FUNDAMENTOS DE ARRAYS (CONCEPTO, ÍNDICES Y LONGITUD)
// ===========================================================================================================================

console.log('---------------------- 1.1 Qué es un Array y Formas de Crearlo ----------------------');

/*
    1.1 Qué es un array y formas de crearlo:
        - Qué es y qué hace: Es una colección ordenada y dinámica de elementos en JavaScript/TypeScript (en JS los arrays son objetos que pueden contener tipos mixtos; en TS suelen tiparse con T[] o Array<T>).
        - Para qué sirve y cómo se utiliza: Sirve para agrupar datos relacionados y operar sobre ellos en conjunto; se crea habitualmente con literales ([]), Array.of(), Array.from() o new Array().
        - En qué momento se utiliza y cuándo es recomendable usarlo: Úsalo para colecciones ordenadas de 0 o más elementos; prefiere siempre la sintaxis literal [] (o Array.from() / Array.of() cuando corresponda) frente a new Array(n), ya que new Array(3) crea un array disperso (sparse) con 3 huecos vacíos en lugar de [3].
*/

console.log('---------- creación de arrays ----------');

// Literales, Array.from y Array.of
console.log("---- [] / Array.from / Array.of ----");

const tecnologiasBase = ['JavaScript', 'TypeScript', 'PostgreSQL'];
const letrasDesdeTexto = Array.from('JS');
const arregloDeUnNumero = Array.of(5);

let arr_1 = tecnologiasBase;
console.log(arr_1);

let arr_2 = letrasDesdeTexto;
console.log(arr_2);

let arr_3 = arregloDeUnNumero;
console.log(arr_3);

console.log('---------------------- 1.2 Índices (Acceso, Modificación, .at() y Huecos) ----------------------');

/*
    1.2 Índices:
        - Qué son y qué hace: Son posiciones numéricas enteras basadas en cero (0, 1, 2, ...) que identifican la ubicación de cada elemento dentro del array; acceder a un índice fuera de rango devuelve undefined, mientras que .at() admite índices negativos contando desde el final (-1 es el último).
        - Para qué sirve y cómo se utiliza: Permiten leer o sobrescribir un elemento puntual mediante notación de corchetes (arr[i]) o leer desde el final con arr.at(-1).
        - En qué momento se utiliza y cuándo es recomendable usarlos: Úsalos cuando necesites acceder o actualizar una posición específica; prefiere .at(-1) para obtener el último elemento de forma legible y evita dejar huecos (sparse arrays) asignando índices muy por encima de la longitud actual.
*/

console.log('---------- índices y .at() ----------');

// Acceso por índice positivo, negativo con .at() y asignación por índice
console.log("---- arr[i] / arr.at(-1) ----");

const rutas = ['inicio', 'catalogo', 'carrito', 'perfil'];
let arr_4 = rutas[0];
console.log(arr_4);

let arr_5 = rutas.at(-1);
console.log(arr_5);

const copiaRutas = [...rutas];
copiaRutas[1] = 'tienda';
let arr_6 = copiaRutas;
console.log(arr_6);

console.log('---------------------- 1.3 Longitud (.length) ----------------------');

/*
    1.3 Longitud (.length):
        - Qué es y qué hace: Es una propiedad numérica (no un método) que indica el índice más alto + 1 (cantidad de ranuras del array, no necesariamente elementos definidos si hay huecos); además es escribible: reducir .length trunca el array y aumentarla crea espacios vacíos.
        - Para qué sirve y cómo se utiliza: Sirve para conocer el tamaño del array, condicionar bucles o calcular el último índice (arr.length - 1); se lee con arr.length.
        - En qué momento se utiliza y cuándo es recomendable usarla: Úsala para comprobar si un array está vacío (arr.length === 0) o recorrerlo con límites seguros; evita modificar manualmente arr.length para truncar datos si puedes usar métodos explícitos o slice/filter.
*/

console.log('---------- propiedad .length ----------');

// Lectura de longitud y validación de array vacío
console.log("---- arr.length ----");

const tareasPendientes = ['Revisar PR', 'Escribir tests'];
let arr_7 = tareasPendientes.length;
console.log(arr_7);

let arr_8 = tareasPendientes.length > 0;
console.log(arr_8);

// ===========================================================================================================================
// 2. MUTACIÓN EN LOS EXTREMOS Y CORTES / EMPALMES
// ===========================================================================================================================

console.log('---------------------- 2.1 push y pop (Final del Array) ----------------------');

/*
    2.1 push y pop:
        - Qué son y qué hace: push() agrega uno o más elementos al final del array y devuelve la nueva longitud (.length); pop() elimina y devuelve el último elemento del array (o undefined si está vacío). Ambos mutan el array original.
        - Para qué sirve y cómo se utiliza: Modelan el comportamiento de pila (LIFO: Last In, First Out) y agregan/quitan elementos al final; se escriben arr.push(a, b) y arr.pop().
        - En qué momento se utiliza y cuándo es recomendable usarlos: Úsalos cuando trabajes con un array local mutable o una pila donde el cambio in-place sea intencional; si trabajas con estado inmutable, prefiere [...arr, nuevo] o .slice(0, -1).
*/

console.log('---------- push y pop ----------');

// Agregar al final con push y extraer el último con pop
console.log("---- push() / pop() ----");

const pilaAcciones = ['abrir', 'editar'];
const nuevaLongitudPush = pilaAcciones.push('guardar');
let arr_9 = { pilaAcciones, nuevaLongitudPush };
console.log(arr_9);

const elementoExtraidoPop = pilaAcciones.pop();
let arr_10 = { pilaAcciones, elementoExtraidoPop };
console.log(arr_10);

console.log('---------------------- 2.2 shift y unshift (Inicio del Array) ----------------------');

/*
    2.2 shift y unshift:
        - Qué son y qué hace: unshift() inserta uno o más elementos al inicio del array y devuelve la nueva longitud; shift() elimina y devuelve el primer elemento del array (o undefined si está vacío). Ambos mutan el array original y reindexan los elementos restantes (coste O(n) en arrays grandes).
        - Para qué sirve y cómo se utiliza: Permiten insertar al frente o extraer del principio (comportamiento de cola FIFO con shift/push); se invocan como arr.unshift(x) y arr.shift().
        - En qué momento se utiliza y cuándo es recomendable usarlos: Úsalos cuando necesites insertar/extraer al inicio en colecciones pequeñas o mutables; en colas grandes o flujos inmutables, evalúa [nuevo, ...arr], arr.slice(1) o estructuras específicas según el caso.
*/

console.log('---------- shift y unshift ----------');

// Insertar al inicio con unshift y extraer el primero con shift
console.log("---- unshift() / shift() ----");

const colaTurnos = ['T-102', 'T-103'];
const longitudUnshift = colaTurnos.unshift('T-101');
let arr_11 = { colaTurnos, longitudUnshift };
console.log(arr_11);

const atendidoShift = colaTurnos.shift();
let arr_12 = { colaTurnos, atendidoShift };
console.log(arr_12);

console.log('---------------------- 2.3 slice y splice (Copiar/Cortar vs. Modificar en el Sitio) ----------------------');

/*
    2.3 slice y splice:
        - Qué son y qué hace: slice(inicio, fin) devuelve una copia superficial (shallow copy) de una porción desde inicio hasta fin (sin incluir fin, admite índices negativos) sin mutar el original; splice(inicio, cantidad, ...items) muta el array original eliminando, reemplazando o insertando elementos en el lugar y devuelve un array con los elementos eliminados.
        - Para qué sirve y cómo se utiliza: slice sirve para extraer subarreglos o clonar de forma segura; splice sirve para borrar por índice o insertar/reemplazar en medio de un array mutable.
        - En qué momento se utiliza y cuándo es recomendable usarlos: Prefiere slice (o toSpliced en entornos modernos cuando quieras evitar mutar) para mantener inmutabilidad; usa splice solo cuando quieras modificar el array original directamente.
*/

console.log('---------- slice y splice ----------');

// Extracción sin mutar con slice y modificación directa con splice
console.log("---- slice() / splice() ----");

const modulosCurso = ['Intro', 'Variables', 'Condicionales', 'Funciones', 'Arrays'];
let arr_13 = modulosCurso.slice(1, 4);
console.log(arr_13);

const copiaModulos = [...modulosCurso];
const eliminadosSplice = copiaModulos.splice(2, 1, 'Control de Flujo');
let arr_14 = { copiaModulos, eliminadosSplice };
console.log(arr_14);

// ===========================================================================================================================
// 3. BÚSQUEDA Y COMPROBACIÓN DE ELEMENTOS
// ===========================================================================================================================

console.log('---------------------- 3.1 includes ----------------------');

/*
    3.1 includes:
        - Qué es y qué hace: Comprueba si un array contiene un valor determinado (desde un índice inicial opcional) y devuelve un booleano (true o false); a diferencia de indexOf, utiliza el algoritmo SameValueZero, por lo que sí detecta NaN (y trata +0 y -0 como iguales).
        - Para qué sirve y cómo se utiliza: Sirve para verificar pertenencia de forma directa y legible; se escribe arr.includes(valor, desdeIndice).
        - En qué momento se utiliza y cuándo es recomendable usarla: Úsala siempre que solo necesites saber si existe o no un valor (especialmente si puede haber NaN) en lugar de necesitar su posición.
*/

console.log('---------- includes ----------');

// Búsqueda booleana con soporte para NaN
console.log("---- arr.includes(valor) ----");

const rolesPermitidos = ['ADMIN', 'EDITOR', 'AUDITOR'];
let arr_15 = rolesPermitidos.includes('EDITOR');
console.log(arr_15);

const valoresConNan = [10, NaN, 30];
let arr_16 = valoresConNan.includes(NaN);
console.log(arr_16);

console.log('---------------------- 3.2 indexOf y lastIndexOf ----------------------');

/*
    3.2 indexOf y lastIndexOf:
        - Qué son y qué hace: indexOf(valor, desdeIndice) devuelve el primer índice donde encuentra el valor usando igualdad estricta (===) o -1 si no existe (no encuentra NaN); lastIndexOf() busca de derecha a izquierda.
        - Para qué sirve y cómo se utiliza: Sirve para ubicar la posición de un elemento primitivo o referencia exacta; se escribe arr.indexOf(valor).
        - En qué momento se utiliza y cuándo es recomendable usarla: Úsala cuando necesites el índice numérico para cortar o reemplazar un elemento; si solo quieres un booleano, prefiere includes() por legibilidad y manejo de NaN.
*/

console.log('---------- indexOf y lastIndexOf ----------');

// Obtención de índice o -1 si no está presente
console.log("---- arr.indexOf(valor) ----");

const estados = ['BORRADOR', 'REVISION', 'BORRADOR', 'PUBLICADO'];
let arr_17 = estados.indexOf('REVISION');
console.log(arr_17);

let arr_18 = estados.indexOf('ARCHIVADO');
console.log(arr_18);

console.log('---------------------- 3.3 find, findIndex, findLast y some / every ----------------------');

/*
    3.3 find, findIndex, findLast, some y every:
        - Qué son y qué hace: find(predicado) devuelve el primer elemento que cumple la condición (o undefined); findIndex() devuelve su índice (o -1); findLast() busca desde el final; some() devuelve true si al menos un elemento cumple; every() devuelve true solo si todos cumplen.
        - Para qué sirve y cómo se utiliza: Permiten buscar o validar condiciones complejas (por ejemplo, propiedades de objetos) mediante una función callback; se escriben arr.find((item) => ...), arr.some(...) y arr.every(...).
        - En qué momento se utiliza y cuándo es recomendable usarlos: Úsalos cuando busques objetos por criterio, quieras validar reglas sobre toda la colección (every) o verificar si existe algún caso válido (some).
*/

console.log('---------- find, some y every ----------');

// Búsqueda por predicado y validación de condiciones
console.log("---- find() / some() / every() ----");

const usuarios = [
    { id: 1, nombre: 'Ana', activo: true },
    { id: 2, nombre: 'Luis', activo: false },
    { id: 3, nombre: 'Marta', activo: true }
];

let arr_19 = usuarios.find((u) => u.id === 2);
console.log(arr_19);

let arr_20 = usuarios.some((u) => !u.activo);
console.log(arr_20);

let arr_21 = usuarios.every((u) => typeof u.nombre === 'string');
console.log(arr_21);

// ===========================================================================================================================
// 4. RECORRIDO, TRANSFORMACIÓN Y REDUCCIÓN
// ===========================================================================================================================

console.log('---------------------- 4.1 Bucle for Clásico y forEach ----------------------');

/*
    4.1 Bucle for y forEach:
        - Qué son y qué hace: el bucle for clásico (for (let i = 0; i < arr.length; i++)) recorre por índice con control total (permite break, continue, saltar pasos o recorrer en reversa); arr.forEach((item, index, arr) => ...) ejecuta un callback por cada elemento sin devolver un nuevo array (retorna undefined y no soporta break).
        - Para qué sirve y cómo se utiliza: Sirven para ejecutar acciones o efectos secundarios por cada elemento; for se configura con inicialización, condición y actualización, y forEach recibe una función callback.
        - En qué momento se utiliza y cuándo es recomendable usarlos: Usa for clásico cuando necesites break/continue, control de índices o máximo rendimiento en bucles críticos; usa forEach para efectos secundarios simples (como logging) y prefiere map/filter cuando quieras transformar datos.
*/

console.log('---------- for y forEach ----------');

// Recorrido controlado con for y efecto con forEach
console.log("---- for / forEach() ----");

const puntajes = [15, 30, 45, 60];
let sumaFor = 0;

for (let i = 0; i < puntajes.length; i++) {
    sumaFor += puntajes[i];
}

let arr_22 = sumaFor;
console.log(arr_22);

const etiquetasLog = [];
puntajes.forEach((p, idx) => {
    etiquetasLog.push(`#${idx + 1}:${p}`);
});

let arr_23 = etiquetasLog;
console.log(arr_23);

console.log('---------------------- 4.2 Bucle for...of (y entries()) ----------------------');

/*
    4.2 Bucle for...of:
        - Qué es y qué hace: Itera directamente sobre los valores de cualquier objeto iterable (incluidos arrays, strings, Map y Set) de forma limpia, soportando break y continue; combinado con arr.entries() entrega pares [índice, valor].
        - Para qué sirve y cómo se utiliza: Permite recorrer elementos sin manejar manualmente el contador de índice ni arriesgarse a errores de límite; se escribe for (const elemento of array) { ... }.
        - En qué momento se utiliza y cuándo es recomendable usarla: Es una de las formas más limpias y seguras de recorrer un array cuando necesitas usar break/continue o leer valores directamente sin crear un nuevo array.
*/

console.log('---------- for...of ----------');

// Iteración directa de valores con break y entries()
console.log("---- for...of ----");

const comandos = ['validar', 'procesar', 'detener', 'limpiar'];
const ejecutados = [];

for (const cmd of comandos) {
    if (cmd === 'detener') {
        break;
    }
    ejecutados.push(cmd);
}

let arr_24 = ejecutados;
console.log(arr_24);

console.log('---------------------- 4.3 map ----------------------');

/*
    4.3 map:
        - Qué es y qué hace: Crea y devuelve un nuevo array de la misma longitud aplicando una función callback a cada elemento del array original, sin mutar este último.
        - Para qué sirve y cómo se utiliza: Sirve para transformar o proyectar cada elemento en otro valor u objeto; se escribe const nuevo = arr.map((item, index) => transformacion).
        - En qué momento se utiliza y cuándo es recomendable usarla: Úsala siempre que quieras convertir una colección en otra colección transformada manteniendo el mismo número de elementos y sin mutar el original.
*/

console.log('---------- map ----------');

// Transformación inmutable de cada elemento
console.log("---- arr.map() ----");

const preciosUsd = [10, 25, 50];
let arr_25 = preciosUsd.map((precio) => precio * 1.19);
console.log(arr_25);

console.log('---------------------- 4.4 filter ----------------------');

/*
    4.4 filter:
        - Qué es y qué hace: Crea y devuelve un nuevo array únicamente con los elementos que hagan que el callback devuelva un valor truthy, sin mutar el array original.
        - Para qué sirve y cómo se utiliza: Sirve para extraer un subconjunto de elementos según una condición; se escribe const filtrados = arr.filter((item, index) => condicion).
        - En qué momento se utiliza y cuándo es recomendable usarla: Úsala cuando necesites descartar o conservar elementos según un criterio sin modificar el arreglo base.
*/

console.log('---------- filter ----------');

// Filtrado inmutable según condición
console.log("---- arr.filter() ----");

const edades = [14, 18, 22, 16, 30];
let arr_26 = edades.filter((edad) => edad >= 18);
console.log(arr_26);

console.log('---------------------- 4.5 reduce (y reduceRight) ----------------------');

/*
    4.5 reduce:
        - Qué es y qué hace: Recorre el array de izquierda a derecha aplicando un callback (acumulador, elementoActual, indice, array) y reduce todos los elementos a un único valor (número, string, objeto, mapa o nuevo array); reduceRight() recorre de derecha a izquierda.
        - Para qué sirve y cómo se utiliza: Sirve para sumar, agrupar, contar, indexar por clave o aplanar/transformar en una sola pasada; se escribe arr.reduce((acc, item) => nuevoAcc, valorInicial).
        - En qué momento se utiliza y cuándo es recomendable usarla: Úsala para acumular valores o construir estructuras resumidas a partir de un array; pasa siempre un valorInicial explícito para evitar errores en arrays vacíos y mantener la lógica legible.
*/

console.log('---------- reduce ----------');

// Acumulación y agrupación en un solo valor/estructura
console.log("---- arr.reduce() ----");

const ventas = [120, 80, 200];
let arr_27 = ventas.reduce((acumulador, monto) => acumulador + monto, 0);
console.log(arr_27);

const categorias = ['js', 'ts', 'js', 'sql'];
let arr_28 = categorias.reduce((conteo, tag) => {
    conteo[tag] = (conteo[tag] || 0) + 1;
    return conteo;
}, {});
console.log(arr_28);

// ===========================================================================================================================
// 5. ORDENAMIENTO, COPIA, APLANAMIENTO Y TIPADO EN TYPESCRIPT
// ===========================================================================================================================

console.log('---------------------- 5.1 sort, reverse y Métodos No Mutantes (toSorted, toReversed, toSpliced) ----------------------');

/*
    5.1 sort, reverse y alternativas no mutantes:
        - Qué son y qué hace: sort() ordena el array en su lugar (por defecto convierte elementos a strings y ordena en orden UTF-16, por lo que en números requiere comparador (a, b) => a - b); reverse() invierte el array en su lugar. En entornos modernos, toSorted(), toReversed() y toSpliced() hacen lo mismo devolviendo un nuevo array sin mutar el original.
        - Para qué sirve y cómo se utiliza: Sirven para ordenar listas o invertir secuencias; se pasa función comparadora en sort((a, b) => a - b) y localeCompare para strings localizados.
        - En qué momento se utiliza y cuándo es recomendable usarlos: Usa toSorted() / toReversed() cuando quieras evitar mutaciones en estado o datos compartidos, y recuerda siempre pasar comparador numérico en sort() para no ordenar números como texto.
*/

console.log('---------- sort, reverse y toSorted ----------');

// Ordenamiento numérico y copia ordenada sin mutar
console.log("---- sort((a, b) => a - b) / toSorted() ----");

const numerosDesordenados = [100, 20, 5, 40];
let arr_29 = [...numerosDesordenados].sort((a, b) => a - b);
console.log(arr_29);

let arr_30 = numerosDesordenados;
console.log(arr_30);

console.log('---------------------- 5.2 Spread (...), flat, flatMap y Desestructuración de Arrays ----------------------');

/*
    5.2 Spread (...), flat, flatMap y desestructuración:
        - Qué son y qué hace: el operador spread (...) expande elementos para clonar o concatenar arrays; flat(profundidad) aplana subarrays anidados; flatMap(fn) aplica map() y luego aplana un nivel; la desestructuración ([a, b, ...resto] = arr) extrae posiciones en variables.
        - Para qué sirve y cómo se utiliza: Facilitan copiar, combinar, aplanar estructuras anidadas y extraer valores de forma expresiva y no destructiva.
        - En qué momento se utiliza y cuándo es recomendable usarlos: Úsalos para combinar arreglos de forma inmutable ([...a, ...b]), aplanar resultados anidados con flatMap() y extraer valores posicionales con claridad.
*/

console.log('---------- spread, flat, flatMap y desestructuración ----------');

// Copia, desestructuración y flatMap
console.log("---- ...arr / flatMap() / [a, b] ----");

const [primero, segundo, ...restoElementos] = ['uno', 'dos', 'tres', 'cuatro'];
let arr_31 = { primero, segundo, restoElementos };
console.log(arr_31);

const frases = ['hola mundo', 'js ts'];
let arr_32 = frases.flatMap((frase) => frase.split(' '));
console.log(arr_32);

console.log('---------------------- 5.3 Arrays, Tuplas y ReadonlyArray en TypeScript ----------------------');

/*
    5.3 Arrays, tuplas y ReadonlyArray en TypeScript:
        - Qué es y qué hace: en TypeScript se tipan arrays como T[] o Array<T>; las tuplas ([string, number]) fijan cantidad exacta y tipo por posición; readonly T[] o ReadonlyArray<T> impiden en tiempo de compilación mutar el array.
        - Para qué sirve y cómo se utiliza: Garantizan seguridad de tipos sobre colecciones y contratos de datos en TS; se anotan en variables, parámetros o retornos.
        - En qué momento se utiliza y cuándo es recomendable usarlos: Úsalos siempre en TypeScript para evitar mezclar tipos no deseados, modelar pares/tuplas de longitud fija y proteger colecciones que no deben modificarse.
*/

console.log('---------- arrays, tuplas y readonly en TypeScript ----------');

// Ejemplo conceptual ejecutable en JS (con firmas de TS comentadas)
console.log("---- T[] / [A, B] / readonly T[] (TS) ----");

// En TypeScript:
// const codigos: number[] = [101, 102, 103];
// const coordenada: [number, number] = [4.711, -74.072];
// const permisosFijos: readonly string[] = ['READ', 'WRITE'];

const coordenadaEjemplo = [4.711, -74.072];
let arr_33 = coordenadaEjemplo;
console.log(arr_33);