// Datos de ejemplo en memoria (Mock Data).
// Se reinician cada vez que el servidor arranca.

const juegos = [
  {
    id: 1,
    nombre: 'Catan',
    categoria: 'Estrategia',
    jugadores: '3-4',
    duracion: '60-90 min',
    disponible: true,
    descripcion: 'Juego de comercio, construcción y gestión de recursos.',
  },
  {
    id: 2,
    nombre: 'Carcassonne',
    categoria: 'Estrategia',
    jugadores: '2-5',
    duracion: '35-45 min',
    disponible: true,
    descripcion: 'Coloca losetas para construir ciudades, caminos y monasterios medievales.',
  },
  {
    id: 3,
    nombre: 'Ticket to Ride',
    categoria: 'Familiar',
    jugadores: '2-5',
    duracion: '30-60 min',
    disponible: false,
    descripcion: 'Construye rutas de tren a lo largo del mapa y conecta ciudades.',
  },
  {
    id: 4,
    nombre: 'Dixit',
    categoria: 'Party',
    jugadores: '3-8',
    duracion: '30 min',
    disponible: true,
    descripcion: 'Juego de imaginación y narración con cartas ilustradas.',
  },
  {
    id: 5,
    nombre: 'Codenames',
    categoria: 'Party',
    jugadores: '4-8',
    duracion: '15 min',
    disponible: true,
    descripcion: 'Dos equipos compiten por descubrir a sus agentes a partir de pistas de una palabra.',
  },
  {
    id: 6,
    nombre: 'Pandemic',
    categoria: 'Cooperativo',
    jugadores: '2-4',
    duracion: '45 min',
    disponible: true,
    descripcion: 'Trabajen en equipo para detener cuatro enfermedades que amenazan al mundo.',
  },
  {
    id: 7,
    nombre: 'Azul',
    categoria: 'Abstracto',
    jugadores: '2-4',
    duracion: '30-45 min',
    disponible: true,
    descripcion: 'Selecciona azulejos y decora la pared del palacio real.',
  },
  {
    id: 8,
    nombre: 'Gloomhaven',
    categoria: 'Rol',
    jugadores: '1-4',
    duracion: '60-120 min',
    disponible: false,
    descripcion: 'Aventura táctica de exploración de mazmorras con campaña persistente.',
  },
];

const menu = [
  {
    id: 1,
    nombre: 'Latte del Mago',
    categoria: 'Bebidas Calientes',
    precio: 12000,
    descripcion: 'Café espresso artesanal con leche vaporizada y toque de vainilla.',
  },
  {
    id: 2,
    nombre: 'Americano del Explorador',
    categoria: 'Bebidas Calientes',
    precio: 7000,
    descripcion: 'Café de origen colombiano, filtrado y de tueste medio.',
  },
  {
    id: 3,
    nombre: 'Chocolate del Dragón',
    categoria: 'Bebidas Calientes',
    precio: 10000,
    descripcion: 'Chocolate caliente con un toque de canela y ají dulce.',
  },
  {
    id: 4,
    nombre: 'Poción de Frutos Rojos',
    categoria: 'Bebidas Frías',
    precio: 11000,
    descripcion: 'Batido de fresa, mora y arándanos con yogur natural.',
  },
  {
    id: 5,
    nombre: 'Limonada Élfica',
    categoria: 'Bebidas Frías',
    precio: 8000,
    descripcion: 'Limonada de hierbabuena y jengibre.',
  },
  {
    id: 6,
    nombre: 'Nachos del Calabozo',
    categoria: 'Snacks',
    precio: 18000,
    descripcion: 'Totopos con queso fundido, guacamole y pico de gallo para compartir.',
  },
  {
    id: 7,
    nombre: 'Sándwich del Caballero',
    categoria: 'Snacks',
    precio: 16000,
    descripcion: 'Pan artesanal con jamón ahumado, queso y pesto.',
  },
  {
    id: 8,
    nombre: 'Brownie del Tesoro',
    categoria: 'Postres',
    precio: 9000,
    descripcion: 'Brownie de chocolate con nueces y helado de vainilla.',
  },
];

const reservas = [
  {
    id: 1,
    nombreCliente: 'Carlos Pérez',
    fecha: '2026-12-05',
    hora: '18:00',
    personas: 4,
    juegoSolicitado: 'Catan',
  },
  {
    id: 2,
    nombreCliente: 'Laura Gómez',
    fecha: '2026-12-06',
    hora: '16:30',
    personas: 6,
    juegoSolicitado: 'Dixit',
  },
];

const usuarios = [
  {
    id: 1,
    nombre: 'Jugador Invitado',
    correo: 'jugador@eldadoerrante.com',
    puntos: 50,
    rango: 'Novato',
  },
];

const newsletter = [];

module.exports = { juegos, menu, reservas, usuarios, newsletter };
