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

## Enlaces de despliegue

- Frontend: _pendiente_
- Backend: _pendiente_
- Swagger: _pendiente_
