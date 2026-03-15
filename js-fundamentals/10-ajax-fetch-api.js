// ============================================
// 10 - AJAX, Fetch y API REST
// ============================================


// --------------------------------------------
// ¿Qué es AJAX?
// --------------------------------------------
// AJAX = Asynchronous JavaScript And XML
//
// Es un CONCEPTO (no una tecnología específica) que permite:
//   - Hacer peticiones HTTP al servidor SIN recargar la página
//   - Actualizar partes de la interfaz de forma dinámica
//   - Comunicarse con APIs en segundo plano
//
// Históricamente se usaba XMLHttpRequest (complejo).
// Hoy usamos fetch() que es más moderno y basado en Promises.


// --------------------------------------------
// ¿Qué es una API REST?
// --------------------------------------------
// REST = Representational State Transfer
//
// Es un estilo de arquitectura para diseñar APIs web.
// Usa los métodos HTTP para operar sobre "recursos":
//
//   GET     -> Obtener datos      (leer)
//   POST    -> Crear datos        (crear)
//   PUT     -> Actualizar datos   (reemplazar completo)
//   PATCH   -> Actualizar parcial (modificar algunos campos)
//   DELETE  -> Eliminar datos     (borrar)
//
// Los datos generalmente se envían/reciben en formato JSON.
//
// Ejemplo de endpoints REST para "usuarios":
//   GET    /api/users       -> lista de usuarios
//   GET    /api/users/1     -> usuario con id 1
//   POST   /api/users       -> crear nuevo usuario
//   PUT    /api/users/1     -> actualizar usuario 1
//   DELETE /api/users/1     -> eliminar usuario 1


// --------------------------------------------
// fetch() - Hacer peticiones HTTP
// --------------------------------------------
// fetch() retorna una Promise que resuelve a un objeto Response.
// Hay que llamar .json() para parsear el cuerpo (también retorna Promise).

// Usamos JSONPlaceholder como API de prueba (gratuita y pública)
const API_URL = "https://jsonplaceholder.typicode.com";


// --- GET: Obtener datos ---

async function obtenerUsuarios() {
  try {
    const response = await fetch(`${API_URL}/users`);

    // Verificar si la respuesta fue exitosa
    if (!response.ok) {
      throw new Error(`HTTP Error: ${response.status}`);
    }

    const usuarios = await response.json(); // parsear JSON

    console.log("=== GET /users ===");
    console.log(`Se encontraron ${usuarios.length} usuarios`);
    usuarios.slice(0, 3).forEach(u => {
      console.log(`  - ${u.name} (${u.email})`);
    });
  } catch (error) {
    console.error("Error obteniendo usuarios:", error.message);
  }
}

// Un usuario específico
async function obtenerUsuario(id) {
  try {
    const response = await fetch(`${API_URL}/users/${id}`);
    if (!response.ok) throw new Error(`HTTP Error: ${response.status}`);

    const usuario = await response.json();
    console.log(`\n=== GET /users/${id} ===`);
    console.log(`Nombre: ${usuario.name}`);
    console.log(`Email: ${usuario.email}`);
    console.log(`Ciudad: ${usuario.address.city}`);
    return usuario;
  } catch (error) {
    console.error("Error:", error.message);
  }
}


// --- POST: Crear datos ---

async function crearPost(titulo, cuerpo, userId) {
  try {
    const response = await fetch(`${API_URL}/posts`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json", // indicar que enviamos JSON
      },
      body: JSON.stringify({      // convertir objeto a string JSON
        title: titulo,
        body: cuerpo,
        userId: userId,
      }),
    });

    if (!response.ok) throw new Error(`HTTP Error: ${response.status}`);

    const nuevoPost = await response.json();
    console.log("\n=== POST /posts ===");
    console.log("Post creado:", nuevoPost);
    return nuevoPost;
  } catch (error) {
    console.error("Error creando post:", error.message);
  }
}


// --- PUT: Actualizar datos (reemplazo completo) ---

async function actualizarPost(id, datos) {
  try {
    const response = await fetch(`${API_URL}/posts/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(datos),
    });

    if (!response.ok) throw new Error(`HTTP Error: ${response.status}`);

    const postActualizado = await response.json();
    console.log(`\n=== PUT /posts/${id} ===`);
    console.log("Post actualizado:", postActualizado);
  } catch (error) {
    console.error("Error actualizando:", error.message);
  }
}


// --- PATCH: Actualizar parcial ---

async function actualizarTitulo(id, nuevoTitulo) {
  try {
    const response = await fetch(`${API_URL}/posts/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: nuevoTitulo }),
    });

    if (!response.ok) throw new Error(`HTTP Error: ${response.status}`);

    const resultado = await response.json();
    console.log(`\n=== PATCH /posts/${id} ===`);
    console.log("Título actualizado:", resultado.title);
  } catch (error) {
    console.error("Error:", error.message);
  }
}


// --- DELETE: Eliminar datos ---

async function eliminarPost(id) {
  try {
    const response = await fetch(`${API_URL}/posts/${id}`, {
      method: "DELETE",
    });

    if (!response.ok) throw new Error(`HTTP Error: ${response.status}`);

    console.log(`\n=== DELETE /posts/${id} ===`);
    console.log(`Post ${id} eliminado exitosamente (status: ${response.status})`);
  } catch (error) {
    console.error("Error eliminando:", error.message);
  }
}


// --------------------------------------------
// Ejecutar los ejemplos
// --------------------------------------------

async function ejecutarEjemplos() {
  // GET
  await obtenerUsuarios();
  await obtenerUsuario(1);

  // POST
  await crearPost("Mi post desde JS", "Contenido del post", 1);

  // PUT
  await actualizarPost(1, {
    id: 1,
    title: "Título actualizado",
    body: "Cuerpo actualizado",
    userId: 1,
  });

  // PATCH
  await actualizarTitulo(1, "Solo cambio el título");

  // DELETE
  await eliminarPost(1);
}

// Descomentar para ejecutar:
// ejecutarEjemplos();


// --------------------------------------------
// Ejemplo avanzado: peticiones en paralelo
// --------------------------------------------

async function cargarDatos() {
  try {
    // Lanzar ambas peticiones al mismo tiempo
    const [usersResponse, postsResponse] = await Promise.all([
      fetch(`${API_URL}/users`),
      fetch(`${API_URL}/posts`),
    ]);

    const [users, posts] = await Promise.all([
      usersResponse.json(),
      postsResponse.json(),
    ]);

    console.log("\n=== Carga en paralelo ===");
    console.log(`Usuarios: ${users.length}, Posts: ${posts.length}`);

    // Combinar datos: posts con nombre del autor
    const postsConAutor = posts.slice(0, 3).map(post => {
      const autor = users.find(u => u.id === post.userId);
      return {
        titulo: post.title,
        autor: autor?.name || "Desconocido",
      };
    });

    postsConAutor.forEach(p => {
      console.log(`  "${p.titulo}" - por ${p.autor}`);
    });
  } catch (error) {
    console.error("Error:", error.message);
  }
}

// Descomentar para ejecutar:
// cargarDatos();


// --------------------------------------------
// Manejo de errores de red vs errores HTTP
// --------------------------------------------
// fetch() solo rechaza la Promise por errores de RED (sin conexión).
// Un status 404 o 500 NO lanza error automáticamente.
// Por eso SIEMPRE hay que verificar response.ok

async function ejemploErrores() {
  try {
    // Esto NO lanza error aunque el recurso no exista
    const response = await fetch(`${API_URL}/recurso-inexistente`);

    console.log("\n=== Manejo de errores ===");
    console.log(`Status: ${response.status}`);  // 404
    console.log(`OK: ${response.ok}`);           // false

    if (!response.ok) {
      throw new Error(`Error HTTP: ${response.status} ${response.statusText}`);
    }
  } catch (error) {
    console.error("Capturado:", error.message);
  }
}

// Descomentar para ejecutar:
// ejemploErrores();


// --------------------------------------------
// Query parameters (parámetros de consulta)
// --------------------------------------------

async function buscarPosts(userId) {
  // Se pueden pasar como string en la URL
  const response = await fetch(`${API_URL}/posts?userId=${userId}`);
  const posts = await response.json();

  console.log(`\n=== Posts del usuario ${userId} ===`);
  console.log(`Encontrados: ${posts.length} posts`);
}

// O usar URLSearchParams para construirlos
async function buscarConParams() {
  const params = new URLSearchParams({
    userId: 1,
    _limit: 3, // JSONPlaceholder soporta paginación
  });

  const response = await fetch(`${API_URL}/posts?${params}`);
  const posts = await response.json();
  console.log(`\nCon URLSearchParams: ${posts.length} posts`);
}


// --------------------------------------------
// Resumen
// --------------------------------------------
//
// AJAX: concepto de peticiones asíncronas sin recargar página
//
// fetch(url, opciones):
//   - Retorna Promise<Response>
//   - response.json()   -> parsear body como JSON
//   - response.ok       -> true si status 200-299
//   - response.status   -> código HTTP (200, 404, 500...)
//
// Opciones de fetch:
//   {
//     method: "GET" | "POST" | "PUT" | "PATCH" | "DELETE",
//     headers: { "Content-Type": "application/json" },
//     body: JSON.stringify(datos)
//   }
//
// Siempre:
//   1. Verificar response.ok
//   2. Usar try/catch para errores de red
//   3. Parsear con .json() antes de usar los datos
