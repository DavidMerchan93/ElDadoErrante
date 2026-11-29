import axios from 'axios';

// Instancia centralizada de Axios para consumir la API REST del backend.
const axiosClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000/api',
  headers: { 'Content-Type': 'application/json' },
  timeout: 10000,
});

// Convierte un error de Axios en un mensaje legible para mostrar al usuario.
export function obtenerMensajeError(error) {
  const data = error?.response?.data;
  if (data?.detalles?.length) return data.detalles.join(' ');
  if (data?.error) return data.error;
  if (error?.code === 'ECONNABORTED') return 'El servidor tardó demasiado en responder.';
  if (!error?.response) return 'No se pudo conectar con el servidor. Inténtalo más tarde.';
  return 'Ocurrió un error inesperado.';
}

export default axiosClient;
