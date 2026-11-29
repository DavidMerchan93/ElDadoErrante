import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
// Estilos globales primero para que los CSS Modules de cada componente puedan sobrescribirlos.
import './index.css';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);
