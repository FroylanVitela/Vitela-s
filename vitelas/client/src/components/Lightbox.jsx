import { useCallback, useEffect, useRef } from 'react';
import Icon from './Icon';

// Visor de fotos a pantalla completa.
// Se abre desde la galería y desde "Trabajos realizados" del inicio.
//
// Props:
//   items   → [{ full, alt }] en el orden en que se ven en la rejilla
//   index   → posición abierta
//   onClose → cerrar
//   onMove  → (nuevoIndice) para pasar a la anterior/siguiente
//
// Teclado: Esc cierra, ← → cambian de foto. El foco queda dentro del visor
// mientras está abierto y vuelve a la foto al cerrarlo.
export default function Lightbox({ items, index, onClose, onMove }) {
  const closeRef = useRef(null);
  const item = items[index];
  const hasMany = items.length > 1;

  const move = useCallback(
    (step) => onMove((index + step + items.length) % items.length),
    [index, items.length, onMove],
  );

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowRight' && hasMany) move(1);
      else if (e.key === 'ArrowLeft' && hasMany) move(-1);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose, move, hasMany]);

  // Mientras el visor está abierto, la página de atrás no se desplaza.
  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = previous;
    };
  }, []);

  if (!item) return null;

  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label="Foto del trabajo"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <button
        type="button"
        className="lightbox-close"
        onClick={onClose}
        aria-label="Cerrar"
        ref={closeRef}
      >
        <Icon name="close" size={22} />
      </button>

      {hasMany && (
        <button
          type="button"
          className="lightbox-nav is-prev"
          onClick={() => move(-1)}
          aria-label="Foto anterior"
        >
          <Icon name="arrow" size={22} />
        </button>
      )}

      <figure className="lightbox-figure">
        <img src={item.full} alt={item.alt} decoding="async" />
        <figcaption>
          {item.alt}
          {hasMany && (
            <span className="lightbox-count">
              {index + 1} / {items.length}
            </span>
          )}
        </figcaption>
      </figure>

      {hasMany && (
        <button
          type="button"
          className="lightbox-nav is-next"
          onClick={() => move(1)}
          aria-label="Foto siguiente"
        >
          <Icon name="arrow" size={22} />
        </button>
      )}
    </div>
  );
}
