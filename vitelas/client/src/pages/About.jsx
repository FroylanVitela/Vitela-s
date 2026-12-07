import { Link } from 'react-router-dom';
import Icon from '../components/Icon';
import WhatsAppLink from '../components/WhatsAppLink';
import usePageTitle from '../hooks/usePageTitle';
import ilustracion from '../assets/ilustraciones/nosotros.svg';
// Técnicas y productos: fotos propias de trabajos entregados
import fotoDtf from '../assets/tecnica-dtf.webp';
import fotoSublimacion from '../assets/tecnica-sublimacion.webp';
import fotoPlayeras from '../assets/categoria-playeras.webp';
import fotoSudaderas from '../assets/categoria-sudaderas.webp';
import fotoTazas from '../assets/categoria-tazas.webp';
import fotoLlaveros from '../assets/producto-llaveros.webp';
import fotoBebidas from '../assets/categoria-accesorios.webp';
// Lo que todavía es foto de banco (CC0, ver media/originales/stock/CREDITOS.md)
import fotoKits from '../assets/producto-kits.webp';
import fotoCalidad from '../assets/promesa-calidad.webp';
import fotoComunicacion from '../assets/promesa-comunicacion.webp';
import fotoConfianza from '../assets/promesa-confianza.webp';

const STATS = [
  { number: '5+', label: 'Años de experiencia' },
  { number: '1000+', label: 'Clientes satisfechos' },
  { number: '5000+', label: 'Productos entregados' },
];

const TECHNIQUES = [
  {
    icon: 'printer',
    photo: fotoDtf,
    title: 'Impresión DTF',
    text: 'Direct to Film: el diseño se transfiere directamente a la tela. Ideal para playeras y sudaderas.',
    points: [
      'Colores vibrantes y precisos',
      'Resiste múltiples lavadas',
      'Funciona en cualquier color de tela',
      'Suave al tacto',
    ],
  },
  {
    icon: 'droplet',
    photo: fotoSublimacion,
    title: 'Sublimación',
    text: 'La tinta se fusiona con el recubrimiento del producto. Ideal para tazas, termos y accesorios.',
    points: [
      'Diseños en toda la superficie',
      'Colores que no se desgastan',
      'Perfecta para fotografías',
      'Acabado de alta calidad',
    ],
  },
];

const PRODUCTS = [
  { icon: 'shirt', photo: fotoPlayeras, title: 'Playeras', text: 'Con técnica DTF o sublimadas, en varios colores y tallas.' },
  { icon: 'hoodie', photo: fotoSudaderas, title: 'Sudaderas', text: 'Con capucha o lisas. Ideales para eventos, familias y empresas.' },
  { icon: 'mug', photo: fotoTazas, title: 'Tazas', text: 'Sublimadas a todo color. El regalo que nunca falla.' },
  { icon: 'bottle', photo: fotoBebidas, title: 'Termos, vidrio y posavasos', text: 'Termos de acero, tarros, tequileros y posavasos con tu diseño.' },
  { icon: 'key', photo: fotoLlaveros, title: 'Llaveros y placas', text: 'Llaveros, placas para mascotas y destapadores en cualquier forma.' },
  { icon: 'gift', photo: fotoKits, title: 'Kits de regalo', text: 'Paquetes para bodas, XV años, eventos corporativos y más.' },
];

const STEPS = [
  { icon: 'whatsapp', title: 'Contáctanos', text: 'Escríbenos por WhatsApp con tu idea o diseño y te orientamos.' },
  { icon: 'palette', title: 'Revisa tu diseño', text: 'Te enviamos una muestra digital para que la apruebes.' },
  { icon: 'coins', title: 'Anticipo del 50%', text: 'Confirma tu pedido por transferencia o en efectivo.' },
  { icon: 'printer', title: 'Producción', text: 'Fabricamos tu pedido en 1 a 5 días, según la cantidad.' },
  { icon: 'delivered', title: 'Entrega', text: 'Recoge en taller sin costo o recibe a domicilio. Liquidas al recibir.' },
];

const VALUES = [
  { icon: 'shield', photo: fotoCalidad, title: 'Calidad', text: 'Revisamos cada producto antes de entregarlo.' },
  { icon: 'chat', photo: fotoComunicacion, title: 'Comunicación', text: 'Te mantenemos al tanto en cada etapa y respondemos rápido.' },
  { icon: 'heart', photo: fotoConfianza, title: 'Confianza', text: 'Solo pedimos el 50% de anticipo. El resto, al recibir tu pedido.' },
];

// Tarjeta con foto arriba e ícono "colgando" entre la foto y el texto
// (mismo diseño que las categorías del inicio).
function PhotoCard({ photo, product, icon, title, text, children }) {
  return (
    <div className="card category-card">
      <div className={`category-photo ${product ? 'is-product' : ''}`}>
        <img src={photo} alt="" loading="lazy" decoding="async" width="720" height="480" />
      </div>
      <div className="category-body">
        <span className="category-icon"><Icon name={icon} size={18} /></span>
        <h3>{title}</h3>
        <p>{text}</p>
        {children}
      </div>
    </div>
  );
}

export default function About() {
  usePageTitle('Nosotros');

  return (
    <main>
      <section className="page-hero">
        <div className="container split">
          <div>
            <p className="eyebrow">Nuestra historia</p>
            <h1>Regalos con alma</h1>
            <p className="lead">
              Somos un negocio familiar de Aguascalientes, México. Creamos regalos
              personalizados para los momentos que importan.
            </p>
          </div>
          <img
            className="hero-illustration"
            src={ilustracion}
            alt=""
            width="1024"
            height="768"
          />
        </div>
      </section>

      <section className="section">
        <div className="container narrow">
          <h2>Cómo empezó todo</h2>
          <p className="prose">
            <strong>Vitela’s</strong> nació de una idea simple: que cada regalo sea especial.
            Comenzamos en el corazón de Aguascalientes, convencidos de que los pequeños
            detalles hacen las grandes diferencias.
          </p>
          <p className="prose">
            Lo que empezó como un pequeño taller hoy es un espacio donde cada producto lleva
            dedicación, creatividad y gusto por el trabajo bien hecho.
          </p>
          <dl className="stats">
            {STATS.map((s) => (
              <div key={s.label} className="stat">
                <dt>{s.label}</dt>
                <dd>{s.number}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <header className="section-head">
            <h2>¿A qué nos dedicamos?</h2>
            <p>Nos especializamos en personalizar productos con dos técnicas.</p>
          </header>
          <div className="grid grid-2">
            {TECHNIQUES.map((t) => (
              <PhotoCard key={t.title} {...t}>
                <ul className="check-list is-stacked">
                  {t.points.map((p) => (
                    <li key={p}><Icon name="check" size={16} /> {p}</li>
                  ))}
                </ul>
              </PhotoCard>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <header className="section-head">
            <h2>Lo que creamos</h2>
          </header>
          <div className="grid grid-3 keep-2">
            {PRODUCTS.map((p) => (
              <PhotoCard key={p.title} {...p} />
            ))}
          </div>
          <p className="section-foot">
            <Link to="/gallery" className="link-arrow">
              Ver fotos de trabajos entregados <Icon name="arrow" size={16} />
            </Link>
          </p>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <header className="section-head">
            <h2>¿Cómo trabajamos?</h2>
          </header>
          <ol className="steps">
            {STEPS.map((s, i) => (
              <li key={s.title} className="step">
                <span className="step-icon">
                  <Icon name={s.icon} size={28} />
                  <span className="step-number" aria-label={`Paso ${i + 1}`}>{i + 1}</span>
                </span>
                <div className="step-body">
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <header className="section-head">
            <h2>Nuestra promesa</h2>
          </header>
          <div className="grid grid-3">
            {VALUES.map((v) => (
              <PhotoCard key={v.title} {...v} />
            ))}
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="container">
          <h2>¿Listo para crear algo especial?</h2>
          <p>Cuéntanos tu idea y la hacemos realidad.</p>
          <div className="btn-row is-center">
            <WhatsAppLink className="btn btn-primary">Cotizar por WhatsApp</WhatsAppLink>
            <Link to="/catalog" className="btn btn-outline-light">Ver catálogo</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
