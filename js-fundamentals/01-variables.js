// ============================================
// 01 - VARIABLES: var, let, const
// ============================================
// En JavaScript hay 3 formas de declarar variables.
// Entender sus diferencias es clave para escribir código predecible.


// --------------------------------------------
// var  (ES5 - la forma antigua)
// --------------------------------------------
// - Tiene scope de FUNCION (no de bloque)
// - Se puede re-declarar y re-asignar
// - Sufre "hoisting": se eleva al tope de su scope, pero sin valor

console.log(nombre); // undefined  (no da error, pero tampoco tiene valor)
var nombre = "Ana";
console.log(nombre); // "Ana"

// Problema clásico con var y bloques:
if (true) {
  var mensaje = "Hola desde el if";
}
console.log(mensaje); // "Hola desde el if"  <-- se "escapó" del bloque


// --------------------------------------------
// let  (ES6+)
// --------------------------------------------
// - Tiene scope de BLOQUE { }
// - Se puede re-asignar, pero NO re-declarar en el mismo scope
// - No se puede usar antes de declararla (Temporal Dead Zone)

let edad = 25;
edad = 26; // OK, se puede re-asignar

if (true) {
  let dentroDelIf = "solo vivo aquí";
  console.log(dentroDelIf); // "solo vivo aquí"
}
// console.log(dentroDelIf); // ERROR: dentroDelIf is not defined


// --------------------------------------------
// const  (ES6+)
// --------------------------------------------
// - Tiene scope de BLOQUE { }
// - NO se puede re-asignar (es constante en la referencia)
// - DEBE inicializarse al declararla

const PI = 3.14159;
// PI = 3; // ERROR: Assignment to constant variable

// IMPORTANTE: const NO hace inmutable el contenido de objetos/arrays
const usuario = { nombre: "Luis", edad: 30 };
usuario.edad = 31;          // OK, modificamos una propiedad
console.log(usuario.edad);  // 31
// usuario = {};             // ERROR: no se puede re-asignar la referencia

const colores = ["rojo", "verde"];
colores.push("azul");        // OK, modificamos el contenido del array
console.log(colores);        // ["rojo", "verde", "azul"]


// --------------------------------------------
// Resumen y buenas prácticas
// --------------------------------------------
// 1. Usar CONST por defecto
// 2. Usar LET cuando necesites re-asignar
// 3. NUNCA usar var en código moderno
//
// ¿Por qué? const y let tienen scope de bloque, lo cual
// hace el código más predecible y evita bugs sutiles.


// --------------------------------------------
// Ejemplo práctico: loop con var vs let
// --------------------------------------------

// Con var (bug clásico):
for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log("var i:", i), 100);
}
// Imprime: 3, 3, 3  (todas referencian la misma variable)

// Con let (comportamiento correcto):
for (let j = 0; j < 3; j++) {
  setTimeout(() => console.log("let j:", j), 200);
}
// Imprime: 0, 1, 2  (cada iteración tiene su propia variable)
