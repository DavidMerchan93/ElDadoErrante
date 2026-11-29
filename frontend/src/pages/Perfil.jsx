import { useContext } from 'react';
import { Link } from 'react-router-dom';
import Alert from '../components/Alert';
import PageHeader from '../components/PageHeader';
import { UserContext } from '../context/UserContext';
import { PUNTOS, RANGOS, calcularProgreso } from '../utils/rangos';
import styles from './Perfil.module.css';

function Perfil() {
  // useContext: panel de gamificación con el estado global del usuario.
  const { usuario, puntos, rango, cargando, error } = useContext(UserContext);
  const { actual, siguiente, porcentaje, faltan } = calcularProgreso(puntos);

  if (cargando) {
    return (
      <section className="container seccion">
        <p className="cargando">Consultando tu hoja de personaje…</p>
      </section>
    );
  }

  return (
    <section className="container seccion">
      <PageHeader icono="🏆" titulo="Mi perfil" migas="Mi perfil">
        Tu progreso como aventurero de El Dado Errante: puntos acumulados, rango actual y lo que
        te falta para subir de nivel.
      </PageHeader>

      <Alert tipo="error">{error}</Alert>

      <div className={styles.layout}>
        <article className={`card ${styles.tarjeta}`}>
          <div className={styles.avatar} aria-hidden="true">
            {actual.icono}
          </div>
          <h2 className={styles.nombre}>{usuario.nombre}</h2>
          {usuario.correo && <p className={styles.correo}>{usuario.correo}</p>}
          <p className={styles.rango}>{rango}</p>

          <div className={styles.puntos}>
            <span className={styles.puntosValor}>{puntos}</span>
            <span>puntos</span>
          </div>

          <div className={styles.progreso}>
            <div className={styles.progresoTexto}>
              <span>{actual.nombre}</span>
              <span>{siguiente ? siguiente.nombre : '¡Rango máximo!'}</span>
            </div>
            <div
              className={styles.barra}
              role="progressbar"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={porcentaje}
              aria-label="Progreso hacia el siguiente rango"
            >
              <div className={styles.relleno} style={{ width: `${porcentaje}%` }} />
            </div>
            <p className={styles.faltan}>
              {siguiente
                ? `Te faltan ${faltan} puntos para ser ${siguiente.nombre}.`
                : 'Has alcanzado la cima. ¡El calabozo es tuyo!'}
            </p>
          </div>
        </article>

        <div className={styles.columna}>
          <article className="card">
            <h2 className="titulo-seccion">Rangos</h2>
            <ol className={styles.rangos}>
              {RANGOS.map((r, i) => {
                const logrado = puntos >= r.min;
                const max = RANGOS[i + 1] ? `${r.min} – ${RANGOS[i + 1].min - 1} pts` : `${r.min}+ pts`;
                return (
                  <li
                    key={r.nombre}
                    className={`${styles.rangoItem} ${logrado ? styles.logrado : ''} ${
                      r.nombre === rango ? styles.actual : ''
                    }`}
                  >
                    <span className={styles.rangoIcono} aria-hidden="true">
                      {logrado ? r.icono : '🔒'}
                    </span>
                    <span className={styles.rangoNombre}>{r.nombre}</span>
                    <span className={styles.rangoPuntos}>{max}</span>
                  </li>
                );
              })}
            </ol>
          </article>

          <article className="card">
            <h2 className="titulo-seccion">¿Cómo ganar puntos?</h2>
            <ul className={styles.acciones}>
              <li>
                <span>📅 Reservar una mesa</span>
                <strong>+{PUNTOS.RESERVA} pts</strong>
              </li>
              <li>
                <span>✉️ Suscribirte al boletín</span>
                <strong>+{PUNTOS.NEWSLETTER} pts</strong>
              </li>
            </ul>
            <Link to="/reservas" className="btn btn-primario btn-bloque">
              Hacer una reserva
            </Link>
          </article>
        </div>
      </div>
    </section>
  );
}

export default Perfil;
