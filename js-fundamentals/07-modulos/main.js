// ============================================
// 07 - MÓDULOS: import y export
// ============================================
// Los módulos permiten dividir el código en archivos separados.
// Cada archivo es un módulo con su propio scope.
//
// Para usar módulos en el navegador:
//   <script type="module" src="main.js"></script>
//
// En Node.js: agregar "type": "module" en package.json
// En React Native / frameworks: ya viene configurado


// --------------------------------------------
// Importar named exports (con llaves)
// --------------------------------------------
import { sumar, restar, multiplicar, PI } from "./matematica.js";

console.log("=== Named imports ===");
console.log(`PI = ${PI}`);
console.log(`2 + 3 = ${sumar(2, 3)}`);
console.log(`10 - 4 = ${restar(10, 4)}`);
console.log(`5 * 3 = ${multiplicar(5, 3)}`);


// --------------------------------------------
// Importar con alias (renombrar)
// --------------------------------------------
import { dividir as div, potencia as pow } from "./matematica.js";

console.log("\n=== Imports con alias ===");
console.log(`10 / 3 = ${div(10, 3)}`);
console.log(`2^8 = ${pow(2, 8)}`);


// --------------------------------------------
// Importar todo el módulo como objeto
// --------------------------------------------
import * as Mate from "./matematica.js";

console.log("\n=== Import * as ===");
console.log(`Mate.sumar(1, 1) = ${Mate.sumar(1, 1)}`);
console.log(`Mate.PI = ${Mate.PI}`);


// --------------------------------------------
// Importar default export (sin llaves)
// --------------------------------------------
// El nombre lo elegimos nosotros al importar
import Usuario from "./usuario.js";

// Se puede combinar default + named en una línea
// import Usuario, { validarEmail } from "./usuario.js";
import { validarEmail } from "./usuario.js";

console.log("\n=== Default import ===");
const user = new Usuario("Ana", "ana@mail.com");
console.log(user.presentarse()); // "Ana (ana@mail.com)"
console.log(`Email válido: ${validarEmail(user.email)}`); // true


// --------------------------------------------
// Resumen de sintaxis
// --------------------------------------------
//
// EXPORTAR:
//   export const x = 1;              // named export
//   export function foo() {}          // named export
//   export default class Foo {}       // default export
//   export { a, b, c };              // named exports al final
//   export { a as alias };           // named export con alias
//
// IMPORTAR:
//   import { a, b } from "./mod.js";           // named imports
//   import { a as x } from "./mod.js";         // named import con alias
//   import Default from "./mod.js";             // default import
//   import Default, { a, b } from "./mod.js";   // default + named
//   import * as Mod from "./mod.js";            // todo como objeto
//
// EN HTML:
//   <script type="module" src="main.js"></script>
//
// NOTAS:
//   - Los módulos se ejecutan en modo estricto ("use strict") automáticamente
//   - Cada módulo tiene su propio scope (no contamina el global)
//   - Los imports se "elevan" (hoisting) al tope del archivo
//   - Los imports son "live bindings" (reflejan cambios del módulo original)
