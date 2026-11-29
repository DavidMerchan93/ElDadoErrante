import { useContext, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { UserContext } from '../context/UserContext';
import { iconoRango } from '../utils/rangos';
import styles from './Navbar.module.css';

const ENLACES = [
  { to: '/', texto: 'Inicio' },
  { to: '/catalogo', texto: 'Catálogo' },
  { to: '/menu', texto: 'Menú' },
  { to: '/reservas', texto: 'Reservas' },
  { to: '/perfil', texto: 'Mi perfil' },
];

function Navbar() {
  // useContext: puntos y rango del usuario en tiempo real.
  const { puntos, rango, cargando } = useContext(UserContext);
  const [menuAbierto, setMenuAbierto] = useState(false);

  const cerrarMenu = () => setMenuAbierto(false);

  return (
    <header className={styles.header}>
      <nav className={`container ${styles.nav}`} aria-label="Navegación principal">
        <Link to="/" className={styles.marca} onClick={cerrarMenu}>
          <span className={styles.logo} aria-hidden="true">🎲</span>
          <span>El Dado Errante</span>
        </Link>

        <button
          type="button"
          className={styles.hamburguesa}
          aria-expanded={menuAbierto}
          aria-controls="menu-principal"
          aria-label={menuAbierto ? 'Cerrar menú' : 'Abrir menú'}
          onClick={() => setMenuAbierto((abierto) => !abierto)}
        >
          <span />
          <span />
          <span />
        </button>

        <div id="menu-principal" className={`${styles.menu} ${menuAbierto ? styles.abierto : ''}`}>
          <ul className={styles.enlaces}>
            {ENLACES.map(({ to, texto }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  end={to === '/'}
                  onClick={cerrarMenu}
                  className={({ isActive }) => `${styles.enlace} ${isActive ? styles.activo : ''}`}
                >
                  {texto}
                </NavLink>
              </li>
            ))}
          </ul>

          <Link
            to="/perfil"
            className={styles.badge}
            onClick={cerrarMenu}
            title="Ver mi progreso"
          >
            <span aria-hidden="true">{iconoRango(rango)}</span>
            <span className={styles.badgePuntos}>{cargando ? '…' : puntos} pts</span>
            <span className={styles.badgeRango}>{rango}</span>
          </Link>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
