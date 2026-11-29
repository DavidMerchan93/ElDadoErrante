// Regla de rangos de la gamificación (misma que en el backend).
export const RANGOS = [
  { nombre: 'Novato', min: 0, icono: '🎲' },
  { nombre: 'Estratega', min: 100, icono: '♟️' },
  { nombre: 'Maestro del Calabozo', min: 250, icono: '🐉' },
];

export const PUNTOS = {
  RESERVA: 50,
  NEWSLETTER: 20,
};

export function calcularRango(puntos) {
  return [...RANGOS].reverse().find((r) => puntos >= r.min).nombre;
}

// Devuelve el rango actual, el siguiente y el porcentaje de avance hacia él.
export function calcularProgreso(puntos) {
  const indice = RANGOS.findLastIndex((r) => puntos >= r.min);
  const actual = RANGOS[indice];
  const siguiente = RANGOS[indice + 1] || null;
  if (!siguiente) {
    return { actual, siguiente: null, porcentaje: 100, faltan: 0 };
  }
  const rangoTotal = siguiente.min - actual.min;
  const avance = puntos - actual.min;
  return {
    actual,
    siguiente,
    porcentaje: Math.min(100, Math.round((avance / rangoTotal) * 100)),
    faltan: siguiente.min - puntos,
  };
}

export function iconoRango(nombre) {
  return RANGOS.find((r) => r.nombre === nombre)?.icono || '🎲';
}
