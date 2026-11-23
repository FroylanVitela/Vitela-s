import { useEffect, useState } from 'react';
import Icon from '../components/Icon';
import WhatsAppLink from '../components/WhatsAppLink';
import usePageTitle from '../hooks/usePageTitle';
import ilustracion from '../assets/ilustraciones/catalogo.svg';

// Catálogo provisional: muestra el PDF que está en public/catalog.pdf.
// Para actualizarlo, reemplaza ese archivo (mismo nombre).
const PDF_PATH = '/catalog.pdf';
const PDF_DOWNLOAD_NAME = 'Catalogo-Vitelas.pdf';

// Los celulares no muestran bien un PDF incrustado: ahí solo se ofrecen los botones
// para abrirlo o descargarlo; el visor incrustado aparece únicamente en escritorio.
const DESKTOP_QUERY = '(min-width: 900px) and (pointer: fine)';

function useIsDesktop() {
  const [isDesktop, setIsDesktop] = useState(() => window.matchMedia(DESKTOP_QUERY).matches);
  useEffect(() => {
    const mq = window.matchMedia(DESKTOP_QUERY);
    const onChange = (e) => setIsDesktop(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);
  return isDesktop;
}

export default function ProvisionalCatalog() {
  usePageTitle('Catálogo');
  const isDesktop = useIsDesktop();

  return (
    <main>
      <section className="page-hero is-compact">
        <div className="container split">
          <div>
            <p className="eyebrow">Productos y precios</p>
            <h1>Catálogo</h1>
            <p className="lead">
              Consulta todos nuestros productos y precios por mayoreo y menudeo. ¿Ya sabes qué
              quieres? Escríbenos y te cotizamos.
            </p>
            <div className="btn-row">
              <a className="btn btn-primary" href={PDF_PATH} target="_blank" rel="noopener noreferrer">
                <Icon name="external" size={18} /> Abrir catálogo
              </a>
              <a className="btn btn-outline" href={PDF_PATH} download={PDF_DOWNLOAD_NAME}>
                <Icon name="download" size={18} /> Descargar PDF
              </a>
              <WhatsAppLink
                className="btn btn-ghost"
                message="Hola Vitela’s 👋, vi su catálogo y me gustaría una cotización."
              >
                Cotizar
              </WhatsAppLink>
            </div>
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

      {isDesktop && (
        <section className="section is-tight">
          <div className="container">
            <iframe className="pdf-frame" src={PDF_PATH} title="Catálogo Vitela’s en PDF" />
          </div>
        </section>
      )}
    </main>
  );
}
