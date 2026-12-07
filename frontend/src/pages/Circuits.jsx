import SEO from '../components/SEO';
import CircuitCard from '../components/CircuitCard';
import { circuits } from '../data/content';

export default function Circuits() {
  return (
    <div className="container-x pt-28">
      <SEO title="Circuits" description="Circuits au Sénégal : essentiel, Saloum, Casamance, Pays Bassari. Itinéraires détaillés et devis gratuit." />
      <h1 className="text-4xl font-bold">Nos circuits</h1>
      <p className="mt-2 max-w-2xl text-night/70">Chaque circuit est modifiable : durée, hébergements, rythme. Demandez votre devis gratuit.</p>
      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {circuits.map((c) => <CircuitCard key={c.slug} c={c} />)}
      </div>
    </div>
  );
}
