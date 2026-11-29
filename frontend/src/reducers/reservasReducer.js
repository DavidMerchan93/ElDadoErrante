// Reducer para la gestión de reservas (usado con useReducer en Reservas.jsx).

export const ACCIONES = {
  SET_RESERVAS: 'SET_RESERVAS',
  ADD_RESERVA: 'ADD_RESERVA',
  DELETE_RESERVA: 'DELETE_RESERVA',
  SET_ERROR: 'SET_ERROR',
};

export const estadoInicialReservas = {
  reservas: [],
  cargando: true,
  error: null,
};

export function reservasReducer(estado, accion) {
  switch (accion.type) {
    // Carga inicial desde el backend (GET /reservas).
    case ACCIONES.SET_RESERVAS:
      return { ...estado, reservas: accion.payload, cargando: false, error: null };

    // Reserva creada tras respuesta 201 del backend (POST /reservas).
    case ACCIONES.ADD_RESERVA:
      return { ...estado, reservas: [...estado.reservas, accion.payload] };

    // Reserva cancelada tras respuesta 200 del backend (DELETE /reservas/:id).
    case ACCIONES.DELETE_RESERVA:
      return { ...estado, reservas: estado.reservas.filter((r) => r.id !== accion.payload) };

    // Error al cargar las reservas.
    case ACCIONES.SET_ERROR:
      return { ...estado, cargando: false, error: accion.payload };

    default:
      throw new Error(`Acción no soportada: ${accion.type}`);
  }
}
