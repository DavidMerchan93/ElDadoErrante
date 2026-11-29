import { Link } from 'react-router-dom';
import styles from './GameCard.module.css';

// Ilustración (emoji + color de fondo) según la categoría del juego.
const ESTILO_CATEGORIA = {
  Estrategia: { icono: '🏰', fondo: '#e8eefc' },
  Familiar: { icono: '🚂', fondo: '#fdf1dc' },
  Party: { icono: '🎉', fondo: '#fde7ef' },
  Cooperativo: { icono: '🤝', fondo: '#e3f5ec' },
  Abstracto: { icono: '🔷', fondo: '#e6f3fb' },
  Rol: { icono: '🗡️', fondo: '#efe8fb' },
};

// Tarjeta reutilizable para mostrar un juego de mesa.
function GameCard({ juego }) {
  const { nombre, categoria, jugadores, duracion, disponible, descripcion } = juego;
  const { icono, fondo } = ESTILO_CATEGORIA[categoria] || { icono: '🎲', fondo: '#f1f3f8' };

  return (
    <article className={styles.tarjeta}>
      <div className={styles.imagen} style={{ background: fondo }}>
        <span className={`${styles.icono} ${!disponible ? styles.apagado : ''}`} aria-hidden="true">
          {icono}
        </span>
        {!disponible && <span className={styles.cinta}>Prestado</span>}
      </div>

      <div className={styles.cuerpo}>
        <span className={styles.categoria}>{categoria}</span>
        <h3 className={styles.nombre}>{nombre}</h3>
        <p className={styles.descripcion}>{descripcion}</p>

        <ul className={styles.datos}>
          <li className="chip">
            <span aria-hidden="true">👥</span> <strong>Jugadores:</strong> {jugadores}
          </li>
          <li className="chip">
            <span aria-hidden="true">⏱️</span> <strong>Duración:</strong> {duracion}
          </li>
        </ul>

        {disponible ? (
          <Link to="/reservas" state={{ juego: nombre }} className={`btn btn-primario ${styles.boton}`}>
            Reservar con este juego
          </Link>
        ) : (
          <button type="button" className={`btn btn-gris ${styles.boton}`} disabled>
            No disponible por ahora
          </button>
        )}
      </div>
    </article>
  );
}

export default GameCard;
