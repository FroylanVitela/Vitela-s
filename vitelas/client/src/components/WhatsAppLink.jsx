import Icon from './Icon';
import { waLink } from '../config/socials';

// Enlace que abre el chat de WhatsApp del negocio en una pestaña nueva.
// `message` permite cambiar el texto con el que inicia la conversación.
export default function WhatsAppLink({ children, message, className = '', icon = true, ...rest }) {
  return (
    <a
      className={className}
      href={waLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      {...rest}
    >
      {icon && <Icon name="whatsapp" size={18} />}
      {children}
    </a>
  );
}
