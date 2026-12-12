console.log('--------------------------------- OPERADORES ---------------------------------');

/*
¿Qué son los Operadores?:
- Son símbolos o palabras clave especiales que indican al programa qué operación realizar sobre uno o más valores u operandos, produciendo un resultado o modificando un estado a partir de los datos involucrados.

*/

console.log();

// ===========================================================================================================================
// 1. OPERADORES PRINCIPALES (Uso Diario y Esencial)
// ===========================================================================================================================

console.log('---------------------- Operadores de Asignación ----------------------');

/*
    1.1 Operadores de Asignación (=, +=, -=, *=, /=, %=, **=):
        - Qué son y qué hacen: Guardan un valor en una variable (=) o actualizan su valor aplicando una operación matemática al mismo tiempo (como sumar con += o restar con -=).
        - Para qué funcionan y cuándo se usan: Sirven para inicializar variables, actualizar contadores, acumular totales en carritos o modificar estados en bucles.
        - Cuándo es recomendable usarlos: Siempre que necesites guardar o actualizar un dato; usa los compuestos (+=, -=) para escribir código más limpio en lugar de repetir la variable (total = total + precio).
*/

console.log('---------- Asignacion Simple ----------');

// Asignacion Simple
console.log("---- = ----");

let opa_1 = 'Hola';
console.log(opa_1);

console.log('---------- Asignacion Aritmetica Compuesta ----------');

// Asignacion de Aritmetica Compuesta

// Asignacion de Adicion
console.log("---- += ----");

let opa_2 = 4;
opa_2 += 5;
console.log(opa_2);

// Asignacion de Resta 
console.log("---- -= ----");

let opa_3 = 10;
opa_3 -= 5;
console.log(opa_3);

// Asignacion de Multiplicacion
console.log("---- *= ----");

let opa_4 = 5;
opa_4 *= 2;
console.log(opa_4);

// Asignacion de Division
console.log("---- /= ----");

let opa_5 = 10;
opa_5 /= 2;
console.log(opa_5);

// Asignacion de Residuo
console.log("---- %= ----");

let opa_6 = 10;
opa_6 %= 5;
console.log(opa_6);

// Asignacion de Exponenciacion
console.log("---- **= ----");

let opa_7 = 4;
opa_7 **= 2;
console.log(opa_7);

console.log('---------- Asignacion Logica Compuesta ----------');

// Asignacion Logica Compuesta

// AND Logico
console.log("---- &&= ----");

let opa_8 = 3;
opa_8 &&= 5;
console.log(opa_8);

// OR Logico
console.log("---- ||= ----");

let opa_9 = 5 
opa_9 ||= 6;
console.log(opa_9);

// ANULACION Logica
console.log("---- ??= ----");

let opa_10 = null;
opa_10 ??= 'Hola';
console.log(opa_10)

console.log('---------- Asignacion a Bits ----------');
/*
    Bit a Bit / Bitwise    
    
    - El término bit a bit significa que el lenguaje toma los números involucrados, los representa como secuencias de ceros y unos en formato binario de 32 bits y evalúa cada posición binaria (0 o 1) de forma independiente según la regla lógica o de desplazamiento del operador, guardando finalmente el resultado numérico en la variable. Es una operación directa a nivel de representación binaria que actúa sobre cada bit por separado en lugar de tratar al número como una cantidad decimal completa.
*/

// Asignacion a Bits / Bitwise Compuesta

// AND a Bits
console.log("---- &= ----");

let opa_11 = 12; 
opa_11 &= 0b1010;
console.log(opa_11);

// OR a Bits
console.log("---- |= ----");

let opa_12 = 0b1100; 
opa_12 |= 10; 
console.log(opa_12);

// XOR a Bits 
console.log("---- ^= ----");

let opa_13 = 12; 
opa_13 ^= 0b1010; 
console.log(opa_13);

// Desplazamiento a la Izquierda
console.log("---- <<= ----");

let opa_14 = 0b0011;
opa_14 <<= 2; 
console.log(opa_14);

// Desplazamiento a la Derecha
console.log("---- >>= ----");

let opa_15 = -16; 
opa_15 >>= 0b10; 
console.log(opa_15);

// Desplazamiento con Signo
console.log("---- >>>= ----");

let opa_16 = 0b10000; 
opa_16 >>>= 2; 
console.log(opa_16);

console.log('---------------------- Operadores Aritmeticos ----------------------');

/*
    1.2 Operadores Aritméticos (+, -, *, /, %, **):
        - Qué son y qué hacen: Realizan operaciones matemáticas básicas: suma (+), resta (-), multiplicación (*), división (/), residuo o módulo (%) y potencia (**).
        - Para qué funcionan y cuándo se usan: Funcionan para cualquier cálculo numérico (precios, impuestos, promedios, porcentajes). El módulo (%) es muy útil para saber si un número es par/impar (n % 2 === 0) o crear ciclos repetitivos.
        - Cuándo es recomendable usarlos: Cuando trabajes con valores numéricos puros; ten cuidado con el signo + si uno de los valores es texto, porque en ese caso concatenará en vez de sumar.
*/

console.log('---------- Suma ----------');

// Suma
console.log("---- + ----");

let opa_17 = 10 + 5;
console.log(opa_17);

console.log('---------- Resta ----------');

// Resta
console.log("---- - ----");

let opa_18 = 20 - 7;
console.log(opa_18);

console.log('---------- Multiplicación ----------');

// Multiplicación
console.log("---- * ----");

let opa_19 = 6 * 4;
console.log(opa_19);

console.log('---------- División ----------');

// División
console.log("---- / ----");

let opa_20 = 25 / 5;
console.log(opa_20);

console.log('---------- Residuo o Módulo ----------');

// Residuo o Módulo
console.log("---- % ----");

let opa_21 = 17 % 4;
console.log(opa_21);

console.log('---------- Exponenciación ----------');

// Exponenciación
console.log("---- ** ----");

let opa_22 = 2 ** 5;
console.log(opa_22);

console.log('---------------------- Operadores de Comparacion ----------------------');

/*
    1.3 Operadores de Comparación (===, !==, <, >, <=, >=, ==, !=):
        - Qué son y qué hacen: Comparan dos valores entre sí y siempre devuelven un resultado booleano (true o false).
        - Para qué funcionan y cuándo se usan: Sirven para tomar decisiones en condicionales (if), validar formularios, filtrar listas o detener bucles.
        - Cuándo es recomendable usarlos: Usa SIEMPRE igualdad estricta (===) y desigualdad estricta (!==) porque comparan valor y tipo sin hacer conversiones raras; evita == y != salvo casos muy específicos.
*/

console.log('---------- Igualdad Estricta ----------');

// Igualdad Estricta
console.log("---- === ----");

let opa_23 = 10 === 10;
console.log(opa_23);

console.log('---------- Desigualdad Estricta ----------');

// Desigualdad Estricta
console.log("---- !== ----");

let opa_24 = 10 !== '10';
console.log(opa_24);

console.log('---------- Menor Que ----------');

// Menor Que
console.log("---- < ----");

let opa_25 = 5 < 8;
console.log(opa_25);

console.log('---------- Mayor Que ----------');

// Mayor Que
console.log("---- > ----");

let opa_26 = 12 > 7;
console.log(opa_26);

console.log('---------- Menor o Igual Que ----------');

// Menor o Igual Que
console.log("---- <= ----");

let opa_27 = 6 <= 6;
console.log(opa_27);

console.log('---------- Mayor o Igual Que ----------');

// Mayor o Igual Que
console.log("---- >= ----");

let opa_28 = 9 >= 15;
console.log(opa_28);

console.log('---------- Igualdad No Estricta ----------');

// Igualdad No Estricta
console.log("---- == ----");

let opa_29 = 5 == '5';
console.log(opa_29);

console.log('---------- Desigualdad No Estricta ----------');

// Desigualdad No Estricta
console.log("---- != ----");

let opa_30 = 5 != '5';
console.log(opa_30);

console.log('---------------------- Operadores Lógicos ----------------------');

/*
    1.4 Operadores Lógicos (&&, ||, !):
        - Qué son y qué hacen: Combinan o invierten condiciones booleanas: AND (&&) exige que ambas condiciones sean verdaderas, OR (||) exige que al menos una lo sea, y NOT (!) invierte true a false y viceversa.
        - Para qué funcionan y cuándo se usan: Funcionan para validar múltiples reglas a la vez (ej: usuario autenticado && tiene permisos) o establecer valores alternativos.
        - Cuándo es recomendable usarlos: Para reglas de negocio con varias condiciones; para valores por defecto, prefiere ?? si 0 o "" son valores válidos.
*/

console.log('---------- AND Lógico ----------');

// AND Lógico
console.log("---- && ----");

let opa_31 = true && false;
console.log(opa_31);

console.log('---------- OR Lógico ----------');

// OR Lógico
console.log("---- || ----");

let opa_32 = false || 'Activo';
console.log(opa_32);

console.log('---------- NOT Lógico ----------');

// NOT Lógico
console.log("---- ! ----");

let opa_33 = !false;
console.log(opa_33);

console.log('---------------------- Operador de Fusión Nula ----------------------');

/*
    1.5 Operador de Fusión Nula / Nullish Coalescing (??):
        - Qué son y qué hacen: Evalúa el valor de la izquierda y solo devuelve el de la derecha si el primero es null o undefined.
        - Para qué funcionan y cuándo se usan: Sirve para asignar valores por defecto seguros cuando un dato opcional viene vacío o no existe.
        - Cuándo es recomendable usarlos: Siempre que necesites un valor de respaldo y quieras respetar valores falsy válidos como el número 0, false o un texto vacío "".
*/

console.log('---------- Fusión Nula ----------');

// Fusión Nula con null
console.log("---- ?? (null) ----");

let opa_34 = null ?? 'Valor por defecto';
console.log(opa_34);

// Fusión Nula respetando 0
console.log("---- ?? (0) ----");

let opa_35 = 0 ?? 100;
console.log(opa_35);

console.log('---------------------- Operadores de Encadenamiento Opcional / Opciona Chaining ----------------------');

/*
    1.6 Operador de Encadenamiento Opcional / Optional Chaining (?.):
        - Qué son y qué hacen: Permite leer propiedades profundas de un objeto, elementos de un array o llamar funciones sin lanzar error si algún nivel intermedio es null o undefined (devuelve undefined en su lugar).
        - Para qué funcionan y cuándo se usan: Se usa al leer respuestas de APIs, configuraciones opcionales o datos incompletos (ej: usuario?.perfil?.ciudad).
        - Cuándo es recomendable usarlos: Siempre que accedas a propiedades anidadas que no tengas 100% garantizado que existan en tiempo de ejecución.
*/

console.log('---------- Encadenamiento Opcional ----------');

// Acceso seguro a propiedad inexistente
console.log("---- ?. (propiedad) ----");

const perfilBase = { nombre: 'Ana' };
let opa_36 = perfilBase?.direccion?.ciudad;
console.log(opa_36);

// Llamada segura a método opcional
console.log("---- ?. (método) ----");

let opa_37 = perfilBase?.saludar?.();
console.log(opa_37);

console.log('---------------------- Operador Condicional Ternario ----------------------');

/*
    1.7 Operador Condicional Ternario (condicion ? siTrue : siFalse):
        - Qué son y qué hacen: Es una forma compacta de escribir un if / else en una sola línea que devuelve uno de dos valores según se cumpla o no la condición.
        - Para qué funcionan y cuándo se usan: Funciona muy bien para asignar valores dinámicos a una const, mostrar mensajes cortos o renderizar estados en interfaces (ej: activo ? "En línea" : "Desconectado").
        - Cuándo es recomendable usarlos: Solo cuando la condición y ambos resultados sean cortos y fáciles de leer; si hay lógica compleja o ternarios anidados, usa un if / else tradicional.
*/

console.log('---------- Condicional Ternario ----------');

// Ternario
console.log("---- ? : ----");

let edadUsuario = 19;
let opa_38 = edadUsuario >= 18 ? 'Mayor de edad' : 'Menor de edad';
console.log(opa_38);


console.log('---------------------- Operadores de Propagación y Resto / Spread y Rest ----------------------');

/*
    1.8 Operador de Propagación y Resto / Spread y Rest (...):
        - Qué son y qué hacen: Los tres puntos (...) tienen dos funciones según dónde se usen: como Spread expanden los elementos de un array u objeto, y como Rest agrupan varios elementos sueltos en uno solo.
        - Para qué funcionan y cuándo se usan: Spread se usa para clonar o combinar arrays y objetos sin mutar los originales; Rest se usa en parámetros de funciones (...args) o al desestructurar para capturar el resto de datos.
        - Cuándo es recomendable usarlos: Siempre que necesites copiar o mezclar objetos/arrays de forma inmutable o recibir una cantidad variable de argumentos en una función.
*/

console.log('---------- Spread (Propagación) ----------');

// Spread en array
console.log("---- ... (spread) ----");

const baseNumeros = [1, 2];
let opa_39 = [...baseNumeros, 3, 4];
console.log(opa_39);

console.log('---------- Rest (Resto) ----------');

// Rest en desestructuración de array
console.log("---- ... (rest) ----");

const [primero, ...opa_40] = [10, 20, 30, 40];
console.log(primero);
console.log(opa_40);

console.log('---------------------- Operadores de Tipo e Instancia ----------------------');

/*
    1.9 Operadores de Tipo e Instancia (typeof, instanceof):
        - Qué son y qué hacen: typeof devuelve una cadena indicando el tipo primitivo de un dato ("string", "number", "boolean", "object", "function", "undefined"), mientras instanceof verifica si un objeto fue creado a partir de una clase o constructor específico.
        - Para qué funcionan y cuándo se usan: Sirven para validar tipos en tiempo de ejecución cuando recibes datos externos o desconocidos (como respuestas de API o errores en try/catch).
        - Cuándo es recomendable usarlos: Cuando necesites comprobar el tipo real de un dato antes de operarlo (por ejemplo, verificar error instanceof Error).
*/

console.log('---------- typeof ----------');

// typeof
console.log("---- typeof ----");

let opa_41 = typeof 'JavaScript';
console.log(opa_41);

console.log('---------- instanceof ----------');

// instanceof
console.log("---- instanceof ----");

const fechaActual = new Date();
let opa_42 = fechaActual instanceof Date;
console.log(opa_42);


// ===========================================================================================================================
// 2. OPERADORES SECUNDARIOS (Uso Específico, Avanzado o Complementario)
// ===========================================================================================================================

console.log('---------------------- Operadores de  Incremento y Decremento ----------------------');

/*
    2.1 Operadores de Incremento y Decremento (++, --):
        - Qué son y qué hacen: Suman 1 (++) o restan 1 (--) a una variable numérica; pueden ir antes (++x, incrementa y luego devuelve) o después (x++, devuelve y luego incrementa).
        - Para qué funcionan y cuándo se usan: Se usan principalmente en contadores de ciclos for clásicos o conteos simples.
        - Cuándo es recomendable usarlos: En encabezados de bucles for tradicionales; fuera de ahí, suele ser más claro escribir contador += 1 para evitar confusiones entre prefijo y postfijo.
*/

console.log('---------- Incremento ----------');

// Incremento
console.log("---- ++ ----");

let opa_43 = 5;
opa_43++;
console.log(opa_43);

console.log('---------- Decremento ----------');

// Decremento
console.log("---- -- ----");

let opa_44 = 5;
opa_44--;
console.log(opa_44);

console.log('---------------------- Operadores de Asignación Lógica Compuesta ----------------------');

/*
    2.2 Operadores de Asignación Lógica (&&=, ||=, ??=):
        - Qué son y qué hacen: Combinan una comprobación lógica con una asignación: &&= asigna solo si la variable es truthy, ||= si es falsy, y ??= solo si es null o undefined.
        - Para qué funcionan y cuándo se usan: Sirven para rellenar propiedades faltantes en objetos de configuración o actualizar valores condicionales sin escribir un if completo.
        - Cuándo es recomendable usarlos: Especialmente ??= cuando quieras inicializar una propiedad opcional únicamente si aún no tiene valor.
*/

console.log('---------- AND Lógico Compuesto ----------');

// AND Lógico Compuesto
console.log("---- &&= ----");

let opa_45 = 1;
opa_45 &&= 10;
console.log(opa_45);

console.log('---------- OR Lógico Compuesto ----------');

// OR Lógico Compuesto
console.log("---- ||= ----");

let opa_46 = '';
opa_46 ||= 'Predeterminado';
console.log(opa_46);

console.log('---------- Fusión Nula Compuesta ----------');

// Fusión Nula Compuesta
console.log("---- ??= ----");

let opa_47 = undefined;
opa_47 ??= 'Inicializado';
console.log(opa_47);

console.log('---------------------- Operadores de Desestructuración ----------------------');

/*
    2.3 Operadores de Desestructuración (patrones con =, :, ...):
        - Qué son y qué hacen: Permiten extraer propiedades de objetos o posiciones de arrays directamente en variables individuales en una sola instrucción, incluso asignando alias (:) o valores por defecto (=).
        - Para qué funcionan y cuándo se usan: Se usan constantemente al leer propiedades de objetos grandes, recibir parámetros en funciones o trabajar con respuestas JSON.
        - Cuándo es recomendable usarlos: Siempre que necesites sacar 2 o más datos de un objeto o array y quieras evitar repetir obj.propiedad una y otra vez.
*/

console.log('---------- Desestructuración de Objeto ----------');

// Desestructuración de Objeto con valor por defecto
console.log("---- { prop = def } ----");

const configSistema = { tema: 'oscuro' };
let { tema: opa_48, modo: opa_49 = 'normal' } = configSistema;
console.log(opa_48);
console.log(opa_49);

console.log('---------- Desestructuración de Array ----------');

// Desestructuración de Array
console.log("---- [ a, b ] ----");

let [opa_50, opa_51] = ['Rojo', 'Azul'];
console.log(opa_50);
console.log(opa_51);

console.log('---------------------- Operadores de Cadena y Concatenación ----------------------');

/*
    2.4 Operadores de Cadena y Concatenación (+, +=, Template Literals ``):
        - Qué son y qué hacen: Unen textos entre sí; + y += juntan cadenas, mientras las comillas invertidas (``) permiten incrustar expresiones con ${}.
        - Para qué funcionan y cuándo se usan: Sirven para construir mensajes dinámicos, rutas URL o textos formateados.
        - Cuándo es recomendable usarlos: Prefiere siempre los Template Literals (`Hola ${nombre}`) sobre el operador + para unir textos y variables, ya que son mucho más legibles y menos propensos a errores.
*/

console.log('---------- Concatenación ----------');

// Concatenación con +
console.log("---- + ----");

let opa_52 = 'Hola ' + 'Mundo';
console.log(opa_52);

console.log('---------- Concatenación Compuesta ----------');

// Concatenación con +=
console.log("---- += ----");

let opa_53 = 'JS';
opa_53 += ' + TS';
console.log(opa_53);

console.log('---------- Template Literals ----------');

// Template Literal
console.log("---- `` ----");

const lenguajeBase = 'TypeScript';
let opa_54 = `Aprendiendo ${lenguajeBase}`;
console.log(opa_54);

console.log('---------------------- Operadores de Propiedad y Objeto ----------------------');

/*
    2.5 Operadores de Propiedad y Objeto (in, delete):
        - Qué son y qué hacen: in comprueba si una propiedad existe dentro de un objeto (incluyendo su cadena de prototipos) devolviendo true/false; delete elimina una propiedad de un objeto.
        - Para qué funcionan y cuándo se usan: in se usa para verificar claves en objetos o estrechar tipos en TypeScript; delete para quitar campos antes de enviar o guardar un objeto.
        - Cuándo es recomendable usarlos: Usa in cuando necesites saber si una clave existe (incluso si su valor es undefined); evita delete en código crítico de rendimiento y prefiere crear un nuevo objeto sin esa propiedad usando desestructuración (...resto).
*/

console.log('---------- Operador in ----------');

// Comprobar existencia de propiedad con in
console.log("---- in ----");

const fichaProducto = { id: 101, stock: 0 };
let opa_55 = 'stock' in fichaProducto;
console.log(opa_55);

console.log('---------- Operador delete ----------');

// Eliminar propiedad de un objeto con delete
console.log("---- delete ----");

const borrador = { titulo: 'Nota', temporal: true };
let opa_56 = delete borrador.temporal;
console.log(opa_56);
console.log(borrador);

console.log('---------------------- Operadores de Instanciación y Asincronía ----------------------');

/*
    2.6 Operadores de Instanciación y Asincronía (new, await, yield / yield*):
- Qué son y qué hacen: new crea una nueva instancia a partir de una clase o función constructora; await pausa una función async hasta que una Promise se resuelva; yield / yield* pausan o delegan valores en funciones generadoras.
- Para qué funcionan y cuándo se usan: new se usa con estructuras como new Map(), new Set(), new Date() o clases propias; await para peticiones HTTP, lectura de archivos o consultas a bases de datos.
- Cuándo es recomendable usarlos: Siempre que instancies clases integradas/propias (new) o manejes operaciones asíncronas modernas (await en lugar de encadenar muchos .then()).
*/

console.log('---------- Instanciación new ----------');

// Instanciar objeto con new
console.log("---- new ----");

let opa_57 = new Set([1, 2, 2, 3]);
console.log(opa_57);

console.log('---------- Espera Asíncrona await ----------');

// Esperar resolución de promesa con await
console.log("---- await ----");

async function obtenerSaludo() {
    let opa_58 = await Promise.resolve('Listo');
    console.log(opa_58);
}
obtenerSaludo();

console.log('---------- Generador yield ----------');

// Emitir valor en función generadora con yield
console.log("---- yield ----");

function* secuenciaSimple() {
    yield 'Paso 1';
    yield 'Paso 2';
}
const generador = secuenciaSimple();
let opa_59 = generador.next().value;
console.log(opa_59);

console.log('---------------------- Operadores de Exclusivos de TypeScript ----------------------');

/*
    2.7 Operadores Exclusivos de TypeScript (as, satisfies, !):
        - Qué son y qué hacen: as fuerza o indica al compilador que trate un valor con cierto tipo (type assertion); satisfies valida que un objeto cumpla con un tipo sin perder su inferencia exacta; ! (non-null assertion) asegura al compilador que un valor no es null ni undefined.
        - Para qué funcionan y cuándo se usan: Sirven exclusivamente en tiempo de compilación de TypeScript para ayudar al verificador de tipos (no existen en JavaScript puro).
        - Cuándo es recomendable usarlos: Usa satisfies con frecuencia para validar configuraciones manteniendo autocompletado exacto; usa as y ! con moderación solo cuando tengas certeza absoluta de que el dato es válido.
*/

console.log('---------- Aserción de Tipo as ----------');

// Aserción de tipo en TypeScript
console.log("---- as ----");

const entradaDesconocida = '12345';
let opa_60 = entradaDesconocida; // En TS: entradaDesconocida as string
console.log(opa_60);

console.log('---------- Validación satisfies ----------');

// Validación con satisfies en TypeScript
console.log("---- satisfies ----");

const ajustesApp = { puerto: 3000 }; // En TS: { puerto: 3000 } satisfies Record<string, number>
let opa_61 = ajustesApp.puerto;
console.log(opa_61);

console.log('---------- Aserción No Nula ! ----------');

// Aserción no nula en TypeScript
console.log("---- ! ----");

const posibleTexto = 'Activo';
let opa_62 = posibleTexto; // En TS: posibleTexto!
console.log(opa_62);

console.log('---------------------- Operadores de Bits ----------------------');

/*
    2.8 Operadores de Bits / Bitwise (&, |, ^, ~, <<, >>, >>> y sus asignaciones &=, |=, etc.):
- Qué son y qué hacen: Convierten los números a enteros binarios de 32 bits y operan bit por bit (AND, OR, XOR, NOT y desplazamientos de bits).
- Para qué funcionan y cuándo se usan: Se usan en programación de bajo nivel, manejo de permisos mediante banderas (bitmasks), gráficos, compresión, criptografía o protocolos binarios.
- Cuándo es recomendable usarlos: Únicamente en algoritmos matemáticos, gráficos o sistemas de permisos por bits; no los uses en lógica de negocio normal porque hacen el código difícil de leer.
*/

console.log('---------- AND a Bits ----------');

// AND a Bits
console.log("---- & ----");

let opa_63 = 12 & 0b1010;
console.log(opa_63);

console.log('---------- OR a Bits ----------');

// OR a Bits
console.log("---- | ----");

let opa_64 = 0b1100 | 10;
console.log(opa_64);

console.log('---------- XOR a Bits ----------');

// XOR a Bits
console.log("---- ^ ----");

let opa_65 = 12 ^ 0b1010;
console.log(opa_65);

console.log('---------- NOT a Bits ----------');

// NOT a Bits (invierte todos los bits de 32 bits)
console.log("---- ~ ----");

let opa_66 = ~5;
console.log(opa_66);

console.log('---------- Desplazamiento Izquierda ----------');

// Desplazamiento a la Izquierda
console.log("---- << ----");

let opa_67 = 0b0011 << 2;
console.log(opa_67);

console.log('---------- Desplazamiento Derecha con Signo ----------');

// Desplazamiento a la Derecha con Signo
console.log("---- >> ----");

let opa_68 = -16 >> 0b10;
console.log(opa_68);

console.log('---------- Desplazamiento Derecha Sin Signo ----------');

// Desplazamiento a la Derecha Sin Signo
console.log("---- >>> ----");

let opa_69 = 0b10000 >>> 2;
console.log(opa_69);

console.log('---------------------- Operador Coma ----------------------');

/*
    2.9 Operador Coma (,):
        - Qué son y qué hacen: Evalúa varias expresiones separadas por coma de izquierda a derecha y devuelve únicamente el resultado de la última expresión.
        - Para qué funcionan y cuándo se usan: Su uso más común y legítimo es actualizar múltiples variables en el encabezado de un ciclo for (ej: for (let i = 0, j = 10; i < j; i++, j--)).
        - Cuándo es recomendable usarlos: Solo dentro de encabezados de bucles for complejos; evítalo en expresiones normales porque reduce mucho la claridad del código.
*/

console.log('---------- Operador Coma ----------');

// Operador Coma
console.log("---- , ----");

let opa_70 = (1 + 2, 10 + 20);
console.log(opa_70);

console.log("----------------------------------");