// ============================================
// 09 - PROMISES (Promesas)
// ============================================
// Una Promise representa un valor que puede estar disponible
// ahora, en el futuro, o nunca.
// Son la base de la programación asíncrona moderna en JS.
//
// Estados de una Promise:
//   - pending:   en espera (estado inicial)
//   - fulfilled: cumplida (operación exitosa -> resolve)
//   - rejected:  rechazada (operación fallida -> reject)


// --------------------------------------------
// Crear una Promise
// --------------------------------------------

const promesaSimple = new Promise((resolve, reject) => {
  // Simulamos una operación asíncrona (ej: llamada a servidor)
  const exito = true;

  setTimeout(() => {
    if (exito) {
      resolve("Operación exitosa!"); // Se cumplió
    } else {
      reject("Algo salió mal");       // Falló
    }
  }, 1000);
});

// Consumir la promesa con .then() y .catch()
promesaSimple
  .then(resultado => console.log("Resultado:", resultado))
  .catch(error => console.log("Error:", error))
  .finally(() => console.log("Promesa finalizada (siempre se ejecuta)"));


// --------------------------------------------
// Ejemplo práctico: simular una llamada a API
// --------------------------------------------

function buscarUsuario(id) {
  return new Promise((resolve, reject) => {
    console.log(`Buscando usuario ${id}...`);

    setTimeout(() => {
      const usuarios = {
        1: { id: 1, nombre: "Ana", email: "ana@mail.com" },
        2: { id: 2, nombre: "Luis", email: "luis@mail.com" },
      };

      const usuario = usuarios[id];
      if (usuario) {
        resolve(usuario);
      } else {
        reject(`Usuario con id ${id} no encontrado`);
      }
    }, 1500);
  });
}

// Uso con .then/.catch
buscarUsuario(1)
  .then(user => console.log("Encontrado:", user))
  .catch(err => console.log("Error:", err));

buscarUsuario(99)
  .then(user => console.log("Encontrado:", user))
  .catch(err => console.log("Error:", err)); // "Usuario con id 99 no encontrado"


// --------------------------------------------
// Encadenar Promises (Promise chaining)
// --------------------------------------------
// Cada .then() retorna una nueva Promise, así que se pueden encadenar.

function obtenerPosts(userId) {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve([
        { id: 1, titulo: "Mi primer post", userId },
        { id: 2, titulo: "Aprendiendo JS", userId },
      ]);
    }, 1000);
  });
}

// Encadenamiento: buscar usuario -> obtener sus posts
buscarUsuario(1)
  .then(usuario => {
    console.log(`\nPosts de ${usuario.nombre}:`);
    return obtenerPosts(usuario.id); // retorna otra Promise
  })
  .then(posts => {
    posts.forEach(p => console.log(`  - ${p.titulo}`));
  })
  .catch(err => console.log("Error en la cadena:", err));


// --------------------------------------------
// async / await  (ES2017)
// --------------------------------------------
// Sintaxis más limpia para trabajar con Promises.
// "await" solo se puede usar dentro de funciones "async".
// Una función async SIEMPRE retorna una Promise.

async function mostrarPerfilUsuario(id) {
  try {
    const usuario = await buscarUsuario(id);    // espera a que se resuelva
    const posts = await obtenerPosts(usuario.id); // espera a que se resuelva

    console.log(`\n--- Perfil de ${usuario.nombre} ---`);
    console.log(`Email: ${usuario.email}`);
    console.log(`Posts: ${posts.length}`);
    posts.forEach(p => console.log(`  - ${p.titulo}`));
  } catch (error) {
    console.log("Error:", error);
  } finally {
    console.log("--- Fin del perfil ---");
  }
}

// Llamar la función async
mostrarPerfilUsuario(1);
mostrarPerfilUsuario(99); // Va a caer en el catch


// --------------------------------------------
// Promise.all - ejecutar varias en paralelo
// --------------------------------------------
// Espera a que TODAS se resuelvan. Si una falla, todas fallan.

async function cargarDashboard() {
  try {
    const [usuario1, usuario2] = await Promise.all([
      buscarUsuario(1),
      buscarUsuario(2),
    ]);
    console.log("\n--- Dashboard ---");
    console.log(`Usuario 1: ${usuario1.nombre}`);
    console.log(`Usuario 2: ${usuario2.nombre}`);
  } catch (error) {
    console.log("Error cargando dashboard:", error);
  }
}

cargarDashboard();


// --------------------------------------------
// Promise.allSettled - todas sin importar resultado
// --------------------------------------------
// Espera a que TODAS terminen (sin importar si resolvieron o rechazaron)

async function intentarCargarVarios() {
  const resultados = await Promise.allSettled([
    buscarUsuario(1),
    buscarUsuario(99), // este va a fallar
    buscarUsuario(2),
  ]);

  console.log("\n--- allSettled ---");
  resultados.forEach((resultado, i) => {
    if (resultado.status === "fulfilled") {
      console.log(`  #${i}: OK - ${resultado.value.nombre}`);
    } else {
      console.log(`  #${i}: ERROR - ${resultado.reason}`);
    }
  });
}

intentarCargarVarios();


// --------------------------------------------
// Promise.race - la primera que termine gana
// --------------------------------------------

const lenta = new Promise(resolve => setTimeout(() => resolve("Lenta"), 3000));
const rapida = new Promise(resolve => setTimeout(() => resolve("Rápida"), 500));

Promise.race([lenta, rapida]).then(ganadora => {
  console.log(`\nGanó: ${ganadora}`); // "Ganó: Rápida"
});


// --------------------------------------------
// Resumen
// --------------------------------------------
// new Promise((resolve, reject) => {...})  -> crear
// .then(resultado => {...})                -> cuando se resuelve
// .catch(error => {...})                   -> cuando falla
// .finally(() => {...})                    -> siempre se ejecuta
// async/await                              -> sintaxis más limpia
// try/catch                                -> manejo de errores con await
// Promise.all([...])                       -> todas en paralelo
// Promise.allSettled([...])                -> todas, sin importar resultado
// Promise.race([...])                      -> la primera que termine
