console.log('---------------------- Clases en JavaScript y TypeScript ----------------------');

// Clases (Programación Orientada a Objetos)

/*
    Una clase en JavaScript y TypeScript es una plantilla o molde estructurado para crear objetos (instancias) que comparten propiedades y comportamientos definidos, construidos sobre el sistema de prototipos de JavaScript. Sirve para modelar entidades de dominio con estado y operaciones cohesivas, reutilizar lógica mediante herencia, encapsular datos internos y aplicar contratos tipados en TypeScript. En términos de significado, una clase define la estructura y el comportamiento de un tipo de entidad («qué datos tiene y qué acciones puede ejecutar»), mientras que cada instancia creada con new es un ejemplar concreto con su propio estado. Se utiliza siempre que necesites organizar entidades complejas con estado mutable o métodos asociados, combinar herencia y encapsulación, o definir modelos tipados con class, interface o implements en TypeScript.
*/

// ===========================================================================================================================
// 1. FUNDAMENTOS: DECLARACIÓN, CONSTRUCTOR Y PROPIEDADES / MÉTODOS DE INSTANCIA
// ===========================================================================================================================

console.log('---------------------- 1.1 Declaración de Clase y constructor ----------------------');

/*
    1.1 Declaración y constructor:
        - Qué es y qué hace: class NombreClase { constructor(...) { ... } } define una clase; el método especial constructor() se ejecuta automáticamente al instanciar con new NombreClase(...) para inicializar las propiedades propias de la instancia mediante this.
        - Para qué sirve y cómo se utiliza: Permite crear múltiples objetos con la misma estructura inicial pero valores propios; solo puede existir un constructor por clase y dentro de él this apunta a la nueva instancia en construcción.
        - En qué momento se utiliza y cuándo es recomendable usarla: Úsala siempre que una instancia requiera recibir datos iniciales o preparar su estado al crearse; si no necesitas inicializar parámetros, JavaScript provee un constructor vacío por defecto.
*/

console.log('---------- class y constructor ----------');

// Declaración de clase e inicialización de propiedades en constructor
console.log("---- class / constructor / new ----");

class ProductoInventario {
    constructor(codigo, nombre, precioUnitario) {
        this.codigo = codigo;
        this.nombre = nombre;
        this.precioUnitario = precioUnitario;
    }
}

const teclado = new ProductoInventario('TEC-01', 'Teclado Mecánico', 180);
let cls_1 = teclado;
console.log(cls_1);

console.log('---------------------- 1.2 Propiedades y Métodos de Instancia ----------------------');

/*
    1.2 Propiedades y métodos de instancia:
        - Qué es y qué hace: Las propiedades de instancia almacenan los datos propios de cada objeto creado; los métodos de instancia se definen dentro de la clase (sin palabra function) y quedan en el prototipo compartido por todas las instancias, accediendo a los datos del objeto que los invoca mediante this.
        - Para qué sirve y cómo se utiliza: Agrupan el estado de cada instancia con las acciones que operan sobre él sin duplicar la función en memoria por cada objeto; se llaman como instancia.metodo().
        - En qué momento se utiliza y cuándo es recomendable usarlos: Úsalos cuando la acción dependa o modifique el estado de una instancia concreta; recuerda que si extraes un método suelto (const fn = obj.metodo), this puede perder su contexto si no se vincula.
*/

console.log('---------- propiedades y métodos de instancia ----------');

// Método de instancia que opera sobre this
console.log("---- instancia.metodo() ----");

class CuentaAhorro {
    constructor(titular, saldoInicial = 0) {
        this.titular = titular;
        this.saldo = saldoInicial;
    }

    depositar(monto) {
        if (monto > 0) {
            this.saldo += monto;
        }
        return this.saldo;
    }

    resumen() {
        return `${this.titular}: $${this.saldo}`;
    }
}

const cuentaAna = new CuentaAhorro('Ana', 50);
cuentaAna.depositar(30);

let cls_2 = cuentaAna.resumen();
console.log(cls_2);

// ===========================================================================================================================
// 2. ENCAPSULACIÓN, GETTERS / SETTERS Y MIEMBROS ESTÁTICOS
// ===========================================================================================================================

console.log('---------------------- 2.1 Campos Privados (#) y Encapsulación ----------------------');

/*
    2.1 Campos privados (#):
        - Qué es y qué hace: Los campos y métodos privados comienzan con # (por ejemplo, #saldo) y son verdaderamente privados a nivel de lenguaje: no pueden leerse ni modificarse desde fuera de la clase, evitando accesos accidentales o colisiones de nombres.
        - Para qué sirve y cómo se utiliza: Protegen el estado interno y las invariantes de una clase (como impedir saldos negativos o estados inválidos); se declaran en el cuerpo de la clase antes de usarse con this.#campo.
        - En qué momento se utiliza y cuándo es recomendable usarlos: Úsalos para datos sensibles, estados internos o validaciones críticas que solo deban manipularse a través de métodos, getters o setters controlados.
*/

console.log('---------- campos privados (#) ----------');

// Encapsulación estricta con campo privado #pin
console.log("---- #campoPrivado ----");

class BilleteraSegura {
    #saldo;

    constructor(saldoInicial = 0) {
        this.#saldo = saldoInicial >= 0 ? saldoInicial : 0;
    }

    ingresar(cantidad) {
        if (cantidad > 0) {
            this.#saldo += cantidad;
        }
    }

    consultarSaldo() {
        return this.#saldo;
    }
}

const billetera = new BilleteraSegura(100);
billetera.ingresar(50);

let cls_3 = billetera.consultarSaldo();
console.log(cls_3);

console.log('---------------------- 2.2 Getters y Setters (get / set) ----------------------');

/*
    2.2 Getters y setters:
        - Qué es y qué hace: get propiedad() define una propiedad calculada o de solo lectura que se evalúa al acceder a ella (sin paréntesis); set propiedad(valor) intercepta la asignación para validar o transformar el valor antes de guardarlo.
        - Para qué sirve y cómo se utiliza: Permiten exponer propiedades con interfaz de lectura/escritura natural mientras esconden cálculos o validaciones; se escriben con get nombre() y set nombre(valor).
        - En qué momento se utiliza y cuándo es recomendable usarlos: Usa getters para valores derivados o de solo lectura y setters cuando asignar una propiedad requiera validación; evita efectos secundarios inesperados o bucles recursivos dentro del setter.
*/

console.log('---------- getters y setters ----------');

// Propiedad calculada con get y validación al asignar con set
console.log("---- get prop() / set prop(v) ----");

class Rectangulo {
    constructor(ancho, alto) {
        this._ancho = ancho;
        this._alto = alto;
    }

    get area() {
        return this._ancho * this._alto;
    }

    set ancho(nuevoAncho) {
        if (nuevoAncho > 0) {
            this._ancho = nuevoAncho;
        }
    }
}

const fig = new Rectangulo(4, 5);
fig.ancho = 6;

let cls_4 = fig.area;
console.log(cls_4);

console.log('---------------------- 2.3 Propiedades y Métodos Estáticos (static) ----------------------');

/*
    2.3 Propiedades y métodos estáticos (static):
        - Qué es y qué hace: Los miembros marcados con static pertenecen a la propia clase y no a las instancias individuales; dentro de un método static, this apunta a la clase (no a una instancia).
        - Para qué sirve y cómo se utiliza: Sirven para funciones utilitarias relacionadas con la clase, métodos fábrica (factory methods), contadores globales o constantes de clase; se invocan como NombreClase.metodoEstatico().
        - En qué momento se utiliza y cuándo es recomendable usarlos: Úsalos cuando la operación no dependa de los datos de una instancia concreta, sino de la clase en sí o de construir instancias a partir de distintos formatos de entrada.
*/

console.log('---------- miembros estáticos (static) ----------');

// Método fábrica estático y constante de clase
console.log("---- Clase.metodoEstatico() ----");

class ConversorMoneda {
    static TASA_COP_USD = 4000;

    static desdeUsd(dolares) {
        return new ConversorMoneda(dolares * ConversorMoneda.TASA_COP_USD);
    }

    constructor(pesos) {
        this.pesos = pesos;
    }
}

const montoConvertido = ConversorMoneda.desdeUsd(25);
let cls_5 = montoConvertido.pesos;
console.log(cls_5);

// ===========================================================================================================================
// 3. HERENCIA (extends Y super) Y POLIMORFISMO
// ===========================================================================================================================

console.log('---------------------- 3.1 Herencia con extends y super ----------------------');

/*
    3.1 Herencia (extends y super):
        - Qué es y qué hace: extends permite que una subclase (clase hija) herede propiedades y métodos de una clase base (clase padre); dentro de una subclase con constructor, super(...) invoca al constructor padre (obligatorio antes de usar this) y super.metodo() llama a métodos del padre.
        - Para qué sirve y cómo se utiliza: Permite especializar comportamientos comunes y sobrescribir métodos (polimorfismo) sin duplicar la lógica base; se escribe class Hija extends Padre { constructor(...) { super(...); } }.
        - En qué momento se utiliza y cuándo es recomendable usarla: Úsala cuando exista una relación genuina de especialización («es un tipo de»); prefiere composición cuando solo quieras reutilizar funciones o comportamientos sin jerarquía rígida.
*/

console.log('---------- herencia con extends y super ----------');

// Subclase que extiende una clase base y sobrescribe un método
console.log("---- class Hija extends Padre / super() ----");

class Notificacion {
    constructor(destinatario) {
        this.destinatario = destinatario;
    }

    enviar() {
        return `Enviando aviso a ${this.destinatario}`;
    }
}

class NotificacionCorreo extends Notificacion {
    constructor(destinatario, asunto) {
        super(destinatario);
        this.asunto = asunto;
    }

    enviar() {
        return `${super.enviar()} por correo con asunto "${this.asunto}"`;
    }
}

const correoBienvenida = new NotificacionCorreo('jonathan@correo.com', 'Bienvenido');
let cls_6 = correoBienvenida.enviar();
console.log(cls_6);

// ===========================================================================================================================
// 4. CLASES EN TYPESCRIPT (MODIFICADORES, READONLY, INTERFACES E IMPLEMENTS)
// ===========================================================================================================================

console.log('---------------------- 4.1 Modificadores, readonly e implements en TypeScript ----------------------');

/*
    4.1 Clases en TypeScript:
        - Qué es y qué hace: TypeScript añade tipado a propiedades y métodos de clase, modificadores de acceso (public, protected, private), la palabra clave readonly para propiedades que solo pueden asignarse en la declaración o el constructor, clases abstractas (abstract class) y la implementación de contratos mediante implements.
        - Para qué sirve y cómo se utiliza: Aplica comprobación estática de tipos y visibilidad antes de ejecutar el código, garantizando que las clases cumplan interfaces y protegiendo estados internos; se escribe class Servicio implements Contrato { private readonly url: string; ... }.
        - En qué momento se utiliza y cuándo es recomendable usarla: Úsalo siempre en TypeScript para modelar servicios, entidades o repositorios tipados; ten en cuenta que private/protected en TS son comprobaciones en tiempo de compilación, mientras que #campo es privacidad real en tiempo de ejecución.
*/

console.log('---------- clases tipadas en TypeScript ----------');

// Ejemplo conceptual ejecutable en JS (con sintaxis de TS comentada)
console.log("---- public / protected / private / readonly / implements (TS) ----");

// En TypeScript:
// interface Serializables {
//     toJSON(): Record<string, unknown>;
// }
// class SesionUsuario implements Serializables {
//     public readonly id: string;
//     private activa: boolean;
//     constructor(id: string, activa = true) {
//         this.id = id;
//         this.activa = activa;
//     }
//     public toJSON() {
//         return { id: this.id, activa: this.activa };
//     }
// }

class SesionEjemplo {
    constructor(id, activa = true) {
        this.id = id;
        this.activa = activa;
    }

    toJSON() {
        return { id: this.id, activa: this.activa };
    }
}

const sesion = new SesionEjemplo('USR-77');
let cls_7 = sesion.toJSON();
console.log(cls_7);