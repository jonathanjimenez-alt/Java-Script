// Tipos de Datos

// PRIMITIVOS -> Son los valores más básicos del lenguaje que no son objetos y son inmutables (su valor no se puede modificar directamente, aunque sí puedes reasignar otro valor a una variable).
/* 
    Tipo Numerico
        - Number -> Representa Enteros o Decimales 
            - NaN -> Representa un valor especial de tipo numérico (number) que devuelve JavaScript cuando una operación matemática falla o no tiene un resultado numérico válido
        - Big Int -> Representa Numeros Enteros Muy pero Muy Grandes

    Tipo No Numerico
        - String -> Representa Cadenas de Caracteres o Texto
        - Boolean -> Representa dos Valores Unicos: True y False
        - Null -> Valor Primitivo que Representa la ausencia de un valor
        - Undefined -> Representa la Asignacion automatica de cuando una varible u Objeto no tienen un valor definido 
        - Symbol -> Representa un dato inmutable que sirve para crear identificadores unicos
*/ 

// OBJETOS -> Contenedores estructurados y modificables que agrupan múltiples datos y acciones bajo una misma identidad, representando cualquier información compleja en JavaScript que no sea un valor simple e indivisible.
/*
    - Object -> Representa una estructura de datos que agrupa información relacionada en pares de clave y valor (clave: valor), permitiendo representar entidades del mundo real o bloques lógicos de código.
    - Array -> Representa una estructura de datos tipo lista que almacena una colección ordenada de elementos en una sola variable, cada elemento ocupa una posición numérica llamada índice, que empieza en 0. Su longitud es dinámica y puede contener valores de distintos tipos
    - Function -> Representa un bloque de código reutilizable diseñado para realizar una tarea específica o calcular un valor
    - Date -> Representa un objeto nativo que representa un instante específico en el tiempo y ofrece métodos para leer, formatear y manipular fechas y horas
    - RegExp -> Representa un objeto integrado que define un patrón de búsqueda para encontrar, validar, extraer o reemplazar texto dentro de cadenas de caracteres
    - Set -> Representa una estructura de datos integrada que almacena colecciones de valores únicos de cualquier tipo (primitivos u objetos) y mantiene el orden en que fueron insertados
    - Map -> Representa una colección de datos organizada en pares clave-valor que conserva el orden en que se insertan los elementos
*/

// typeof -> Operador de JavaScript que sirve para inspeccionar un dato y devolver una cadena de texto (string) con el nombre de su tipo

// -------------------------------------------------------------- O --------------------------------------------------------------

// Tipos Numericos

// Number 

console.log('----------------------------');

// Int - Entero
let entero = 23;
console.log(entero);
console.log(typeof entero);

console.log('----------------------------');

// Float - Decimal
let decimal = 17.34;
console.log(decimal);
console.log(typeof decimal);

console.log('----------------------------');

// NaN - Not a Number 
let no_numero = NaN;
let no_numero_1 = "Hola" * 5;
console.log(no_numero);
console.log(typeof no_numero);
console.log(no_numero_1);
console.log(typeof no_numero_1);

console.log('----------------------------');

// BigInt
let numero_grande = 2323232323233n;
let numero_grande_1 = BigInt("232323");
console.log(numero_grande);
console.log(typeof numero_grande);
console.log(numero_grande_1);
console.log(typeof numero_grande_1);

console.log('----------------------------');

// Tipos no Numericos

// String
let texto = 'Hola, Como estan?';
console.log(texto);
console.log(typeof texto);

console.log('----------------------------');

// Boolean
let verdadero = true;
console.log(verdadero);
console.log(typeof verdadero);
console.log(typeof false);

console.log('----------------------------');

// Null
let vacio = null;
console.log(vacio);
console.log(typeof vacio);

console.log('----------------------------');

// Undefined
let variableSinAsignar;
console.log(variableSinAsignar);
console.log(typeof variableSinAsignar);

console.log('----------------------------');

// Symbol
let simbolo = Symbol('Hola desde Symbol');
console.log(simbolo);
console.log(typeof simbolo);
console.log(simbolo.description);

console.log('----------------------------');

// Objetos

// Object
const objeto = {
    nombre: 'Objeto',
    descripcion: 'Esto es un Objeto en JS'
};

const objetoVacio = new Object();

console.log(objeto);
// console.log(objeto.nombre);
// console.log(objeto.descripcion);
console.log(typeof objeto);
console.log("================");
console.log(objetoVacio);
console.log(typeof objetoVacio);

console.log('----------------------------');

// Array
const array = ["Item 1", "Item 2", "Item 3"];

console.log(array);
console.log(typeof array);

console.log('----------------------------');

// Function
function hola(){
    return 'Hola';
};

let saludo = hola();

console.log(saludo);
console.log(typeof saludo);
console.log(typeof hola);

console.log('----------------------------');

// Date - (Preferiblemente formato ISO YYYY-MM-DD)
const ahora = new Date("2026-12-06");

console.log(ahora);
console.log(typeof ahora);

console.log('----------------------------');

// RegExp
let texto_2 = "JavaScript";
let n = texto_2.match(/Script/);

console.log(n);
console.log(typeof n);

console.log('----------------------------');

// Set
const setVacio = new Set();
const numeros = new Set([1, 2, 3, 4, 5, 6, 6, 7, 7]);

console.log(setVacio);
console.log(typeof setVacio);
console.log("================");
console.log(numeros);
console.log(typeof numeros);

console.log('----------------------------');

// Map
const mapaVacio = new Map();
const mapa = new Map([
    ['Colombia', 1],
    ['España', 2],
    ['China', 3]
]);

console.log(mapaVacio);
console.log(typeof mapaVacio);
console.log("================");
console.log(mapa);
console.log(mapa.get("Colombia"));
console.log(typeof mapa);