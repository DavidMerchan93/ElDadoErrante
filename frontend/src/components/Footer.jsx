import { useContext, useState } from 'react';
import axiosClient, { obtenerMensajeError } from '../api/axiosClient';
import { UserContext } from '../context/UserContext';
import { PUNTOS } from '../utils/rangos';
import Alert from './Alert';
import styles from './Footer.module.css';

const ANIO_ACTUAL = new Date().getFullYear();

const REDES = [
  { nombre: 'Instagram', url: 'https://www.instagram.com/', icono: '📸' },
  { nombre: 'Facebook', url: 'https://www.facebook.com/', icono: '👍' },
  { nombre: 'TikTok', url: 'https://www.tiktok.com/', icono: '🎵' },
];

function Footer() {
  const { sumarPuntos } = useContext(UserContext);

  // useState: campo controlado del correo y mensajes de retroalimentación.
  const [correo, setCorreo] = useState('');
  const [enviando, setEnviando] = useState(false);
  const [mensaje, setMensaje] = useState('');
  const [error, setError] = useState('');

  const manejarEnvio = async (e) => {
    e.preventDefault();
    setMensaje('');
    setError('');

    if (!correo.trim()) {
      setError('Escribe tu correo para suscribirte.');
      return;
    }

    setEnviando(true);
    try {
      const { data } = await axiosClient.post('/newsletter', { correo });
      sumarPuntos(PUNTOS.NEWSLETTER);
      setMensaje(data.mensaje);
      setCorreo('');
    } catch (err) {
      setError(obtenerMensajeError(err));
    } finally {
      setEnviando(false);
    }
  };

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.grid}`}>
        <section>
          <h2 className={styles.titulo}>🎲 El Dado Errante</h2>
          <p className={styles.texto}>
            Café de juegos de mesa: buen café, snacks y más de cien aventuras esperando en nuestras
            estanterías.
          </p>
          <ul className={styles.redes}>
            {REDES.map((red) => (
              <li key={red.nombre}>
                <a href={red.url} target="_blank" rel="noopener noreferrer" className={styles.red}>
                  <span aria-hidden="true">{red.icono}</span> {red.nombre}
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className={styles.titulo}>Boletín del aventurero</h2>
          <p className={styles.texto}>
            Recibe noticias de torneos y juegos nuevos. ¡Suscríbete y gana{' '}
            <strong>+{PUNTOS.NEWSLETTER} puntos</strong>!
          </p>
          <form className={styles.formulario} onSubmit={manejarEnvio} noValidate>
            <label htmlFor="correo-newsletter" className="sr-only">
              Correo electrónico
            </label>
            <input
              id="correo-newsletter"
              type="email"
              placeholder="tu@correo.com"
              value={correo}
              onChange={(e) => setCorreo(e.target.value)}
              disabled={enviando}
              autoComplete="email"
            />
            <button type="submit" className="btn btn-primario" disabled={enviando}>
              {enviando ? 'Enviando…' : 'Suscribirme'}
            </button>
          </form>
          <div className={styles.alertas}>
            <Alert tipo="exito" onCerrar={() => setMensaje('')}>{mensaje}</Alert>
            <Alert tipo="error" onCerrar={() => setError('')}>{error}</Alert>
          </div>
        </section>
      </div>
      <p className={styles.copy}>© {ANIO_ACTUAL} El Dado Errante. Todos los derechos reservados.</p>
    </footer>
  );
}

export default Footer;
