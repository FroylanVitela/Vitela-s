import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../components/Icon';
import WhatsAppLink from '../components/WhatsAppLink';
import usePageTitle from '../hooks/usePageTitle';

import heroSudadera from '../assets/hero-sudadera.webp';
import heroTazaBlanca from '../assets/hero-taza-blanca.webp';
import heroTazaCorazon from '../assets/hero-taza-corazon.webp';
import heroTazaColor from '../assets/hero-taza-color.webp';
import playeraCharro from '../assets/trabajo-playera-charro.webp';
import playeraAzteca from '../assets/trabajo-playera-azteca.webp';
import playeraCatrina from '../assets/trabajo-playera-catrina.webp';
import playeraGuerrero from '../assets/trabajo-playera-guerrero.webp';
import tazaMagica from '../assets/trabajo-taza-magica.webp';
import tazaConica from '../assets/trabajo-taza-conica.webp';
import logo from '../assets/logo.webp';
// Fotos de banco provisionales (CC0); ver media/originales/stock/CREDITOS.md
import catPlayeras from '../assets/categoria-playeras.webp';
import catSudaderas from '../assets/categoria-sudaderas.webp';
import catTazas from '../assets/categoria-tazas.webp';
import catAccesorios from '../assets/categoria-accesorios.webp';

const SLIDES = [
  { src: heroSudadera, alt: 'Sudadera blanca con capucha con estampado personalizado' },
  { src: heroTazaBlanca, alt: 'Taza blanca con el texto “Tu diseño aquí”' },
  { src: heroTazaCorazon, alt: 'Taza con asa de corazón y diseño sublimado' },
  { src: heroTazaColor, alt: 'Taza con interior de color y diseño sublimado' },
];
const SLIDE_MS = 5000;

const CATEGORIES = [
  { name: 'Playeras', icon: 'shirt', photo: catPlayeras, desc: 'Algodón, deportivas y sublimadas' },
  { name: 'Sudaderas', icon: 'hoodie', photo: catSudaderas, desc: 'Con capucha o lisas, unisex' },
  { name: 'Tazas', icon: 'mug', photo: catTazas, desc: 'Cerámica, mágicas y cónicas' },
  { name: 'Accesorios', icon: 'key', photo: catAccesorios, desc: 'Termos, llaveros y placas' },
];

// `photo: true` = fotografía con fondo propio (se recorta para llenar el cuadro);
// el resto son productos sin fondo y se muestran completos.
const WORKS = [
  { src: playeraCharro, alt: 'Playera negra con estampado de traje de charro', photo: true },
  { src: heroTazaCorazon, alt: 'Taza con asa de corazón personalizada' },
  { src: playeraAzteca, alt: 'Playera negra con estampado de calendario azteca', photo: true },
  { src: tazaMagica, alt: 'Taza mágica con el texto “Tu diseño aquí”' },
  { src: heroSudadera, alt: 'Sudadera blanca con estampado personalizado' },
  { src: playeraCatrina, alt: 'Playera negra con estampado de catrina', photo: true },
  { src: tazaConica, alt: 'Tazas cónicas con diseños personalizados' },
  { src: playeraGuerrero, alt: 'Playera negra con estampado de guerrero azteca', photo: true },
];

const SERVICES = [
  {
    icon: 'pencil',
    title: 'Diseño a tu medida',
    text: 'Envíanos tu diseño o lo creamos contigo. Lo apruebas antes de imprimir.',
  },
  {
    icon: 'gift',
    title: 'Listo para regalar',
    text: 'Todos los productos incluyen empaque para regalo sin costo extra.',
  },
  {
    icon: 'truck',
    title: 'Entrega de 1 a 5 días',
    text: 'Según la cantidad. A domicilio o recoge en nuestro taller.',
  },
];

function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (paused || reduceMotion) return undefined;
    const id = setInterval(() => setCurrent((i) => (i + 1) % SLIDES.length), SLIDE_MS);
    return () => clearInterval(id);
  }, [paused]);

  return (
    <div
      className="hero-slider"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {SLIDES.map((s, i) => (
        <img
          key={s.src}
          src={s.src}
          alt={s.alt}
          className={`hero-slide ${i === current ? 'is-active' : ''}`}
          aria-hidden={i !== current}
          loading={i === 0 ? 'eager' : 'lazy'}
          fetchPriority={i === 0 ? 'high' : 'auto'}
          decoding="async"
        />
      ))}
      <div className="hero-dots">
        {SLIDES.map((_, i) => (
          <button
            key={i}
            type="button"
            className={`hero-dot ${i === current ? 'is-active' : ''}`}
            onClick={() => setCurrent(i)}
            aria-label={`Ver imagen ${i + 1} de ${SLIDES.length}`}
            aria-current={i === current}
          />
        ))}
      </div>
    </div>
  );
}

export default function Home() {
  usePageTitle();

  return (
    <main>
      {/* HERO */}
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-content">
            <p className="eyebrow">Regalos y ropa personalizada · Aguascalientes</p>
            <h1>
              El regalo <span className="text-brand">perfecto</span> para toda ocasión
            </h1>
            <p className="lead">
              Tazas, playeras, sudaderas y accesorios con tu diseño, impresos con DTF y
              sublimación.
            </p>
            <div className="btn-row">
              <Link to="/catalog" className="btn btn-primary">Ver catálogo</Link>
              <WhatsAppLink className="btn btn-outline">Cotizar por WhatsApp</WhatsAppLink>
            </div>
            <ul className="check-list">
              <li><Icon name="check" size={16} /> Mayoreo y menudeo</li>
              <li><Icon name="check" size={16} /> Entrega en 1 a 5 días</li>
              <li><Icon name="check" size={16} /> Empaque para regalo incluido</li>
            </ul>
          </div>
          <HeroSlider />
        </div>
      </section>

      {/* CATEGORÍAS */}
      <section className="section">
        <div className="container">
          <header className="section-head">
            <h2>Lo que creamos</h2>
            <p>Elige el producto y nosotros le ponemos tu diseño.</p>
          </header>
          <div className="grid grid-4">
            {CATEGORIES.map((c) => (
              <Link to="/catalog" key={c.name} className="card card-link category-card">
                <div className="category-photo">
                  <img src={c.photo} alt="" loading="lazy" decoding="async" width="720" height="480" />
                </div>
                <div className="category-body">
                  <span className="category-icon"><Icon name={c.icon} size={18} /></span>
                  <h3>{c.name}</h3>
                  <p>{c.desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* TRABAJOS */}
      <section className="section section-alt">
        <div className="container">
          <header className="section-head">
            <h2>Trabajos realizados</h2>
            <p>Cada diseño es único, como cada cliente.</p>
          </header>
          <div className="works-grid">
            {WORKS.map((w) => (
              <figure key={w.alt} className={`work ${w.photo ? 'is-photo' : ''}`}>
                <img src={w.src} alt={w.alt} loading="lazy" decoding="async" />
              </figure>
            ))}
          </div>
          <p className="section-foot">
            <Link to="/catalog" className="link-arrow">
              Ver catálogo completo <Icon name="arrow" size={16} />
            </Link>
          </p>
        </div>
      </section>

      {/* SERVICIOS */}
      <section className="section">
        <div className="container">
          <header className="section-head">
            <h2>Así de fácil</h2>
            <p>Nos encargamos de todo, del diseño a la entrega.</p>
          </header>
          <div className="grid grid-3">
            {SERVICES.map((s) => (
              <div key={s.title} className="card card-center">
                <span className="icon-badge"><Icon name={s.icon} size={24} /></span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NOSOTROS */}
      <section className="section section-alt">
        <div className="container split">
          <div>
            <p className="eyebrow">Nuestra historia</p>
            <h2>Más que un negocio, una familia</h2>
            <p className="lead">
              Vitela’s nació en Aguascalientes como un sueño familiar. Cada producto lleva
              nuestra dedicación por crear algo especial.
            </p>
            <Link to="/about" className="link-arrow">
              Conócenos <Icon name="arrow" size={16} />
            </Link>
          </div>
          <img
            className="split-logo"
            src={logo}
            alt=""
            width="640"
            height="346"
            loading="lazy"
          />
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="cta-band">
        <div className="container">
          <h2>¿Tienes una idea en mente?</h2>
          <p>Cuéntanos qué necesitas y te cotizamos sin compromiso.</p>
          <WhatsAppLink className="btn btn-primary">Hablar por WhatsApp</WhatsAppLink>
        </div>
      </section>
    </main>
  );
}
