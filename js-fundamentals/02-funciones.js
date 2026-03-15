// ============================================
// 02 - FUNCIONES: Declaración, Arrow y Hoisting
// ============================================


// --------------------------------------------
// Declaración de función (function declaration)
// --------------------------------------------
// - Se declara con la palabra clave "function"
// - Tiene su propio "this"
// - Sufre HOISTING: se puede llamar ANTES de declararla

saludar("María"); // Funciona gracias al hoisting

function saludar(nombre) {
  console.log(`Hola, ${nombre}!`);
}

saludar("Pedro"); // También funciona, obviamente


// --------------------------------------------
// Expresión de función (function expression)
// --------------------------------------------
// - Se asigna a una variable
// - NO sufre hoisting (la variable sí se eleva, pero sin valor)

// despedir("Juan"); // ERROR: despedir is not a function (o not defined)

const despedir = function (nombre) {
  console.log(`Adiós, ${nombre}!`);
};

despedir("Juan"); // OK


// --------------------------------------------
// Arrow Functions (ES6+)
// --------------------------------------------
// Sintaxis más corta para escribir funciones.
// Diferencias clave con function declaration:
//   1. NO tienen su propio "this" (heredan el del contexto)
//   2. NO tienen "arguments"
//   3. NO se pueden usar como constructores (new)
//   4. NO sufren hoisting

// Sintaxis completa
const sumar = (a, b) => {
  return a + b;
};

// Retorno implícito (sin llaves, una sola expresión)
const multiplicar = (a, b) => a * b;

// Un solo parámetro: paréntesis opcionales
const doble = n => n * 2;

// Sin parámetros: paréntesis obligatorios
const saludarMundo = () => "Hola Mundo";

console.log(sumar(2, 3));       // 5
console.log(multiplicar(4, 5)); // 20
console.log(doble(7));          // 14
console.log(saludarMundo());    // "Hola Mundo"

// Retornar un objeto literal (hay que envolver en paréntesis)
const crearUsuario = (nombre, edad) => ({ nombre, edad });
console.log(crearUsuario("Ana", 25)); // { nombre: "Ana", edad: 25 }


// --------------------------------------------
// HOISTING en detalle
// --------------------------------------------
// JavaScript "eleva" las declaraciones al tope de su scope
// antes de ejecutar el código.

// function declaration -> se eleva COMPLETA (nombre + cuerpo)
// var                  -> se eleva solo la declaración (valor = undefined)
// let / const          -> se elevan pero NO se inicializan (Temporal Dead Zone)
// arrow / expression   -> dependen de si usan var, let o const

console.log(typeof funcionElevada);    // "function"
console.log(typeof funcionNoElevada);  // undefined (var se elevó sin valor)
// console.log(typeof arrowNoElevada); // ERROR si usamos let/const

function funcionElevada() {
  return "Estoy disponible desde el inicio";
}

var funcionNoElevada = function () {
  return "No estoy disponible antes de esta línea";
};


// --------------------------------------------
// "this" en arrow vs function
// --------------------------------------------
// Este es uno de los conceptos más importantes para mobile (React Native)

const equipo = {
  nombre: "Los Devs",
  miembros: ["Ana", "Luis", "Pedro"],

  // Con function declaration: this = equipo
  mostrarMiembrosFunction: function () {
    console.log("--- function ---");
    // Aquí this.nombre funciona
    this.miembros.forEach(function (miembro) {
      // Aquí "this" ya NO es "equipo", es undefined (strict) o window
      // console.log(`${miembro} pertenece a ${this.nombre}`); // ERROR
    });
  },

  // Con arrow function: this se hereda del contexto (equipo)
  mostrarMiembrosArrow: function () {
    console.log("--- arrow ---");
    this.miembros.forEach(miembro => {
      // Aquí "this" SÍ es "equipo" porque arrow hereda el this
      console.log(`${miembro} pertenece a ${this.nombre}`);
    });
  },
};

equipo.mostrarMiembrosFunction();
equipo.mostrarMiembrosArrow();


// --------------------------------------------
// ¿Cuándo usar cada una?
// --------------------------------------------
// Arrow functions: callbacks, métodos de array, funciones cortas
// Function declaration: métodos de objeto, funciones que necesitan this propio,
//                       funciones que se benefician del hoisting
