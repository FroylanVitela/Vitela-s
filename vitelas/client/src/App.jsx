import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import './theme.css';
import './App.css';
import Navbar from './components/NavBar';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import ChatBot from './components/ChatBot';
import Home from './pages/Home';

// El inicio se carga de inmediato; el resto de páginas solo cuando se visitan.
const About = lazy(() => import('./pages/About'));
const ProvisionalCatalog = lazy(() => import('./pages/ProvisionalCatalog'));
const Gallery = lazy(() => import('./pages/Gallery'));
const SizeGuides = lazy(() => import('./pages/SizeGuides'));
const Contact = lazy(() => import('./pages/Contact'));
const NotFound = lazy(() => import('./pages/NotFound'));

// Al cambiar de página, volver al inicio del scroll.
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <a className="skip-link" href="#contenido">Saltar al contenido</a>
      <Navbar />
      <div id="contenido" className="page">
        <Suspense fallback={<div className="page-loading" aria-busy="true" />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/catalog" element={<ProvisionalCatalog />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/size-guides" element={<SizeGuides />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </div>
      <Footer />
      <WhatsAppButton />
      <ChatBot />
    </BrowserRouter>
  );
}
