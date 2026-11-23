import { Link } from 'react-router-dom';
import Icon from './Icon';
import { NAV_LINKS } from '../config/nav';
import { SOCIAL, waLink } from '../config/socials';
import logo from '../assets/logo.webp';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <img src={logo} alt="Vitela’s Gifts & Clothes" width="640" height="346" loading="lazy" />
          <p>Regalos y ropa personalizada en Aguascalientes, México.</p>
        </div>

        <nav aria-label="Enlaces del sitio">
          <h2 className="footer-title">Sitio</h2>
          <ul className="footer-list">
            {NAV_LINKS.map((l) => (
              <li key={l.to}>
                <Link to={l.to}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="footer-title">Contacto</h2>
          <ul className="footer-list">
            <li>
              <a href={waLink()} target="_blank" rel="noopener noreferrer">
                <Icon name="whatsapp" size={16} /> WhatsApp
              </a>
            </li>
            <li>
              <a href={`tel:${SOCIAL.phone.tel}`}>
                <Icon name="phone" size={16} /> {SOCIAL.phone.label}
              </a>
            </li>
            <li>
              <a href={SOCIAL.facebook} target="_blank" rel="noopener noreferrer">
                <Icon name="facebook" size={16} /> Facebook
              </a>
            </li>
            <li>
              <a href={SOCIAL.instagram} target="_blank" rel="noopener noreferrer">
                <Icon name="instagram" size={16} /> Instagram
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="container footer-bottom">
        © {new Date().getFullYear()} Vitela’s Gifts &amp; Clothes. Todos los derechos reservados.
      </div>
    </footer>
  );
}
