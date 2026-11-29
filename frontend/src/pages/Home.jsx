import { Link } from 'react-router-dom';
import { PUNTOS } from '../utils/rangos';
import styles from './Home.module.css';

const HORARIOS = [
  { dias: 'Lunes a jueves', horas: '2:00 p. m. – 10:00 p. m.' },
  { dias: 'Viernes y sábado', horas: '12:00 m. – 12:00 a. m.' },
  { dias: 'Domingo y festivos', horas: '12:00 m. – 9:00 p. m.' },
];

const CATEGORIAS = [
  { icono: '🏰', nombre: 'Estrategia' },
  { icono: '🤝', nombre: 'Cooperativo' },
  { icono: '🎉', nombre: 'Party' },
  { icono: '🚂', nombre: 'Familiar' },
  { icono: '🔷', nombre: 'Abstracto' },
  { icono: '🗡️', nombre: 'Rol' },
];

const DESTACADOS = [
  {
    icono: '🎲',
    titulo: 'Ludoteca de más de 100 juegos',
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
        <div className={`container ${styles.heroInterior}`}>
          <div>
            <span className="badge badge-oscuro">Café · Juegos de mesa · Comunidad</span>
            <h1 className={styles.titulo}>
              Juega, comparte y <span>gana puntos</span> en El Dado Errante
            </h1>
            <p className={styles.subtitulo}>
              Un refugio para aventureros de mesa: elige un juego de nuestra ludoteca, pide un café y
              deja que los dados decidan el resto.
            </p>
            <div className={styles.acciones}>
              <Link to="/reservas" className="btn btn-primario">
                Reservar una mesa
              </Link>
              <Link to="/catalogo" className="btn btn-oscuro">
                Explorar juegos ↗
              </Link>
            </div>
          </div>
          <div className={styles.dados} aria-hidden="true">
            <span>🎲</span>
            <span>♟️</span>
            <span>🃏</span>
            <span>☕</span>
          </div>
        </div>
      </section>

      <section className="container seccion">
        <h2 className={styles.tituloSeccion}>Explora por categoría</h2>
        <ul className={styles.categorias}>
          {CATEGORIAS.map((c) => (
            <li key={c.nombre}>
              <Link to={`/catalogo?categoria=${encodeURIComponent(c.nombre)}`} className={styles.categoria}>
                <span className={styles.categoriaIcono} aria-hidden="true">
                  {c.icono}
                </span>
                {c.nombre}
              </Link>
            </li>
          ))}
        </ul>

        <div className={`grid grid-3 ${styles.destacados}`}>
          {DESTACADOS.map((d) => (
            <article key={d.titulo} className={`card ${styles.destacado}`}>
              <span className={styles.destacadoIcono} aria-hidden="true">
                {d.icono}
              </span>
              <h3 className={styles.destacadoTitulo}>{d.titulo}</h3>
              <p>{d.texto}</p>
              <Link to={d.enlace} className="btn btn-primario">
                {d.accion}
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.franjaInfo}>
        <div className={`container ${styles.info}`}>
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
            <p className={styles.nota}>
              A dos cuadras de la estación de TransMilenio Calle 45. Parqueadero para bicicletas.
            </p>
          </article>

          <article className="card">
            <h2 className="titulo-seccion">🏆 Gana puntos</h2>
            <p className={styles.nota}>Cada visita cuenta. Acumula puntos y sube de rango:</p>
            <ul className={styles.chips}>
              <li className="chip">
                📅 <strong>Reserva:</strong> +{PUNTOS.RESERVA} pts
              </li>
              <li className="chip">
                ✉️ <strong>Boletín:</strong> +{PUNTOS.NEWSLETTER} pts
              </li>
            </ul>
            <Link to="/perfil" className="btn btn-acento">
              Ver mi progreso
            </Link>
          </article>
        </div>
      </section>
    </>
  );
}

export default Home;
