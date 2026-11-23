import Icon from './Icon';
import { waLink } from '../config/socials';

// Botón flotante de WhatsApp, visible en todas las páginas.
export default function WhatsAppButton() {
  return (
    <a
      className="wa-fab"
      href={waLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escríbenos por WhatsApp"
      title="Escríbenos por WhatsApp"
    >
      <Icon name="whatsapp" size={28} />
    </a>
  );
}
