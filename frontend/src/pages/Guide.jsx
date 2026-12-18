import SEO from '../components/SEO';
import { guide } from '../data/content';

export default function Guide() {
  return (
    <div className="container-x max-w-3xl pt-28">
      <SEO title="Guide pratique" description="Visa, santé, monnaie, meilleure période : tout savoir avant de partir au Sénégal." />
      <p className="section-kicker-dark">Préparer votre voyage</p><h1 className="page-title">Guide pratique du Sénégal</h1>
      <p className="mt-2 text-night/70">Les infos essentielles pour préparer votre voyage.</p>
      <div className="mt-8 space-y-3">
        {guide.map((g) => (
          <details key={g.q} className="group rounded-2xl bg-white p-5 shadow-sm open:shadow-md">
            <summary className="flex cursor-pointer list-none items-center justify-between font-semibold">
              {g.q}<span className="text-brand transition group-open:rotate-45 text-2xl leading-none">+</span>
            </summary>
            <p className="mt-3 text-night/75">{g.a}</p>
          </details>
        ))}
      </div>
    </div>
  );
}
