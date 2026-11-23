import { Link } from 'react-router-dom';
import usePageTitle from '../hooks/usePageTitle';
import ilustracion from '../assets/ilustraciones/no-encontrado.svg';

export default function NotFound() {
  usePageTitle('Página no encontrada');

  return (
    <main>
      <section className="page-hero not-found">
        <div className="container">
          <img
            className="not-found-art"
            src={ilustracion}
            alt=""
            width="1024"
            height="768"
          />
          <p className="eyebrow">Error 404</p>
          <h1>No encontramos esta página</h1>
          <p className="lead">Puede que el enlace haya cambiado o ya no exista.</p>
          <div className="btn-row is-center">
            <Link to="/" className="btn btn-primary">Ir al inicio</Link>
            <Link to="/catalog" className="btn btn-outline">Ver catálogo</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
