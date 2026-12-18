import { lazy, Suspense, useState } from 'react';
import SEO from '../components/SEO';
import DestinationCard from '../components/DestinationCard';
import { destinations, THEMES } from '../data/content';

const DestinationMap = lazy(() => import('../components/DestinationMap'));

export default function Destinations() {
  const [theme, setTheme] = useState('all');
  const list = theme === 'all' ? destinations : destinations.filter((d) => d.themes.includes(theme));

  return (
    <div className="container-x pb-10 pt-28">
      <SEO title="Destinations" description="Explorez les plus belles destinations du Sénégal : Dakar, Saint-Louis, Saloum, Casamance…" />
      <div className="mx-auto mb-10 max-w-2xl text-center"><p className="section-kicker-dark">Explorer le Sénégal</p><h1 className="page-title">Destinations</h1><p className="mt-3 text-night/65">Dakar, Saint-Louis, Saloum, Casamance : choisissez une région ou un thème.</p></div>
      <div className="mt-6 flex flex-wrap gap-2">
        {[{ id: 'all', label: 'Toutes' }, ...THEMES].map((t) => (
          <button key={t.id} onClick={() => setTheme(t.id)}
            className={`rounded-full px-4 py-2 text-sm font-semibold transition ${theme === t.id ? 'bg-brand text-white' : 'bg-white hover:bg-brand-light'}`}>
            {t.label}
          </button>
        ))}
      </div>
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {list.map((d) => <DestinationCard key={d.slug} d={d} />)}
      </div>
      <div className="mt-14">
        <Suspense fallback={<div className="h-[480px] animate-pulse rounded-3xl bg-night/10" />}>
          <DestinationMap key={theme} items={list} />
        </Suspense>
      </div>
    </div>
  );
}
