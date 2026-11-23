import { useEffect } from 'react';

const SITE = 'Vitela’s';

// Pone el título de la pestaña: "Catálogo · Vitela’s". Sin argumento usa el título general.
export default function usePageTitle(title) {
  useEffect(() => {
    document.title = title
      ? `${title} · ${SITE}`
      : `${SITE} · Regalos y ropa personalizada en Aguascalientes`;
  }, [title]);
}
