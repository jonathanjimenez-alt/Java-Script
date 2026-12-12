console.log('---------------------- Strings en JavaScript y TypeScript ----------------------');

// Strings (Cadenas de Texto)

/*
    Un string (cadena de texto) en JavaScript y TypeScript es un tipo de dato primitivo e inmutable que representa una secuencia ordenada de unidades de código UTF-16 (caracteres, letras, números, símbolos, espacios o emojis). Sirve para representar texto, mensajes, identificadores, rutas, plantillas o datos serializados, así como para inspeccionar, validar, limpiar, transformar, dividir o unir contenido textual. En términos de significado, un string modela información en forma de texto donde el orden de los caracteres y su contenido exacto importan, pero el valor en sí no se altera in-place: cada operación de transformación devuelve un nuevo string. Se utiliza siempre que trabajes con cadenas de caracteres en JS o TS (tipadas como string o tipos literales como 'activo' | 'inactivo'), aplicando métodos nativos claros y predecibles sin mutar el texto original.
*/

// ===========================================================================================================================
// 1. FUNDAMENTOS: LITERALES, TEMPLATE LITERALS, INMUTABILIDAD Y LONGITUD
// ===========================================================================================================================

console.log('---------------------- 1.1 Literales, Comillas y Secuencias de Escape ----------------------');

/*
    1.1 Literales de string y secuencias de escape:
        - Qué es y qué hace: Un string literal se escribe entre comillas simples ('...'), comillas dobles ("...") o acentos graves / backticks (`...`); dentro de comillas simples o dobles se usan secuencias de escape como \n (salto de línea), \t (tabulación), \' o \" para incluir comillas del mismo tipo y \\ para una barra invertida.
        - Para qué sirve y cómo se utiliza: Permiten definir cadenas de texto en el código o representar caracteres especiales y de control; se eligen según el texto para evitar escapar comillas innecesariamente.
        - En qué momento se utiliza y cuándo es recomendable usarlos: Usa comillas simples o dobles de forma consistente en el proyecto para textos simples y recurre a secuencias de escape cuando necesites saltos de línea explícitos o caracteres reservados dentro de comillas simples/dobles.
*/

console.log('---------- literales y escape ----------');

// Comillas simples, dobles y secuencias de escape
console.log("---- '...' / \"...\" / \\n / \\t ----");

const saludoSimple = 'Hola desde JS';
const saludoDoble = "Hola 'Jonathan' desde TS";
const lineaConEscape = 'Línea 1\nLínea 2\tTab';

let str_1 = saludoSimple;
console.log(str_1);

let str_2 = saludoDoble;
console.log(str_2);

let str_3 = lineaConEscape;
console.log(str_3);

console.log('---------------------- 1.2 Template Literals (Interpolación y Multilínea) ----------------------');

/*
    1.2 Template literals:
        - Qué son y qué hace: Son cadenas delimitadas por backticks (`...`) que permiten interpolar expresiones mediante ${expresion} y escribir texto multilínea de forma natural respetando saltos de línea e indentación.
        - Para qué sirve y cómo se utiliza: Evitan concatenaciones largas con + y facilitan construir mensajes dinámicos, rutas o plantillas; se escriben con `...` y ${...} alrededor de variables o expresiones.
        - En qué momento se utiliza y cuándo es recomendable usarlos: Úsalos siempre que necesites interpolar variables/expresiones o redactar cadenas de varias líneas de manera legible; ten cuidado con la indentación extra si el texto se usa como salida visible o plantilla de formato.
*/

console.log('---------- template literals ----------');

// Interpolación de expresiones y texto multilínea
console.log("---- `${expresion}` ----");

const lenguaje = 'TypeScript';
const version = 5;
const fichaTexto = `Lenguaje: ${lenguaje} (v${version})
Estado: Activo`;

let str_4 = fichaTexto;
console.log(str_4);

console.log('---------------------- 1.3 Inmutabilidad, Índices y Longitud (.length) ----------------------');

/*
    1.3 Inmutabilidad, índices y .length:
        - Qué es y qué hace: Los strings son inmutables (asignar str[0] = 'X' en modo estricto falla o no modifica el string); se acceden caracteres por posición con str[i] o str.at(i) (que admite índices negativos) y su propiedad .length devuelve la cantidad de unidades de código UTF-16 (no siempre coincide con el número de emojis compuestos).
        - Para qué sirve y cómo se utiliza: Permiten consultar el tamaño del texto o leer caracteres en posiciones específicas sin alterar el original; se usan str.length, str[i] y str.at(-1).
        - En qué momento se utiliza y cuándo es recomendable usarlos: Usa .length para validar longitudes mínimas/máximas (por ejemplo, contraseñas o códigos) y .at(-1) para obtener el último carácter; recuerda que cualquier cambio requiere construir o devolver un string nuevo.
*/

console.log('---------- inmutabilidad, índices y length ----------');

// Lectura de longitud, primer carácter y último con .at(-1)
console.log("---- .length / [i] / .at(-1) ----");

const codigoEtiqueta = 'MOD-09';
let str_5 = {
    longitud: codigoEtiqueta.length,
    primero: codigoEtiqueta[0],
    ultimo: codigoEtiqueta.at(-1)
};
console.log(str_5);

// ===========================================================================================================================
// 2. LIMPIEZA Y TRANSFORMACIÓN DE MAYÚSCULAS / MINÚSCULAS
// ===========================================================================================================================

console.log('---------------------- 2.1 trim, trimStart y trimEnd ----------------------');

/*
    2.1 trim, trimStart y trimEnd:
        - Qué son y qué hace: Devuelven un nuevo string eliminando espacios en blanco (y otros caracteres de espacio/salto de línea) al inicio y al final (trim()), solo al inicio (trimStart()) o solo al final (trimEnd()).
        - Para qué sirve y cómo se utiliza: Sirven para limpiar entradas de usuario, formularios o datos externos antes de validar o guardar; se invocan como texto.trim(), texto.trimStart() o texto.trimEnd().
        - En qué momento se utiliza y cuándo es recomendable usarlos: Úsalos al recibir texto de inputs, correos o búsquedas para evitar errores por espacios accidentales al principio o al final.
*/

console.log('---------- trim, trimStart y trimEnd ----------');

// Limpieza de espacios sobrantes en entradas de texto
console.log("---- .trim() / .trimStart() / .trimEnd() ----");

const entradaUsuario = '   jonathan.dev@correo.com   \n';
let str_6 = entradaUsuario.trim();
console.log(str_6);

let str_7 = entradaUsuario.trimStart();
console.log(str_7);

console.log('---------------------- 2.2 toLowerCase, toUpperCase y localeCompare ----------------------');

/*
    2.2 toLowerCase, toUpperCase y localeCompare:
        - Qué son y qué hace: toLowerCase() y toUpperCase() devuelven un nuevo string en minúsculas o mayúsculas; localeCompare(otro, locale, opciones) compara dos strings según reglas de idioma/ordenación regional (útil para acentos y orden alfabético).
        - Para qué sirve y cómo se utiliza: Facilitan normalizar búsquedas/comparaciones insensibles a mayúsculas o comparar y ordenar textos según idioma; se escriben texto.toLowerCase(), texto.toUpperCase() y a.localeCompare(b, 'es').
        - En qué momento se utiliza y cuándo es recomendable usarlos: Normaliza con .toLowerCase() al comparar etiquetas o búsquedas simples y usa .localeCompare() para ordenar listas de palabras con tildes o ñ en español.
*/

console.log('---------- mayúsculas, minúsculas y localeCompare ----------');

// Normalización para comparación y ordenación localizada
console.log("---- .toLowerCase() / .toUpperCase() / .localeCompare() ----");

const rolIngresado = 'AdMiN';
let str_8 = rolIngresado.toLowerCase() === 'admin';
console.log(str_8);

let str_9 = rolIngresado.toUpperCase();
console.log(str_9);

let str_10 = 'árbol'.localeCompare('avion', 'es');
console.log(str_10);

console.log('---------------------- 2.3 padStart, padEnd y repeat ----------------------');

/*
    2.3 padStart, padEnd y repeat:
        - Qué son y qué hace: padStart(longitudTotal, relleno) y padEnd(longitudTotal, relleno) rellenan el string al inicio o al final hasta alcanzar longitudTotal (por defecto con espacios); repeat(veces) devuelve un nuevo string repitiendo la cadena el número indicado de veces.
        - Para qué sirve y cómo se utiliza: Sirven para dar formato fijo (ceros a la izquierda, máscaras, alineación de columnas) o repetir separadores/patrones; se escriben folio.padStart(5, '0') y '-'.repeat(20).
        - En qué momento se utiliza y cuándo es recomendable usarlos: Úsalos para formatear códigos numéricos, horas, máscaras o separadores visuales; verifica que veces en repeat() sea un entero no negativo y finito.
*/

console.log('---------- padStart, padEnd y repeat ----------');

// Relleno de códigos y repetición de separadores
console.log("---- .padStart() / .padEnd() / .repeat() ----");

const numeroFactura = '42';
let str_11 = numeroFactura.padStart(5, '0');
console.log(str_11);

let str_12 = 'OK'.padEnd(6, '.');
console.log(str_12);

let str_13 = '*'.repeat(5);
console.log(str_13);

// ===========================================================================================================================
// 3. BÚSQUEDA, EXTRACCIÓN Y REEMPLAZO
// ===========================================================================================================================

console.log('---------------------- 3.1 includes, startsWith y endsWith ----------------------');

/*
    3.1 includes, startsWith y endsWith:
        - Qué son y qué hace: Devuelven true o false indicando si el string contiene una subcadena (includes(sub, pos)), comienza con ella (startsWith(sub, pos)) o termina con ella (endsWith(sub, longitud)); todos distinguen entre mayúsculas y minúsculas.
        - Para qué sirve y cómo se utiliza: Permiten comprobar prefijos, sufijos o presencia de texto de forma directa y expresiva; se escriben url.startsWith('https://'), archivo.endsWith('.ts') o ruta.includes('api').
        - En qué momento se utiliza y cuándo es recomendable usarlos: Úsalos para validaciones rápidas de rutas, extensiones, protocolos o filtros de texto sin recurrir a expresiones regulares complejas.
*/

console.log('---------- includes, startsWith y endsWith ----------');

// Verificación de prefijo, sufijo y contenido
console.log("---- .includes() / .startsWith() / .endsWith() ----");

const endpoint = '/api/v1/usuarios/reporte.csv';
let str_14 = endpoint.startsWith('/api/');
console.log(str_14);

let str_15 = endpoint.endsWith('.csv');
console.log(str_15);

let str_16 = endpoint.includes('usuarios');
console.log(str_16);

console.log('---------------------- 3.2 indexOf, lastIndexOf y search ----------------------');

/*
    3.2 indexOf, lastIndexOf y search:
        - Qué son y qué hace: indexOf(sub, desde) devuelve el primer índice donde aparece la subcadena (o -1 si no existe); lastIndexOf() busca desde el final; search(patron) busca una coincidencia de expresión regular (o string convertido a RegExp) y devuelve el primer índice o -1.
        - Para qué sirve y cómo se utiliza: Sirven para ubicar la posición exacta de un carácter, separador o patrón dentro del texto; se escriben texto.indexOf('@') o texto.search(/\d+/).
        - En qué momento se utiliza y cuándo es recomendable usarlos: Usa indexOf/lastIndexOf para búsquedas literales rápidas por posición y search() cuando necesites localizar la primera posición de un patrón regex.
*/

console.log('---------- indexOf, lastIndexOf y search ----------');

// Localización de posiciones en cadenas
console.log("---- .indexOf() / .lastIndexOf() / .search() ----");

const rutaArchivo = 'src/modulos/funciones/index.js';
let str_17 = rutaArchivo.indexOf('/');
console.log(str_17);

let str_18 = rutaArchivo.lastIndexOf('/');
console.log(str_18);

let str_19 = 'Orden #408 lista'.search(/\d+/);
console.log(str_19);

console.log('---------------------- 3.3 slice y substring ----------------------');

/*
    3.3 slice y substring:
        - Qué son y qué hace: Ambos extraen una subcadena desde inicio hasta fin (sin incluir fin) sin mutar el original; la diferencia clave es que slice(inicio, fin) acepta índices negativos (contando desde el final) y no intercambia argumentos si inicio > fin, mientras substring(inicio, fin) trata negativos como 0 e intercambia inicio y fin si inicio > fin.
        - Para qué sirve y cómo se utiliza: Permiten recortar o extraer fragmentos de un texto; se escriben texto.slice(0, 5) o texto.substring(0, 5).
        - En qué momento se utiliza y cuándo es recomendable usarlos: Prefiere slice() como estándar por su coherencia con Array.prototype.slice y su soporte para índices negativos.
*/

console.log('---------- slice y substring ----------');

// Extracción de fragmentos con slice (incluyendo índice negativo) y substring
console.log("---- .slice() / .substring() ----");

const identificador = 'USR-2026-009';
let str_20 = identificador.slice(4, 8);
console.log(str_20);

let str_21 = identificador.slice(-3);
console.log(str_21);

let str_22 = identificador.substring(0, 3);
console.log(str_22);

console.log('---------------------- 3.4 replace y replaceAll ----------------------');

/*
    3.4 replace y replaceAll:
        - Qué son y qué hace: replace(buscar, reemplazo) reemplaza la primera coincidencia (o todas si se pasa una RegExp con bandera g) y devuelve un nuevo string; replaceAll(buscar, reemplazo) reemplaza todas las ocurrencias literales o de una RegExp global (con bandera g).
        - Para qué sirve y cómo se utiliza: Sirven para sustituir palabras, formatear separadores o limpiar patrones sin modificar el string original; se escriben texto.replace('a', 'b') o texto.replaceAll('-', ' ').
        - En qué momento se utiliza y cuándo es recomendable usarlos: Usa replaceAll() para reemplazar todas las apariciones de un texto literal de forma clara y evita pasar una RegExp sin bandera g a replaceAll(), ya que lanza TypeError.
*/

console.log('---------- replace y replaceAll ----------');

// Reemplazo de primera coincidencia y de todas las ocurrencias
console.log("---- .replace() / .replaceAll() ----");

const slug = 'curso-de-javascript-y-typescript';
let str_23 = slug.replace('-', '_');
console.log(str_23);

let str_24 = slug.replaceAll('-', ' ');
console.log(str_24);

// ===========================================================================================================================
// 4. DIVISIÓN, UNIÓN Y TIPADO EN TYPESCRIPT
// ===========================================================================================================================

console.log('---------------------- 4.1 split y join (Puente entre String y Array) ----------------------');

/*
    4.1 split y join:
        - Qué son y qué hace: split(separador, limite) divide un string en un array de subcadenas según el separador (string o RegExp); join(separador) (método de Array) une los elementos de un array en un solo string intercalando el separador.
        - Para qué sirve y cómo se utiliza: Permiten convertir texto estructurado en listas (CSV, rutas, etiquetas, palabras) y reconstruir cadenas a partir de colecciones; se escriben 'a,b,c'.split(',') y ['a', 'b', 'c'].join(', ').
        - En qué momento se utiliza y cuándo es recomendable usarlos: Úsalos juntos al parsear, transformar o reconstruir cadenas delimitadas; recuerda que ''.split('') separa por unidades UTF-16 y 'texto'.split() sin separador devuelve ['texto'].
*/

console.log('---------- split y join ----------');

// División de string a array y unión de array a string
console.log("---- .split() / arr.join() ----");

const etiquetasCsv = 'js,ts,node,sql';
const listaEtiquetas = etiquetasCsv.split(',');
let str_25 = listaEtiquetas;
console.log(str_25);

let str_26 = listaEtiquetas.map((item) => item.toUpperCase()).join(' | ');
console.log(str_26);

console.log('---------------------- 4.2 Strings, Tipos Literales y Template Literal Types en TypeScript ----------------------');

/*
    4.2 Strings y tipos de cadena en TypeScript:
        - Qué es y qué hace: En TypeScript el tipo primitivo de texto es string, pero también puedes restringir valores exactos con tipos literales ('pendiente' | 'aprobado') o construir patrones tipados con template literal types (`api/${string}`).
        - Para qué sirve y cómo se utiliza: Evita errores tipográficos en estados, eventos, claves o rutas en tiempo de compilación; se declaran en anotaciones de variables, parámetros o tipos.
        - En qué momento se utiliza y cuándo es recomendable usarlos: Usa string para textos libres y tipos literales o template literals en TypeScript cuando un string deba pertenecer a un conjunto o formato conocido.
*/

console.log('---------- strings y tipos literales en TypeScript ----------');

// Ejemplo conceptual ejecutable en JS (con anotaciones de TS comentadas)
console.log("---- string / 'literal' / `plantilla` (TS) ----");

// En TypeScript:
// type EstadoTarea = 'pendiente' | 'en_progreso' | 'completada';
// type RutaRecurso = `/v1/${string}`;
// const estadoActual: EstadoTarea = 'en_progreso';
// const rutaUsuario: RutaRecurso = '/v1/usuarios';

const estadoEjemplo = 'en_progreso';
let str_27 = estadoEjemplo;
console.log(str_27);
