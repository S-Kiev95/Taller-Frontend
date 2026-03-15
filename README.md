# Taller Frontend - Fundamentos de JavaScript

Material de estudio y referencia sobre los fundamentos de JavaScript moderno (ES6+), orientado al desarrollo frontend con React y React Native.

## Contenido

El proyecto incluye **10 módulos** con archivos `.js` comentados y una guía interactiva en HTML.

| # | Tema | Archivo |
|---|------|---------|
| 01 | **Variables** - `var`, `let`, `const`, scope, hoisting | `01-variables.js` |
| 02 | **Funciones** - Declaración, expresión, arrow functions, `this` | `02-funciones.js` |
| 03 | **Parámetros y Spread** - Default params, rest/spread operator | `03-parametros-spread.js` |
| 04 | **Template Strings** - Interpolación, multiline, HTML dinámico | `04-template-strings.js` |
| 05 | **Arrays** - `map`, `filter`, `find`, `reduce`, chaining | `05-arrays.js` |
| 06 | **Clases** - OOP, herencia, `static`, getters/setters | `06-clases.js` |
| 07 | **Módulos ES6** - `import`/`export`, named vs default | `07-modulos/` |
| 08 | **Destructuring** - Objetos, arrays, parámetros, patrones React | `08-destructuring.js` |
| 09 | **Promises** - Promesas, async/await, `Promise.all` | `09-promises.js` |
| 10 | **Fetch y APIs REST** - AJAX, métodos HTTP, manejo de errores | `10-ajax-fetch-api.js` |

## Estructura

```
Frontend/
└── js-fundamentals/
    ├── index.html              # Guía interactiva con navegación y ejemplos
    ├── 01-variables.js
    ├── 02-funciones.js
    ├── 03-parametros-spread.js
    ├── 04-template-strings.js
    ├── 05-arrays.js
    ├── 06-clases.js
    ├── 07-modulos/
    │   ├── main.js             # Punto de entrada (imports)
    │   ├── matematica.js       # Named exports
    │   └── usuario.js          # Default + named exports
    ├── 08-destructuring.js
    ├── 09-promises.js
    └── 10-ajax-fetch-api.js
```

## Cómo usar

**Guía interactiva:** Abrir `js-fundamentals/index.html` en el navegador para ver la documentación completa con navegación, ejemplos con syntax highlighting y tablas comparativas.

**Archivos JS:** Cada archivo se puede ejecutar individualmente con Node.js o revisarse como referencia:

```bash
node js-fundamentals/01-variables.js
```

Para los módulos (archivo 07), usar el `index.html` con `<script type="module">` o un servidor local.

## Temas clave

- Sintaxis moderna ES6+ (no se usa código legacy)
- Patrones aplicables a React/React Native (destructuring de props, hooks, arrow functions)
- Ejemplos prácticos y ejecutables
- Cada archivo incluye explicaciones detalladas en comentarios
