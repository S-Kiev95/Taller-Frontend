// ============================================
// MÓDULO: matematica.js
// ============================================
// Este archivo EXPORTA funciones y constantes
// para ser usadas desde otros archivos.


// --------------------------------------------
// Named exports (exportaciones con nombre)
// --------------------------------------------
// Se importan usando { nombre } en el archivo destino.

export const PI = 3.14159;

export function sumar(a, b) {
  return a + b;
}

export function restar(a, b) {
  return a - b;
}

export const multiplicar = (a, b) => a * b;

// También se pueden exportar al final
function dividir(a, b) {
  if (b === 0) throw new Error("No se puede dividir por cero");
  return a / b;
}

function potencia(base, exponente) {
  return base ** exponente;
}

export { dividir, potencia };
