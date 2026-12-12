console.log('---------------------- Desestructuración y Spread en JavaScript y TypeScript ----------------------');

// Desestructuración y Operador Spread (...)

/*
    La desestructuración (destructuring) y el operador spread (...) en JavaScript y TypeScript son mecanismos sintácticos modernos para extraer, desempaquetar, copiar y combinar valores de arrays, objetos e iterables de forma declarativa y concisa. Sirven para leer propiedades o elementos sin repetir referencias, asignar valores por defecto o alias, clonar/fusionar estructuras de un nivel sin mutar el origen y pasar argumentos o elementos en lote. En términos de significado, desestructurar «desarma» o extrae partes de una estructura hacia variables/parámetros, mientras que spread «expande» o esparce los elementos de un iterable o las propiedades enumerables propias de un objeto dentro de otro contenedor o llamada de función. Se utilizan siempre que quieras escribir código más limpio, legible y orientado a inmutabilidad en JS y TS, cuidando siempre los alcances de copia superficial frente a profunda y los valores null/undefined.
*/

// ===========================================================================================================================
// 1. DESESTRUCTURACIÓN DE ARRAYS Y PARÁMETROS
// ===========================================================================================================================

console.log('---------------------- 1.1 Desestructuración Básica de Arrays (Índices, Omitir y Valores por Defecto) ----------------------');

/*
    1.1 Desestructuración de arrays:
        - Qué es y qué hace: Extrae elementos de un array (o cualquier iterable) según su posición/índice y los asigna a variables en una sola sentencia; permite omitir posiciones dejando comas vacías (, ,) y definir valores por defecto (= valor) que se aplican cuando el elemento extraído es undefined (no cuando es null).
        - Para qué sirve y cómo se utiliza: Evita leer manualmente arr[0], arr[1], etc., y facilita asignar respaldos seguros cuando faltan elementos; se escribe const [primero, , tercero = 'defecto'] = lista;.
        - En qué momento se utiliza y cuándo es recomendable usarla: Úsala cuando trabajes con tuplas, resultados posicionales o listas pequeñas de posición conocida; evita depender de índices fijos si el array tiene longitud variable o semántica incierta.
*/

console.log('---------- desestructuración de arrays ----------');

// Extracción posicional, omisión con comas y valor por defecto
console.log("---- const [a, , b = def] = arr ----");

const coordenadasRuta = [4.711, -74.0721];
const [latitud, longitud, altitud = 2640] = coordenadasRuta;

const etiquetas = ['rojo', 'verde', 'azul', 'amarillo'];
const [colorPrincipal, , colorTercero] = etiquetas;

let des_1 = { latitud, longitud, altitud, colorPrincipal, colorTercero };
console.log(des_1);

console.log('---------------------- 1.2 Intercambio de Variables y Rest en Arrays ----------------------');

/*
    1.2 Intercambio y rest en arrays:
        - Qué es y qué hace: Permite intercambiar los valores de dos variables en una sola línea ([a, b] = [b, a]) sin variable temporal auxiliar, y capturar los elementos restantes de un array en un nuevo array mediante ...rest (que siempre debe ir al final del patrón de desestructuración).
        - Para qué sirve y cómo se utiliza: Simplifica swaps de valores y separa la cabeza de una colección del resto de sus elementos; se escribe const [cabeza, ...cola] = arr;.
        - En qué momento se utiliza y cuándo es recomendable usarlos: Usa [a, b] = [b, a] para intercambios limpios y ...rest en arrays cuando necesites aislar los primeros elementos y conservar el sobrante como array.
*/

console.log('---------- intercambio y rest en arrays ----------');

// Swap de variables y captura de elementos restantes con ...rest
console.log("---- [a, b] = [b, a] / [head, ...tail] = arr ----");

let turnoA = 'Jugador 1';
let turnoB = 'Jugador 2';
[turnoA, turnoB] = [turnoB, turnoA];

const colaTareas = ['auth', 'bd', 'api', 'ui', 'tests'];
const [tareaPrioritaria, tareaSecundaria, ...tareasPendientes] = colaTareas;

let des_2 = { turnoA, turnoB, tareaPrioritaria, tareaSecundaria, tareasPendientes };
console.log(des_2);

console.log('---------------------- 1.3 Desestructuración en Parámetros de Función ----------------------');

/*
    1.3 Desestructuración en parámetros:
        - Qué es y qué hace: Permite desestructurar directamente un objeto o array recibido como parámetro de función, combinando alias, valores por defecto a nivel de propiedad y un objeto/array por defecto para el parámetro completo (= {}) si se invoca sin argumentos o con undefined.
        - Para qué sirve y cómo se utiliza: Hace explícitas las opciones que espera una función y evita escribir obj.prop repetidamente en el cuerpo; se escribe function crearReporte({ titulo, formato = 'pdf' } = {}) { ... }.
        - En qué momento se utiliza y cuándo es recomendable usarla: Úsala en funciones con múltiples parámetros opcionales o de configuración; incluye = {} o = [] en el parámetro cuando la función pueda llamarse sin ese argumento para evitar TypeError al desestructurar undefined.
*/

console.log('---------- desestructuración en parámetros ----------');

// Parámetro de objeto con alias, valores por defecto y respaldo {}
console.log("---- fn({ prop: alias = def } = {}) ----");

function formatearConexion({ host = 'localhost', puerto = 5432, ssl: usarSsl = false } = {}) {
    return `${host}:${puerto}?ssl=${usarSsl}`;
}

let des_3 = formatearConexion({ puerto: 6432, ssl: true });
console.log(des_3);

let des_4 = formatearConexion();
console.log(des_4);

// ===========================================================================================================================
// 2. DESESTRUCTURACIÓN DE OBJETOS (ALIAS, DEFECTOS, ANIDACIÓN Y REST)
// ===========================================================================================================================

console.log('---------------------- 2.1 Desestructuración de Objetos: Alias, Valores por Defecto y Rest ----------------------');

/*
    2.1 Desestructuración de objetos:
        - Qué es y qué hace: Extrae propiedades por nombre de clave (sin importar el orden) en variables, permitiendo renombrar con clave: nuevoNombre, asignar valores por defecto con = valor cuando la propiedad es undefined, y agrupar las propiedades sobrantes en un nuevo objeto con ...resto (siempre al final).
        - Para qué sirve y cómo se utiliza: Facilita leer campos de objetos, evitar colisiones de nombres y separar metadatos o campos extra; se escribe const { a, b: alias = 1, ...resto } = obj;.
        - En qué momento se utiliza y cuándo es recomendable usarla: Úsala al consumir respuestas JSON, configuraciones o props; recuerda que si el objeto origen es null o undefined, la desestructuración directa lanza TypeError.
*/

console.log('---------- desestructuración de objetos ----------');

// Alias, valor por defecto y captura de propiedades restantes con ...rest
console.log("---- const { prop: alias = def, ...rest } = obj ----");

const respuestaUsuario = {
    id: 101,
    nombre: 'Sofía',
    rol: 'EDITOR',
    ultimoAcceso: '2026-12-08',
    tema: 'oscuro'
};

const { id: usuarioId, nombre, idioma: idiomaPreferido = 'es', ...metadatosUsuario } = respuestaUsuario;
let des_5 = { usuarioId, nombre, idiomaPreferido, metadatosUsuario };
console.log(des_5);

console.log('---------------------- 2.2 Desestructuración Anidada en Objetos y Arrays ----------------------');

/*
    2.2 Desestructuración anidada:
        - Qué es y qué hace: Permite extraer propiedades de subobjetos o elementos de subarrays dentro de un mismo patrón (por ejemplo, const { perfil: { ciudad }, tags: [primeraTag] } = data;).
        - Para qué sirve y cómo se utiliza: Evita cadenas largas de acceso intermedio cuando la estructura anidada está bien definida; se anidan llaves {} y corchetes [] según corresponda.
        - En qué momento se utiliza y cuándo es recomendable usarla: Úsala cuando la estructura anidada sea conocida y segura; si un nivel intermedio puede ser null o undefined, asigna un valor por defecto intermedio (como { perfil: { ciudad } = {} } = data) para prevenir errores en tiempo de ejecución.
*/

console.log('---------- desestructuración anidada ----------');

// Extracción de subobjeto y primer elemento de array anidado con respaldo
console.log("---- { sub: { campo } = {}, arr: [first] = [] } ----");

const ordenPedido = {
    codigo: 'ORD-55',
    cliente: {
        correo: 'cliente@ejemplo.dev',
        ubicacion: {
            ciudad: 'Bogotá'
        }
    },
    items: ['Teclado', 'Mouse']
};

const {
    codigo,
    cliente: {
        ubicacion: { ciudad } = {}
    } = {},
    items: [primerItem] = []
} = ordenPedido;

let des_6 = { codigo, ciudad, primerItem };
console.log(des_6);

// ===========================================================================================================================
// 3. OPERADOR SPREAD (...) EN ARRAYS, OBJETOS Y LLAMADAS A FUNCIONES
// ===========================================================================================================================

console.log('---------------------- 3.1 Spread en Arrays y Llamadas a Funciones ----------------------');

/*
    3.1 Spread en arrays y llamadas:
        - Qué es y qué hace: En un literal de array ([...arr1, ...arr2]), expande los elementos de cualquier iterable en nuevas posiciones; en una llamada a función (fn(...args)), pasa cada elemento del iterable como un argumento posicional independiente.
        - Para qué sirve y cómo se utiliza: Sirve para concatenar arrays, insertar elementos sin mutar el original o pasar un array a funciones que esperan argumentos separados (como Math.max(...numeros)); se escribe [...a, 'nuevo', ...b] o fn(...args).
        - En qué momento se utiliza y cuándo es recomendable usarlos: Úsalo para copiar o combinar arrays de forma no destructiva y para expandir argumentos dinámicos; recuerda que en arrays crea una copia superficial (los objetos internos siguen compartiendo referencia).
*/

console.log('---------- spread en arrays y llamadas ----------');

// Concatenación inmutable, inserción y paso de argumentos con ...
console.log("---- [...arr1, ...arr2] / fn(...args) ----");

const baseEndpoints = ['/health', '/status'];
const privadosEndpoints = ['/usuarios', '/reportes'];
const todosEndpoints = [...baseEndpoints, '/login', ...privadosEndpoints];

const puntajes = [45, 92, 78, 88];
const puntajeMaximo = Math.max(...puntajes);

let des_7 = { todosEndpoints, puntajeMaximo };
console.log(des_7);

console.log('---------------------- 3.2 Spread en Objetos: Copiar, Combinar y Sobrescribir ----------------------');

/*
    3.2 Spread en objetos:
        - Qué es y qué hace: En un literal de objeto ({ ...obj1, ...obj2 }), copia todas las propiedades enumerables propias de cada objeto en un objeto nuevo; si existen claves iguales, la propiedad ubicada más a la derecha sobrescribe a las anteriores (incluyendo propiedades explícitas escritas después de ...obj).
        - Para qué sirve y cómo se utiliza: Permite clonar el primer nivel de un objeto, fusionar configuraciones o actualizar campos concretos sin mutar el objeto original; se escribe const actualizado = { ...original, estado: 'activo' }.
        - En qué momento se utiliza y cuándo es recomendable usarlos: Úsalo para actualizaciones inmutables de primer nivel; ten en cuenta que es superficial (no clona objetos anidados) y que si esparces null o undefined en un objeto literal se ignoran sin lanzar error (a diferencia de desestructurar).
*/

console.log('---------- spread en objetos ----------');

// Clonado superficial, fusión de configuraciones y sobrescritura de claves
console.log("---- { ...base, ...override, prop: nuevoValor } ----");

const configPorDefecto = { tema: 'claro', reintentos: 1, cache: false };
const configUsuario = { cache: true, idioma: 'es' };
const configFinal = { ...configPorDefecto, ...configUsuario, reintentos: 3 };

let des_8 = { configPorDefecto, configFinal };
console.log(des_8);

// ===========================================================================================================================
// 4. DIFERENCIA CON REST, COPIA SUPERFICIAL VS PROFUNDA Y TYPESCRIPT
// ===========================================================================================================================

console.log('---------------------- 4.1 Spread vs. Rest y Alcance de Copia ----------------------');

/*
    4.1 Spread vs. rest y alcance de copia:
        - Qué es y qué hace: Aunque ambos usan ..., spread expande elementos/propiedades hacia fuera (en arrays, objetos o llamadas), mientras que rest agrupa elementos o propiedades restantes hacia dentro (en parámetros de función o patrones de desestructuración); además, spread siempre realiza copia superficial (shallow copy), por lo que objetos/arrays anidados mantienen la misma referencia.
        - Para qué sirve y cómo se utiliza: Evita confundir expansión con agrupación y previene mutaciones accidentales en subestructuras; para duplicar también niveles anidados en datos compatibles se usa structuredClone(valor).
        - En qué momento se utiliza y cuándo es recomendable usarlos: Usa spread para expandir y rest para recolectar el resto; usa structuredClone() cuando modifiques propiedades o arrays anidados dentro de una copia y necesites independencia total.
*/

console.log('---------- spread vs rest y copia superficial vs profunda ----------');

// Diferencia de copia superficial ({ ...obj }) frente a copia profunda (structuredClone)
console.log("---- { ...obj } vs structuredClone(obj) ----");

const perfilBase = {
    usuario: 'andres',
    preferencias: { notificaciones: true }
};

const clonSuperficial = { ...perfilBase };
clonSuperficial.preferencias.notificaciones = false;

const clonProfundo = structuredClone(perfilBase);
clonProfundo.preferencias.notificaciones = true;

let des_9 = {
    notificacionesOriginalTrasShallow: perfilBase.preferencias.notificaciones,
    notificacionesEnDeep: clonProfundo.preferencias.notificaciones
};
console.log(des_9);

console.log('---------------------- 4.2 Desestructuración y Spread en TypeScript ----------------------');

/*
    4.2 Desestructuración y spread en TypeScript:
        - Qué es y qué hace: TypeScript valida los tipos de las variables extraídas en desestructuración, infiere tipos en valores por defecto y en ...rest (como T[] en arrays y Omit<T, ...> o subtipo en objetos), y comprueba que los valores expandidos con ... cumplan los contratos de arrays, tuplas, argumentos o tipos de objeto.
        - Para qué sirve y cómo se utiliza: Garantiza seguridad de tipos al desempaquetar datos o combinar objetos/arrays sin perder precisión ni introducir tipos incompatibles; se aplica sobre variables, parámetros e interfaces/tipos.
        - En qué momento se utiliza y cuándo es recomendable usarla: Úsalo siempre en TypeScript al trabajar con estructuras tipadas; evita usar any en configuraciones desestructuradas para conservar el autocompletado y la detección de errores en compilación.
*/

console.log('---------- desestructuración y spread en TypeScript ----------');

// Ejemplo conceptual ejecutable en JS (con anotaciones de TS comentadas)
console.log("---- destructuring & spread con tipos (TS) ----");

// En TypeScript:
// interface Credenciales {
//     readonly usuario: string;
//     rol: 'admin' | 'lector';
//     intentos?: number;
// }
// function describirAcceso({ usuario, rol, intentos = 0 }: Credenciales): string {
//     return `${usuario} (${rol}) - intentos: ${intentos}`;
// }
// const basePermisos: readonly string[] = ['leer', 'escribir'];
// const extendidos: string[] = [...basePermisos, 'auditar'];

const basePermisosEjemplo = ['leer', 'escribir'];
const extendidosEjemplo = [...basePermisosEjemplo, 'auditar'];

let des_10 = extendidosEjemplo;
console.log(des_10);