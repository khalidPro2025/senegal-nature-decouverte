import { useParams, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Check, X } from 'lucide-react';
import SEO from '../components/SEO';
import SmartImage from '../components/SmartImage';
import InquiryForm from '../components/InquiryForm';
import { circuits, destinations } from '../data/content';
import NotFound from './NotFound';

import { lazy, Suspense } from 'react';
const DestinationMap = lazy(() => import('../components/DestinationMap'));

export default function CircuitDetail() {
  const { slug } = useParams();
  const { t } = useTranslation();
  const c = circuits.find((x) => x.slug === slug);
  if (!c) return <NotFound />;

  const mapItems = destinations.filter((d) => c.destinations.includes(d.slug));
  const mapCenter = mapItems.length ? [mapItems.reduce((s, d) => s + d.coords[0], 0) / mapItems.length, mapItems.reduce((s, d) => s + d.coords[1], 0) / mapItems.length] : [14.2, -15.5];
  return (
    <>
      <SEO title={c.title} description={c.summary} />
      <section className="relative flex h-[55vh] items-end text-white">
        <SmartImage src={c.image} alt={c.title} className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-night/90 to-night/10" />
        <div className="container-x relative pb-10">
          <p className="text-sm uppercase tracking-widest text-sun">{c.days} {t('common.days')} · {c.level}</p>
          <h1 className="text-4xl font-extrabold sm:text-5xl">{c.title}</h1>
          <p className="mt-2 text-white/90">{c.summary}</p>
        </div>
      </section>

      <div className="container-x grid gap-12 py-14 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <h2 className="mb-6 text-2xl font-bold">{t('common.itinerary')}</h2>
          <ol className="relative space-y-6 border-l-2 border-brand/30 pl-8">
            {c.itinerary.map((s) => (
              <li key={s.day} className="relative">
                <span className="absolute -left-[46px] grid h-9 w-9 place-items-center rounded-full bg-brand text-sm font-bold text-white">{s.day}</span>
                <h3 className="text-lg font-bold">{s.title}</h3>
                <p className="text-night/70">{s.text}</p>
              </li>
            ))}
          </ol>

          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            <div className="rounded-3xl bg-white p-6 shadow-sm">
              <h3 className="mb-3 font-bold">{t('common.included')}</h3>
              <ul className="space-y-2 text-sm">{c.includes.map((i) => <li key={i} className="flex gap-2"><Check size={18} className="shrink-0 text-brand" />{i}</li>)}</ul>
            </div>
            <div className="rounded-3xl bg-white p-6 shadow-sm">
              <h3 className="mb-3 font-bold">{t('common.notIncluded')}</h3>
              <ul className="space-y-2 text-sm">{c.notIncluded.map((i) => <li key={i} className="flex gap-2"><X size={18} className="shrink-0 text-earth" />{i}</li>)}</ul>
            </div>
          </div>

        {mapItems.length > 0 && (
          <section className="mt-12">
            <h2 className="mb-6 text-2xl font-bold">Carte de la région</h2>
            <Suspense fallback={<div className="h-[360px] animate-pulse rounded-3xl bg-night/10" />}>
              <DestinationMap items={mapItems} center={mapCenter} zoom={7} height="h-[360px]" />
            </Suspense>
          </section>
        )}
          <div className="mt-10 flex flex-wrap gap-2">
            {c.destinations.map((s) => {
              const d = destinations.find((x) => x.slug === s);
              return d && <Link key={s} to={`/destinations/${s}`} className="rounded-full bg-brand-light px-4 py-2 text-sm font-medium text-brand-dark">{d.name}</Link>;
            })}
          </div>
        </div>

        <aside className="h-fit rounded-3xl bg-white p-6 shadow-lg lg:sticky lg:top-24">
 {c.price && (<><p className="text-sm text-night/60">{t('common.from')}</p>
          <p className="mb-4 text-4xl font-extrabold text-earth">{c.price} € <span className="text-sm font-normal text-night/60">/ pers.</span></p></>)}
          <InquiryForm type="devis" circuit={c.title} />
        </aside>
      </div>
    </>
  );
}
