# Especificaciones Técnicas de Desarrollo – "El Dado Errante"
**Actividad 4:** Tecnología Front-End en la construcción de una aplicación web II  
**Arquitectura:** Cliente-Servidor (SPA en ReactJS + API REST en Node.js/Express)  
**Persistencia inicial:** Datos de ejemplo en memoria (Mock Data)

---

## 1. Estructura del Repositorio (GitHub)

El repositorio debe ser **público** y organizarse como un monorepo con la siguiente estructura base:

```text
el-dado-errante/
├── backend/                # API REST en Node.js + Express + Swagger
├── frontend/               # Aplicación SPA en ReactJS + Vite
├── docs/                   # Documento final en PDF (Normas APA 7.ª ed.)
└── README.md               # Instrucciones de instalación y enlaces de despliegue
```

---

## 2. Especificaciones del Backend (API REST + Swagger)

### 2.1 Tecnologías y Dependencias
* **Entorno y Framework:** Node.js + Express.
* **Dependencias obligatorias:**
  * `express`
  * `cors`
  * `swagger-ui-express`
  * `swagger-jsdoc`

### 2.2 Estructura de Carpetas (`/backend`)

```text
backend/
├── data/
│   └── mockData.js         # Arreglos en memoria (juegos, menú, reservas, usuario, newsletter)
├── routes/                 # (Opcional) Separación de rutas por recurso
├── swagger.js              # Configuración de OpenAPI 3.0 para Swagger UI
├── server.js               # Punto de entrada: Express, CORS, rutas y montaje de /api-docs
└── package.json
```

### 2.3 Modelos de Datos de Ejemplo (`mockData.js`)

* **Juego de mesa:**
  ```json
  {
    "id": 1,
    "nombre": "Catan",
    "categoria": "Estrategia",
    "jugadores": "3-4",
    "duracion": "60-90 min",
    "disponible": true,
    "descripcion": "Juego de comercio, construcción y gestión de recursos."
  }
  ```
* **Producto del menú:**
  ```json
  {
    "id": 1,
    "nombre": "Latte del Mago",
    "categoria": "Bebidas Calientes",
    "precio": 12000,
    "descripcion": "Café espresso artesanal con leche vaporizada y toque de vainilla."
  }
  ```
* **Reserva de mesa:**
  ```json
  {
    "id": 1,
    "nombreCliente": "Carlos Pérez",
    "fecha": "2026-12-05",
    "hora": "18:00",
    "personas": 4,
    "juegoSolicitado": "Catan"
  }
  ```
* **Usuario (Gamificación):**
  ```json
  {
    "id": 1,
    "nombre": "Jugador Invitado",
    "correo": "jugador@eldadoerrante.com",
    "puntos": 50,
    "rango": "Novato"
  }
  ```
  *Regla de rangos sugerida:*
  * `0 - 99 pts`: **Novato**
  * `100 - 249 pts`: **Estratega**
  * `250+ pts`: **Maestro del Calabozo**

### 2.4 Endpoints REST Requeridos

| Método | Ruta | Descripción | Parámetros / Body | Códigos HTTP |
| :--- | :--- | :--- | :--- | :--- |
| `GET` | `/api/juegos` | Lista el catálogo de juegos de mesa. | Query opcional: `?categoria=Estrategia` | `200 OK` |
| `GET` | `/api/menu` | Lista los productos de cafetería y snacks. | Ninguno | `200 OK` |
| `GET` | `/api/reservas` | Obtiene todas las reservas registradas. | Ninguno | `200 OK` |
| `POST` | `/api/reservas` | Crea una reserva y suma puntos (+50 pts) al usuario. | Body JSON: `nombreCliente`, `fecha`, `hora`, `personas`, `juegoSolicitado` | `201 Created`, `400 Bad Request` |
| `DELETE` | `/api/reservas/:id` | Cancela y elimina una reserva por su ID. | Param URL: `id` | `200 OK`, `404 Not Found` |
| `GET` | `/api/usuarios/:id` | Retorna perfil, puntos acumulados y rango actual. | Param URL: `id` | `200 OK`, `404 Not Found` |
| `POST` | `/api/newsletter` | Registra un correo en el boletín y suma puntos (+20 pts). | Body JSON: `correo` | `201 Created`, `400 Bad Request` |

### 2.5 Validaciones y Documentación Swagger
* **Validaciones del lado del servidor:** El backend debe validar los datos recibidos (campos obligatorios en `POST /api/reservas`, formato válido de correo y no duplicado en `POST /api/newsletter`, existencia de ID en `DELETE /api/reservas/:id`), devolviendo mensajes claros en JSON con estados `400` o `404`.
* **Documentación Swagger (`/api-docs`):** Configurar `swagger-jsdoc` y `swagger-ui-express` para exponer la interfaz interactiva en `/api-docs`. Documentar con anotaciones `@swagger` todos los endpoints principales para permitir pruebas directas desde el navegador.
* **CORS:** Configurar `cors()` permitiendo el origen de desarrollo local y el dominio público de Vercel.

---

## 3. Especificaciones del Frontend (ReactJS + Vite)

### 3.1 Tecnologías y Dependencias
* **Framework / Empaquetador:** ReactJS creado con Vite.
* **Estilos:** CSS modular o Tailwind CSS (diseño responsivo / *Responsive Web Design*).
* **Dependencias obligatorias:**
  * `react-router-dom`
  * `axios`

### 3.2 Estructura de Carpetas (`/frontend/src`)

```text
frontend/src/
├── api/
│   └── axiosClient.js          # Instancia configurada de Axios
├── context/
│   └── UserContext.jsx         # Context API para usuario y gamificación
├── reducers/
│   └── reservasReducer.js      # Reducer para gestión de reservas
├── components/
│   ├── Navbar.jsx              # Barra de navegación con links y badge de puntos
│   ├── Footer.jsx              # Redes sociales y formulario de newsletter
│   └── GameCard.jsx            # Tarjeta reutilizable para cada juego de mesa
├── pages/
│   ├── Home.jsx                # Bienvenida, info del café, horarios y ubicación
│   ├── Catalogo.jsx            # Catálogo interactivo con buscador/filtro
│   ├── Menu.jsx                # Menú de bebidas y snacks
│   ├── Reservas.jsx            # Formulario de reserva y listado con cancelación
│   └── Perfil.jsx              # Panel de gamificación (puntos, rango y progreso)
├── App.jsx                     # Configuración de BrowserRouter, UserProvider y Routes
└── main.jsx
```

### 3.3 Mapeo Obligatorio de Conceptos de la Actividad 4

Cada concepto exigido en la rúbrica debe quedar implementado de forma explícita en el código:

1. **Rutas y Navegación (`react-router-dom`):**
   * Implementar `BrowserRouter`, `Routes`, `Route` y `NavLink`/`Link` en `App.jsx` y `Navbar.jsx` para navegar sin recargar la página (SPA).
   * Rutas requeridas:
     * `/` → `Home`
     * `/catalogo` → `Catalogo`
     * `/menu` → `Menu`
     * `/reservas` → `Reservas`
     * `/perfil` → `Perfil`

2. **Peticiones HTTP con Axios (`api/axiosClient.js`):**
   * Crear una instancia centralizada:
     ```javascript
     import axios from 'axios';

     const axiosClient = axios.create({
       baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000/api',
       headers: { 'Content-Type': 'application/json' }
     });

     export default axiosClient;
     ```
   * Consumir los endpoints del backend con `async/await` y manejo de errores mediante `try/catch`, mostrando alertas visuales de éxito o error al usuario.

3. **Hook `useState`:**
   * Gestión de campos controlados en el formulario de reserva (`nombreCliente`, `fecha`, `hora`, `personas`, `juegoSolicitado`).
   * Gestión del campo de correo en el formulario de newsletter (`Footer.jsx`).
   * Control del buscador/filtro por categoría en `Catalogo.jsx` y estados de carga (`loading`) y mensajes de retroalimentación (`mensaje`, `error`).

4. **Hook `useEffect`:**
   * Carga inicial de datos desde la API mediante Axios al montar los componentes `Catalogo.jsx` (`GET /juegos`), `Menu.jsx` (`GET /menu`), `Reservas.jsx` (`GET /reservas`) y `UserContext.jsx` (`GET /usuarios/1`).

5. **Hook `useReducer` (`reducers/reservasReducer.js`):**
   * Administrar el estado complejo de las reservas en `Reservas.jsx` mediante acciones tipadas:
     * `SET_RESERVAS`: carga inicial desde el backend.
     * `ADD_RESERVA`: agrega una reserva creada tras respuesta `201` del backend.
     * `DELETE_RESERVA`: elimina una reserva cancelada tras respuesta `200` del backend.

6. **Context API + Hook `useContext` (`context/UserContext.jsx`):**
   * Crear `UserContext` y `UserProvider` envolviendo la aplicación en `App.jsx`.
   * Exponer el estado global del usuario (`nombre`, `puntos`, `rango`) y la función `sumarPuntos(cantidad)`.
   * Consumir el contexto mediante `useContext(UserContext)` en:
     * `Navbar.jsx` (mostrar puntos y rango actual en tiempo real).
     * `Reservas.jsx` (sumar +50 puntos al crear una reserva).
     * `Footer.jsx` (sumar +20 puntos al suscribirse al newsletter).
     * `Perfil.jsx` (mostrar panel de gamificación y barra de progreso hacia el siguiente rango).

---

## 4. Despliegue (Vercel + GitHub)

### 4.1 Frontend en Vercel
* Importar el repositorio desde GitHub en Vercel.
* Configurar el **Root Directory** en `frontend`.
* Configurar la variable de entorno:
  * `VITE_API_URL` = URL pública del backend (ej. `https://tu-backend.vercel.app/api` o `https://tu-backend.onrender.com/api`).
* Incluir el archivo `frontend/vercel.json` para evitar errores `404` al recargar rutas de React Router:
  ```json
  {
    "rewrites": [
      { "source": "/(.*)", "destination": "/index.html" }
    ]
  }
  ```

### 4.2 Backend (Vercel o Render)
* **Opción Vercel:** Exportar la instancia `app` en `backend/server.js` (o `api/index.js`) y agregar `backend/vercel.json` enrutando las peticiones a `server.js`.
* **Opción Render:** Crear un *Web Service* apuntando al directorio `backend` con comando de inicio `node server.js` (usando `process.env.PORT || 3000`).
* Verificar que la documentación Swagger sea accesible públicamente en `<URL_BACKEND>/api-docs`.

---

## 5. Checklist de Entrega para Documentación Final

Al terminar el desarrollo, verifica estos puntos para integrarlos en el documento PDF (APA 7.ª ed.):

- [ ] Repositorio en GitHub configurado como **Público**.
- [ ] URL pública del Frontend en Vercel funcionando sin errores de consola ni CORS.
- [ ] URL pública del Backend y de Swagger (`/api-docs`) respondiendo correctamente.
- [ ] Evidencia de todos los conceptos en el código: Swagger, ReactJS, `useState`, `useEffect`, `useContext`, `useReducer`, Context API, Axios, React Router y Despliegue.
- [ ] Capturas de pantalla o fragmentos de código listos para ilustrar cada sección del informe.