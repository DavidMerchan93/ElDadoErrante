import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// Lleva la vista al inicio cada vez que cambia la ruta (comportamiento de una web tradicional).
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

export default ScrollToTop;
