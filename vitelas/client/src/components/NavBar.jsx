import { useEffect, useState } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import Icon from './Icon';
import WhatsAppLink from './WhatsAppLink';
import { NAV_LINKS } from '../config/nav';
import { SOCIAL } from '../config/socials';
import logo from '../assets/logo.webp';

// A partir de cuántos px de scroll la barra pasa de blanca a roja.
const SCROLL_THRESHOLD = 24;
// Color de la barra del navegador en celular, igual al de la navbar.
const THEME_COLOR = { top: '#ffffff', scrolled: '#e11d48' };

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  // Navbar roja al bajar; blanca arriba del todo
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > SCROLL_THRESHOLD);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // La barra del navegador del celular acompaña el color de la navbar
  useEffect(() => {
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', scrolled ? THEME_COLOR.scrolled : THEME_COLOR.top);
  }, [scrolled]);

  // Cerrar el menú móvil al cambiar de página
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Con el menú abierto: bloquear el scroll del fondo y cerrar con Escape
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.body.classList.add('menu-open');
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.classList.remove('menu-open');
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const classes = ['navbar', scrolled && 'is-scrolled', open && 'is-menu-open']
    .filter(Boolean)
    .join(' ');

  return (
    <>
      <header className={classes}>
        <div className="navbar-inner container">
          <Link to="/" className="brand" aria-label="Vitela’s, ir al inicio">
            <img className="brand-logo" src={logo} alt="" width="640" height="346" />
            <img className="brand-logo is-white" src={logo} alt="" width="640" height="346" />
          </Link>

          <nav className="nav-links" aria-label="Principal">
            {NAV_LINKS.map((l) => (
              <NavLink key={l.to} to={l.to} end={l.to === '/'} className="nav-link">
                <Icon name={l.icon} size={17} />
                <span>{l.label}</span>
              </NavLink>
            ))}
          </nav>

          <WhatsAppLink className="btn btn-primary btn-sm nav-cta">Cotizar</WhatsAppLink>

          <button
            type="button"
            className="hamburger"
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="hamburger-lines" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
          </button>
        </div>
        {/* Barra de progreso de lectura (solo navegadores que la soportan) */}
        <span className="scroll-progress" aria-hidden="true" />
      </header>

      {/* Menú móvil: fondo oscuro + panel lateral */}
      <div
        className={`mobile-menu ${open ? 'is-open' : ''}`}
        onClick={() => setOpen(false)}
        inert={!open}
      >
        <nav
          id="mobile-menu"
          className="drawer"
          aria-label="Menú móvil"
          onClick={(e) => e.stopPropagation()}
        >
          <ul className="drawer-list">
            {NAV_LINKS.map((l, i) => (
              <li key={l.to} style={{ '--i': i }}>
                <NavLink to={l.to} end={l.to === '/'} className="drawer-link">
                  <span className="drawer-icon"><Icon name={l.icon} size={20} /></span>
                  <span className="drawer-label">{l.label}</span>
                  <Icon name="arrow" size={16} className="drawer-arrow" />
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="drawer-foot" style={{ '--i': NAV_LINKS.length }}>
            <WhatsAppLink className="btn btn-primary drawer-cta">Cotizar por WhatsApp</WhatsAppLink>
            <div className="drawer-social">
              <a href={`tel:${SOCIAL.phone.tel}`} aria-label={`Llamar al ${SOCIAL.phone.label}`}>
                <Icon name="phone" size={20} />
              </a>
              <a href={SOCIAL.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                <Icon name="facebook" size={20} />
              </a>
              <a href={SOCIAL.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <Icon name="instagram" size={20} />
              </a>
            </div>
          </div>
        </nav>
      </div>
    </>
  );
}
