console.log('---------------------- Importaciones y Módulos ES en JavaScript y TypeScript ----------------------');

// Importaciones y Módulos ES (ES Modules / ESM)

/*
    Las importaciones y los módulos ES (ES Modules / ESM) en JavaScript y TypeScript son el sistema oficial y estándar del lenguaje (introducido en ES6 / ES2015) para dividir un programa en archivos independientes y reutilizables, exponiendo ciertas piezas con `export` y trayéndolas a otros archivos con `import`. Cada archivo se trata como un módulo autónomo: sus variables, funciones y clases quedan protegidas dentro de ese archivo y solo se comparten con otros mediante `export` e `import`.

    ¿Cómo se Activan o Reconocen?:
- En el navegador (HTML): Usando `<script type="module" src="app.js"></script>` (se cargan de forma diferida / deferred: no bloquean el renderizado del HTML y se ejecutan en orden cuando el documento está listo).
- En Node.js: Usando la extensión `.mjs` o configurando `"type": "module"` en el archivo `package.json`.
- En TypeScript: Los archivos que contienen `import` o `export` (o que usan `"module"` moderno en `tsconfig.json`) ya funcionan como módulos.

    Características Clave de los Módulos ES:
- Tienen `strict mode` automático: Todo código dentro de un módulo ES se ejecuta en modo estricto sin necesidad de escribir `"use strict";`.
- Tienen su propio ámbito (module scope): Lo que declares arriba de un módulo NO contamina el objeto global (`window` o `globalThis`) ni choca con variables de otros archivos.
- Se evalúan una sola vez: Si importas el mismo módulo en 5 archivos distintos, su código principal se ejecuta una sola vez y se reutiliza su resultado en caché.
- `import` se eleva (hoisting de importaciones): Las sentencias `import` se procesan antes de ejecutar el resto del cuerpo del módulo.
- Enlaces de solo lectura: Los enlaces importados (bindings) son de solo lectura en el archivo que importa (no debes reasignar una variable importada directamente).

    ¿Por qué son Importantes?:
- Evitan colisiones de nombres y dependencias ocultas entre archivos grandes.
- Facilitan el mantenimiento, las pruebas y la reutilización de código.
- Permiten el tree-shaking (las herramientas de empaquetado eliminan del código final las exportaciones que nunca usas).
*/

// ===========================================================================================================================
// 1. FUNDAMENTOS: ÁMBITO DE MÓDULO, EXPORTACIONES Y RUTAS
// ===========================================================================================================================

console.log('---------------------- 1.1 Exportaciones Nombradas (Named Exports) y Exportación por Defecto (Default Export) ----------------------');

/*
    1.1 Exportaciones nombradas y por defecto:
        - Qué son y qué hace: Los módulos ES soportan exportaciones nombradas (`export const` / `export function` / `export class` / `export { a, b }`), que exponen múltiples identificadores con su nombre exacto, y una exportación por defecto por módulo (`export default ...`), que expone un valor principal (función, clase, objeto, etc.) que puede importarse con cualquier nombre local sin llaves.
        - Para qué sirve y cómo se utiliza: Las exportaciones nombradas permiten agrupar utilidades o funciones relacionadas en un mismo archivo; la exportación por defecto suele usarse cuando el archivo representa una entidad o pieza principal.
        - En qué momento se utiliza y cuándo es recomendable usarlos: Prefiere exportaciones nombradas para utilidades, constantes y módulos con varias piezas (ayudan al autocompletado y a evitar nombres inconsistentes); usa `export default` cuando el módulo tenga una única responsabilidad principal.
*/

console.log('---------- exportaciones nombradas y por defecto ----------');

// Sintaxis de referencia para exportaciones nombradas y por defecto
console.log("---- export const / export { a, b } / export default ----");

// Ejemplo conceptual en un archivo `./calculadora.js`:
// export const IVA = 0.19;
// export function sumar(a, b) {
//     return a + b;
// }
// export default function formatearMoneda(monto) {
//     return `$${monto.toLocaleString("es-CO")}`;
// }

const sintaxisExportaciones = {
    nombradaInline: 'export function sumar(a, b) { return a + b; }',
    nombradaLista: 'export { fnA, CONST_B }',
    porDefecto: 'export default formatearMoneda'
};

let imp_1 = sintaxisExportaciones;
console.log(imp_1);


console.log('---------------------- 1.2 Rutas Relativas, Extensiones y Resolución de Módulos ----------------------');

/*
    1.2 Rutas y resolución de módulos:
        - Qué es y qué hace: En los módulos ES, las rutas locales empiezan con `./` (misma carpeta o subcarpetas) o `../` (carpeta superior) y, en entornos nativos como Node.js o navegadores sin bundler, exigen la extensión explícita del archivo (por ejemplo, `./helpers.js`); los paquetes externos se importan por nombre de paquete (bare specifier, como `'lodash'` o `'zod'`).
        - Para qué sirve y cómo se utiliza: Define de forma inequívoca qué archivo o paquete se carga en cada importación; se escribe `import { algo } from './archivo.js'`.
        - En qué momento se utiliza y cuándo es recomendable usarlos: Usa rutas relativas claras para tus propios archivos y especifica siempre la extensión cuando ejecutes el módulo directamente en el runtime sin un paso previo que reescriba rutas.
*/

console.log('---------- rutas y resolución de módulos ----------');

// Diferencia entre ruta en el mismo nivel, nivel superior y paquete externo
console.log("---- './mismo.js' / '../arriba.js' / 'paquete' ----");

const rutasEjemplo = {
    mismoDirectorio: './validaciones.js',
    directorioPadre: '../config/ajustes.js',
    paqueteExterno: 'nombre-del-paquete'
};

let imp_2 = rutasEjemplo;
console.log(imp_2);

// ===========================================================================================================================
// 2. FORMAS DE IMPORTAR: NOMBRADA, POR DEFECTO, ALIAS, NAMESPACE Y EFECTO LATERAL
// ===========================================================================================================================

console.log('---------------------- 2.1 Importación Nombrada, por Defecto y Combinada ----------------------');

/*
    2.1 Importación nombrada, por defecto y combinada:
        - Qué es y qué hace: `import { a, b } from './mod.js'` importa exportaciones nombradas respetando sus nombres originales; `import NombreLibre from './mod.js'` importa la exportación por defecto; también se pueden combinar en una sola sentencia: `import Principal, { a, b } from './mod.js'`.
        - Para qué sirve y cómo se utiliza: Permite traer exactamente las piezas necesarias de un módulo de forma explícita y legible.
        - En qué momento se utiliza y cuándo es recomendable usarlos: Úsalos como forma habitual de consumo de módulos; recuerda que los enlaces importados (bindings) son de solo lectura en el archivo que importa (no debes reasignar una variable importada directamente).
*/

console.log('---------- importación nombrada y por defecto ----------');

// Formas de escribir importaciones en ES Modules
console.log("---- import { a, b } / import Def / import Def, { a } ----");

// En un archivo que consume un módulo (`app.js`):
// import formatearMoneda, { sumar, IVA } from './calculadora.js';
// import { restar } from './matematicas.js';

const formasImportar = {
    nombrada: "import { sumar, IVA } from './calculadora.js'",
    porDefecto: "import formatearMoneda from './calculadora.js'",
    combinada: "import formatearMoneda, { sumar, IVA } from './calculadora.js'"
};

let imp_3 = formasImportar;
console.log(imp_3);

console.log('---------------------- 2.2 Alias (as) e Importación de Espacio de Nombres (* as) ----------------------');

/*
    2.2 Alias (as) e importación de espacio de nombres (* as):
        - Qué es y qué hace: La palabra clave `as` permite renombrar una exportación nombrada al importarla (`import { leer as leerArchivo } from './fs.js'`) para evitar colisiones de nombres; `import * as Utilidades from './utilidades.js'` agrupa todas las exportaciones nombradas (y `default` si existe) como propiedades de un objeto de espacio de nombres (namespace).
        - Para qué sirve y cómo se utiliza: Resuelve conflictos cuando dos módulos exportan una función con el mismo nombre o permite acceder a un conjunto amplio de funciones bajo un prefijo claro.
        - En qué momento se utiliza y cuándo es recomendable usarlos: Usa `as` cuando haya colisión de nombres o quieras dar un nombre más descriptivo en el contexto actual; usa `* as` con moderación cuando agrupar bajo un prefijo mejore la claridad, ya que importar todo el espacio de nombres puede limitar el tree-shaking si el bundler no lo optimiza.
*/

console.log('---------- alias (as) y namespace (* as) ----------');

// Renombrado con as y agrupación de exportaciones con * as
console.log("---- import { x as y } / import * as Mod ----");

// Ejemplo de sintaxis:
// import { IVA as IMPUESTO } from './calculadora.js';
// import * as Calc from './calculadora.js';

const aliasYNamespace = {
    alias: "import { IVA as IMPUESTO } from './calculadora.js'",
    namespace: "import * as Calc from './calculadora.js'"
};

let imp_4 = aliasYNamespace;
console.log(imp_4);

console.log('---------------------- 2.3 Importación por Efecto Lateral e Importación Dinámica (import()) ----------------------');

/*
    2.3 Efecto lateral e importación dinámica:
        - Qué es y qué hace: `import './setup.js'` ejecuta el código de nivel superior del módulo sin importar valores específicos; por otro lado, la función `import('./ruta.js')` es una importación dinámica que devuelve una `Promise` que resuelve con el objeto del módulo (se puede usar con `await import(...)` o `.then(...)`).
        - Para qué sirve y cómo se utiliza: La importación por efecto lateral sirve para inicializar configuraciones o registros globales; la importación dinámica permite cargar módulos bajo demanda (lazy loading), de forma condicional o dentro de funciones/callbacks.
        - En qué momento se utiliza y cuándo es recomendable usarlos: Prefiere importaciones estáticas arriba del archivo como regla general; usa `import('./modulo.js')` cuando el módulo sea pesado, condicional o no se necesite al arrancar la aplicación.
*/

console.log('---------- efecto lateral e importación dinámica ----------');

// Demostración de import() dinámico (devuelve una Promise)
console.log("---- import './efecto.js' / await import('./modulo.js') ----");

const ivaEjemplo = 0.19;
const sumarEjemplo = (a, b) => a + b;
const formatearEjemplo = (monto) => `$${monto.toLocaleString('es-CO')}`;

let imp_5 = formatearEjemplo(sumarEjemplo(10000, 10000 * ivaEjemplo));
console.log(imp_5);

async function cargarModuloOpcional() {
    // const modulo = await import('./reportePesado.js');
    // modulo.generarReporte();
    const cargaSimulada = await Promise.resolve('Módulo cargado bajo demanda');
    let imp_6 = cargaSimulada;
    console.log(imp_6);
}

cargarModuloOpcional();

// ===========================================================================================================================
// 3. REEXPORTACIONES E IMPORTACIONES EN TYPESCRIPT (import type / export type)
// ===========================================================================================================================

console.log('---------------------- 3.1 Reexportaciones (Barrels / export ... from) ----------------------');

/*
    3.1 Reexportaciones:
        - Qué es y qué hace: Permiten que un módulo reexponga exportaciones de otro módulo sin tener que importarlas y volver a declararlas manualmente: `export { a, b } from './otro.js'`, `export { a as aliasA } from './otro.js'`, `export * from './otro.js'` o `export { default as Nombre } from './otro.js'`.
        - Para qué sirve y cómo se utiliza: Centralizan puntos de entrada (como archivos `index.js` / `index.ts`) o reorganizan módulos internos sin romper las rutas de quienes ya importaban desde un lugar.
        - En qué momento se utiliza y cuándo es recomendable usarlas: Úsalas con criterio en puntos de entrada públicos o carpetas de módulo; evita crear cadenas circulares o barrels gigantescos si en tu proyecto afectan la velocidad de compilación o el tree-shaking.
*/

console.log('---------- reexportaciones ----------');

// Sintaxis de reexportación desde otros módulos
console.log("---- export { a } from './x.js' / export * from './x.js' ----");

// Ejemplo en un módulo índice:
// export { sumar, IVA } from './calculadora.js';
// export { default as formatearMoneda } from './calculadora.js';
// export * from './validadores.js';

const reexportaciones = {
    nombrada: "export { sumar, IVA } from './calculadora.js'",
    todo: "export * from './validadores.js'",
    aliasDefault: "export { default as formatearMoneda } from './calculadora.js'"
};

let imp_7 = reexportaciones;
console.log(imp_7);

console.log('---------------------- 3.2 Exportaciones e Importaciones de Solo Tipo en TypeScript (import type / export type) ----------------------');

/*
    3.2 Exportaciones e importaciones de solo tipo en TypeScript:
        - Qué es y qué hace: En TypeScript, `import type { TipoA, InterfazB } from './modelos.js'` (o el modificador inline `import { type TipoA, valorB } from './modelos.js'`) y `export type { TipoA }` / `export type * from './modelos.js'` indican explícitamente que esos identificadores son solo tipos y deben borrarse por completo al compilar a JavaScript.
        - Para qué sirve y cómo se utiliza: Evita que queden importaciones residuales en el JavaScript generado, ayuda a prevenir ciclos de importación en tiempo de ejecución y deja claro qué se usa solo para el chequeo de tipos.
        - En qué momento se utiliza y cuándo es recomendable usarla: Úsala en TypeScript siempre que importes o reexportes interfaces, `type` o alias de tipo que no existan en tiempo de ejecución (especialmente con `verbatimModuleSyntax` o `isolatedModules`).
*/

console.log('---------- import type y export type en TypeScript ----------');

// Ejemplo conceptual ejecutable en JS (con sintaxis de TS comentada)
console.log("---- import type { ... } / export type { ... } (TS) ----");

// En TypeScript:
// import type { Usuario } from './types/usuario';
// import { crearUsuario, type RolUsuario } from './servicios/usuario';
// export type { Usuario, RolUsuario };

const tipadoImportacionesTs = {
    soloTipo: "import type { Configuracion } from './types/config'",
    mixtoInline: "import { iniciarApp, type OpcionesApp } from './app'",
    exportarTipo: "export type { Configuracion, OpcionesApp }"
};

let imp_8 = tipadoImportacionesTs;
console.log(imp_8);
