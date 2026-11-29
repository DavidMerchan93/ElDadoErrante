import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import Footer from './components/Footer';
import Navbar from './components/Navbar';
import ScrollToTop from './components/ScrollToTop';
import { UserProvider } from './context/UserContext';
import Catalogo from './pages/Catalogo';
import Home from './pages/Home';
import Menu from './pages/Menu';
import Perfil from './pages/Perfil';
import Reservas from './pages/Reservas';

function NoEncontrado() {
  return (
    <section className="container seccion vacio">
      <h1>🎲 ¡Sacaste un 1!</h1>
      <p>La página que buscas no existe.</p>
      <Link to="/" className="btn btn-primario">
        Volver al inicio
      </Link>
    </section>
  );
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <UserProvider>
        <div className="app">
          <Navbar />
          <main className="contenido">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/catalogo" element={<Catalogo />} />
              <Route path="/menu" element={<Menu />} />
              <Route path="/reservas" element={<Reservas />} />
              <Route path="/perfil" element={<Perfil />} />
              <Route path="*" element={<NoEncontrado />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </UserProvider>
    </BrowserRouter>
  );
}

export default App;
