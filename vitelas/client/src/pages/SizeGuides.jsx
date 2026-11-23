import { useEffect, useState } from 'react';
import Icon from '../components/Icon';
import WhatsAppLink from '../components/WhatsAppLink';
import usePageTitle from '../hooks/usePageTitle';

import caballero from '../assets/guia-caballero.webp';
import dama from '../assets/guia-dama.webp';
import nino from '../assets/guia-nino.webp';
import sudaderaCapucha from '../assets/guia-sudadera-capucha.webp';
import sudaderaLisa from '../assets/guia-sudadera-lisa.webp';

const GUIDES = [
  { slug: 'playera-caballero', title: 'Playeras · Caballero', img: caballero },
  { slug: 'playera-dama', title: 'Playeras · Dama', img: dama },
  { slug: 'playera-nino', title: 'Playeras · Niño', img: nino },
  { slug: 'sudadera-capucha', title: 'Sudaderas con capucha (unisex)', img: sudaderaCapucha },
  { slug: 'sudadera-lisa', title: 'Sudaderas lisas (unisex)', img: sudaderaLisa },
];

export default function SizeGuides() {
  usePageTitle('Guías de tallas');
  const [zoomed, setZoomed] = useState(null); // guía ampliada

  // Con la imagen ampliada: cerrar con Escape y bloquear el scroll del fondo
  useEffect(() => {
    if (!zoomed) return undefined;
    const onKey = (e) => e.key === 'Escape' && setZoomed(null);
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [zoomed]);

  return (
    <main>
      <section className="page-hero is-compact">
        <div className="container">
          <p className="eyebrow">Encuentra tu talla</p>
          <h1>Guías de tallas</h1>
          <p className="lead">
            Consulta las medidas de cada prenda. Toca una guía para verla en grande.
          </p>
        </div>
      </section>

      <section className="section is-tight">
        <div className="container">
          <div className="grid grid-3">
            {GUIDES.map((g) => (
              <button
                key={g.slug}
                type="button"
                className="card card-link guide"
                onClick={() => setZoomed(g)}
                aria-label={`Ampliar guía: ${g.title}`}
              >
                <img src={g.img} alt="" loading="lazy" decoding="async" />
                <span className="guide-title">
                  {g.title} <Icon name="zoom" size={18} />
                </span>
              </button>
            ))}
          </div>
          <p className="section-foot">
            ¿Dudas con tu talla?{' '}
            <WhatsAppLink
              className="link-arrow"
              icon={false}
              message="Hola Vitela’s 👋, tengo una duda sobre las tallas."
            >
              Pregúntanos por WhatsApp <Icon name="arrow" size={16} />
            </WhatsAppLink>
          </p>
        </div>
      </section>

      {zoomed && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={zoomed.title}
          onClick={() => setZoomed(null)}
        >
          <button type="button" className="lightbox-close" aria-label="Cerrar" autoFocus>
            <Icon name="close" size={24} />
          </button>
          <img
            src={zoomed.img}
            alt={`Guía de tallas: ${zoomed.title}`}
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </main>
  );
}
