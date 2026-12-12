// Condicionales

/*
    Los condicionales son estructuras de control que evalúan si una expresión o condición es verdadera o falsa para decidir qué bloque de código ejecutar y cuál omitir. Sirven para que un programa tome decisiones dinámicas y reaccione de forma distinta según los datos, el estado de la aplicación o las acciones del usuario en lugar de ejecutar siempre las mismas líneas en orden lineal. En términos de significado, representan bifurcaciones lógicas del tipo «si se cumple esta regla, haz esto; de lo contrario, haz aquello o evalúa otra alternativa». Se usan en el momento en que el flujo del programa depende de criterios o comprobaciones, como validar formularios, verificar permisos, controlar estados de sesión, aplicar reglas de negocio o manejar errores y casos límite. En JavaScript y TypeScript esto se expresa principalmente mediante if, else if y else para evaluar condiciones booleanas o expresiones truthy/falsy, o mediante switch cuando se compara una misma expresión contra múltiples valores concretos.
*/

// Tipos de Condicionales 

// ===========================================================================================================================
// 1. CONDICIONALES DE BLOQUE (if / else)
// ===========================================================================================================================

console.log('---------------------- 1.1 Condicional if ----------------------');

/*
    1.1 Condicional if (if (condicion) { ... }):
        - Qué es y qué hace: Evalúa una condición y ejecuta el bloque de código interno únicamente si el resultado es truthy; si es falsy, lo salta sin hacer nada.
        - Para qué sirve y cómo se utiliza: Sirve para ejecutar acciones opcionales o guardar retornos tempranos (guard clauses); se escribe la palabra if, la condición entre paréntesis () y el cuerpo entre llaves {}.
        - En qué momento se utiliza y cuándo es recomendable usarla: Úsala cuando solo necesites actuar si se cumple una condición (por ejemplo, mostrar una alerta o detener una función si falta un dato) y no haya una acción alternativa obligatoria.
*/

console.log('---------- if simple ----------');

// if simple
console.log("---- if ----");

let opa_71 = 'Sin acceso';
const tieneToken = true;

if (tieneToken) {
    opa_71 = 'Acceso concedido';
}

console.log(opa_71);

console.log('---------------------- 1.2 Condicional if ... else ----------------------');

/*
    1.2 Condicional if ... else (if (condicion) { ... } else { ... }):
        - Qué es y qué hace: Bifurca el flujo en dos caminos mutuamente excluyentes: ejecuta el primer bloque si la condición es truthy y el bloque else si es falsy.
        - Para qué sirve y cómo se utiliza: Sirve para resolver situaciones de dos opciones (verdadero o falso, válido o inválido); se coloca else inmediatamente después de la llave de cierre del if.
        - En qué momento se utiliza y cuándo es recomendable usarla: Úsala cuando siempre deba ejecutarse una de dos alternativas y la lógica sea lo suficientemente amplia o clara para un bloque completo.
*/

console.log('---------- if ... else ----------');

// if ... else
console.log("---- if / else ----");

const saldoDisponible = 40;
const costoProducto = 60;
let opa_72;

if (saldoDisponible >= costoProducto) {
    opa_72 = 'Compra aprobada';
} else {
    opa_72 = 'Saldo insuficiente';
}

console.log(opa_72);

console.log('---------------------- 1.3 Condicional if ... else if ... else ----------------------');

/*
    1.3 Condicional if ... else if ... else:
        - Qué es y qué hace: Evalúa múltiples condiciones en orden secuencial de arriba hacia abajo; ejecuta el primer bloque cuya condición sea truthy y omite el resto, cayendo en else si ninguna coincide.
        - Para qué sirve y cómo se utiliza: Sirve para clasificar valores en rangos o evaluar varias reglas distintas; se encadenan bloques else if entre el if inicial y el else final opcional.
        - En qué momento se utiliza y cuándo es recomendable usarla: Úsala cuando las condiciones dependan de comparaciones distintas (como mayor/menor, combinaciones lógicas o rangos numéricos) y el orden de evaluación importe.
*/

console.log('---------- if ... else if ... else ----------');

// if ... else if ... else
console.log("---- if / else if / else ----");

const puntuacion = 84;
let opa_73;

if (puntuacion >= 90) {
    opa_73 = 'Excelente';
} else if (puntuacion >= 70) {
    opa_73 = 'Aprobado';
} else {
    opa_73 = 'Reprobado';
}

console.log(opa_73);

// ===========================================================================================================================
// 2. CONDICIONAL MÚLTIPLE (switch)
// ===========================================================================================================================

console.log('---------------------- 2.1 Condicional switch ----------------------');

/*
    2.1 Condicional switch (switch (expresion) { case valor: ... break; default: ... }):
        - Qué es y qué hace: Evalúa una expresión una sola vez y la compara mediante igualdad estricta (===) contra distintas etiquetas case, ejecutando las sentencias asociadas hasta encontrar break o salir del bloque.
        - Para qué sirve y cómo se utiliza: Sirve para despachar acciones según un estado, comando o tipo concreto; cada rama suele cerrarse con break para evitar la caída en cascada (fall-through) hacia el siguiente case, y default actúa como respaldo final.
        - En qué momento se utiliza y cuándo es recomendable usarla: Úsala cuando tengas 3 o más valores discretos conocidos sobre una misma variable o expresión (por ejemplo, roles, estados de pedido o tipos de evento) y quieras evitar una cadena larga de === con else if.
*/

console.log('---------- switch ----------');

// switch con case, break y default
console.log("---- switch ----");

const estadoPedido = 'enviado';
let opa_74;

switch (estadoPedido) {
    case 'pendiente':
        opa_74 = 'Preparando orden';
        break;
    case 'enviado':
    case 'en_camino':
        opa_74 = 'En tránsito hacia el destino';
        break;
    case 'entregado':
        opa_74 = 'Pedido completado';
        break;
    default:
        opa_74 = 'Estado desconocido';
        break;
}

console.log(opa_74);

// ===========================================================================================================================
// 3. OPERADOR CONDICIONAL TERNARIO (? :)
// ===========================================================================================================================

console.log('---------------------- 3.1 Operador Condicional Ternario ----------------------');

/*
    3.1 Operador Condicional Ternario (condicion ? expresionSiTrue : expresionSiFalse):
        - Qué es y qué hace: Evalúa la condición antes de ? y devuelve el resultado de la expresión izquierda si es truthy, o el de la expresión derecha si es falsy.
        - Para qué sirve y cómo se utiliza: Sirve para elegir entre dos valores dentro de una asignación, un return o una expresión sin abrir bloques if/else; requiere sus tres partes (condición, ? y :).
        - En qué momento se utiliza y cuándo es recomendable usarla: Úsala para decisiones cortas y directas (como asignar un texto, clase o valor por defecto simple); evita anidar múltiples ternarios si complica la lectura.
*/

console.log('---------- Operador Ternario ----------');

// Condicional ternario
console.log("---- ? : ----");

const esSuscriptor = true;
let opa_75 = esSuscriptor ? 'Envío gratis' : 'Tarifa estándar';

console.log(opa_75);

// ===========================================================================================================================
// 4. CONDICIONALES IMPLÍCITOS POR CORTOCIRCUITO Y FUSIÓN NULA (&&, ||, ??)
// ===========================================================================================================================

console.log('---------------------- 4.1 Cortocircuito Lógico (&& y ||) y Fusión Nula (??) ----------------------');

/*
    4.1 Cortocircuito Lógico (&&, ||) y Fusión Nula (??):
        - Qué son y qué hacen: Son evaluaciones condicionales implícitas con cortocircuito: && devuelve el segundo valor solo si el primero es truthy; || devuelve el primero si es truthy o el segundo si es falsy; ?? devuelve el segundo solo si el primero es null o undefined.
        - Para qué sirven y cómo se utiliza: Sirven para expresar condiciones o valores de respaldo de forma concisa sin escribir if completos; se colocan entre dos expresiones donde la evaluación se detiene en cuanto se conoce el resultado.
        - En qué momento se utiliza y cuándo es recomendable usarla: Usa && para condiciones encadenadas o ejecuciones condicionadas a un valor truthy; usa ?? cuando quieras respaldar únicamente null o undefined conservando 0, "" o false; usa || solo cuando quieras tratar cualquier valor falsy como ausente.
*/

console.log('---------- Cortocircuito AND (&&) ----------');

// Cortocircuito con &&
console.log("---- && ----");

const usuarioActivo = true;
let opa_76 = usuarioActivo && 'Panel disponible';

console.log(opa_76);

console.log('---------- Cortocircuito OR (||) ----------');

// Cortocircuito con ||
console.log("---- || ----");

const nombreIngresado = '';
let opa_77 = nombreIngresado || 'Anónimo';

console.log(opa_77);

console.log('---------- Fusión Nula (??) ----------');

// Condicional por fusión nula con ??
console.log("---- ?? ----");

const reintentosConfigurados = 0;
let opa_78 = reintentosConfigurados ?? 3;

console.log(opa_78);