import { useEffect, useState } from 'react';
import axiosClient, { obtenerMensajeError } from '../api/axiosClient';
import Alert from '../components/Alert';
import PageHeader from '../components/PageHeader';
import styles from './Menu.module.css';

const formatoPrecio = new Intl.NumberFormat('es-CO', {
  style: 'currency',
  currency: 'COP',
  maximumFractionDigits: 0,
});

const ICONOS = {
  'Bebidas Calientes': '☕',
  'Bebidas Frías': '🧋',
  Snacks: '🥪',
  Postres: '🍰',
};

function Menu() {
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');

  // useEffect: carga inicial del menú (GET /menu).
  useEffect(() => {
    const cargarMenu = async () => {
      try {
        const { data } = await axiosClient.get('/menu');
        setProductos(data);
      } catch (err) {
        setError(obtenerMensajeError(err));
      } finally {
        setCargando(false);
      }
    };
    cargarMenu();
  }, []);

  // Agrupa los productos por categoría conservando el orden de llegada.
  const categorias = productos.reduce((acc, p) => {
    (acc[p.categoria] ||= []).push(p);
    return acc;
  }, {});

  return (
    <section className="container seccion">
      <PageHeader icono="☕" titulo="Menú de la taberna" migas="Menú">
        Bebidas de especialidad, snacks para compartir y postres para acompañar cada partida.
      </PageHeader>

      <Alert tipo="error">{error}</Alert>

      {cargando ? (
        <p className="cargando">Preparando la carta…</p>
      ) : (
        <div className={styles.categorias}>
          {Object.entries(categorias).map(([categoria, items]) => (
            <section key={categoria} className="card">
              <h2 className={styles.titulo}>
                <span aria-hidden="true">{ICONOS[categoria] || '🍽️'}</span> {categoria}
              </h2>
              <ul className={styles.lista}>
                {items.map((p) => (
                  <li key={p.id} className={styles.item}>
                    <div className={styles.linea}>
                      <span className={styles.nombre}>{p.nombre}</span>
                      <span className={styles.puntos} aria-hidden="true" />
                      <span className={styles.precio}>{formatoPrecio.format(p.precio)}</span>
                    </div>
                    <p className={styles.descripcion}>{p.descripcion}</p>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      )}
    </section>
  );
}

export default Menu;
