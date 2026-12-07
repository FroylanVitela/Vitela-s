import { useState } from 'react';
import Icon from './Icon';
import Lightbox from './Lightbox';
import { workImages } from '../utils/workImages';

// Rejilla de fotos de trabajos con visor a pantalla completa.
// La usan la portada (una selección) y la galería (todas, con filtros).
//
// Props:
//   works   → entradas de src/data/works.js
//   eager   → cuántas fotos cargar de inmediato (el resto con loading="lazy")
export default function WorkGrid({ works, eager = 0 }) {
  const [open, setOpen] = useState(null);

  const items = works.map((w) => ({ ...workImages(w.name), alt: w.alt }));

  return (
    <>
      <ul className="work-grid">
        {works.map((work, i) => (
          <li key={work.name} className="work">
            <button
              type="button"
              className="work-open"
              onClick={() => setOpen(i)}
              aria-label={`Ampliar: ${work.alt}`}
            >
              <img
                src={items[i].thumb}
                alt={work.alt}
                width="520"
                height="520"
                loading={i < eager ? 'eager' : 'lazy'}
                decoding="async"
              />
              <span className="work-zoom" aria-hidden="true">
                <Icon name="zoom" size={18} />
              </span>
              <span className="work-caption" aria-hidden="true">{work.alt}</span>
            </button>
          </li>
        ))}
      </ul>

      {open !== null && (
        <Lightbox
          items={items}
          index={open}
          onClose={() => setOpen(null)}
          onMove={setOpen}
        />
      )}
    </>
  );
}
