import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="container-x py-40 text-center">
      <p className="text-7xl font-extrabold text-brand">404</p>
      <p className="mt-4 text-lg">Cette page s’est perdue dans la savane…</p>
      <Link to="/" className="btn-primary mt-8">Retour à l’accueil</Link>
    </div>
  );
}
