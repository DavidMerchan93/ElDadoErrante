import { useContext, useEffect, useReducer, useState } from 'react';
import { useLocation } from 'react-router-dom';
import axiosClient, { obtenerMensajeError } from '../api/axiosClient';
import Alert from '../components/Alert';
import PageHeader from '../components/PageHeader';
import { UserContext } from '../context/UserContext';
import { ACCIONES, estadoInicialReservas, reservasReducer } from '../reducers/reservasReducer';
import { PUNTOS } from '../utils/rangos';
import styles from './Reservas.module.css';

function hoyISO() {
  const hoy = new Date();
  hoy.setMinutes(hoy.getMinutes() - hoy.getTimezoneOffset());
  return hoy.toISOString().slice(0, 10);
}

const formatoFecha = new Intl.DateTimeFormat('es-CO', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
  year: 'numeric',
});

function formatearFecha(fecha) {
  const d = new Date(`${fecha}T00:00:00`);
  if (Number.isNaN(d.getTime())) return fecha;
  const texto = formatoFecha.format(d);
  return texto.charAt(0).toUpperCase() + texto.slice(1);
}

function Reservas() {
  const { sumarPuntos } = useContext(UserContext);
  const location = useLocation();

  // useReducer: estado complejo de la lista de reservas.
  const [estado, dispatch] = useReducer(reservasReducer, estadoInicialReservas);

  // useState: campos controlados del formulario de reserva.
  const formularioVacio = {
    nombreCliente: '',
    fecha: '',
    hora: '',
    personas: 2,
    juegoSolicitado: location.state?.juego || '',
  };
  const [formulario, setFormulario] = useState(formularioVacio);
  const [juegosDisponibles, setJuegosDisponibles] = useState([]);
  const [enviando, setEnviando] = useState(false);
  const [cancelandoId, setCancelandoId] = useState(null);
  const [mensaje, setMensaje] = useState('');
  const [error, setError] = useState('');

  // useEffect: carga inicial de reservas (GET /reservas) y de juegos para el selector.
  useEffect(() => {
    const cargarReservas = async () => {
      try {
        const { data } = await axiosClient.get('/reservas');
        dispatch({ type: ACCIONES.SET_RESERVAS, payload: data });
      } catch (err) {
        dispatch({ type: ACCIONES.SET_ERROR, payload: obtenerMensajeError(err) });
      }
    };
    const cargarJuegos = async () => {
      try {
        const { data } = await axiosClient.get('/juegos');
        setJuegosDisponibles(data.filter((j) => j.disponible).map((j) => j.nombre));
      } catch {
        // Si falla, el selector permite igualmente escribir el juego deseado.
      }
    };
    cargarReservas();
    cargarJuegos();
  }, []);

  const manejarCambio = (e) => {
    const { name, value } = e.target;
    setFormulario((prev) => ({ ...prev, [name]: value }));
  };

  const manejarEnvio = async (e) => {
    e.preventDefault();
    setMensaje('');
    setError('');

    const faltantes = Object.entries(formulario)
      .filter(([, valor]) => String(valor).trim() === '')
      .map(([campo]) => campo);
    if (faltantes.length > 0) {
      setError('Completa todos los campos del formulario.');
      return;
    }

    setEnviando(true);
    try {
      const { data } = await axiosClient.post('/reservas', {
        ...formulario,
        personas: Number(formulario.personas),
      });
      dispatch({ type: ACCIONES.ADD_RESERVA, payload: data.reserva });
      sumarPuntos(PUNTOS.RESERVA);
      setMensaje(data.mensaje);
      setFormulario({ ...formularioVacio, juegoSolicitado: '' });
    } catch (err) {
      setError(obtenerMensajeError(err));
    } finally {
      setEnviando(false);
    }
  };

  const cancelarReserva = async (reserva) => {
    const confirmado = window.confirm(
      `¿Cancelar la reserva de ${reserva.nombreCliente} para el ${formatearFecha(reserva.fecha)}?`
    );
    if (!confirmado) return;

    setMensaje('');
    setError('');
    setCancelandoId(reserva.id);
    try {
      const { data } = await axiosClient.delete(`/reservas/${reserva.id}`);
      dispatch({ type: ACCIONES.DELETE_RESERVA, payload: reserva.id });
      setMensaje(data.mensaje);
    } catch (err) {
      setError(obtenerMensajeError(err));
    } finally {
      setCancelandoId(null);
    }
  };

  const reservasOrdenadas = [...estado.reservas].sort((a, b) =>
    `${a.fecha} ${a.hora}`.localeCompare(`${b.fecha} ${b.hora}`)
  );

  return (
    <section className="container seccion">
      <PageHeader icono="📅" titulo="Reservas de mesa" migas="Reservas">
        Aparta tu mesa, elige el juego con el que quieres empezar y gana{' '}
        <strong>+{PUNTOS.RESERVA} puntos</strong> por cada reserva.
      </PageHeader>

      <div className={styles.alertas}>
        <Alert tipo="exito" onCerrar={() => setMensaje('')}>{mensaje}</Alert>
        <Alert tipo="error" onCerrar={() => setError('')}>{error}</Alert>
      </div>

      <div className={styles.layout}>
        <form className={`card ${styles.formulario}`} onSubmit={manejarEnvio}>
          <h2 className="titulo-seccion">Nueva reserva</h2>

          <div className="campo">
            <label htmlFor="nombreCliente">Nombre</label>
            <input
              id="nombreCliente"
              name="nombreCliente"
              type="text"
              placeholder="¿A nombre de quién?"
              value={formulario.nombreCliente}
              onChange={manejarCambio}
              autoComplete="name"
              required
            />
          </div>

          <div className={styles.fila}>
            <div className="campo">
              <label htmlFor="fecha">Fecha</label>
              <input
                id="fecha"
                name="fecha"
                type="date"
                min={hoyISO()}
                value={formulario.fecha}
                onChange={manejarCambio}
                required
              />
            </div>
            <div className="campo">
              <label htmlFor="hora">Hora</label>
              <input
                id="hora"
                name="hora"
                type="time"
                value={formulario.hora}
                onChange={manejarCambio}
                required
              />
            </div>
          </div>

          <div className={styles.fila}>
            <div className="campo">
              <label htmlFor="personas">Personas</label>
              <input
                id="personas"
                name="personas"
                type="number"
                min="1"
                max="12"
                value={formulario.personas}
                onChange={manejarCambio}
                required
              />
            </div>
            <div className="campo">
              <label htmlFor="juegoSolicitado">Juego</label>
              <input
                id="juegoSolicitado"
                name="juegoSolicitado"
                type="text"
                list="lista-juegos"
                placeholder="Elige o escribe un juego"
                value={formulario.juegoSolicitado}
                onChange={manejarCambio}
                required
              />
              <datalist id="lista-juegos">
                {juegosDisponibles.map((nombre) => (
                  <option key={nombre} value={nombre} />
                ))}
              </datalist>
            </div>
          </div>

          <button type="submit" className="btn btn-primario btn-bloque" disabled={enviando}>
            {enviando ? 'Reservando…' : 'Confirmar reserva'}
          </button>
        </form>

        <div>
          <h2 className="titulo-seccion">
            Reservas registradas{' '}
            {!estado.cargando && <span className={styles.contador}>{estado.reservas.length}</span>}
          </h2>

          <Alert tipo="error">{estado.error}</Alert>

          {estado.cargando ? (
            <p className="cargando">Consultando el libro de reservas…</p>
          ) : (
            !estado.error &&
            (reservasOrdenadas.length === 0 ? (
              <p className="vacio">Aún no hay reservas. ¡Sé el primero en apartar una mesa! 🎲</p>
            ) : (
              <ul className={styles.lista}>
                {reservasOrdenadas.map((r) => (
                  <li key={r.id} className={`card ${styles.reserva}`}>
                    <div>
                      <p className={styles.cliente}>{r.nombreCliente}</p>
                      <p className={styles.detalle}>
                        📅 {formatearFecha(r.fecha)} · 🕒 {r.hora}
                      </p>
                      <p className={styles.detalle}>
                        👥 {r.personas} {r.personas === 1 ? 'persona' : 'personas'} · 🎲 {r.juegoSolicitado}
                      </p>
                    </div>
                    <button
                      type="button"
                      className="btn btn-peligro"
                      onClick={() => cancelarReserva(r)}
                      disabled={cancelandoId === r.id}
                    >
                      {cancelandoId === r.id ? 'Cancelando…' : 'Cancelar'}
                    </button>
                  </li>
                ))}
              </ul>
            ))
          )}
        </div>
      </div>
    </section>
  );
}

export default Reservas;
