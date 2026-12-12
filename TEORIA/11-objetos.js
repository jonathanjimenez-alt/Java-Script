console.log('---------------------- Objetos en JavaScript y TypeScript ----------------------');

// Objetos

/*
    Un objeto en JavaScript y TypeScript es una colección estructurada de pares clave-valor (propiedades y métodos) que representa una entidad, un registro o una configuración con datos y comportamientos asociados. Sirve para modelar conceptos del mundo real o del dominio del software (como un usuario, producto, pedido o respuesta de API), agrupar información relacionada bajo una sola identidad y estructurar datos complejos de forma legible. En términos de significado, un objeto describe «qué es» algo mediante sus propiedades y «qué puede hacer» mediante sus métodos. Se utiliza siempre que necesites organizar datos con nombre (claves), pasar configuraciones, intercambiar estructuras JSON o trabajar con entidades tipadas mediante interfaces y tipos en TypeScript.
*/

// ===========================================================================================================================
// 1. FUNDAMENTOS: PROPIEDADES, ACCESO Y MÉTODOS
// ===========================================================================================================================

console.log('---------------------- 1.1 Propiedades de un Objeto ----------------------');

/*
    1.1 Propiedades:
        - Qué son y qué hace: Son los pares clave-valor que almacenan el estado o los datos dentro de un objeto; la clave (key) suele ser un string o Symbol y el valor (value) puede ser cualquier tipo (primitivo, array, otro objeto o función).
        - Para qué sirve y cómo se utiliza: Permiten describir atributos concretos de una entidad (como nombre, precio o estado); se declaran dentro de llaves {} separadas por comas, incluyendo shorthand properties cuando una variable y la clave comparten nombre y computed property names ([clave]) para claves dinámicas.
        - En qué momento se utiliza y cuándo es recomendable usarlas: Úsalas para agrupar datos con significado propio bajo un mismo contexto; prefiere nombres descriptivos y consistentes, y usa claves dinámicas ([prop]) cuando el nombre de la propiedad dependa de una variable o constante en tiempo de ejecución.
*/

console.log('---------- propiedades de objeto ----------');

// Propiedades literales, shorthand y clave dinámica
console.log("---- { clave: valor, [dinamica] } ----");

const codigoBase = 'PROD-101';
const campoExtra = 'stockActual';

const producto = {
    codigoBase,
    nombre: 'Teclado Mecánico',
    precio: 180,
    [campoExtra]: 25
};

let obj_1 = producto;
console.log(obj_1);

console.log('---------------------- 1.2 Acceso a Propiedades (Punto, Corchetes y Optional Chaining) ----------------------');

/*
    1.2 Acceso a propiedades:
        - Qué es y qué hace: Es la lectura o escritura de una propiedad de un objeto mediante notación de punto (obj.prop), notación de corchetes (obj['prop'] o obj[variable]) o encadenamiento opcional (obj?.prop), que devuelve undefined si una referencia intermedia es null o undefined.
        - Para qué sirve y cómo se utiliza: Permite consultar o actualizar datos de un objeto de forma segura; el punto se usa con identificadores fijos válidos, los corchetes con claves dinámicas o caracteres especiales, y ?. evita errores TypeError al navegar propiedades anidadas opcionales.
        - En qué momento se utiliza y cuándo es recomendable usarlos: Usa notación de punto por defecto para propiedades fijas conocidas, corchetes cuando la clave esté en una variable o tenga espacios/guiones, y ?. cuando un objeto o subobjeto pueda ser null o undefined.
*/

console.log('---------- acceso a propiedades ----------');

// Lectura por punto, corchetes dinámicos y encadenamiento opcional (?.)
console.log("---- obj.prop / obj[key] / obj?.prop ----");

const cuenta = {
    titular: 'Lucía',
    perfil: {
        ciudad: 'Bogotá'
    }
};

const claveConsultada = 'titular';
let obj_2 = cuenta[claveConsultada];
console.log(obj_2);

let obj_3 = cuenta.direccion?.codigoPostal ?? 'No registrado';
console.log(obj_3);

console.log('---------------------- 1.3 Métodos de Objeto ----------------------');

/*
    1.3 Métodos:
        - Qué es y qué hace: Son funciones asociadas como propiedades de un objeto que definen comportamientos u operaciones relacionadas con los datos de ese objeto; en métodos tradicionales (no arrow), this apunta al objeto que invoca el método.
        - Para qué sirve y cómo se utiliza: Encapsulan acciones propias de la entidad sin separar la lógica de los datos; se escriben con sintaxis abreviada (calcularTotal() { ... }) dentro del objeto literal o como métodos de clase.
        - En qué momento se utiliza y cuándo es recomendable usarlos: Úsalos cuando una operación pertenezca directamente al dominio del objeto y necesite leer o calcular algo a partir de sus propiedades; evita usar arrow functions como métodos si necesitas acceder dinámicamente a this.
*/

console.log('---------- métodos en objetos ----------');

// Método abreviado que opera sobre propiedades del objeto
console.log("---- metodo() { ... } ----");

const carrito = {
    subtotal: 120,
    impuesto: 0.19,
    obtenerTotalConImpuesto() {
        return Number((this.subtotal * (1 + this.impuesto)).toFixed(2));
    }
};

let obj_4 = carrito.obtenerTotalConImpuesto();
console.log(obj_4);

// ===========================================================================================================================
// 2. EXTRACCIÓN, COMBINACIÓN E INSPECCIÓN DE OBJETOS
// ===========================================================================================================================

console.log('---------------------- 2.1 Desestructuración de Objetos ----------------------');

/*
    2.1 Desestructuración:
        - Qué es y qué hace: Extrae propiedades de un objeto y las asigna a variables o constantes en una sola expresión, permitiendo renombrar variables (prop: nuevoNombre), asignar valores por defecto (prop = defecto), desestructurar objetos anidados y capturar el resto con ...rest.
        - Para qué sirve y cómo se utiliza: Reduce código repetitivo al leer múltiples propiedades o parámetros de configuración; se escribe const { a, b: alias = 0, ...resto } = objeto;.
        - En qué momento se utiliza y cuándo es recomendable usarla: Úsala cuando necesites varias propiedades de un objeto o recibir opciones en una función; evita desestructurar demasiado profundo si dificulta la lectura o si el objeto raíz puede ser null/undefined sin respaldo.
*/

console.log('---------- desestructuración de objetos ----------');

// Desestructuración con alias, valor por defecto y rest
console.log("---- const { a: alias = def, ...rest } = obj ----");

const configuracionApi = {
    url: 'https://api.ejemplo.dev',
    timeout: 3000,
    reintentos: 2,
    modoDebug: false
};

const { url, timeout: tiempoEspera, idioma = 'es', ...opcionesExtra } = configuracionApi;
let obj_5 = { url, tiempoEspera, idioma, opcionesExtra };
console.log(obj_5);

console.log('---------------------- 2.2 Operador Spread (...) en Objetos ----------------------');

/*
    2.2 Spread:
        - Qué es y qué hace: Copia las propiedades enumerables propias de un objeto dentro de otro objeto literal o combina varios objetos; si hay claves repetidas, la propiedad que aparece más a la derecha sobrescribe a las anteriores.
        - Para qué sirve y cómo se utiliza: Sirve para fusionar configuraciones, actualizar una propiedad sin mutar el original o crear copias superficiales; se escribe const combinado = { ...obj1, ...obj2, propActualizada: valor }.
        - En qué momento se utiliza y cuándo es recomendable usarlos: Úsalo para actualizar o combinar objetos de forma inmutable en un nivel; recuerda que solo copia un nivel de profundidad (superficial) y no clona instancias con prototipos complejos ni métodos no enumerables heredados.
*/

console.log('---------- spread en objetos ----------');

// Fusión y actualización inmutable de primer nivel con spread
console.log("---- { ...objA, ...objB } ----");

const baseUsuario = { id: 7, rol: 'lector', activo: false };
const cambiosUsuario = { activo: true, plan: 'pro' };

let obj_6 = { ...baseUsuario, ...cambiosUsuario };
console.log(obj_6);

console.log('---------------------- 2.3 Object.keys ----------------------');

/*
    2.3 Object.keys:
        - Qué es y qué hace: Devuelve un array con los nombres de las propiedades enumerables propias (string keys) de un objeto en el mismo orden de recorrido estándar de JavaScript.
        - Para qué sirve y cómo se utiliza: Sirve para inspeccionar qué claves tiene un objeto, contar campos o iterar sobre ellos con métodos de array; se invoca como Object.keys(objeto).
        - En qué momento se utiliza y cuándo es recomendable usarla: Úsala cuando necesites trabajar con los nombres de las propiedades (por ejemplo, validar campos obligatorios o construir consultas/listas de claves) sin recorrer propiedades heredadas del prototipo.
*/

console.log('---------- Object.keys() ----------');

// Obtención de claves propias enumerables
console.log("---- Object.keys(obj) ----");

const metricas = { visitas: 1450, clics: 320, conversiones: 48 };
let obj_7 = Object.keys(metricas);
console.log(obj_7);

console.log('---------------------- 2.4 Object.values ----------------------');

/*
    2.4 Object.values:
        - Qué es y qué hace: Devuelve un array con los valores de las propiedades enumerables propias de un objeto en el mismo orden que Object.keys().
        - Para qué sirve y cómo se utiliza: Permite operar directamente sobre los valores almacenados (sumar, filtrar, transformar) sin escribir manualmente el acceso obj[clave]; se invoca como Object.values(objeto).
        - En qué momento se utiliza y cuándo es recomendable usarla: Úsala cuando solo te importen los valores del objeto (por ejemplo, sumar puntuaciones o verificar estados) y no necesites el nombre de cada clave.
*/

console.log('---------- Object.values() ----------');

// Obtención y suma de valores propios enumerables
console.log("---- Object.values(obj) ----");

const costosMensuales = { hosting: 40, dominio: 15, soporte: 25 };
let obj_8 = Object.values(costosMensuales).reduce((acc, n) => acc + n, 0);
console.log(obj_8);

console.log('---------------------- 2.5 Object.entries (y Object.fromEntries) ----------------------');

/*
    2.5 Object.entries:
        - Qué es y qué hace: Devuelve un array de pares [clave, valor] correspondientes a las propiedades enumerables propias de un objeto; su inverso, Object.fromEntries(), reconstruye un objeto a partir de una colección de pares [clave, valor].
        - Para qué sirve y cómo se utiliza: Facilita recorrer clave y valor a la vez con destructuring ([clave, valor]) o transformar/filtrar propiedades de un objeto usando métodos de array y Object.fromEntries(); se escribe Object.entries(objeto).
        - En qué momento se utiliza y cuándo es recomendable usarla: Úsala cuando necesites tanto la clave como el valor al recorrer o transformar un objeto (por ejemplo, filtrar filtros vacíos o convertir un objeto en Map/query/array).
*/

console.log('---------- Object.entries() y Object.fromEntries() ----------');

// Recorrido y transformación de pares [clave, valor]
console.log("---- Object.entries(obj) ----");

const filtrosActivos = { buscar: 'notebook', categoria: '', ordenar: 'precio' };
const entradasFiltradas = Object.entries(filtrosActivos).filter(([, valor]) => valor !== '');

let obj_9 = Object.fromEntries(entradasFiltradas);
console.log(obj_9);

// ===========================================================================================================================
// 3. REFERENCIAS, MUTABILIDAD, COPIAS Y SERIALIZACIÓN JSON
// ===========================================================================================================================

console.log('---------------------- 3.1 Referencias en Objetos ----------------------');

/*
    3.1 Referencias:
        - Qué son y qué hace: Los objetos en JavaScript no se almacenan directamente como valor copiado al asignarlos a otra variable; la variable guarda una referencia (dirección/vínculo) hacia el mismo objeto en memoria, por lo que dos variables pueden apuntar al mismo objeto.
        - Para qué sirve y cómo se utiliza: Explica por qué asignar const b = a no crea un objeto independiente; ambos identificadores comparten el mismo espacio en memoria a menos que se cree una nueva instancia o copia.
        - En qué momento se utiliza y cuándo es recomendable usarlos: Tenlo siempre en cuenta al pasar objetos a funciones, guardarlos en arrays o asignarlos a otras variables para evitar cambios compartidos no deseados.
*/

console.log('---------- referencias a objeto ----------');

// Dos variables apuntando a la misma referencia de objeto
console.log("---- referencia compartida ----");

const origenRef = { estado: 'pendiente' };
const aliasRef = origenRef;
aliasRef.estado = 'aprobado';

let obj_10 = { origenEstado: origenRef.estado, mismaReferencia: origenRef === aliasRef };
console.log(obj_10);

console.log('---------------------- 3.2 Mutabilidad (y Object.freeze / Object.seal) ----------------------');

/*
    3.2 Mutabilidad:
        - Qué es y qué hace: Es la capacidad de modificar las propiedades de un objeto después de creado (incluso si fue declarado con const, ya que const impide reasignar la variable, no mutar el objeto); Object.freeze() congela un nivel (impide añadir, borrar o cambiar propiedades) y Object.seal() impide añadir o borrar pero permite modificar existentes.
        - Para qué sirve y cómo se utiliza: Controla si un objeto puede alterarse en su sitio o debe tratarse de forma inmutable; se muta con obj.prop = val o delete obj.prop, o se protege con Object.freeze(obj).
        - En qué momento se utiliza y cuándo es recomendable usarla: Favorece la inmutabilidad (creando nuevos objetos en lugar de mutar estados compartidos) para facilitar depuración y pruebas; usa Object.freeze() para constantes o catálogos que no deban alterarse.
*/

console.log('---------- mutabilidad y congelamiento ----------');

// Diferencia entre mutación y objeto congelado con Object.freeze
console.log("---- mutación vs Object.freeze() ----");

const catalogo = Object.freeze({ version: '1.0.0', activo: true });
let obj_11 = { version: catalogo.version, estaCongelado: Object.isFrozen(catalogo) };
console.log(obj_11);

console.log('---------------------- 3.3 Copias Superficiales (Shallow Copy) y Copia Profunda (Deep Copy) ----------------------');

/*
    3.3 Copias superficiales:
        - Qué es y qué hace: Una copia superficial (shallow copy, como { ...obj } o Object.assign({}, obj)) crea un objeto nuevo en el primer nivel, pero los objetos o arrays anidados dentro de él siguen compartiendo referencia con el original; una copia profunda (deep copy, como structuredClone(obj)) duplica también los niveles anidados.
        - Para qué sirve y cómo se utiliza: Permite modificar propiedades de primer nivel sin afectar al original; se hace copia superficial con { ...obj } o Object.assign({}, obj), y copia profunda con structuredClone(obj) cuando hay anidamiento mutable.
        - En qué momento se utiliza y cuándo es recomendable usarlas: Usa copia superficial cuando el objeto solo tenga propiedades primitivas o no vayas a mutar lo anidado; usa structuredClone() cuando necesites independencia total en estructuras anidadas.
*/

console.log('---------- copias superficiales vs profundas ----------');

// Copia superficial con spread vs copia profunda con structuredClone
console.log("---- { ...obj } vs structuredClone(obj) ----");

const fichaOriginal = {
    nombre: 'Carlos',
    ajustes: { tema: 'oscuro' }
};

const copiaSuperficial = { ...fichaOriginal };
copiaSuperficial.ajustes.tema = 'claro';

let obj_12 = {
    temaOriginalTrasShallow: fichaOriginal.ajustes.tema,
    temaEnCopiaShallow: copiaSuperficial.ajustes.tema
};
console.log(obj_12);

const copiaProfunda = structuredClone(fichaOriginal);
copiaProfunda.ajustes.tema = 'contraste';

let obj_13 = {
    temaOriginalTrasDeep: fichaOriginal.ajustes.tema,
    temaEnCopiaDeep: copiaProfunda.ajustes.tema
};
console.log(obj_13);

console.log('---------------------- 3.4 JSON.stringify y JSON.parse ----------------------');

/*
    3.4 JSON.stringify y JSON.parse:
        - Qué son y qué hace: JSON.stringify(valor, replacer, espacios) convierte un objeto/valor de JS en una cadena de texto en formato JSON (omitiendo funciones, símbolos y propiedades undefined en objetos, y convirtiendo Date a string); JSON.parse(textoJson, reviver) interpreta una cadena JSON válida y devuelve un nuevo objeto/valor de JS.
        - Para qué sirve y cómo se utiliza: Sirven para serializar datos al enviarlos por red, guardarlos en almacenamiento (como localStorage o archivos) o leer respuestas JSON externas; se escriben JSON.stringify(obj) y JSON.parse(jsonString).
        - En qué momento se utiliza y cuándo es recomendable usarlos: Úsalos al comunicarte con APIs REST, persistir datos en texto o inspeccionar estructuras; ten cuidado de no usar JSON.stringify/parse como clonador general si tienes funciones, undefined, Map/Set, BigInt o referencias circulares (ahí es mejor structuredClone o manejo explícito).
*/

console.log('---------- JSON.stringify y JSON.parse ----------');

// Serialización a texto JSON y parseo de vuelta a objeto
console.log("---- JSON.stringify() / JSON.parse() ----");

const payloadEvento = {
    evento: 'LOGIN_EXITOSO',
    usuarioId: 42,
    roles: ['ADMIN']
};

const textoJson = JSON.stringify(payloadEvento, null, 2);
let obj_14 = textoJson;
console.log(obj_14);

const objetoParseado = JSON.parse(textoJson);
let obj_15 = objetoParseado;
console.log(obj_15);

// ===========================================================================================================================
// 4. EXTENSIONES PRÁCTICAS DE OBJETOS EN JS Y TYPESCRIPT
// ===========================================================================================================================

console.log('---------------------- 4.1 Prototipos, hasOwn y Object.assign ----------------------');

/*
    4.1 Prototipos, Object.hasOwn y Object.assign:
        - Qué son y qué hace: Los objetos heredan propiedades y métodos desde su cadena de prototipos (Object.prototype); Object.hasOwn(obj, 'prop') verifica si la propiedad es propia del objeto (y no heredada); Object.assign(destino, ...fuentes) copia propiedades enumerables propias mutando destino.
        - Para qué sirve y cómo se utiliza: Permiten distinguir propiedades propias de heredadas y combinar objetos; se escribe Object.hasOwn(obj, clave) o Object.assign({}, obj1, obj2).
        - En qué momento se utiliza y cuándo es recomendable usarlos: Usa Object.hasOwn() en lugar de hasOwnProperty para mayor seguridad; prefiere spread ({ ...a, ...b }) frente a Object.assign() cuando busques claridad inmutable.
*/

console.log('---------- Object.hasOwn y Object.assign ----------');

// Verificación segura de propiedad propia con Object.hasOwn
console.log("---- Object.hasOwn(obj, prop) ----");

const fichaTecnica = { modelo: 'X200', garantiaMeses: 12 };
let obj_16 = {
    tieneModeloPropio: Object.hasOwn(fichaTecnica, 'modelo'),
    tieneToStringPropio: Object.hasOwn(fichaTecnica, 'toString')
};
console.log(obj_16);

console.log('---------------------- 4.2 Interfaces, Type Aliases, Readonly y Record en TypeScript ----------------------');

/*
    4.2 Interfaces, Type Aliases, Readonly y Record en TypeScript:
        - Qué son y qué hace: En TypeScript se define la forma de un objeto con interface o type, marcando propiedades opcionales con ? y propiedades inmutables con readonly; Record<Clave, Valor> tipa diccionarios o mapas de claves con un tipo de valor común.
        - Para qué sirve y cómo se utiliza: Garantiza en tiempo de compilación que los objetos cumplan la estructura esperada, evita mutaciones accidentales con readonly y tipa objetos con claves dinámicas mediante Record.
        - En qué momento se utiliza y cuándo es recomendable usarlos: Úsalos siempre en TypeScript para modelar entidades, payloads, configuraciones y diccionarios tipados sin recurrir a any.
*/

console.log('---------- objetos, readonly y Record en TypeScript ----------');

// Ejemplo conceptual ejecutable en JS (con contratos de TS comentados)
console.log("---- interface / type / readonly / Record (TS) ----");

// En TypeScript:
// interface Usuario {
//     readonly id: number;
//     nombre: string;
//     correo?: string;
// }
// type TarifasPorZona = Record<'norte' | 'sur' | 'centro', number>;

const tarifasPorZonaEjemplo = {
    norte: 8000,
    sur: 7500,
    centro: 6000
};

let obj_17 = tarifasPorZonaEjemplo;
console.log(obj_17);
