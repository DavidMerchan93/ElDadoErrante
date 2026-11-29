# El Dado Errante 🎲

Aplicación web para un café de juegos de mesa. Arquitectura cliente-servidor:

- **backend/**: API REST en Node.js + Express, documentada con Swagger.
- **frontend/**: SPA en ReactJS + Vite.
- **docs/**: documento final (PDF, APA 7.ª ed.).

## Backend

### Instalación y ejecución local

```bash
cd backend
npm install
npm run dev      # con recarga automática (nodemon)
# o
npm start        # node server.js
```

La API queda en `http://localhost:3000/api` y Swagger UI en `http://localhost:3000/api-docs`.

### Endpoints

| Método | Ruta | Descripción |
| :--- | :--- | :--- |
| GET | `/api/juegos?categoria=Estrategia` | Catálogo de juegos (filtro opcional por categoría) |
| GET | `/api/menu` | Productos de cafetería y snacks |
| GET | `/api/reservas` | Lista de reservas |
| POST | `/api/reservas` | Crea una reserva (+50 pts al usuario) |
| DELETE | `/api/reservas/:id` | Cancela una reserva |
| GET | `/api/usuarios/:id` | Perfil, puntos y rango |
| POST | `/api/newsletter` | Suscribe un correo (+20 pts al usuario) |

Rangos: 0-99 pts **Novato**, 100-249 **Estratega**, 250+ **Maestro del Calabozo**.

Los datos viven en memoria (`backend/data/mockData.js`) y se reinician al reiniciar el servidor.

### Variables de entorno

| Variable | Uso |
| :--- | :--- |
| `PORT` | Puerto del servidor (por defecto `3000`) |
| `FRONTEND_URL` | Orígenes adicionales permitidos por CORS, separados por comas. `localhost:5173` y `*.vercel.app` ya están permitidos. |

### Despliegue

- **Vercel:** importar el repositorio con *Root Directory* `backend`. `backend/vercel.json` enruta todo a `server.js`, que exporta la app.
- **Render:** *Web Service* con directorio raíz `backend` y comando de inicio `node server.js`.

## Frontend

### Instalación y ejecución local

Con el backend corriendo en `http://localhost:3000`:

```bash
cd frontend
npm install
npm run dev      # http://localhost:5173
```

Para apuntar a otro backend, copia `frontend/.env.example` a `frontend/.env` y ajusta `VITE_API_URL`.

### Rutas

| Ruta | Página |
| :--- | :--- |
| `/` | Inicio: bienvenida, horarios y ubicación |
| `/catalogo` | Catálogo de juegos con buscador y filtro por categoría |
| `/menu` | Menú de bebidas y snacks |
| `/reservas` | Formulario de reserva y listado con cancelación |
| `/perfil` | Panel de gamificación: puntos, rango y progreso |

### Conceptos de React aplicados

| Concepto | Dónde |
| :--- | :--- |
| React Router (`BrowserRouter`, `Routes`, `Route`, `NavLink`, `Link`) | `App.jsx`, `components/Navbar.jsx`, `components/GameCard.jsx` |
| Axios (instancia centralizada, `async/await`, `try/catch`) | `api/axiosClient.js` y todas las páginas |
| `useState` | Formulario de reservas, newsletter (`Footer.jsx`), buscador y filtros (`Catalogo.jsx`), estados de carga y mensajes |
| `useEffect` | Carga inicial en `Catalogo.jsx`, `Menu.jsx`, `Reservas.jsx` y `UserContext.jsx` |
| `useReducer` | `reducers/reservasReducer.js` (`SET_RESERVAS`, `ADD_RESERVA`, `DELETE_RESERVA`) usado en `Reservas.jsx` |
| Context API + `useContext` | `context/UserContext.jsx`, consumido en `Navbar`, `Footer`, `Reservas` y `Perfil` |

### Despliegue en Vercel

1. Importar el repositorio con *Root Directory* `frontend` (Vercel detecta Vite).
2. Variable de entorno `VITE_API_URL` = URL pública del backend terminada en `/api`.
3. `frontend/vercel.json` redirige todas las rutas a `index.html` para que React Router funcione al recargar.

## Enlaces de despliegue

- Frontend: https://el-dado-errante-web.vercel.app/
- Backend (API): https://el-dado-errante.vercel.app/api/juegos
- Swagger: https://el-dado-errante.vercel.app/api-docs
