const { usuarios } = require('../data/mockData');

// Usuario al que se le suman puntos por defecto (no hay autenticación).
const USUARIO_POR_DEFECTO = 1;

const PUNTOS = {
  RESERVA: 50,
  NEWSLETTER: 20,
};

// Regla de rangos:
//   0 - 99 pts   -> Novato
//   100 - 249    -> Estratega
//   250+         -> Maestro del Calabozo
function calcularRango(puntos) {
  if (puntos >= 250) return 'Maestro del Calabozo';
  if (puntos >= 100) return 'Estratega';
  return 'Novato';
}

// Suma puntos a un usuario, recalcula su rango y devuelve el usuario actualizado.
function sumarPuntos(cantidad, usuarioId = USUARIO_POR_DEFECTO) {
  const usuario = usuarios.find((u) => u.id === usuarioId);
  if (!usuario) return null;
  usuario.puntos += cantidad;
  usuario.rango = calcularRango(usuario.puntos);
  return usuario;
}

module.exports = { PUNTOS, calcularRango, sumarPuntos };
