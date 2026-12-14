# PUNTO Y APARTE

## BIBLIOTECA PERSONAL DE LIBROS

Es un proyecto de foro de lectura desarrollado originalmente con HTML, CSS y JavaScript y migrado a React como proyecto individual.

Permite buscar libros reales en la API de Open Library por título, autor o ISBN, ver los resultados separados en exactos y coincidentes, guardarlos en una biblioteca personal y ordenarlos. La biblioteca se guarda en el navegador con `localStorage`.

El objetivo de esta versión es mantener las funcionalidades del proyecto original, mejorando la organización del código, la reutilización de componentes y la gestión del estado mediante React.

## FUNCIONALIDADES

- Buscar libros por título, autor o ISBN.
- Validar la búsqueda y mostrar un aviso cuando el texto está vacío o contiene únicamente espacios.
- Limpiar guiones y espacios del ISBN antes de buscar.
- Separar los resultados en **exactos** y **coincidentes**.
- Mostrar la portada, el título, los autores y el año de publicación de cada libro, cuando estén disponibles.
- Mostrar una portada por defecto cuando no se dispone de una.
- Añadir libros a la biblioteca personal.
- Evitar libros duplicados.
- Deshabilitar el botón de los libros que ya están añadidos.
- Eliminar libros de la biblioteca.
- Ordenar los libros por fecha de incorporación o por título (A-Z y Z-A).
- Mostrar el total de libros guardados.
- Mostrar mensajes de carga, ausencia de resultados y errores de búsqueda.
- Conservar los libros guardados al recargar la página mediante `localStorage`.
- Adaptar la interfaz a diferentes tamaños de pantalla.

## NAVEGACIÓN

1. **Inicio (`/`):** permite buscar libros introduciendo un título, autor o ISBN.
2. **Validación:** si el texto está vacío, se muestra un aviso y no se realiza la petición.
3. **Resultados:** aparecen en la misma página, separados en resultados exactos y coincidentes.
4. **Añadir:** cada tarjeta permite guardar el libro en la biblioteca personal.
5. **Perfil (`/profile`):** permite consultar los libros guardados y el total de libros de la biblioteca.
6. **Ordenar y eliminar:** permite cambiar el orden de los libros y eliminarlos de la biblioteca.
7. **Únete al foro (`/contact`):** formulario visual para futuros usuarios del foro.

La navegación entre páginas se realiza mediante React Router, sin necesidad de recargar la aplicación.

También se incluye una página 404 para las rutas que no existen, con un enlace para volver al inicio.

## TECNOLOGÍAS UTILIZADAS

| Tecnología | Responsabilidad |
| --- | --- |
| React | Componentes funcionales y gestión del estado. |
| JavaScript (ES6+) | Lógica de la aplicación y programación orientada a objetos. |
| Vite | Entorno de desarrollo y compilación. |
| React Router | Navegación entre páginas. |
| CSS | Estilos globales de la aplicación. |
| CSS Modules | Estilos independientes por componente. |
| Fetch API | Peticiones HTTP a Open Library. |
| localStorage | Persistencia de la biblioteca personal. |
| Git y GitHub | Control de versiones, ramas, commits y pull requests. |

## ESTRUCTURA

```text
punto-y-aparte-react/
├── index.html
├── README.md
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── assets/
    ├── components/
    │   ├── layout/
    │   │   ├── Header.jsx
    │   │   ├── Navbar.jsx
    │   │   └── Footer.jsx
    │   ├── home/
    │   │   └── Hero.jsx
    │   ├── search/
    │   │   ├── BookSearch.jsx
    │   │   ├── SearchBar.jsx
    │   │   └── SearchResults.jsx
    │   ├── books/
    │   │   ├── BookCard.jsx
    │   │   └── BookList.jsx
    │   ├── opinions/
    │   │   ├── OpinionCard.jsx
    │   │   └── Opinions.jsx
    │   ├── profile/
    │   │   ├── UserProfile.jsx
    │   │   └── CurrentlyReading.jsx
    │   ├── reviews/
    │   │   ├── ReviewCard.jsx
    │   │   └── Reviews.jsx
    │   ├── library/
    │   │   ├── Library.jsx
    │   │   └── SortSelector.jsx
    │   └── forms/
    │       └── JoinForm.jsx
    ├── data/
    ├── hooks/
    │   ├── useBookSearch.js
    │   └── useLibrary.js
    ├── models/
    │   ├── Book.js
    │   ├── BookSearch.js
    │   └── SearchResult.js
    ├── pages/
    │   ├── Home.jsx
    │   ├── Profile.jsx
    │   ├── Contact.jsx
    │   └── NotFound.jsx
    ├── services/
    │   └── OpenLibraryApiService.js
    ├── styles/
    │   └── global.css
    └── utils/
        └── Errors.js
```

Los archivos `.module.css` se encuentran junto a los componentes o páginas a los que pertenecen.

### Responsabilidad de las carpetas

| Carpeta | Responsabilidad |
| --- | --- |
| assets | Imágenes y recursos gráficos. |
| components | Componentes funcionales y reutilizables. |
| data | Datos estáticos utilizados en la aplicación. |
| hooks | Hooks personalizados y gestión del estado. |
| models | Clases y lógica de negocio. |
| pages | Páginas principales de la aplicación. |
| services | Comunicación con servicios externos. |
| styles | Estilos globales. |
| utils | Utilidades y errores personalizados. |

## CLASES

Se conserva parte de la programación orientada a objetos del proyecto original para mantener separada la lógica de negocio de la interfaz de React.

| Clase | Responsabilidad |
| --- | --- |
| Book | Representa un libro y almacena su identificador, título, autores, año, portada y fecha de incorporación. |
| BookSearch | Gestiona la búsqueda de libros mediante el servicio de Open Library. |
| SearchResult | Clasifica los resultados en exactos y coincidentes. |
| FailureDoingFetchError | Gestiona los errores producidos durante las peticiones HTTP. |

La clase `Book` también contiene métodos para obtener los autores, generar la URL de la portada y reconstruir las instancias recuperadas desde `localStorage` mediante `fromJSON()`.

## COMPONENTES

La interfaz se divide en componentes funcionales con responsabilidades concretas. Los datos se transmiten mediante props, mientras que las acciones de los componentes hijos se comunican mediante funciones recibidas como props.

Algunos de los principales componentes son:

| Componente | Responsabilidad |
| --- | --- |
| BookSearch | Coordina el formulario, los mensajes y los resultados de búsqueda. |
| SearchBar | Gestiona el formulario de búsqueda. |
| SearchResults | Representa los resultados exactos y coincidentes. |
| BookList | Renderiza una colección de libros. |
| BookCard | Representa un libro individual y permite añadirlo o eliminarlo. |
| Library | Muestra y ordena los libros de la biblioteca personal. |
| SortSelector | Permite seleccionar el criterio de ordenación. |

Los componentes `BookList` y `BookCard` se reutilizan tanto en el buscador como en la biblioteca personal, evitando duplicar código.

## GESTIÓN DEL ESTADO

### useState

Se utiliza para gestionar los estados de la aplicación:

- Texto y tipo de búsqueda.
- Resultados exactos y coincidentes.
- Estado de carga.
- Mensajes de error.
- Libros de la biblioteca personal.
- Criterio de ordenación.

Las actualizaciones del estado se realizan respetando la inmutabilidad, evitando modificar directamente los arrays almacenados.

### useEffect

Se utiliza para sincronizar la biblioteca personal con `localStorage` cada vez que cambia el estado de los libros.

De esta manera, los libros añadidos o eliminados se guardan automáticamente sin necesidad de realizar operaciones de almacenamiento desde los componentes visuales.

## HOOKS PERSONALIZADOS

Para separar la lógica de la representación visual se han desarrollado dos hooks personalizados.

### useBookSearch

Gestiona:

- Validación del texto de búsqueda.
- Comunicación con el modelo `BookSearch`.
- Resultados exactos y coincidentes.
- Estado de carga.
- Gestión de errores.
- Prevención de búsquedas simultáneas mediante el bloqueo del formulario.

### useLibrary

Gestiona:

- Estado de la biblioteca personal.
- Incorporación de libros.
- Eliminación de libros.
- Prevención de duplicados.
- Fecha de incorporación.
- Comprobación de libros añadidos.
- Recuperación de datos desde `localStorage`.
- Persistencia de datos mediante `useEffect`.

El hook `useLibrary` se utiliza en `App.jsx`, permitiendo compartir el estado de la biblioteca entre las páginas de Inicio y Perfil.

## ESTILOS Y DISEÑO RESPONSIVE

La aplicación utiliza CSS Modules para mantener los estilos de los componentes separados y evitar conflictos entre clases.

Los estilos compartidos, como las variables CSS, las tipografías, los botones y los estilos generales, se encuentran en `global.css`.

El diseño se adapta a diferentes tamaños de pantalla mediante:

- Flexbox.
- CSS Grid.
- Media queries.
- Tamaños y distribuciones adaptables.

Se ha intentado conservar la identidad visual del proyecto original, adaptándola a la nueva arquitectura de React.

## CAMBIOS RESPECTO A LA VERSIÓN ORIGINAL

| JavaScript Vanilla | React |
| --- | --- |
| Páginas HTML independientes. | Páginas gestionadas mediante React Router. |
| Manipulación directa del DOM. | Renderizado declarativo mediante JSX. |
| DOMController para gestionar eventos y renderizado. | Componentes funcionales y eventos de React. |
| Clase Library para gestionar los libros. | Hook personalizado useLibrary. |
| Clase BookCard para generar tarjetas HTML. | Componentes reutilizables BookCard y BookList. |
| Gestión manual de los cambios en la interfaz. | Actualización automática mediante estados. |
| Guardado manual de la biblioteca. | Sincronización mediante useEffect. |
| Hojas CSS independientes por página. | CSS global y CSS Modules. |
| Live Server. | Vite. |

Se mantienen los modelos `Book`, `BookSearch` y `SearchResult`, el servicio de Open Library y las funcionalidades principales del buscador y la biblioteca personal.

El objetivo de la migración ha sido mejorar la organización, modularidad, reutilización y mantenimiento del código.

## EJECUCIÓN

### Requisitos

- Node.js en una versión compatible con Vite.
- npm.
- Conexión a Internet para realizar búsquedas en Open Library.

### Instalación

Clonar el repositorio y abrir la carpeta del proyecto desde una terminal o Visual Studio Code.

Instalar las dependencias:

```bash
npm install
```

Iniciar el servidor de desarrollo:

```bash
npm run dev
```

Abrir en el navegador la dirección que aparece en la terminal.

### Otros comandos

Revisar el código:

```bash
npm run lint
```

Generar la versión de producción:

```bash
npm run build
```

Previsualizar la versión de producción:

```bash
npm run preview
```

## DATOS Y SERVICIOS

### Open Library Search API

La aplicación obtiene los libros mediante la API pública de Open Library.

Las búsquedas se pueden realizar utilizando los siguientes parámetros:

- Título: `title`.
- Autor: `author`.
- ISBN: `isbn`.

Endpoint:

```text
https://openlibrary.org/search.json
```

La comunicación con la API se encuentra encapsulada en el archivo `OpenLibraryApiService.js`.

No es necesario disponer de una clave de API.

### Open Library Covers API

Las portadas se obtienen mediante el identificador de portada proporcionado por la API.

```text
https://covers.openlibrary.org/b/id/{coverId}-M.jpg
```

Cuando un libro no dispone de un identificador de portada, se utiliza una imagen predeterminada.

### localStorage

Los libros de la biblioteca personal se almacenan en el navegador utilizando la clave:

```text
library
```

Los datos se convierten a JSON antes de almacenarse y se reconstruyen mediante el método `Book.fromJSON()` al iniciar la aplicación.

Esto permite conservar la información, los métodos de la clase `Book` y las fechas de incorporación.

### Datos estáticos

Los datos del usuario, las opiniones, las reseñas y el libro que se está leyendo actualmente se encuentran en la carpeta `data`.

Estos datos forman parte de la representación visual del prototipo.

## FUERA DEL ALCANCE

Las siguientes funcionalidades no forman parte del alcance de esta versión:

- Inicio de sesión.
- Registro real de usuarios.
- Sistema de autenticación.
- Recomendaciones de libros.
- Creación y publicación de opiniones.
- Creación y publicación de reseñas.
- Sincronización de la biblioteca entre diferentes dispositivos.
- Backend propio.
- Base de datos.

El formulario de contacto, las opiniones, las reseñas y la lectura actual forman parte del prototipo visual del foro.

---

Adrián Baile Campos