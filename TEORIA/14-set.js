console.log('---------------------- Set en JavaScript y TypeScript ----------------------');

// Set (Conjunto de Valores Únicos)

/*
    Un Set en JavaScript y TypeScript es una colección integrada de valores únicos (sin duplicados) de cualquier tipo —primitivos u objetos— que conserva el orden de inserción de sus elementos. Sirve para eliminar duplicados de listas, comprobar pertenencia de forma rápida y legible, mantener registros de elementos únicos (como etiquetas, permisos, IDs o visitas) y realizar operaciones lógicas de conjuntos (unión, intersección y diferencia) en JavaScript moderno. En términos de significado, un Set representa un conjunto matemático donde cada valor puede aparecer como máximo una vez y la identidad de igualdad sigue el algoritmo SameValueZero (por lo que NaN se considera igual a NaN, y +0 y -0 se tratan como iguales). Se utiliza siempre que necesites garantizar unicidad sin depender de índices numéricos ni búsquedas lineales manuales, tipándose en TypeScript como Set<T>.
*/

// ===========================================================================================================================
// 1. FUNDAMENTOS: CREACIÓN, UNICIDAD Y PROPIEDAD .size
// ===========================================================================================================================

console.log('---------------------- 1.1 Creación de Set y Unicidad (SameValueZero) ----------------------');

/*
    1.1 Creación y unicidad:
        - Qué es y qué hace: new Set(iterable?) crea un Set vacío o lo inicializa recorriendo cualquier iterable (como un Array o String), descartando automáticamente valores repetidos según SameValueZero (NaN coincide con NaN; dos objetos distintos {} !== {} son valores distintos aunque tengan las mismas propiedades).
        - Para qué sirve y cómo se utiliza: Permite construir colecciones sin duplicados desde el inicio; se escribe const conjunto = new Set() o new Set(['a', 'b', 'a']).
        - En qué momento se utiliza y cuándo es recomendable usarla: Úsalo cuando el orden de inserción y la unicidad de valores sean requisitos clave; recuerda que dos referencias de objeto diferentes no se consideran duplicadas entre sí.
*/

console.log('---------- creación y unicidad de Set ----------');

// Set vacío, desde array con repetidos y comportamiento de NaN vs objetos
console.log("---- new Set(iterable) ----");

const setVacio = new Set();
const rolesUnicos = new Set(['ADMIN', 'USER', 'ADMIN', 'EDITOR']);
const conNaN = new Set([NaN, NaN, 10]);

let set_1 = setVacio.size;
console.log(set_1);

let set_2 = [...rolesUnicos];
console.log(set_2);

let set_3 = { tamañoConNaN: conNaN.size, tieneNaN: conNaN.has(NaN) };
console.log(set_3);

console.log('---------------------- 1.2 Propiedad .size ----------------------');

/*
    1.2 Propiedad .size:
        - Qué es y qué hace: Es una propiedad de solo lectura (getter, no un método) que devuelve la cantidad actual de elementos únicos almacenados en el Set.
        - Para qué sirve y cómo se utiliza: Sirve para conocer cuántos elementos distintos hay en el conjunto en tiempo constante; se lee con conjunto.size (no lleva paréntesis).
        - En qué momento se utiliza y cuándo es recomendable usarla: Úsala siempre que necesites saber el tamaño real del conjunto o verificar si está vacío (conjunto.size === 0).
*/

console.log('---------- propiedad .size ----------');

// Consulta del número de elementos únicos
console.log("---- set.size ----");

const codigosEscaneados = new Set(['COD-1', 'COD-2', 'COD-1']);
let set_4 = codigosEscaneados.size;
console.log(set_4);

let set_5 = codigosEscaneados.size > 0;
console.log(set_5);

// ===========================================================================================================================
// 2. MÉTODOS DE MUTACIÓN Y CONSULTA (.add, .has, .delete, .clear)
// ===========================================================================================================================

console.log('---------------------- 2.1 add y has ----------------------');

/*
    2.1 add y has:
        - Qué son y qué hace: add(valor) inserta valor al final si aún no está presente y devuelve el mismo Set (permite encadenamiento); has(valor) devuelve true si el valor existe en el Set o false en caso contrario.
        - Para qué sirve y cómo se utiliza: Permiten agregar elementos únicos y comprobar pertenencia de forma directa; se escriben set.add(x).add(y) y set.has(x).
        - En qué momento se utiliza y cuándo es recomendable usarlos: Usa add() para registrar elementos sin preocuparte por duplicados y has() para validar existencia antes de procesar o bloquear acciones.
*/

console.log('---------- add y has ----------');

// Encadenamiento con .add() y consulta booleana con .has()
console.log("---- set.add() / set.has() ----");

const permisosActivos = new Set();
permisosActivos.add('LEER').add('ESCRIBIR').add('LEER');

let set_6 = permisosActivos.has('ESCRIBIR');
console.log(set_6);

let set_7 = permisosActivos.has('ELIMINAR');
console.log(set_7);

console.log('---------------------- 2.2 delete y clear ----------------------');

/*
    2.2 delete y clear:
        - Qué son y qué hace: delete(valor) elimina el elemento si estaba en el Set y devuelve true (o devuelve false si no existía); clear() elimina todos los elementos del Set dejándolo vacío y devuelve undefined.
        - Para qué sirve y cómo se utiliza: Sirven para quitar un elemento puntual o vaciar por completo el conjunto; se invocan como set.delete(valor) y set.clear().
        - En qué momento se utiliza y cuándo es recomendable usarlos: Usa delete() cuando necesites revocar un elemento concreto (comprobando el booleano si importa saber si existía) y clear() al reiniciar un estado o caché temporal.
*/

console.log('---------- delete y clear ----------');

// Eliminación puntual con .delete() y vaciado total con .clear()
console.log("---- set.delete() / set.clear() ----");

const etiquetasSesion = new Set(['filtro-activo', 'orden-precio', 'pag-1']);
const borroExistente = etiquetasSesion.delete('orden-precio');
const borroInexistente = etiquetasSesion.delete('no-existe');

let set_8 = { borroExistente, borroInexistente, restantes: [...etiquetasSesion] };
console.log(set_8);

etiquetasSesion.clear();
let set_9 = etiquetasSesion.size;
console.log(set_9);

// ===========================================================================================================================
// 3. RECORRIDO, CONVERSIÓN A ARRAY Y CONJUNTOS
// ===========================================================================================================================

console.log('---------------------- 3.1 Iteración: for...of, forEach, keys, values y entries ----------------------');

/*
    3.1 Iteración en Set:
        - Qué es y qué hace: Set es iterable, por lo que soporta for...of y spread (...set) recorriendo en orden de inserción; también ofrece forEach((valor, valorRepetido, set) => ...), values(), keys() (idéntico a values() en Set) y entries() (devuelve pares [valor, valor]).
        - Para qué sirve y cómo se utiliza: Permite recorrer los valores únicos sin duplicados ni índices; se usa for (const item of conjunto) { ... } o conjunto.forEach(...).
        - En qué momento se utiliza y cuándo es recomendable usarla: Prefiere for...of cuando quieras usar break/continue o código limpio; usa entries() cuando necesites pares [valor, valor] para interoperar con APIs que esperan entradas.
*/

console.log('---------- iteración en Set ----------');

// Recorrido con for...of y conversión a Array con spread
console.log("---- for...of / [...set] ----");

const modulosVistos = new Set(['Funciones', 'Arrays', 'Objetos']);
const listaFormateada = [];

for (const modulo of modulosVistos) {
    listaFormateada.push(`MOD:${modulo}`);
}

let set_10 = listaFormateada;
console.log(set_10);

console.log('---------------------- 3.2 Eliminación de Duplicados y Operaciones de Conjuntos ----------------------');

/*
    3.2 Duplicados y operaciones de conjuntos:
        - Qué es y qué hace: Convertir un array a Set y volver a array ([...new Set(arr)] o Array.from(new Set(arr))) elimina duplicados conservando el primer orden de aparición; en JavaScript moderno, Set incorpora métodos de conjuntos como union(), intersection(), difference(), symmetricDifference(), isSubsetOf(), isSupersetOf() y isDisjointFrom().
        - Para qué sirve y cómo se utiliza: Simplifica limpiar listas repetidas y comparar grupos de datos (por ejemplo, permisos requeridos vs. permisos del usuario); se invocan como setA.union(setB) o setA.intersection(setB).
        - En qué momento se utiliza y cuándo es recomendable usarlos: Usa [...new Set(arr)] para deduplicar arreglos de primitivos o referencias; usa los métodos nativos de conjuntos cuando el entorno de ejecución los soporte y necesites comparar colecciones.
*/

console.log('---------- deduplicación y conjuntos en Set ----------');

// Eliminar duplicados de un array y verificar intersección/diferencia
console.log("---- [...new Set(arr)] / union / intersection / difference ----");

const tagsConRepetidos = ['js', 'ts', 'js', 'sql', 'ts', 'git'];
let set_11 = [...new Set(tagsConRepetidos)];
console.log(set_11);

const setA = new Set(['leer', 'crear', 'editar']);
const setB = new Set(['editar', 'borrar']);

const interseccionManual = [...setA].filter((permiso) => setB.has(permiso));
const diferenciaManual = [...setA].filter((permiso) => !setB.has(permiso));

let set_12 = {
    interseccion: typeof setA.intersection === 'function' ? [...setA.intersection(setB)] : interseccionManual,
    diferencia: typeof setA.difference === 'function' ? [...setA.difference(setB)] : diferenciaManual
};
console.log(set_12);

// ===========================================================================================================================
// 4. TIPADO EN TYPESCRIPT
// ===========================================================================================================================

console.log('---------------------- 4.1 Tipado de Set<T> en TypeScript ----------------------');

/*
    4.1 Tipado de Set<T> en TypeScript:
        - Qué es y qué hace: En TypeScript el tipo genérico es Set<T> (por ejemplo, Set<string> o Set<number>), asegurando que .add() solo acepte valores del tipo T y que al iterar o extraer con spread se infiera T[].
        - Para qué sirve y cómo se utiliza: Evita insertar tipos equivocados en el conjunto y mantiene el autocompletado y la seguridad de tipos en todo el flujo; se escribe const ids: Set<number> = new Set([1, 2]).
        - En qué momento se utiliza y cuándo es recomendable usarla: Úsalo siempre en TypeScript cuando trabajes con conjuntos tipados; si el tipo se deduce desde el valor inicial (new Set(['a', 'b'])), TS infiere Set<string> automáticamente.
*/

console.log('---------- Set<T> en TypeScript ----------');

// Ejemplo conceptual ejecutable en JS (con anotación de TS comentada)
console.log("---- Set<T> (TS) ----");

// En TypeScript:
// const codigosCurso: Set<string> = new Set(['ADSO', 'BIT', 'CS50']);
// codigosCurso.add('ORACLE');

const codigosEjemplo = new Set(['ADSO', 'BIT', 'CS50']);
let set_13 = [...codigosEjemplo];
console.log(set_13);