// ============================================
// 04 - TEMPLATE STRINGS (Template Literals)
// ============================================
// Usan backticks (` `) en vez de comillas simples o dobles.
// Permiten interpolación, multilínea y expresiones embebidas.


// --------------------------------------------
// Concatenación antigua vs Template Strings
// --------------------------------------------

const nombre = "Ana";
const edad = 25;

// Antes (concatenación con +)
const mensajeAntiguo = "Hola, me llamo " + nombre + " y tengo " + edad + " años.";

// Ahora (template string con ${})
const mensajeModerno = `Hola, me llamo ${nombre} y tengo ${edad} años.`;

console.log(mensajeAntiguo); // Hola, me llamo Ana y tengo 25 años.
console.log(mensajeModerno); // Hola, me llamo Ana y tengo 25 años.


// --------------------------------------------
// Expresiones dentro de ${}
// --------------------------------------------
// No solo variables: cualquier expresión JS válida

console.log(`2 + 2 = ${2 + 2}`);                          // "2 + 2 = 4"
console.log(`Es mayor de edad: ${edad >= 18 ? "Sí" : "No"}`); // "Es mayor de edad: Sí"
console.log(`En 5 años tendrás ${edad + 5} años`);         // "En 5 años tendrás 30 años"
console.log(`Nombre en mayúsculas: ${nombre.toUpperCase()}`); // "Nombre en mayúsculas: ANA"

// Llamar funciones
const formatearPrecio = (precio) => `$${precio.toFixed(2)}`;
console.log(`Total: ${formatearPrecio(19.9)}`); // "Total: $19.90"


// --------------------------------------------
// Strings multilínea
// --------------------------------------------

// Antes (con \n o concatenación)
const htmlAntiguo = "<div>\n  <h1>Hola</h1>\n  <p>Mundo</p>\n</div>";

// Ahora (respeta saltos de línea naturales)
const htmlModerno = `
<div>
  <h1>Hola</h1>
  <p>Mundo</p>
</div>
`;

console.log(htmlModerno);


// --------------------------------------------
// Ejemplo práctico: generar HTML dinámico
// --------------------------------------------

const productos = [
  { nombre: "Laptop", precio: 999.99 },
  { nombre: "Mouse", precio: 29.99 },
  { nombre: "Teclado", precio: 59.99 },
];

const listaHTML = `
<ul>
  ${productos.map(p => `<li>${p.nombre} - $${p.precio}</li>`).join("\n  ")}
</ul>
`;

console.log(listaHTML);
// <ul>
//   <li>Laptop - $999.99</li>
//   <li>Mouse - $29.99</li>
//   <li>Teclado - $59.99</li>
// </ul>


// --------------------------------------------
// Ejemplo práctico: mensajes de log
// --------------------------------------------

const usuario = { id: 42, nombre: "Luis", rol: "admin" };
const accion = "LOGIN";

const logEntry = `[${new Date().toISOString()}] Usuario ${usuario.nombre} (ID: ${usuario.id}) realizó ${accion}`;
console.log(logEntry);


// --------------------------------------------
// Template strings anidados
// --------------------------------------------

const esAdmin = true;
const saludo = `Bienvenido${esAdmin ? `, ${nombre} (Administrador)` : `, ${nombre}`}`;
console.log(saludo); // "Bienvenido, Ana (Administrador)"
