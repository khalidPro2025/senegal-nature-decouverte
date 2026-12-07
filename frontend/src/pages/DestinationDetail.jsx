import { lazy, Suspense } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { CalendarDays } from 'lucide-react';
import SEO from '../components/SEO';
import SmartImage from '../components/SmartImage';
import CircuitCard from '../components/CircuitCard';
import { destinations, circuits } from '../data/content';
import NotFound from './NotFound';

const DestinationMap = lazy(() => import('../components/DestinationMap'));

export default function DestinationDetail() {
  const { slug } = useParams();
  const { t } = useTranslation();
  const d = destinations.find((x) => x.slug === slug);
  if (!d) return <NotFound />;
  const related = circuits.filter((c) => c.destinations.includes(slug));

  return (
    <>
      <SEO title={d.name} description={d.tagline} />
      <section className="relative flex h-[60vh] items-end text-white">
        <SmartImage src={d.image} alt={d.name} className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-night/90 to-night/10" />
        <div className="container-x relative pb-10">
          <p className="text-sm uppercase tracking-widest text-sun">{d.region}</p>
          <h1 className="text-4xl font-extrabold sm:text-6xl">{d.name}</h1>
          <p className="mt-2 text-lg text-white/90">{d.tagline}</p>
        </div>
      </section>

      <div className="container-x grid gap-12 py-14 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <p className="text-lg leading-relaxed text-night/80">{d.description}</p>
          <h2 className="mb-3 mt-10 text-2xl font-bold">{t('common.highlights')}</h2>
          <ul className="grid gap-2 sm:grid-cols-2">
            {d.highlights.map((h) => <li key={h} className="rounded-xl bg-white p-3 shadow-sm">✦ {h}</li>)}
          </ul>
          <h2 className="mb-3 mt-10 text-2xl font-bold">{t('common.activities')}</h2>
          <div className="flex flex-wrap gap-2">
            {d.activities.map((a) => <span key={a} className="rounded-full bg-brand-light px-4 py-2 text-sm font-medium text-brand-dark">{a}</span>)}
          </div>
        </div>
        <aside className="space-y-6">
          <div className="rounded-3xl bg-white p-6 shadow-sm">
            <p className="flex items-center gap-2 font-bold"><CalendarDays className="text-brand" /> {t('common.bestTime')}</p>
            <p className="mt-2 text-night/70">{d.bestTime}</p>
            <Link to="/contact" className="btn-primary mt-5 w-full">{t('nav.quote')}</Link>
          </div>
          <Suspense fallback={null}>
            <DestinationMap key={d.slug} items={[d]} center={d.coords} zoom={9} height="h-64" link={false} />
          </Suspense>
        </aside>
      </div>

      {related.length > 0 && (
        <section className="container-x pb-10">
          <h2 className="mb-6 text-2xl font-bold">Circuits incluant {d.name}</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{related.map((c) => <CircuitCard key={c.slug} c={c} />)}</div>
        </section>
      )}
    </>
  );
}
