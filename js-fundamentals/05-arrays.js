// ============================================
// 05 - ARRAYS: forEach, filter, find, map
// ============================================
// Estos métodos son FUNDAMENTALES en React / React Native.
// Todos reciben un callback y NO modifican el array original.
// (excepto forEach, que no retorna nada nuevo)


const estudiantes = [
  { nombre: "Ana", edad: 22, nota: 9, activo: true },
  { nombre: "Luis", edad: 19, nota: 6, activo: true },
  { nombre: "Pedro", edad: 25, nota: 4, activo: false },
  { nombre: "María", edad: 21, nota: 8, activo: true },
  { nombre: "Carlos", edad: 23, nota: 7, activo: false },
  { nombre: "Lucía", edad: 20, nota: 10, activo: true },
];


// --------------------------------------------
// forEach - Iterar (ejecutar algo por cada elemento)
// --------------------------------------------
// - Ejecuta una función por cada elemento
// - NO retorna nada (siempre retorna undefined)
// - Se usa cuando solo queremos "hacer algo" (efecto secundario)

console.log("=== forEach ===");
estudiantes.forEach((estudiante, index) => {
  console.log(`${index + 1}. ${estudiante.nombre} - Nota: ${estudiante.nota}`);
});
// 1. Ana - Nota: 9
// 2. Luis - Nota: 6
// ... etc


// --------------------------------------------
// map - Transformar (crear un nuevo array modificado)
// --------------------------------------------
// - Retorna un NUEVO ARRAY con la misma cantidad de elementos
// - Cada elemento es el resultado del callback
// - MUY usado en React para renderizar listas

console.log("\n=== map ===");

// Obtener solo los nombres
const nombres = estudiantes.map(e => e.nombre);
console.log(nombres); // ["Ana", "Luis", "Pedro", "María", "Carlos", "Lucía"]

// Crear objetos transformados
const resumen = estudiantes.map(e => ({
  nombre: e.nombre,
  estado: e.nota >= 6 ? "Aprobado" : "Desaprobado",
}));
console.log(resumen);
// [{ nombre: "Ana", estado: "Aprobado" }, { nombre: "Pedro", estado: "Desaprobado" }, ...]

// Transformar valores
const notasDobles = estudiantes.map(e => e.nota * 2);
console.log(notasDobles); // [18, 12, 8, 16, 14, 20]


// --------------------------------------------
// filter - Filtrar (quedarse con los que cumplen condición)
// --------------------------------------------
// - Retorna un NUEVO ARRAY solo con los elementos que
//   pasaron la condición (callback retorna true)
// - Puede retornar menos elementos que el original

console.log("\n=== filter ===");

// Estudiantes aprobados (nota >= 6)
const aprobados = estudiantes.filter(e => e.nota >= 6);
console.log("Aprobados:", aprobados.map(e => e.nombre));
// ["Ana", "Luis", "María", "Carlos", "Lucía"]

// Estudiantes activos
const activos = estudiantes.filter(e => e.activo);
console.log("Activos:", activos.map(e => e.nombre));
// ["Ana", "Luis", "María", "Lucía"]

// Combinar condiciones
const activosAprobados = estudiantes.filter(e => e.activo && e.nota >= 6);
console.log("Activos y aprobados:", activosAprobados.map(e => e.nombre));
// ["Ana", "Luis", "María", "Lucía"]


// --------------------------------------------
// find - Encontrar (el PRIMER elemento que cumple)
// --------------------------------------------
// - Retorna el PRIMER elemento que cumple la condición
// - Retorna undefined si ninguno cumple
// - Solo retorna UN elemento (no un array)

console.log("\n=== find ===");

// Buscar por nombre
const ana = estudiantes.find(e => e.nombre === "Ana");
console.log("Encontrado:", ana); // { nombre: "Ana", edad: 22, nota: 9, activo: true }

// Buscar el primer desaprobado
const primerDesaprobado = estudiantes.find(e => e.nota < 6);
console.log("Primer desaprobado:", primerDesaprobado?.nombre); // "Pedro"

// Buscar algo que no existe
const inexistente = estudiantes.find(e => e.nombre === "Zoe");
console.log("Inexistente:", inexistente); // undefined


// --------------------------------------------
// Encadenar métodos (Chaining)
// --------------------------------------------
// Como map y filter retornan arrays, se pueden encadenar

console.log("\n=== Chaining ===");

// Nombres de estudiantes activos con nota >= 8, en mayúsculas
const resultado = estudiantes
  .filter(e => e.activo)            // solo activos
  .filter(e => e.nota >= 8)         // solo nota >= 8
  .map(e => e.nombre.toUpperCase()); // transformar a mayúsculas

console.log(resultado); // ["ANA", "MARÍA", "LUCÍA"]


// Crear un reporte
const reporte = estudiantes
  .filter(e => e.activo)
  .map(e => `${e.nombre}: ${e.nota >= 6 ? "Aprobado" : "Desaprobado"}`)
  .join("\n");

console.log(reporte);
// Ana: Aprobado
// Luis: Aprobado
// María: Aprobado
// Lucía: Aprobado


// --------------------------------------------
// Otros métodos útiles (bonus)
// --------------------------------------------

// some - ¿Alguno cumple?
const hayDesaprobados = estudiantes.some(e => e.nota < 6);
console.log("\n¿Hay desaprobados?", hayDesaprobados); // true

// every - ¿Todos cumplen?
const todosActivos = estudiantes.every(e => e.activo);
console.log("¿Todos activos?", todosActivos); // false

// reduce - Acumular/reducir a un valor
const promedioNotas = estudiantes.reduce((sum, e) => sum + e.nota, 0) / estudiantes.length;
console.log("Promedio de notas:", promedioNotas.toFixed(1)); // 7.3

// findIndex - Índice del primer elemento que cumple
const indicePedro = estudiantes.findIndex(e => e.nombre === "Pedro");
console.log("Índice de Pedro:", indicePedro); // 2

// includes (para arrays simples)
const numeros = [1, 2, 3, 4, 5];
console.log("¿Incluye 3?", numeros.includes(3)); // true
