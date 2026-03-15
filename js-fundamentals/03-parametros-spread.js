// ============================================
// 03 - PARÁMETROS POR DEFECTO, REST Y SPREAD
// ============================================


// --------------------------------------------
// Parámetros por defecto (Default Parameters)
// --------------------------------------------
// Permiten asignar un valor predeterminado si no se pasa argumento.

function crearUsuario(nombre, rol = "estudiante", activo = true) {
  return { nombre, rol, activo };
}

console.log(crearUsuario("Ana"));                    // { nombre: "Ana", rol: "estudiante", activo: true }
console.log(crearUsuario("Luis", "admin"));           // { nombre: "Luis", rol: "admin", activo: true }
console.log(crearUsuario("Pedro", "editor", false));  // { nombre: "Pedro", rol: "editor", activo: false }

// También funciona con arrow functions
const saludar = (nombre, saludo = "Hola") => `${saludo}, ${nombre}!`;
console.log(saludar("María"));          // "Hola, María!"
console.log(saludar("María", "Hey"));   // "Hey, María!"

// Los valores por defecto pueden ser expresiones
const generarId = (prefijo = "usr", numero = Date.now()) => `${prefijo}_${numero}`;
console.log(generarId());          // "usr_1709..." (timestamp actual)
console.log(generarId("admin"));   // "admin_1709..."


// --------------------------------------------
// Parámetro Rest (...rest)
// --------------------------------------------
// Agrupa los argumentos restantes en un ARRAY.
// SIEMPRE debe ser el ÚLTIMO parámetro.

function registrarEquipo(lider, ...miembros) {
  console.log(`Líder: ${lider}`);
  console.log(`Miembros: ${miembros.join(", ")}`);
  console.log(`Total del equipo: ${miembros.length + 1}`);
}

registrarEquipo("Ana", "Luis", "Pedro", "María");
// Líder: Ana
// Miembros: Luis, Pedro, María
// Total del equipo: 4

// Rest con arrow function
const sumarTodos = (...numeros) => numeros.reduce((acc, n) => acc + n, 0);
console.log(sumarTodos(1, 2, 3, 4, 5)); // 15
console.log(sumarTodos(10, 20));         // 30

// Rest vs arguments:
// - rest produce un Array real (con todos los métodos de array)
// - arguments es un "array-like" (sin map, filter, etc.)
// - rest solo captura los parámetros "restantes"
// - arguments captura TODOS los argumentos


// --------------------------------------------
// Operador Spread (...)
// --------------------------------------------
// "Desparrama" los elementos de un iterable (array, string, objeto).
// Es lo OPUESTO a rest: rest agrupa, spread desparrama.

// --- Spread con Arrays ---

const frutas = ["manzana", "banana"];
const verduras = ["lechuga", "tomate"];

// Combinar arrays
const alimentos = [...frutas, ...verduras];
console.log(alimentos); // ["manzana", "banana", "lechuga", "tomate"]

// Agregar elementos
const masFrutas = ["naranja", ...frutas, "uva"];
console.log(masFrutas); // ["naranja", "manzana", "banana", "uva"]

// Copiar un array (copia superficial)
const copiaFrutas = [...frutas];
copiaFrutas.push("kiwi");
console.log(frutas);      // ["manzana", "banana"]  (original intacto)
console.log(copiaFrutas); // ["manzana", "banana", "kiwi"]

// Pasar elementos como argumentos
const numeros = [5, 2, 8, 1, 9];
console.log(Math.max(...numeros)); // 9  (equivale a Math.max(5, 2, 8, 1, 9))


// --- Spread con Objetos ---

const datosBase = { nombre: "Ana", edad: 25 };
const datosExtra = { email: "ana@mail.com", rol: "dev" };

// Combinar objetos
const usuarioCompleto = { ...datosBase, ...datosExtra };
console.log(usuarioCompleto);
// { nombre: "Ana", edad: 25, email: "ana@mail.com", rol: "dev" }

// Sobrescribir propiedades (el último gana)
const usuarioActualizado = { ...datosBase, edad: 26, ciudad: "Buenos Aires" };
console.log(usuarioActualizado);
// { nombre: "Ana", edad: 26, ciudad: "Buenos Aires" }

// Copiar un objeto (copia superficial)
const copiaUsuario = { ...datosBase };
copiaUsuario.nombre = "Luis";
console.log(datosBase.nombre);   // "Ana"  (original intacto)
console.log(copiaUsuario.nombre); // "Luis"


// --- Spread con Strings ---
const letras = [..."Hola"];
console.log(letras); // ["H", "o", "l", "a"]


// --------------------------------------------
// Ejemplo práctico: función flexible con rest + spread
// --------------------------------------------

function logConFecha(nivel, ...mensajes) {
  const fecha = new Date().toLocaleTimeString();
  console.log(`[${fecha}] [${nivel.toUpperCase()}]`, ...mensajes);
}

logConFecha("info", "Servidor iniciado", "en puerto 3000");
logConFecha("error", "Falló la conexión a la base de datos");


// --------------------------------------------
// Resumen visual
// --------------------------------------------
// REST:   function foo(...args)     ->  agrupa argumentos en array
// SPREAD: foo(...array)             ->  desparrama array en argumentos
// SPREAD: { ...obj }               ->  desparrama propiedades de objeto
// DEFAULT: function foo(x = valor)  ->  valor por defecto si x es undefined
