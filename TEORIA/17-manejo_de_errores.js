console.log('---------------------- Manejo de Errores en JavaScript y TypeScript ----------------------');

// Manejo de Errores (Exception Handling)

/*
    El manejo de errores en JavaScript y TypeScript es el conjunto de mecanismos y estructuras del lenguaje para detectar, lanzar, interceptar y gestionar fallos o condiciones excepcionales que ocurren durante la ejecución de un programa. Sirve para evitar que un fallo inesperado detenga toda la aplicación sin control, validar reglas de negocio o entradas inválidas, liberar recursos abiertos y ofrecer mensajes o rutas de recuperación claras. En términos de significado, un error representa una ruptura del flujo normal de ejecución causada por un dato inválido, un estado inesperado, una operación imposible o un fallo externo; atraparlo («catch») implica asumir el control de esa falla de forma explícita en lugar de ignorarla en silencio. Se utiliza siempre que haya operaciones propensas a fallar (parseo, validaciones, acceso a datos, red, asincronía o contratos estrictos), combinando throw, try/catch/finally, subclases de Error y tipado seguro en TypeScript.
*/

// ===========================================================================================================================
// 1. FUNDAMENTOS: TRY, CATCH, FINALLY Y THROW
// ===========================================================================================================================

console.log('---------------------- 1.1 try, catch y finally ----------------------');

/*
    1.1 try, catch y finally:
        - Qué es y qué hace: El bloque try { ... } ejecuta código que puede lanzar una excepción; si ocurre un error, se salta el resto del try y se ejecuta catch (error) { ... } con el valor lanzado; el bloque finally { ... } se ejecuta siempre al finalizar (haya habido error o no, e incluso si hay return en try o catch).
        - Para qué sirve y cómo se utiliza: Permite aislar operaciones riesgosas, responder de forma controlada ante fallos y limpiar recursos (cerrar conexiones, detener indicadores de carga, liberar bloqueos); se escribe try { ... } catch (err) { ... } finally { ... }.
        - En qué momento se utiliza y cuándo es recomendable usarlos: Úsalo alrededor de operaciones donde el fallo sea posible o externo al control inmediato (por ejemplo, JSON.parse o validaciones), evitando envolver bloques gigantescos sin criterio para no ocultar qué línea exacta falló.
*/

console.log('---------- try, catch y finally ----------');

// Captura de error al parsear JSON y ejecución garantizada de finally
console.log("---- try { ... } catch (err) { ... } finally { ... } ----");

function parsearJsonSeguro(textoJson) {
    let intentoFinalizado = false;
    try {
        const datos = JSON.parse(textoJson);
        return { ok: true, datos, intentoFinalizado };
    } catch (error) {
        return { ok: false, motivo: error.message, intentoFinalizado };
    } finally {
        intentoFinalizado = true;
    }
}

let err_1 = parsearJsonSeguro('{"rol":"admin"}');
console.log(err_1);

let err_2 = parsearJsonSeguro('{json invalido');
console.log(err_2);

console.log('---------------------- 1.2 Lanzar Excepciones con throw y Objeto Error ----------------------');

/*
    1.2 throw y objeto Error:
        - Qué es y qué hace: throw expresión detiene la ejecución normal del bloque actual y propaga la expresión hacia el catch más cercano (o detiene el programa si nadie lo atrapa); lanzar instancias de Error (o sus subclases) aporta propiedades estándar como .name, .message y .stack (traza de llamadas).
        - Para qué sirve y cómo se utiliza: Sirve para rechazar estados o argumentos inválidos de forma explícita y trazable; se escribe throw new Error('Mensaje descriptivo').
        - En qué momento se utiliza y cuándo es recomendable usarlos: Lanza siempre instancias de Error (nunca strings o números sueltos) cuando una función no pueda cumplir su contrato de forma válida; así conservas la traza y puedes inspeccionar el tipo de error.
*/

console.log('---------- throw y objeto Error ----------');

// Validación con throw new Error y lectura de name y message
console.log("---- throw new Error('...') ----");

function calcularDescuento(precio, porcentaje) {
    if (typeof precio !== 'number' || Number.isNaN(precio) || precio < 0) {
        throw new Error('El precio debe ser un número mayor o igual a 0');
    }
    if (porcentaje < 0 || porcentaje > 100) {
        throw new Error('El porcentaje debe estar entre 0 y 100');
    }
    return precio - (precio * porcentaje) / 100;
}

let err_3;
try {
    calcularDescuento(200, 150);
} catch (error) {
    err_3 = { tipo: error.name, mensaje: error.message };
}
console.log(err_3);

// ===========================================================================================================================
// 2. TIPOS DE ERROR NATIVOS, ERRORES PERSONALIZADOS Y PROPAGACIÓN
// ===========================================================================================================================

console.log('---------------------- 2.1 Errores Nativos (TypeError, ReferenceError, RangeError, SyntaxError) ----------------------');

/*
    2.1 Errores nativos:
        - Qué es y qué hace: JavaScript define tipos de error integrados que heredan de Error: TypeError (operación sobre un valor de tipo incompatible, como leer propiedad de null/undefined o llamar algo que no es función), ReferenceError (acceder a un identificador no declarado o fuera de TDZ), RangeError (valor o tamaño fuera de rango permitido, como array con longitud negativa o recursión infinita) y SyntaxError (sintaxis inválida o JSON mal formado).
        - Para qué sirve y cómo se utiliza: Ayudan a identificar la naturaleza técnica del fallo; puedes inspeccionarlos con instanceof TypeError, instanceof RangeError, etc.
        - En qué momento se utiliza y cuándo es recomendable usarlos: Comprueba instanceof cuando necesites distinguir un fallo de rango o tipo al capturar errores, y evita confundir errores de programación (bugs) con errores de entrada o dominio.
*/

console.log('---------- errores nativos ----------');

// Inspección con instanceof para TypeError y RangeError
console.log("---- error instanceof TypeError / RangeError ----");

function crearRepetidor(texto, veces) {
    if (typeof texto !== 'string') {
        throw new TypeError('Se esperaba un string en el parámetro texto');
    }
    if (!Number.isInteger(veces) || veces < 0) {
        throw new RangeError('El número de repeticiones debe ser un entero >= 0');
    }
    return texto.repeat(veces);
}

let err_4;
try {
    crearRepetidor('JS', -2);
} catch (error) {
    err_4 = {
        esRangeError: error instanceof RangeError,
        esTypeError: error instanceof TypeError,
        mensaje: error.message
    };
}
console.log(err_4);

console.log('---------------------- 2.2 Clases de Error Personalizadas (extends Error) ----------------------');

/*
    2.2 Errores personalizados:
        - Qué es y qué hace: Permite crear subclases propias de Error mediante class ErrorDominio extends Error { constructor(mensaje) { super(mensaje); this.name = 'ErrorDominio'; } } para adjuntar códigos, campos o contexto específico del negocio.
        - Para qué sirve y cómo se utiliza: Facilita diferenciar errores de validación, permisos, red o negocio en capas superiores sin depender únicamente de comparar cadenas de texto del mensaje.
        - En qué momento se utiliza y cuándo es recomendable usarlos: Úsalos en proyectos medianos o grandes cuando quieras clasificar errores de dominio con metadatos propios (como codigo o campo) y manejarlos con instanceof.
*/

console.log('---------- errores personalizados (extends Error) ----------');

// Clase de error de validación con código y nombre personalizado
console.log("---- class ErrorValidacion extends Error ----");

class ErrorValidacion extends Error {
    constructor(mensaje, campo) {
        super(mensaje);
        this.name = 'ErrorValidacion';
        this.campo = campo;
    }
}

function validarEdad(edad) {
    if (typeof edad !== 'number' || edad < 18) {
        throw new ErrorValidacion('Debe ser mayor de edad', 'edad');
    }
    return true;
}

let err_5;
try {
    validarEdad(15);
} catch (error) {
    if (error instanceof ErrorValidacion) {
        err_5 = { nombre: error.name, campo: error.campo, mensaje: error.message };
    } else {
        throw error;
    }
}
console.log(err_5);

console.log('---------------------- 2.3 Propagación de Errores y Re-lanzamiento (Rethrow) ----------------------');

/*
    2.3 Propagación y re-lanzamiento:
        - Qué es y qué hace: Si una función no tiene try/catch (o no captura un tipo de error determinado), la excepción sube automáticamente por la pila de llamadas (call stack) hacia la función que la invocó; dentro de un catch puedes hacer throw error (o lanzar un error nuevo envolviendo el original) para no tragarte errores que no sabes resolver.
        - Para qué sirve y cómo se utiliza: Evita silenciar fallos inesperados y permite que cada capa maneje solo lo que le corresponde.
        - En qué momento se utiliza y cuándo es recomendable usarlos: Re-lanza siempre los errores que no correspondan a tu bloque catch; nunca dejes un catch vacío sin justificación ni conviertas cualquier fallo en un éxito silencioso.
*/

console.log('---------- propagación y re-lanzamiento ----------');

// Función intermedia que propaga y capa superior que captura
console.log("---- propagación por call stack / rethrow ----");

function leerConfiguracion(raw) {
    return JSON.parse(raw);
}

function iniciarModulo(raw) {
    const config = leerConfiguracion(raw);
    return `Módulo listo con puerto ${config.puerto}`;
}

let err_6;
try {
    iniciarModulo('{malo}');
} catch (error) {
    err_6 = { propagado: true, nombre: error.name };
}
console.log(err_6);

// ===========================================================================================================================
// 3. MANEJO DE ERRORES EN ASINCRONÍA (PROMISES Y ASYNC / AWAIT)
// ===========================================================================================================================

console.log('---------------------- 3.1 Errores en Promises y async / await ----------------------');

/*
    3.1 Errores en asincronía:
        - Qué es y qué hace: En código asíncrono, un throw dentro de una función async (o un rechazo de Promise) produce una Promise rechazada; con async/await puedes usar try/catch/finally de forma síncrona en su apariencia para capturar rechazos, mientras que en promesas encadenadas se usa .catch() y .finally().
        - Para qué sirve y cómo se utiliza: Permite controlar fallos de operaciones asíncronas (peticiones, lecturas, temporizadores) evitando promesas rechazadas sin capturar (unhandled rejection).
        - En qué momento se utiliza y cuándo es recomendable usarlos: Usa try/catch dentro de funciones async cuando uses await, y asegúrate de esperar (await) la promesa dentro del try para que el error sea capturado por ese bloque.
*/

console.log('---------- errores en async / await ----------');

// Captura de rechazo asíncrono con async / await y try / catch / finally
console.log("---- async fn() { try { await promesa; } catch (e) {} } ----");

function consultarServicioSimulado(debeFallar) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (debeFallar) {
                reject(new Error('Tiempo de espera agotado en el servicio'));
            } else {
                resolve({ estado: 'ok', latenciaMs: 12 });
            }
        }, 10);
    });
}

async function ejecutarConsultaSegura(debeFallar) {
    try {
        const respuesta = await consultarServicioSimulado(debeFallar);
        return { exito: true, respuesta };
    } catch (error) {
        return { exito: false, error: error.message };
    }
}

ejecutarConsultaSegura(true).then((resultado) => {
    let err_7 = resultado;
    console.log(err_7);
});

// ===========================================================================================================================
// 4. MANEJO DE ERRORES EN TYPESCRIPT (UNKNOWN EN CATCH Y ESTRECHAMIENTO)
// ===========================================================================================================================

console.log('---------------------- 4.1 Tipado Seguro de Errores en TypeScript (unknown y Narrowing) ----------------------');

/*
    4.1 Errores en TypeScript:
        - Qué es y qué hace: Con la opción useUnknownInCatchVariables (incluida en strict), el parámetro del bloque catch se tipa como unknown en lugar de any, obligándote a estrechar (narrow) el tipo antes de acceder a .message u otras propiedades.
        - Para qué sirve y cómo se utiliza: Evita asumir que todo lo lanzado es una instancia de Error y previene accesos inseguros a propiedades indefinidas; se comprueba con error instanceof Error o comprobaciones de tipo.
        - En qué momento se utiliza y cuándo es recomendable usarla: Úsalo siempre en TypeScript con modo estricto activo, extrayendo el mensaje de forma segura mediante una función auxiliar o comprobación instanceof Error.
*/

console.log('---------- manejo de errores en TypeScript ----------');

// Ejemplo conceptual ejecutable en JS (con anotaciones de TS comentadas)
console.log("---- catch (error: unknown) + instanceof Error (TS) ----");

// En TypeScript:
// function obtenerMensajeError(error: unknown): string {
//     if (error instanceof Error) {
//         return error.message;
//     }
//     return String(error);
// }

function obtenerMensajeErrorEjemplo(error) {
    if (error instanceof Error) {
        return error.message;
    }
    return String(error);
}

let err_8 = obtenerMensajeErrorEjemplo(new Error('Fallo de conexión'));
console.log(err_8);

let err_9 = obtenerMensajeErrorEjemplo('Error de texto plano');
console.log(err_9);