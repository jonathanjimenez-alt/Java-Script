console.log('---------------------- Map en JavaScript y TypeScript ----------------------');

// Map (Colección de Pares Clave-Valor)

/*
    Un Map en JavaScript y TypeScript es una estructura de datos integrada que almacena pares clave-valor (key-value) conservando el orden exacto de inserción y permitiendo claves de cualquier tipo —objetos, funciones, símbolos, números o cadenas—, a diferencia de un objeto literal plano cuyas claves suelen convertirse a string o Symbol. Sirve para asociar metadatos o estados a objetos sin mutarlos ni alterar su prototipo, mantener diccionarios dinámicos con inserciones y eliminaciones frecuentes, y recorrer entradas en orden predecible. En términos de significado, un Map representa una tabla asociativa donde cada clave única apunta a un valor y la igualdad de claves sigue SameValueZero (NaN coincide con NaN, mientras dos objetos distintos son claves distintas). Se utiliza siempre que necesites claves no string, un tamaño (.size) directo o mutaciones frecuentes, tipándose en TypeScript como Map<K, V>.
*/

// ===========================================================================================================================
// 1. FUNDAMENTOS: CREACIÓN, CLAVES DE CUALQUIER TIPO Y PROPIEDAD .size
// ===========================================================================================================================

console.log('---------------------- 1.1 Creación de Map y Tipos de Clave ----------------------');

/*
    1.1 Creación y claves:
        - Qué es y qué hace: new Map(iterable?) crea un Map vacío o lo inicializa desde un iterable de pares [clave, valor] (como un Array de arrays de dos elementos); a diferencia de los objetos literales, acepta objetos, funciones o primitivos como clave sin convertirlos a string, evaluando igualdad con SameValueZero.
        - Para qué sirve y cómo se utiliza: Permite vincular datos directamente a una referencia de objeto, función o valor sin contaminar el objeto; se escribe const mapa = new Map() o new Map([['a', 1], ['b', 2]]).
        - En qué momento se utiliza y cuándo es recomendable usarla: Úsalo cuando las claves no sean solo strings fijos, cuando las claves cambien con frecuencia o cuando quieras evitar colisiones con propiedades heredadas de Object.prototype (como toString o constructor).
*/

console.log('---------- creación de Map y claves ----------');

// Map vacío, desde iterable y con objeto como clave
console.log("---- new Map([[clave, valor]]) ----");

const mapaVacio = new Map();
const tarifasPais = new Map([
    ['Colombia', 1],
    ['España', 2],
    ['México', 3]
]);

const sesionActiva = { id: 'SES-90' };
const metadatosPorObjeto = new Map();
metadatosPorObjeto.set(sesionActiva, { intentos: 1, verificado: true });

let map_1 = mapaVacio.size;
console.log(map_1);

let map_2 = tarifasPais.get('Colombia');
console.log(map_2);

let map_3 = metadatosPorObjeto.get(sesionActiva);
console.log(map_3);

console.log('---------------------- 1.2 Propiedad .size ----------------------');

/*
    1.2 Propiedad .size:
        - Qué es y qué hace: Es una propiedad de acceso de solo lectura (getter, no método) que devuelve la cantidad de pares clave-valor almacenados actualmente en el Map.
        - Para qué sirve y cómo se utiliza: Permite consultar el número de entradas en tiempo constante sin recorrer el mapa ni usar Object.keys().length; se lee con mapa.size.
        - En qué momento se utiliza y cuándo es recomendable usarla: Úsala siempre que necesites comprobar cuántos pares hay registrados o saber si el Map está vacío (mapa.size === 0).
*/

console.log('---------- propiedad .size ----------');

// Consulta rápida del número de entradas en Map
console.log("---- map.size ----");

const cacheConsultas = new Map([
    ['q:usuarios', [1, 2, 3]],
    ['q:roles', ['ADMIN', 'USER']]
]);

let map_4 = cacheConsultas.size;
console.log(map_4);

let map_5 = cacheConsultas.size > 0;
console.log(map_5);

// ===========================================================================================================================
// 2. OPERACIONES BÁSICAS: .set, .get, .has, .delete Y .clear
// ===========================================================================================================================

console.log('---------------------- 2.1 set y get ----------------------');

/*
    2.1 set y get:
        - Qué son y qué hace: set(clave, valor) agrega un nuevo par o sobrescribe el valor si la clave ya existe, devolviendo el mismo Map (permite encadenamiento); get(clave) devuelve el valor asociado a clave o undefined si la clave no existe.
        - Para qué sirve y cómo se utiliza: Permiten escribir, actualizar y leer entradas del mapa de forma directa; se escriben mapa.set(k, v).set(k2, v2) y mapa.get(k).
        - En qué momento se utiliza y cuándo es recomendable usarlos: Úsalos para guardar o consultar valores asociados a claves; si un valor legítimo almacenado puede ser undefined, combina get() con has() para distinguir «clave inexistente» de «clave con valor undefined».
*/

console.log('---------- set y get ----------');

// Encadenamiento con .set(), sobrescritura y lectura con .get()
console.log("---- map.set(k, v) / map.get(k) ----");

const puntajeUsuarios = new Map();
puntajeUsuarios.set('ana', 80).set('luis', 95).set('ana', 100);

let map_6 = puntajeUsuarios.get('ana');
console.log(map_6);

let map_7 = puntajeUsuarios.get('inexistente');
console.log(map_7);

console.log('---------------------- 2.2 has, delete y clear ----------------------');

/*
    2.2 has, delete y clear:
        - Qué son y qué hace: has(clave) devuelve true si la clave existe en el Map o false si no; delete(clave) elimina la entrada asociada a clave y devuelve true (o false si no existía); clear() elimina todas las entradas del Map dejándolo con size 0 y devuelve undefined.
        - Para qué sirve y cómo se utiliza: Permiten verificar existencia, borrar una entrada concreta o vaciar todo el diccionario; se escriben mapa.has(k), mapa.delete(k) y mapa.clear().
        - En qué momento se utiliza y cuándo es recomendable usarlos: Usa has() antes de leer o para validar presencia, delete() al liberar o revocar una clave específica y clear() al restablecer el mapa por completo.
*/

console.log('---------- has, delete y clear ----------');

// Comprobación con .has(), borrado puntual con .delete() y vaciado con .clear()
console.log("---- map.has() / map.delete() / map.clear() ----");

const tokensActivos = new Map([
    ['t-1', 'activo'],
    ['t-2', 'activo'],
    ['t-3', 'expirado']
]);

let map_8 = tokensActivos.has('t-2');
console.log(map_8);

const eliminado = tokensActivos.delete('t-3');
let map_9 = { eliminado, restantes: tokensActivos.size };
console.log(map_9);

tokensActivos.clear();
let map_10 = tokensActivos.size;
console.log(map_10);

// ===========================================================================================================================
// 3. RECORRIDO, CONVERSIONES Y COMPARACIÓN CON OBJETO PLANO
// ===========================================================================================================================

console.log('---------------------- 3.1 Iteración: for...of, keys, values, entries y forEach ----------------------');

/*
    3.1 Iteración en Map:
        - Qué es y qué hace: Map es iterable por defecto sobre pares [clave, valor] (mismo orden de inserción), soporta for...of y spread (...map), y expone keys() (iterador de claves), values() (iterador de valores), entries() (iterador de pares [clave, valor]) y forEach((valor, clave, map) => ...).
        - Para qué sirve y cómo se utiliza: Facilita recorrer claves, valores o ambos en orden; se usa for (const [clave, valor] of mapa) { ... } o mapa.forEach((v, k) => ...).
        - En qué momento se utiliza y cuándo es recomendable usarla: Usa for (const [clave, valor] of mapa) para desempaquetar clave y valor con claridad y soporte de break/continue; usa keys() o values() cuando solo necesites uno de los dos lados.
*/

console.log('---------- iteración en Map ----------');

// Recorrido de pares [clave, valor], claves y valores
console.log("---- for...of [k, v] / .keys() / .values() ----");

const preciosEnvio = new Map([
    ['BOG', 6000],
    ['MED', 9500],
    ['CAL', 9000]
]);

const resumenEnvios = [];
for (const [ciudad, tarifa] of preciosEnvio) {
    resumenEnvios.push(`${ciudad}:${tarifa}`);
}

let map_11 = resumenEnvios;
console.log(map_11);

let map_12 = [...preciosEnvio.keys()];
console.log(map_12);

let map_13 = [...preciosEnvio.values()];
console.log(map_13);

console.log('---------------------- 3.2 Conversión entre Map, Array y Object ----------------------');

/*
    3.2 Conversiones con Map:
        - Qué es y qué hace: Un Map se convierte a Array de pares con [...mapa] o Array.from(mapa) y a Objeto plano con Object.fromEntries(mapa) (cuando las claves son strings/símbolos); a la inversa, un Array de pares o un Objeto plano se convierten a Map con new Map(pares) o new Map(Object.entries(obj)).
        - Para qué sirve y cómo se utiliza: Permite intercambiar datos entre colecciones, serializar a JSON (pasando por Object.fromEntries antes de JSON.stringify, ya que JSON.stringify(new Map()) produce '{}') o transformar pares con métodos de array.
        - En qué momento se utiliza y cuándo es recomendable usarlas: Usa Object.fromEntries(mapa) antes de serializar a JSON o al entregar un objeto plano a APIs que lo requieran, y new Map(Object.entries(obj)) para convertir diccionarios planos en mapas dinámicos.
*/

console.log('---------- conversiones Map <-> Array <-> Object ----------');

// Conversión de Map a Array y a Objeto plano
console.log("---- [...map] / Object.fromEntries(map) / new Map(Object.entries(obj)) ----");

const configuracionObjeto = { reintentos: 3, timeoutMs: 2500 };
const configuracionMapa = new Map(Object.entries(configuracionObjeto));
configuracionMapa.set('cache', true);

let map_14 = [...configuracionMapa];
console.log(map_14);

let map_15 = Object.fromEntries(configuracionMapa);
console.log(map_15);

// ===========================================================================================================================
// 4. TIPADO EN TYPESCRIPT
// ===========================================================================================================================

console.log('---------------------- 4.1 Tipado de Map<K, V> en TypeScript ----------------------');

/*
    4.1 Tipado de Map<K, V> en TypeScript:
        - Qué es y qué hace: En TypeScript el tipo genérico es Map<K, V>, donde K define el tipo permitido para las claves y V define el tipo de los valores; get(clave) devuelve V | undefined cuando se activa strictNullChecks.
        - Para qué sirve y cómo se utiliza: Garantiza que solo se inserten claves y valores del tipo esperado y obliga a manejar el posible undefined al leer con .get(); se escribe const mapa: Map<string, number> = new Map().
        - En qué momento se utiliza y cuándo es recomendable usarla: Úsalo siempre en TypeScript para diccionarios dinámicos, índices por ID o asociaciones tipadas, validando el resultado de .get() antes de usarlo como V.
*/

console.log('---------- Map<K, V> en TypeScript ----------');

// Ejemplo conceptual ejecutable en JS (con anotaciones de TS comentadas)
console.log("---- Map<K, V> (TS) ----");

// En TypeScript:
// const stockPorSku: Map<string, number> = new Map([
//     ['SKU-01', 12],
//     ['SKU-02', 5]
// ]);
// const cantidadSku01: number | undefined = stockPorSku.get('SKU-01');

const stockEjemplo = new Map([
    ['SKU-01', 12],
    ['SKU-02', 5]
]);

let map_16 = stockEjemplo.get('SKU-01');
console.log(map_16);