import { Link } from 'react-router-dom';
import { PUNTOS } from '../utils/rangos';
import styles from './Home.module.css';

const HORARIOS = [
  { dias: 'Lunes a jueves', horas: '2:00 p. m. – 10:00 p. m.' },
  { dias: 'Viernes y sábado', horas: '12:00 m. – 12:00 a. m.' },
  { dias: 'Domingo y festivos', horas: '12:00 m. – 9:00 p. m.' },
];

const DESTACADOS = [
  {
    icono: '🎲',
    titulo: 'Más de 100 juegos',
    texto: 'Estrategia, cooperativos, party games y clásicos familiares listos para tu mesa.',
    enlace: '/catalogo',
    accion: 'Ver catálogo',
  },
  {
    icono: '☕',
    titulo: 'Café de especialidad',
    texto: 'Bebidas artesanales, snacks para compartir y postres para celebrar cada victoria.',
    enlace: '/menu',
    accion: 'Ver menú',
  },
  {
    icono: '📅',
    titulo: 'Reserva tu mesa',
    texto: `Aparta tu mesa y el juego que quieras. Cada reserva te da +${PUNTOS.RESERVA} puntos.`,
    enlace: '/reservas',
    accion: 'Reservar',
  },
];

function Home() {
  return (
    <>
      <section className={styles.hero}>
        <div className="container">
          <p className={styles.eyebrow}>Café · Juegos de mesa · Comunidad</p>
          <h1 className={styles.titulo}>Bienvenido a El Dado Errante</h1>
          <p className={styles.subtitulo}>
            Un refugio para aventureros de mesa: elige un juego, pide un café y deja que los dados
            decidan el resto.
          </p>
          <div className={styles.acciones}>
            <Link to="/reservas" className="btn btn-primario">
              Reservar una mesa
            </Link>
            <Link to="/catalogo" className="btn btn-secundario-claro">
              Explorar juegos
            </Link>
          </div>
        </div>
      </section>

      <section className="container seccion">
        <div className="grid grid-3">
          {DESTACADOS.map((d) => (
            <article key={d.titulo} className={`card ${styles.destacado}`}>
              <span className={styles.destacadoIcono} aria-hidden="true">
                {d.icono}
              </span>
              <h2 className={styles.destacadoTitulo}>{d.titulo}</h2>
              <p>{d.texto}</p>
              <Link to={d.enlace} className={styles.enlace}>
                {d.accion} →
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="container seccion">
        <div className={styles.info}>
          <article className="card">
            <h2 className="titulo-seccion">🕰️ Horarios</h2>
            <table className={styles.tabla}>
              <tbody>
                {HORARIOS.map((h) => (
                  <tr key={h.dias}>
                    <th scope="row">{h.dias}</th>
                    <td>{h.horas}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </article>

          <article className="card">
            <h2 className="titulo-seccion">📍 Ubicación</h2>
            <address className={styles.direccion}>
              Calle 45 # 13-27, barrio Teusaquillo
              <br />
              Bogotá, Colombia
              <br />
              Tel. (601) 555 0123
            </address>
            <p>
              A dos cuadras de la estación de TransMilenio Calle 45. Contamos con parqueadero para
              bicicletas.
            </p>
          </article>

          <article className={`card ${styles.gamificacion}`}>
            <h2 className="titulo-seccion">🏆 Gana puntos</h2>
            <p>Cada visita cuenta. Acumula puntos y sube de rango:</p>
            <ul>
              <li>
                Reserva una mesa: <strong>+{PUNTOS.RESERVA} pts</strong>
              </li>
              <li>
                Suscríbete al boletín: <strong>+{PUNTOS.NEWSLETTER} pts</strong>
              </li>
            </ul>
            <Link to="/perfil" className={styles.enlace}>
              Ver mi progreso →
            </Link>
          </article>
        </div>
      </section>
    </>
  );
}

export default Home;
