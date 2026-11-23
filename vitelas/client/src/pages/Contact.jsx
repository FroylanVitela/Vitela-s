import Icon from '../components/Icon';
import usePageTitle from '../hooks/usePageTitle';
import { SOCIAL, waLink } from '../config/socials';
import ilustracion from '../assets/ilustraciones/contacto.svg';

const CHANNELS = [
  {
    key: 'whatsapp',
    icon: 'whatsapp',
    title: 'WhatsApp',
    text: 'Pedidos y cotizaciones. Es la forma más rápida de atenderte.',
    cta: 'Abrir chat',
    href: waLink(),
    external: true,
  },
  {
    key: 'phone',
    icon: 'phone',
    title: 'Teléfono',
    text: `Llámanos al ${SOCIAL.phone.label}.`,
    cta: 'Llamar',
    href: `tel:${SOCIAL.phone.tel}`,
  },
  {
    key: 'facebook',
    icon: 'facebook',
    title: 'Facebook',
    text: 'Novedades y ejemplos de nuestros trabajos.',
    cta: 'Ver página',
    href: SOCIAL.facebook,
    external: true,
  },
  {
    key: 'instagram',
    icon: 'instagram',
    title: 'Instagram',
    text: 'Galería de proyectos, ideas y tendencias.',
    cta: 'Ver perfil',
    href: SOCIAL.instagram,
    external: true,
  },
];

export default function Contact() {
  usePageTitle('Contacto');

  return (
    <main>
      <section className="page-hero is-compact">
        <div className="container split">
          <div>
            <p className="eyebrow">Contacto</p>
            <h1>
              Personaliza lo que <span className="text-brand">imaginas</span>
            </h1>
            <p className="lead">
              Escríbenos por WhatsApp para cotizar y coordinar tu pedido, o síguenos en redes
              para ver nuestros trabajos.
            </p>
          </div>
          <img
            className="hero-illustration is-desktop-only"
            src={ilustracion}
            alt=""
            width="1024"
            height="768"
          />
        </div>
      </section>

      <section className="section is-tight">
        <div className="container">
          <div className="grid grid-2">
            {CHANNELS.map((c) => (
              <a
                key={c.key}
                className={`card card-link channel is-${c.key}`}
                href={c.href}
                {...(c.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              >
                <span className="channel-icon"><Icon name={c.icon} size={28} /></span>
                <Icon name={c.icon} size={150} className="channel-watermark" />
                <span className="channel-body">
                  <h2>{c.title}</h2>
                  <p>{c.text}</p>
                  <span className="link-arrow">
                    {c.cta} <Icon name="arrow" size={16} />
                  </span>
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
