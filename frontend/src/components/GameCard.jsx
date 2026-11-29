import { Link } from 'react-router-dom';
import styles from './GameCard.module.css';

const ICONOS_CATEGORIA = {
  Estrategia: '🏰',
  Familiar: '🚂',
  Party: '🎉',
  Cooperativo: '🤝',
  Abstracto: '🔷',
  Rol: '🗡️',
};

// Tarjeta reutilizable para mostrar un juego de mesa.
function GameCard({ juego }) {
  const { nombre, categoria, jugadores, duracion, disponible, descripcion } = juego;

  return (
    <article className={`card ${styles.tarjeta}`}>
      <div className={styles.cabecera}>
        <span className={styles.icono} aria-hidden="true">
          {ICONOS_CATEGORIA[categoria] || '🎲'}
        </span>
        <span className={`badge ${disponible ? 'badge-exito' : 'badge-error'}`}>
          {disponible ? 'Disponible' : 'Prestado'}
        </span>
      </div>

      <h3 className={styles.nombre}>{nombre}</h3>
      <p className={styles.categoria}>{categoria}</p>
      <p className={styles.descripcion}>{descripcion}</p>

      <ul className={styles.datos}>
        <li title="Jugadores">👥 {jugadores}</li>
        <li title="Duración">⏱️ {duracion}</li>
      </ul>

      {disponible ? (
        <Link to="/reservas" state={{ juego: nombre }} className="btn btn-primario btn-bloque">
          Reservar con este juego
        </Link>
      ) : (
        <button type="button" className="btn btn-bloque" disabled>
          No disponible por ahora
        </button>
      )}
    </article>
  );
}

export default GameCard;
