import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../components/Icon';
import WorkGrid from '../components/WorkGrid';
import WhatsAppLink from '../components/WhatsAppLink';
import usePageTitle from '../hooks/usePageTitle';
import { WORKS, WORK_CATEGORIES } from '../data/works';

export default function Gallery() {
  usePageTitle('Galería de trabajos');
  const [filter, setFilter] = useState('todos');

  const counts = useMemo(() => {
    const byCat = { todos: WORKS.length };
    for (const w of WORKS) byCat[w.cat] = (byCat[w.cat] ?? 0) + 1;
    return byCat;
  }, []);

  const shown = useMemo(
    () => (filter === 'todos' ? WORKS : WORKS.filter((w) => w.cat === filter)),
    [filter],
  );

  return (
    <main>
      <section className="page-hero is-compact">
        <div className="container">
          <p className="eyebrow">Trabajos realizados</p>
          <h1>
            Lo que hemos <span className="text-brand">creado</span>
          </h1>
          <p className="lead">
            Fotos de pedidos reales que ya entregamos. Toca cualquiera para verla en
            grande. ¿Traes una idea parecida? Te la cotizamos por WhatsApp.
          </p>
        </div>
      </section>

      <section className="section is-tight">
        <div className="container">
          <div className="filter-row" role="group" aria-label="Filtrar por producto">
            {WORK_CATEGORIES.map((c) => (
              <button
                key={c.id}
                type="button"
                className={`chip ${filter === c.id ? 'is-active' : ''}`}
                onClick={() => setFilter(c.id)}
                aria-pressed={filter === c.id}
              >
                {c.label}
                <span className="chip-count">{counts[c.id] ?? 0}</span>
              </button>
            ))}
          </div>

          <p className="filter-status" role="status">
            {shown.length === 1 ? '1 trabajo' : `${shown.length} trabajos`}
          </p>

          {/* La clave remonta la rejilla al cambiar de filtro: así las fotos
              nuevas entran con su animación y no se reutilizan las anteriores. */}
          <WorkGrid key={filter} works={shown} eager={4} />

          <p className="section-foot">
            <Link to="/catalog" className="link-arrow">
              Ver catálogo y precios <Icon name="arrow" size={16} />
            </Link>
          </p>
        </div>
      </section>

      <section className="cta-band">
        <div className="container">
          <h2>¿Viste algo que te gustó?</h2>
          <p>Mándanos la foto por WhatsApp y lo hacemos con tu diseño.</p>
          <WhatsAppLink className="btn btn-primary">Cotizar por WhatsApp</WhatsAppLink>
        </div>
      </section>
    </main>
  );
}
