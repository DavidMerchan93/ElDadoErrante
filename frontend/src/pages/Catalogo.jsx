import { useEffect, useState } from 'react';
import axiosClient, { obtenerMensajeError } from '../api/axiosClient';
import Alert from '../components/Alert';
import GameCard from '../components/GameCard';
import styles from './Catalogo.module.css';

function Catalogo() {
  // useState: datos, buscador, filtro de categoría y estados de carga/error.
  const [juegos, setJuegos] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [busqueda, setBusqueda] = useState('');
  const [categoria, setCategoria] = useState('');
  const [soloDisponibles, setSoloDisponibles] = useState(false);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');

  // useEffect: carga los juegos desde la API (GET /juegos?categoria=...)
  // al montar el componente y cada vez que cambia la categoría.
  useEffect(() => {
    let cancelado = false;
    const cargarJuegos = async () => {
      setCargando(true);
      setError('');
      try {
        const { data } = await axiosClient.get('/juegos', {
          params: categoria ? { categoria } : {},
        });
        if (cancelado) return;
        setJuegos(data);
        // Las categorías se obtienen de la lista completa (primera carga).
        if (!categoria) {
          setCategorias([...new Set(data.map((j) => j.categoria))].sort());
        }
      } catch (err) {
        if (!cancelado) setError(obtenerMensajeError(err));
      } finally {
        if (!cancelado) setCargando(false);
      }
    };
    cargarJuegos();
    return () => {
      cancelado = true;
    };
  }, [categoria]);

  const termino = busqueda.trim().toLowerCase();
  const juegosFiltrados = juegos.filter((j) => {
    const coincideTexto =
      !termino ||
      j.nombre.toLowerCase().includes(termino) ||
      j.descripcion.toLowerCase().includes(termino);
    return coincideTexto && (!soloDisponibles || j.disponible);
  });

  const limpiarFiltros = () => {
    setBusqueda('');
    setCategoria('');
    setSoloDisponibles(false);
  };

  return (
    <section className="container seccion">
      <header className="encabezado-pagina">
        <h1>Catálogo de juegos</h1>
        <p>Encuentra tu próxima aventura entre nuestra colección.</p>
      </header>

      <form className={`card ${styles.filtros}`} role="search" onSubmit={(e) => e.preventDefault()}>
        <div className="campo">
          <label htmlFor="busqueda">Buscar</label>
          <input
            id="busqueda"
            type="search"
            placeholder="Nombre o descripción…"
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
          />
        </div>
        <div className="campo">
          <label htmlFor="categoria">Categoría</label>
          <select id="categoria" value={categoria} onChange={(e) => setCategoria(e.target.value)}>
            <option value="">Todas</option>
            {categorias.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
        <label className={styles.check}>
          <input
            type="checkbox"
            checked={soloDisponibles}
            onChange={(e) => setSoloDisponibles(e.target.checked)}
          />
          Solo disponibles
        </label>
        <button type="button" className="btn" onClick={limpiarFiltros}>
          Limpiar
        </button>
      </form>

      <Alert tipo="error">{error}</Alert>

      {cargando ? (
        <p className="cargando">Barajando el catálogo…</p>
      ) : (
        !error && (
          <>
            <p className={styles.resultados}>
              {juegosFiltrados.length} {juegosFiltrados.length === 1 ? 'juego encontrado' : 'juegos encontrados'}
            </p>
            {juegosFiltrados.length > 0 ? (
              <div className="grid grid-3">
                {juegosFiltrados.map((juego) => (
                  <GameCard key={juego.id} juego={juego} />
                ))}
              </div>
            ) : (
              <p className="vacio">No hay juegos que coincidan con tu búsqueda. 🎲</p>
            )}
          </>
        )
      )}
    </section>
  );
}

export default Catalogo;
