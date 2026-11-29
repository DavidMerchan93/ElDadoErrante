const path = require('path');
const swaggerJsdoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'API El Dado Errante',
      version: '1.0.0',
      description:
        'API REST del café de juegos de mesa "El Dado Errante": catálogo de juegos, menú, reservas, gamificación y newsletter.',
    },
    servers: [{ url: '/', description: 'Servidor actual' }],
    tags: [
      { name: 'Juegos', description: 'Catálogo de juegos de mesa' },
      { name: 'Menú', description: 'Bebidas, snacks y postres' },
      { name: 'Reservas', description: 'Reservas de mesa' },
      { name: 'Usuarios', description: 'Perfil y gamificación' },
      { name: 'Newsletter', description: 'Suscripción al boletín' },
    ],
    components: {
      schemas: {
        Juego: {
          type: 'object',
          properties: {
            id: { type: 'integer', example: 1 },
            nombre: { type: 'string', example: 'Catan' },
            categoria: { type: 'string', example: 'Estrategia' },
            jugadores: { type: 'string', example: '3-4' },
            duracion: { type: 'string', example: '60-90 min' },
            disponible: { type: 'boolean', example: true },
            descripcion: { type: 'string', example: 'Juego de comercio, construcción y gestión de recursos.' },
          },
        },
        ProductoMenu: {
          type: 'object',
          properties: {
            id: { type: 'integer', example: 1 },
            nombre: { type: 'string', example: 'Latte del Mago' },
            categoria: { type: 'string', example: 'Bebidas Calientes' },
            precio: { type: 'number', example: 12000 },
            descripcion: { type: 'string', example: 'Café espresso artesanal con leche vaporizada y toque de vainilla.' },
          },
        },
        NuevaReserva: {
          type: 'object',
          required: ['nombreCliente', 'fecha', 'hora', 'personas', 'juegoSolicitado'],
          properties: {
            nombreCliente: { type: 'string', example: 'Carlos Pérez' },
            fecha: { type: 'string', format: 'date', example: '2026-12-05' },
            hora: { type: 'string', example: '18:00', description: 'Formato HH:MM (24 horas)' },
            personas: { type: 'integer', minimum: 1, maximum: 12, example: 4 },
            juegoSolicitado: { type: 'string', example: 'Catan' },
          },
        },
        Reserva: {
          allOf: [
            { type: 'object', properties: { id: { type: 'integer', example: 1 } } },
            { $ref: '#/components/schemas/NuevaReserva' },
          ],
        },
        Usuario: {
          type: 'object',
          properties: {
            id: { type: 'integer', example: 1 },
            nombre: { type: 'string', example: 'Jugador Invitado' },
            correo: { type: 'string', example: 'jugador@eldadoerrante.com' },
            puntos: { type: 'integer', example: 50 },
            rango: {
              type: 'string',
              enum: ['Novato', 'Estratega', 'Maestro del Calabozo'],
              example: 'Novato',
            },
          },
        },
        Error: {
          type: 'object',
          properties: {
            error: { type: 'string', example: 'Datos de reserva inválidos.' },
            detalles: { type: 'array', items: { type: 'string' } },
          },
        },
      },
    },
  },
  // Rutas absolutas para que funcione también en despliegues serverless.
  apis: [path.join(__dirname, 'routes', '*.js')],
};

module.exports = swaggerJsdoc(options);
