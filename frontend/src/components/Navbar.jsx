import { useContext, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { UserContext } from '../context/UserContext';
import { iconoRango } from '../utils/rangos';
import styles from './Navbar.module.css';

const ENLACES = [
  { to: '/', texto: 'Inicio', icono: '🏠' },
  { to: '/catalogo', texto: 'Catálogo de juegos', icono: '🎲' },
  { to: '/menu', texto: 'Menú', icono: '☕' },
  { to: '/reservas', texto: 'Reservas', icono: '📅' },
  { to: '/perfil', texto: 'Mi perfil', icono: '🏆' },
];

const BENEFICIOS = [
  { icono: '🎲', texto: 'Más de 100 juegos' },
  { icono: '☕', texto: 'Café de especialidad' },
  { icono: '🏆', texto: 'Gana puntos en cada visita' },
];

function Navbar() {
  // useContext: puntos y rango del usuario en tiempo real.
  const { puntos, rango, cargando } = useContext(UserContext);
  const [menuAbierto, setMenuAbierto] = useState(false);
  const [termino, setTermino] = useState('');
  const navigate = useNavigate();

  const cerrarMenu = () => setMenuAbierto(false);

  const buscar = (e) => {
    e.preventDefault();
    const q = termino.trim();
    navigate(q ? `/catalogo?q=${encodeURIComponent(q)}` : '/catalogo');
    cerrarMenu();
  };

  return (
    <header className={styles.header}>
      {/* Nivel 1: marca, buscador y puntos */}
      <div className={`container ${styles.superior}`}>
        <Link to="/" className={styles.marca} onClick={cerrarMenu}>
          <span className={styles.logo} aria-hidden="true">🎲</span>
          <span className={styles.marcaTexto}>
            El Dado <span>Errante</span>
          </span>
        </Link>

        <form className={styles.buscador} role="search" onSubmit={buscar}>
          <label htmlFor="buscador-global" className="sr-only">
            Buscar juegos
          </label>
          <input
            id="buscador-global"
            type="search"
            placeholder="Busca tu juego de mesa favorito…"
            value={termino}
            onChange={(e) => setTermino(e.target.value)}
          />
          <button type="submit">Buscar</button>
        </form>

        <div className={styles.acciones}>
          <Link to="/perfil" className={styles.puntos} onClick={cerrarMenu} title={`Rango: ${rango}`}>
            <span aria-hidden="true">{iconoRango(rango)}</span>
            <span className={styles.puntosValor}>{cargando ? '…' : puntos}</span>
            <span className={styles.puntosTexto}>pts</span>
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
        </div>
      </div>

      {/* Nivel 2: franja de beneficios */}
      <div className={styles.franja}>
        <div className={`container ${styles.franjaInterior}`}>
          <ul className={styles.beneficios}>
            {BENEFICIOS.map((b) => (
              <li key={b.texto}>
                <span aria-hidden="true">{b.icono}</span> {b.texto}
              </li>
            ))}
          </ul>
          <Link to="/reservas" className={styles.franjaBoton} onClick={cerrarMenu}>
            Reservar mesa <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>

      {/* Nivel 3: navegación en píldoras */}
      <nav
        id="menu-principal"
        className={`${styles.nav} ${menuAbierto ? styles.abierto : ''}`}
        aria-label="Navegación principal"
      >
        <ul className={`container ${styles.enlaces}`}>
          {ENLACES.map(({ to, texto, icono }) => (
            <li key={to}>
              <NavLink
                to={to}
                end={to === '/'}
                onClick={cerrarMenu}
                className={({ isActive }) => `${styles.enlace} ${isActive ? styles.activo : ''}`}
              >
                <span aria-hidden="true">{icono}</span> {texto}
              </NavLink>
            </li>
          ))}
          <li className={styles.rangoMovil}>
            <span aria-hidden="true">{iconoRango(rango)}</span> {rango} · {puntos} pts
          </li>
        </ul>
      </nav>
    </header>
  );
}

export default Navbar;
