const express = require('express');
const cors = require('cors');
const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require('./swagger');

const juegosRoutes = require('./routes/juegos');
const menuRoutes = require('./routes/menu');
const reservasRoutes = require('./routes/reservas');
const usuariosRoutes = require('./routes/usuarios');
const newsletterRoutes = require('./routes/newsletter');

const app = express();
const PORT = process.env.PORT || 3000;

// ---------- CORS ----------
// Orígenes permitidos: desarrollo local (Vite) + dominio de Vercel.
// FRONTEND_URL permite añadir el dominio público exacto (separar varios con comas).
const origenesPermitidos = [
  'http://localhost:5173',
  'http://127.0.0.1:5173',
  ...(process.env.FRONTEND_URL || '')
    .split(',')
    .map((o) => o.trim())
    .filter(Boolean),
];

app.use(
  cors({
    origin(origin, callback) {
      // Peticiones sin origen (Swagger UI del mismo dominio, curl, Postman).
      if (!origin) return callback(null, true);
      if (origenesPermitidos.includes(origin) || /\.vercel\.app$/.test(new URL(origin).hostname)) {
        return callback(null, true);
      }
      return callback(new Error(`Origen no permitido por CORS: ${origin}`));
    },
  })
);

app.use(express.json());

// ---------- Swagger ----------
// Los assets se cargan desde CDN para que Swagger UI funcione también en Vercel.
const SWAGGER_CDN = 'https://cdn.jsdelivr.net/npm/swagger-ui-dist@5';
app.get('/api-docs.json', (req, res) => res.json(swaggerSpec));
app.use(
  '/api-docs',
  swaggerUi.serve,
  swaggerUi.setup(swaggerSpec, {
    customSiteTitle: 'API El Dado Errante',
    customCssUrl: `${SWAGGER_CDN}/swagger-ui.css`,
    customJs: [`${SWAGGER_CDN}/swagger-ui-bundle.js`, `${SWAGGER_CDN}/swagger-ui-standalone-preset.js`],
  })
);

// ---------- Rutas ----------
app.get('/', (req, res) => {
  res.json({
    mensaje: 'Bienvenido a la API de El Dado Errante 🎲',
    documentacion: '/api-docs',
  });
});

// Índice de la API: evita un 404 al abrir /api directamente.
app.get('/api', (req, res) => {
  res.json({
    mensaje: 'API REST de El Dado Errante',
    documentacion: '/api-docs',
    endpoints: [
      'GET    /api/juegos?categoria=Estrategia',
      'GET    /api/menu',
      'GET    /api/reservas',
      'POST   /api/reservas',
      'DELETE /api/reservas/:id',
      'GET    /api/usuarios/:id',
      'POST   /api/newsletter',
    ],
  });
});

app.use('/api/juegos', juegosRoutes);
app.use('/api/menu', menuRoutes);
app.use('/api/reservas', reservasRoutes);
app.use('/api/usuarios', usuariosRoutes);
app.use('/api/newsletter', newsletterRoutes);

// ---------- Manejo de errores ----------
app.use((req, res) => {
  res.status(404).json({ error: `Ruta no encontrada: ${req.method} ${req.originalUrl}` });
});

// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'El cuerpo de la petición no es un JSON válido.' });
  }
  if (err.message && err.message.startsWith('Origen no permitido por CORS')) {
    return res.status(403).json({ error: err.message });
  }
  console.error(err);
  res.status(500).json({ error: 'Error interno del servidor.' });
});

// Solo escucha en un puerto cuando se ejecuta directamente (local o Render).
// En Vercel se exporta la app como función serverless.
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`API El Dado Errante escuchando en http://localhost:${PORT}`);
    console.log(`Documentación Swagger en http://localhost:${PORT}/api-docs`);
  });
}

module.exports = app;
