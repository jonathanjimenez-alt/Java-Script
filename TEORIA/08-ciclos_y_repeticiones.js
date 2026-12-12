console.log('---------------------- Ciclos y Repeticiones en JavaScript y TypeScript ----------------------');

// Ciclos y Repeticiones

/*
    Los ciclos o bucles son estructuras de control que permiten ejecutar un bloque de instrucciones de forma repetida mientras se cumpla una condición o sobre los elementos de una secuencia/colección. Sirven para automatizar tareas repetitivas, procesar datos en lote, buscar o acumular valores y controlar flujos dinámicos sin duplicar código manualmente. En términos de significado, un ciclo representa una repetición gobernada por una condición o por un recorrido finito hasta llegar a un estado de cierre. Se utilizan siempre que necesites repetir una acción varias veces, recorrer estructuras o esperar hasta que cambie una condición, eligiendo el tipo de bucle y la forma de salida (break, continue o condición de parada) más claros y seguros. En JavaScript y TypeScript contamos principalmente con while, do...while, for clásico y bucles especializados como for...of y for...in (además de métodos iterativos en colecciones).
*/

console.log("----------------------------------");

// ===========================================================================================================================
// 1. CONCEPTOS BASE DE REPETICIÓN Y CONTROL DE FLUJO
// ===========================================================================================================================

console.log('---------------------- 1.1 Qué es una Iteración ----------------------');

/*
    1.1 Qué es una iteración:
        - Qué es y qué hace: Es cada ejecución individual o «paso» completo del cuerpo de un bucle; el ciclo completo es el conjunto de iteraciones desde que comienza hasta que termina.
        - Para qué sirve y cómo se utiliza: Permite diferenciar el proceso global de lo que ocurre en un turno concreto (por ejemplo, leer el elemento en la iteración 0, luego en la 1, etc.); en cada iteración se evalúan condiciones o se actualizan variables de estado.
        - En qué momento se utiliza y cuándo es recomendable usarlo: Ten claro el concepto de iteración al depurar bucles, usar break (salir del ciclo completo) o continue (saltar el resto de la iteración actual y pasar a la siguiente).
*/

console.log('---------- iteración, break y continue ----------');

// Cada vuelta del bucle es una iteración; continue salta una y break detiene el ciclo
console.log("---- iteración / continue / break ----");

const pasosProceso = ['inicio', 'omitir', 'procesar', 'cortar', 'fin'];
const registroIteraciones = [];

for (let i = 0; i < pasosProceso.length; i++) {
    const pasoActual = pasosProceso[i];
    if (pasoActual === 'omitir') {
        continue;
    }
    if (pasoActual === 'cortar') {
        break;
    }
    registroIteraciones.push(`iter-${i}:${pasoActual}`);
}

let cic_1 = registroIteraciones;
console.log(cic_1);

console.log('---------------------- 1.2 Condiciones de Terminación ----------------------');

/*
    1.2 Condiciones de terminación:
        - Qué es y qué hace: Es la expresión lógica o criterio de corte que determina cuándo un bucle debe dejar de ejecutarse; si la condición nunca se vuelve falsa (o nunca se alcanza un break/return), el ciclo no termina.
        - Para qué sirve y cómo se utiliza: Garantiza que el programa avance hacia un estado final predecible y seguro; se define en la cabecera del ciclo (condición de continuación) o mediante cláusulas explícitas de salida como break.
        - En qué momento se utiliza y cuándo es recomendable usarla: Diseña siempre la condición de terminación antes de escribir el cuerpo del bucle y verifica que las variables involucradas cambien en cada iteración hacia el punto de cierre.
*/

console.log('---------- condiciones de terminación ----------');

// Terminación por condición numérica y por límite de intentos
console.log("---- condición de parada ----");

let bateriaPorcentaje = 5;
let ciclosCarga = 0;
const maxCiclosSeguridad = 10;

while (bateriaPorcentaje < 100 && ciclosCarga < maxCiclosSeguridad) {
    bateriaPorcentaje += 35;
    if (bateriaPorcentaje > 100) {
        bateriaPorcentaje = 100;
    }
    ciclosCarga++;
}

let cic_2 = { bateriaPorcentaje, ciclosCarga };
console.log(cic_2);

// ===========================================================================================================================
// 2. TIPOS DE BUCLES FUNDAMENTALES (while, do...while, for)
// ===========================================================================================================================

console.log('---------------------- 2.1 Bucle while ----------------------');

/*
    2.1 while:
        - Qué es y qué hace: Evalúa la condición antes de cada iteración; si es verdadera (truthy), ejecuta el bloque y vuelve a comprobarla; si es falsa desde el inicio, el cuerpo se ejecuta 0 veces.
        - Para qué sirve y cómo se utiliza: Es ideal cuando la cantidad de repeticiones no se conoce de antemano y depende de una condición dinámica; se escribe while (condicion) { ... }.
        - En qué momento se utiliza y cuándo es recomendable usarla: Úsalo para reintentos, lectura hasta vaciar una cola o esperar una condición variable; asegúrate de actualizar la condición dentro del bloque.
*/

console.log('---------- bucle while ----------');

// Evaluación previa: puede ejecutarse 0 o más veces
console.log("---- while (condicion) ----");

let saldoDisponible = 100;
const costoTicket = 30;
let ticketsComprados = 0;

while (saldoDisponible >= costoTicket) {
    saldoDisponible -= costoTicket;
    ticketsComprados++;
}

let cic_3 = { ticketsComprados, saldoRestante: saldoDisponible };
console.log(cic_3);

console.log('---------------------- 2.2 Bucle do...while ----------------------');

/*
    2.2 do...while:
        - Qué es y qué hace: Ejecuta primero el bloque de código al menos una vez y luego evalúa la condición al final de la iteración para decidir si repite; si la condición es falsa, ya habrá corrido 1 vez.
        - Para qué sirve y cómo se utiliza: Sirve cuando una acción debe realizarse obligatoriamente al menos una vez antes de comprobar si se repite; se escribe do { ... } while (condicion);.
        - En qué momento se utiliza y cuándo es recomendable usarla: Úsalo en menús interactivos iniciales, validaciones que requieren un primer intento o procesos donde la primera ejecución siempre es necesaria.
*/

console.log('---------- bucle do...while ----------');

// Ejecución garantizada al menos una vez antes de evaluar la condición
console.log("---- do { ... } while (condicion) ----");

let intentoEnvio = 0;
let enviadoCorrectamente = false;

do {
    intentoEnvio++;
    enviadoCorrectamente = intentoEnvio >= 2;
} while (!enviadoCorrectamente && intentoEnvio < 5);

let cic_4 = { intentoEnvio, enviadoCorrectamente };
console.log(cic_4);

console.log('---------------------- 2.3 Bucle for Clásico ----------------------');

/*
    2.3 for:
        - Qué es y qué hace: Estructura compacta con tres partes en su cabecera —inicialización (se ejecuta una vez al inicio), condición (se evalúa antes de cada iteración) y actualización (se ejecuta al final de cada iteración)— seguida del bloque de código.
        - Para qué sirve y cómo se utiliza: Es la opción más clara cuando conoces el rango, el paso o el índice de iteración; se escribe for (let i = 0; i < limite; i++) { ... }.
        - En qué momento se utiliza y cuándo es recomendable usarla: Úsalo para conteos definidos, recorridos por índice con control de pasos (i += 2, i--) o cuando necesites break/continue con precisión de índice.
*/

console.log('---------- bucle for ----------');

// Inicialización, condición y actualización en cabecera
console.log("---- for (init; cond; step) ----");

const paresEncontrados = [];
for (let i = 0; i <= 10; i += 2) {
    paresEncontrados.push(i);
}

let cic_5 = paresEncontrados;
console.log(cic_5);

// ===========================================================================================================================
// 3. PATRONES HABITUALES DE ESTADO EN BUCLES (CONTADORES Y ACUMULADORES)
// ===========================================================================================================================

console.log('---------------------- 3.1 Contadores ----------------------');

/*
    3.1 Contadores:
        - Qué es y qué hace: Es una variable numérica que lleva la cuenta de cuántas veces ocurre un evento o cumple una condición dentro de un ciclo, incrementándose habitualmente de 1 en 1 (contador++ o contador += 1).
        - Para qué sirve y cómo se utiliza: Permite medir cantidades (cuántos aprobados, cuántos errores, cuántas vueltas); se inicializa en 0 antes del bucle y se incrementa cuando ocurre el suceso.
        - En qué momento se utiliza y cuándo es recomendable usarlos: Úsalos siempre que necesites contabilizar ocurrencias filtradas dentro de un recorrido.
*/

console.log('---------- contadores en ciclos ----------');

// Conteo de elementos que cumplen un criterio
console.log("---- contador = 0; contador++ ----");

const tiemposMs = [120, 480, 95, 610, 210];
let consultasLentas = 0;

for (let i = 0; i < tiemposMs.length; i++) {
    if (tiemposMs[i] > 300) {
        consultasLentas++;
    }
}

let cic_6 = consultasLentas;
console.log(cic_6);

console.log('---------------------- 3.2 Acumuladores ----------------------');

/*
    3.2 Acumuladores:
        - Qué es y qué hace: Es una variable que va agregando o combinando valores de forma progresiva a lo largo de las iteraciones (sumas, concatenaciones de texto, construcción de estructuras), habitualmente mediante operadores de asignación compuesta (+=).
        - Para qué sirve y cómo se utiliza: Sirve para construir un resultado consolidado a partir de múltiples pasos o elementos; se inicializa con un valor neutro adecuado (0 para sumas, '' para strings, etc.) antes del ciclo.
        - En qué momento se utiliza y cuándo es recomendable usarlos: Úsalos cuando necesites sumar totales, acumular puntos o construir un valor final progresivo; asegúrate de inicializar bien su valor base.
*/

console.log('---------- acumuladores en ciclos ----------');

// Acumulación progresiva de montos y texto
console.log("---- acumulador = 0; acumulador += valor ----");

const abonos = [15000, 25000, 10000];
let totalAbonado = 0;

for (let i = 0; i < abonos.length; i++) {
    totalAbonado += abonos[i];
}

let cic_7 = totalAbonado;
console.log(cic_7);

// ===========================================================================================================================
// 4. ANIDAMIENTO, RIESGOS Y ERRORES CLÁSICOS DE LÍMITES
// ===========================================================================================================================

console.log('---------------------- 4.1 Ciclos Anidados ----------------------');

/*
    4.1 Ciclos anidados:
        - Qué es y qué hace: Consiste en colocar un bucle dentro del cuerpo de otro bucle; por cada iteración del ciclo externo, el ciclo interno se ejecuta por completo (si el externo hace M vueltas y el interno N, el cuerpo interno corre M * N veces).
        - Para qué sirve y cómo se utiliza: Sirve para trabajar con estructuras bidimensionales o multi-nivel (matrices, tablas de filas y columnas, combinaciones); se recomienda usar nombres de variables distintos en cada nivel (por ejemplo, fila y col, o i y j).
        - En qué momento se utiliza y cuándo es recomendable usarlos: Úsalos para matrices, cuadrículas o relaciones pareadas; vigila su complejidad cuadrática o mayor (O(n²)) para no afectar el rendimiento con datos grandes.
*/

console.log('---------- ciclos anidados ----------');

// Recorrido de matriz (filas y columnas) con ciclos anidados
console.log("---- for externo + for interno ----");

const matrizNotas = [
    [4, 5],
    [3, 4]
];
const elementosMatriz = [];

for (let fila = 0; fila < matrizNotas.length; fila++) {
    for (let col = 0; col < matrizNotas[fila].length; col++) {
        elementosMatriz.push(matrizNotas[fila][col]);
    }
}

let cic_8 = elementosMatriz;
console.log(cic_8);

console.log('---------------------- 4.2 Ciclos Infinitos ----------------------');

/*
    4.2 Ciclos infinitos:
        - Qué es y qué hace: Ocurre cuando la condición de continuación de un bucle permanece siempre verdadera (o falta el cambio de variable / condición de salida), haciendo que el ciclo se repita indefinidamente y bloquee el hilo de ejecución o consuma recursos.
        - Para qué sirve y cómo se utiliza: En teoría, un bucle intencionalmente abierto (como un servidor o evento) requiere un mecanismo explícito de ruptura (break, return o señal externa); en código normal, un ciclo infinito es un error lógico que debe evitarse.
        - En qué momento se utiliza y cuándo es recomendable usarlos: Evítalos en bucles condicionales normales verificando siempre que la variable de control avance hacia la terminación y agregando guardas o topes de iteraciones cuando sea prudente.
*/

console.log('---------- prevención de ciclos infinitos ----------');

// Patrón seguro con avance de variable y tope de seguridad
console.log("---- avance garantizado / tope ----");

let pendienteCola = 3;
let vueltasSeguras = 0;

while (pendienteCola > 0 && vueltasSeguras < 50) {
    pendienteCola--;
    vueltasSeguras++;
}

let cic_9 = { pendienteCola, vueltasSeguras };
console.log(cic_9);

console.log('---------------------- 4.3 Errores de Límites (Off-by-One / Out of Bounds) ----------------------');

/*
    4.3 Errores de límites:
        - Qué es y qué hace: Son fallos comunes donde el índice o contador empieza o termina una unidad antes o después de lo correcto (off-by-one error), por ejemplo usar <= arr.length en lugar de < arr.length (accediendo a un índice inexistente que devuelve undefined) o empezar en 1 omitiendo el índice 0.
        - Para qué sirve y cómo se utiliza: Comprenderlos evita leer undefined fuera de rango, perder el primer/último elemento o hacer una iteración de más; al recorrer arrays de longitud N, los índices válidos van de 0 a N - 1, por lo que la condición estándar es i < arr.length.
        - En qué momento se utiliza y cuándo es recomendable usarlos: Revísalos siempre al definir rangos (< vs <=), índices iniciales (0 vs 1) y límites superiores/inferiores en bucles ascendentes y descendentes.
*/

console.log('---------- errores de límites (off-by-one) ----------');

// Límite correcto i < arr.length frente al error de usar <= arr.length
console.log("---- i < arr.length vs <= arr.length ----");

const itemsLista = ['A', 'B', 'C'];
const recorridosSeguros = [];

for (let i = 0; i < itemsLista.length; i++) {
    recorridosSeguros.push(itemsLista[i]);
}

let cic_10 = recorridosSeguros;
console.log(cic_10);

// ===========================================================================================================================
// 5. BUCLES DE RECORRIDO ESPECIALIZADOS EN JS Y TYPESCRIPT (for...of y for...in)
// ===========================================================================================================================

console.log('---------------------- 5.1 Bucles for...of y for...in ----------------------');

/*
    5.1 Bucles for...of y for...in:
        - Qué es y qué hace: for...of recorre los valores de objetos iterables (arrays, strings, Map, Set) de forma directa y soporta break/continue; for...in recorre las claves (property keys) enumerables de un objeto (incluyendo heredadas en cadena de prototipos, por lo que no se recomienda para arrays en lugar de for/for...of).
        - Para qué sirve y cómo se utiliza: for...of simplifica leer valores de colecciones iterables; for...in permite inspeccionar claves de objetos (combinado con Object.hasOwn() cuando haga falta).
        - En qué momento se utiliza y cuándo es recomendable usarlos: Usa for...of para iterar valores de arrays u otros iterables; para objetos planos, suele ser aún más claro y predecible usar Object.keys / Object.entries o for...in con Object.hasOwn().
*/

console.log('---------- for...of y for...in ----------');

// for...of sobre iterable y for...in sobre propiedades de objeto
console.log("---- for...of / for...in ----");

const etiquetasModulo = ['base', 'intermedio', 'avanzado'];
const mayusculas = [];

for (const etiqueta of etiquetasModulo) {
    mayusculas.push(etiqueta.toUpperCase());
}

let cic_11 = mayusculas;
console.log(cic_11);

const configuracion = { modo: 'estricto', reintentos: 3 };
const clavesConfig = [];

for (const clave in configuracion) {
    if (Object.hasOwn(configuracion, clave)) {
        clavesConfig.push(clave);
    }
}

let cic_12 = clavesConfig;
console.log(cic_12);