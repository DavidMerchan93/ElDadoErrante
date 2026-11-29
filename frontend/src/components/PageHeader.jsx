import { Link } from 'react-router-dom';
import styles from './PageHeader.module.css';

// Encabezado de página: ruta de navegación (breadcrumb) + caja de introducción.
function PageHeader({ icono, titulo, migas, children }) {
  return (
    <>
      <nav className={styles.migas} aria-label="Ruta de navegación">
        <Link to="/">Inicio</Link>
        <span aria-hidden="true"> / </span>
        <span aria-current="page">{migas || titulo}</span>
      </nav>
      <header className={`card card-gris ${styles.intro}`}>
        <h1 className={styles.titulo}>
          <span aria-hidden="true">{icono}</span> {titulo}
        </h1>
        {children && <p className={styles.texto}>{children}</p>}
      </header>
    </>
  );
}

export default PageHeader;
