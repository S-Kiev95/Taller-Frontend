// ============================================
// 08 - DESTRUCTURING de Objetos y Arrays
// ============================================
// Destructuring permite "extraer" valores de objetos y arrays
// en variables individuales de forma concisa.
// Es ESENCIAL en React / React Native (props, state, hooks).


// ============================================
// DESTRUCTURING DE OBJETOS
// ============================================

const usuario = {
  nombre: "Ana",
  edad: 25,
  email: "ana@mail.com",
  direccion: {
    ciudad: "Buenos Aires",
    pais: "Argentina",
  },
};

// --- Sin destructuring ---
const nombre1 = usuario.nombre;
const edad1 = usuario.edad;
console.log(nombre1, edad1); // "Ana" 25

// --- Con destructuring ---
const { nombre, edad, email } = usuario;
console.log(nombre, edad, email); // "Ana" 25 "ana@mail.com"


// --- Renombrar variables (alias) ---
const { nombre: nombreUsuario, edad: edadUsuario } = usuario;
console.log(nombreUsuario); // "Ana"


// --- Valores por defecto ---
const { nombre: n, rol = "estudiante", activo = true } = usuario;
console.log(n, rol, activo); // "Ana" "estudiante" true


// --- Destructuring anidado ---
const {
  direccion: { ciudad, pais },
} = usuario;
console.log(ciudad, pais); // "Buenos Aires" "Argentina"


// --- Rest en destructuring de objetos ---
const { nombre: name, ...resto } = usuario;
console.log(name);  // "Ana"
console.log(resto);  // { edad: 25, email: "ana@mail.com", direccion: {...} }


// ============================================
// DESTRUCTURING DE ARRAYS
// ============================================

const colores = ["rojo", "verde", "azul", "amarillo", "negro"];

// --- Básico ---
const [primero, segundo, tercero] = colores;
console.log(primero, segundo, tercero); // "rojo" "verde" "azul"

// --- Saltar elementos ---
const [, , tercer] = colores;
console.log(tercer); // "azul"

// --- Valor por defecto ---
const [a, b, c, d, e, f = "blanco"] = colores;
console.log(f); // "blanco" (no existe índice 5, usa el default)

// --- Rest en arrays ---
const [primerColor, ...otrosColores] = colores;
console.log(primerColor);  // "rojo"
console.log(otrosColores); // ["verde", "azul", "amarillo", "negro"]

// --- Intercambiar variables (swap) ---
let x = 1;
let y = 2;
[x, y] = [y, x];
console.log(x, y); // 2 1


// ============================================
// DESTRUCTURING EN FUNCIONES (muy usado en React)
// ============================================

// --- En parámetros de función ---
function mostrarUsuario({ nombre, edad, rol = "usuario" }) {
  console.log(`${nombre}, ${edad} años, rol: ${rol}`);
}
mostrarUsuario(usuario); // "Ana, 25 años, rol: usuario"

// --- Arrow function con destructuring ---
const saludar = ({ nombre, edad }) => `Hola ${nombre}, tenés ${edad} años`;
console.log(saludar(usuario)); // "Hola Ana, tenés 25 años"

// --- Destructuring del retorno de función ---
function obtenerCoordenadas() {
  return { lat: -34.6, lng: -58.4 };
}
const { lat, lng } = obtenerCoordenadas();
console.log(lat, lng); // -34.6 -58.4

// Retorno como array (similar a React hooks)
function useState(valorInicial) {
  let estado = valorInicial;
  const setEstado = (nuevoValor) => {
    estado = nuevoValor;
  };
  return [estado, setEstado];
}
const [count, setCount] = useState(0);
console.log(count); // 0


// ============================================
// EJEMPLOS PRÁCTICOS (patrón React / React Native)
// ============================================

// Simular props de un componente React
const props = {
  titulo: "Mi App",
  subtitulo: "Bienvenido",
  usuario: { nombre: "Ana", avatar: "avatar.png" },
  items: [1, 2, 3],
  onPress: () => console.log("pressed"),
};

// Destructuring de props (como en un componente)
const {
  titulo,
  subtitulo,
  usuario: { nombre: userName, avatar },
  items,
  onPress,
} = props;

console.log(titulo, userName, items.length);
// "Mi App" "Ana" 3


// Simular respuesta de API
const apiResponse = {
  data: {
    users: [
      { id: 1, name: "Ana" },
      { id: 2, name: "Luis" },
    ],
    total: 2,
  },
  status: 200,
};

const {
  data: { users, total },
  status,
} = apiResponse;

console.log(`Status: ${status}, Total: ${total}`);
console.log(users); // [{ id: 1, name: "Ana" }, { id: 2, name: "Luis" }]
