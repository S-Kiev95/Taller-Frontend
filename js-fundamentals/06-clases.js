// ============================================
// 06 - CLASES: Constructor, Propiedades, Herencia,
//       Métodos y Métodos Estáticos
// ============================================
// Las clases en JS son "azúcar sintáctico" sobre prototipos.
// Pero la sintaxis es mucho más clara y familiar.


// --------------------------------------------
// Clase básica con constructor y métodos
// --------------------------------------------

class Persona {
  // El constructor se ejecuta al hacer "new Persona(...)"
  constructor(nombre, edad) {
    // "this" se refiere a la instancia que se está creando
    this.nombre = nombre;
    this.edad = edad;
  }

  // Método de instancia (disponible en cada objeto creado)
  presentarse() {
    return `Hola, soy ${this.nombre} y tengo ${this.edad} años.`;
  }

  esAdulto() {
    return this.edad >= 18;
  }

  // Método estático (se llama en la CLASE, no en la instancia)
  static crearAnonimo() {
    return new Persona("Anónimo", 0);
  }
}

// Crear instancias con "new"
const ana = new Persona("Ana", 25);
const luis = new Persona("Luis", 16);

console.log(ana.presentarse());  // "Hola, soy Ana y tengo 25 años."
console.log(luis.esAdulto());    // false

// Métodos estáticos se llaman en la clase, NO en la instancia
const anonimo = Persona.crearAnonimo();
console.log(anonimo.presentarse()); // "Hola, soy Anónimo y tengo 0 años."
// ana.crearAnonimo(); // ERROR: no es un método de instancia


// --------------------------------------------
// Propiedades de clase (campos)
// --------------------------------------------

class Contador {
  // Propiedad con valor por defecto
  cuenta = 0;

  // Propiedad estática (pertenece a la clase)
  static totalContadores = 0;

  constructor(nombre) {
    this.nombre = nombre;
    Contador.totalContadores++;
  }

  incrementar() {
    this.cuenta++;
  }

  obtenerValor() {
    return `${this.nombre}: ${this.cuenta}`;
  }
}

const c1 = new Contador("Visitas");
const c2 = new Contador("Clicks");
c1.incrementar();
c1.incrementar();
c2.incrementar();

console.log(c1.obtenerValor()); // "Visitas: 2"
console.log(c2.obtenerValor()); // "Clicks: 1"
console.log(`Total de contadores: ${Contador.totalContadores}`); // 2


// --------------------------------------------
// Herencia con extends
// --------------------------------------------
// Una clase puede EXTENDER otra, heredando sus propiedades y métodos.

class Animal {
  constructor(nombre, sonido) {
    this.nombre = nombre;
    this.sonido = sonido;
  }

  hablar() {
    return `${this.nombre} dice ${this.sonido}`;
  }

  describir() {
    return `Soy un animal llamado ${this.nombre}`;
  }
}

class Perro extends Animal {
  constructor(nombre, raza) {
    // super() llama al constructor de la clase padre
    // DEBE llamarse antes de usar "this"
    super(nombre, "Guau!");
    this.raza = raza;
  }

  // Método propio de Perro
  buscar(objeto) {
    return `${this.nombre} busca ${objeto}`;
  }

  // Sobrescribir un método del padre (override)
  describir() {
    return `Soy un perro ${this.raza} llamado ${this.nombre}`;
  }
}

class Gato extends Animal {
  constructor(nombre) {
    super(nombre, "Miau!");
    this.vidasRestantes = 7;
  }

  // Método propio
  perderVida() {
    if (this.vidasRestantes > 0) {
      this.vidasRestantes--;
    }
    return `${this.nombre} tiene ${this.vidasRestantes} vidas restantes`;
  }
}

const firulais = new Perro("Firulais", "Golden Retriever");
const michi = new Gato("Michi");

console.log(firulais.hablar());    // "Firulais dice Guau!"  (heredado)
console.log(firulais.describir()); // "Soy un perro Golden Retriever..." (sobrescrito)
console.log(firulais.buscar("pelota")); // "Firulais busca pelota" (propio)

console.log(michi.hablar());       // "Michi dice Miau!"  (heredado)
console.log(michi.perderVida());   // "Michi tiene 6 vidas restantes" (propio)

// instanceof - verificar si un objeto es instancia de una clase
console.log(firulais instanceof Perro);  // true
console.log(firulais instanceof Animal); // true (herencia)
console.log(michi instanceof Perro);     // false


// --------------------------------------------
// Getters y Setters
// --------------------------------------------

class Producto {
  constructor(nombre, precioBase) {
    this.nombre = nombre;
    this._precioBase = precioBase; // convención: _ = "privado"
  }

  // Getter: se accede como propiedad (sin paréntesis)
  get precio() {
    return `$${this._precioBase.toFixed(2)}`;
  }

  get precioConIva() {
    return `$${(this._precioBase * 1.21).toFixed(2)}`;
  }

  // Setter: se asigna como propiedad
  set precioBase(valor) {
    if (valor < 0) {
      console.log("El precio no puede ser negativo");
      return;
    }
    this._precioBase = valor;
  }
}

const laptop = new Producto("Laptop", 999.99);
console.log(laptop.precio);       // "$999.99"  (usa el getter)
console.log(laptop.precioConIva); // "$1209.99"

laptop.precioBase = 899.99;       // usa el setter
console.log(laptop.precio);       // "$899.99"

laptop.precioBase = -100;         // "El precio no puede ser negativo"


// --------------------------------------------
// Ejemplo práctico: modelo de datos para una app
// --------------------------------------------

class Usuario {
  static contadorId = 0;

  constructor(nombre, email) {
    this.id = ++Usuario.contadorId;
    this.nombre = nombre;
    this.email = email;
    this.creadoEn = new Date();
  }

  get info() {
    return `[${this.id}] ${this.nombre} <${this.email}>`;
  }

  static fromJSON(json) {
    return new Usuario(json.nombre, json.email);
  }
}

const u1 = Usuario.fromJSON({ nombre: "Ana", email: "ana@mail.com" });
const u2 = new Usuario("Luis", "luis@mail.com");

console.log(u1.info); // "[1] Ana <ana@mail.com>"
console.log(u2.info); // "[2] Luis <luis@mail.com>"
