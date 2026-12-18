import SEO from '../components/SEO';
import CircuitCard from '../components/CircuitCard';
import { circuits } from '../data/content';

export default function Circuits() {
  return (
    <div className="container-x pt-28">
      <SEO title="Circuits" description="Circuits au Sénégal : essentiel, Saloum, Casamance, Pays Bassari. Itinéraires détaillés et devis gratuit." />
      <div className="mx-auto max-w-2xl text-center"><p className="section-kicker-dark">Des itinéraires à explorer</p><h1 className="page-title">Nos circuits</h1>
      <p className="mt-3 text-night/65">Chaque circuit est modifiable : durée, hébergements, rythme. Demandez votre devis gratuit.</p></div>
      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {circuits.map((c) => <CircuitCard key={c.slug} c={c} hideDays />)}
      </div>
    </div>
  );
}
