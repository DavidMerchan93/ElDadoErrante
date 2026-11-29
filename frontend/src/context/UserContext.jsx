import { createContext, useCallback, useEffect, useMemo, useState } from 'react';
import axiosClient, { obtenerMensajeError } from '../api/axiosClient';
import { calcularRango } from '../utils/rangos';

// Context API: estado global del usuario y su gamificación.
// eslint-disable-next-line react/only-export-components
export const UserContext = createContext(null);

const USUARIO_ID = 1;

const USUARIO_INICIAL = {
  id: USUARIO_ID,
  nombre: 'Jugador Invitado',
  correo: '',
  puntos: 0,
  rango: 'Novato',
};

export function UserProvider({ children }) {
  const [usuario, setUsuario] = useState(USUARIO_INICIAL);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  // useEffect: carga inicial del perfil desde la API al montar el proveedor.
  useEffect(() => {
    const cargarUsuario = async () => {
      try {
        const { data } = await axiosClient.get(`/usuarios/${USUARIO_ID}`);
        setUsuario(data);
        setError(null);
      } catch (err) {
        setError(obtenerMensajeError(err));
      } finally {
        setCargando(false);
      }
    };
    cargarUsuario();
  }, []);

  // Suma puntos al usuario y recalcula su rango en tiempo real.
  const sumarPuntos = useCallback((cantidad) => {
    setUsuario((prev) => {
      const puntos = prev.puntos + cantidad;
      return { ...prev, puntos, rango: calcularRango(puntos) };
    });
  }, []);

  const valor = useMemo(
    () => ({
      usuario,
      nombre: usuario.nombre,
      puntos: usuario.puntos,
      rango: usuario.rango,
      cargando,
      error,
      sumarPuntos,
    }),
    [usuario, cargando, error, sumarPuntos]
  );

  return <UserContext.Provider value={valor}>{children}</UserContext.Provider>;
}
