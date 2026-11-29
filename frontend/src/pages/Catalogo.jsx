import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import axiosClient, { obtenerMensajeError } from '../api/axiosClient';
import Alert from '../components/Alert';
import GameCard from '../components/GameCard';
import PageHeader from '../components/PageHeader';
import styles from './Catalogo.module.css';

function Catalogo() {
  const [searchParams, setSearchParams] = useSearchParams();
  const qUrl = searchParams.get('q') || '';
  const categoriaUrl = searchParams.get('categoria') || '';

  // useState: datos, buscador, filtro de categoría y estados de carga/error.
  const [juegos, setJuegos] = useState([]);
  const [totalJuegos, setTotalJuegos] = useState(0);
  const [categorias, setCategorias] = useState([]);
  const [busqueda, setBusqueda] = useState(qUrl);
  const [categoria, setCategoria] = useState(categoriaUrl);
  const [soloDisponibles, setSoloDisponibles] = useState(false);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');

  // Si la URL cambia (búsqueda desde la cabecera o enlace de categoría),
  // se actualizan los filtros durante el render (patrón recomendado por React).
  const [urlPrevia, setUrlPrevia] = useState(searchParams.toString());
  if (searchParams.toString() !== urlPrevia) {
    setUrlPrevia(searchParams.toString());
    setBusqueda(qUrl);
    setCategoria(categoriaUrl);
  }

  // useEffect: carga única de la lista completa para conocer categorías y total.
  useEffect(() => {
    const cargarCategorias = async () => {
      try {
        const { data } = await axiosClient.get('/juegos');
        setCategorias([...new Set(data.map((j) => j.categoria))].sort());
        setTotalJuegos(data.length);
      } catch {
        // El error se muestra con la carga principal.
      }
    };
    cargarCategorias();
  }, []);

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

  const hayFiltros = Boolean(busqueda || categoria || soloDisponibles);

  const limpiarFiltros = () => {
    setBusqueda('');
    setCategoria('');
    setSoloDisponibles(false);
    if (qUrl || categoriaUrl) setSearchParams({});
  };

  return (
    <section className="container seccion">
      <PageHeader icono="🏰" titulo="Juegos de mesa" migas="Catálogo de juegos">
        Descubre los juegos de nuestra ludoteca para jugar en el café: estrategia, cooperativos,
        familiares y party games para todos los niveles. Elige uno y resérvalo junto a tu mesa.
      </PageHeader>

      <div className={styles.layout}>
        <aside className={styles.filtros} aria-label="Filtros del catálogo">
          <form role="search" onSubmit={(e) => e.preventDefault()}>
            <div className={styles.grupo}>
              <label htmlFor="busqueda" className={styles.grupoTitulo}>
                Buscar
              </label>
              <input
                id="busqueda"
                type="search"
                placeholder="Nombre o descripción…"
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
              />
            </div>

            <fieldset className={styles.grupo}>
              <legend className={styles.grupoTitulo}>Categoría</legend>
              <label className={styles.opcion}>
                <input
                  type="radio"
                  name="categoria"
                  value=""
                  checked={categoria === ''}
                  onChange={() => setCategoria('')}
                />
                Todas
              </label>
              {categorias.map((c) => (
                <label key={c} className={styles.opcion}>
                  <input
                    type="radio"
                    name="categoria"
                    value={c}
                    checked={categoria === c}
                    onChange={() => setCategoria(c)}
                  />
                  {c}
                </label>
              ))}
            </fieldset>

            <fieldset className={styles.grupo}>
              <legend className={styles.grupoTitulo}>Estado del inventario</legend>
              <label className={styles.opcion}>
                <input
                  type="checkbox"
                  checked={soloDisponibles}
                  onChange={(e) => setSoloDisponibles(e.target.checked)}
                />
                Solo disponibles
              </label>
            </fieldset>

            <button
              type="button"
              className="btn btn-gris btn-bloque"
              onClick={limpiarFiltros}
              disabled={!hayFiltros}
            >
              Quitar filtros
            </button>
          </form>
        </aside>

        <div>
          <Alert tipo="error">{error}</Alert>

          {cargando ? (
            <p className="cargando">Barajando el catálogo…</p>
          ) : (
            !error && (
              <>
                <p className={styles.resultados}>
                  Mostrando {juegosFiltrados.length} de {totalJuegos} juegos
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
        </div>
      </div>
    </section>
  );
}

export default Catalogo;
