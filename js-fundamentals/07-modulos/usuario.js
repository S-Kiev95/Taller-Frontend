// ============================================
// MÓDULO: usuario.js
// ============================================
// Demuestra el "default export" y named exports combinados.


// Named export
export function validarEmail(email) {
  return email.includes("@") && email.includes(".");
}

// Default export: solo puede haber UNO por archivo
// Se importa SIN llaves: import Usuario from "./usuario.js"
export default class Usuario {
  constructor(nombre, email) {
    this.nombre = nombre;
    this.email = email;
  }

  presentarse() {
    return `${this.nombre} (${this.email})`;
  }
}
