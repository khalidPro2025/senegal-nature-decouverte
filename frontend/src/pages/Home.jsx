import { lazy, Suspense } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Leaf, Users, ShieldCheck, Compass, ArrowRight, Globe2, HeartHandshake, Route, Ship, BedDouble, Landmark, BookOpen } from 'lucide-react';
import Hero from '../components/Hero';
import SEO from '../components/SEO';
import DestinationCard from '../components/DestinationCard';
import CircuitCard from '../components/CircuitCard';
import ExperienceCard from '../components/ExperienceCard';
import { destinations, circuits, excursions, SEASON, MONTHS } from '../data/content';

const DestinationMap = lazy(() => import('../components/DestinationMap'));

const FORMULES = [
  { icon: Route, title: 'Circuits', text: 'Itinéraires de plusieurs jours, du delta du Saloum à la Casamance, modifiables à votre rythme.', to: '/circuits' },
  { icon: Ship, title: 'Excursions', text: 'Pirogue, safari, observation des oiseaux : des sorties à la journée.', to: '/excursions' },
  { icon: BedDouble, title: 'Hébergements', text: 'Écolodges, maisons d’hôtes et hôtels choisis selon votre budget.', to: '/hebergements' },
  { icon: Landmark, title: 'Culture', text: 'Patrimoine, artisanat, musique et rencontres avec les communautés locales.', to: '/culture' },
  { icon: BookOpen, title: 'Guide pratique', text: 'Visa, santé, meilleure période : les informations utiles avant de partir.', to: '/guide' },
];

const WHY = [
  { icon: Users, title: 'Découverte locale', text: 'Des expériences pensées autour des territoires, des habitants et des richesses du Sénégal.' },
  { icon: Leaf, title: 'Nature & responsabilité', text: 'Une attention portée aux milieux naturels et aux initiatives locales.' },
  { icon: Compass, title: 'Voyages adaptables', text: 'Des idées de circuits à ajuster selon vos envies, vos dates et votre budget.' },
  { icon: HeartHandshake, title: 'Échange & accompagnement', text: 'Une demande étudiée avec vous avant toute confirmation de prestation.' },
];

const COLORS = ['bg-night/10', 'bg-sun/40', 'bg-brand/50', 'bg-brand'];

export default function Home() {
  const { t } = useTranslation();

  return (
    <>
      <SEO description="Explorez le Sénégal avec Sénégal Nature & Découverte : destinations, circuits, excursions, nature, culture et découvertes authentiques." />
      <Hero />
      <section className="bg-sand py-20 sm:py-24">
        <div className="container-x">
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <p className="section-kicker-dark"><span className="mr-3 inline-block h-px w-10 bg-sun align-middle" />Nos formules</p>
            <h2 className="font-display text-4xl font-bold leading-[1.12] tracking-[-0.01em] text-night sm:text-5xl">Cinq façons de découvrir le Sénégal</h2>
            <p className="mt-4 text-night/65">Choisissez un format de voyage, puis adaptez-le à vos dates et à vos envies.</p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {FORMULES.map(({ icon: Icon, title, text, to }) => (
              <Link key={title} to={to} className="group flex flex-col rounded-3xl border border-night/5 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl">
                <span className="mb-5 grid h-14 w-14 place-items-center rounded-2xl bg-brand-light text-brand transition group-hover:bg-brand group-hover:text-white"><Icon size={26} /></span>
                <h3 className="text-lg font-bold">{title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-night/65">{text}</p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-brand">Découvrir <ArrowRight size={16} /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="container-x section-space">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <p className="section-kicker-dark">L'essentiel du Sénégal</p>
          <h2 className="section-title">{t('home.destinations')}</h2>
          <p className="mt-3 text-night/65">{t('home.destinationsSub')}</p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {destinations.slice(0, 4).map(d => <DestinationCard key={d.slug} d={d} />)}
        </div>
        <div className="mt-8 text-center">
          <Link to="/destinations" className="btn-outline">{t('home.all')} <ArrowRight size={17} /></Link>
        </div>
      </section>

      <section className="bg-brand-light py-20">
        <div className="container-x">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="section-kicker-dark">Des itinéraires à explorer</p>
              <h2 className="section-title">{t('home.circuits')}</h2>
            </div>
            <Link to="/circuits" className="btn-outline">{t('home.all')} <ArrowRight size={17} /></Link>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {circuits.slice(0, 3).map(c => <CircuitCard key={c.slug} c={c} hideDays />)}
          </div>
        </div>
      </section>

      <section className="container-x section-space">
        <div className="mb-10 max-w-2xl">
          <p className="section-kicker-dark">Petites et grandes découvertes</p>
          <h2 className="section-title">Expériences & excursions</h2>
          <p className="mt-3 text-night/65">Des idées de sorties pour découvrir les paysages, les sites et les cultures du Sénégal.</p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {excursions.slice(0, 3).map(item => <ExperienceCard key={item.title} item={item} />)}
        </div>
        <Link to="/excursions" className="btn-outline mt-8">Toutes les excursions <ArrowRight size={17} /></Link>
      </section>

      <section className="bg-white py-20">
        <div className="container-x">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div>
              <p className="section-kicker-dark">Au-delà des paysages</p>
              <h2 className="section-title">Une destination, mille histoires</h2>
              <p className="mt-4 leading-relaxed text-night/65">
                Patrimoine, musique, gastronomie, artisanat et traditions : la découverte du Sénégal passe aussi par les rencontres et la culture.
              </p>
              <Link to="/culture" className="btn-primary mt-7">Explorer la culture <ArrowRight size={17} /></Link>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <img src="/images/saint-louis.jpg" alt="Architecture de Saint-Louis" loading="lazy" className="h-52 w-full rounded-3xl object-cover" />
              <img src="/images/casamance.jpg" alt="Paysage de Casamance" loading="lazy" className="mt-8 h-52 w-full rounded-3xl object-cover" />
            </div>
          </div>
        </div>
      </section>

      <section className="container-x section-space">
        <div className="mb-10 text-center">
          <p className="section-kicker-dark">Notre approche</p>
          <h2 className="section-title">{t('home.why')}</h2>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {WHY.map(({ icon: Icon, title, text }) => (
            <article key={title} className="rounded-3xl border border-night/5 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl">
              <span className="mb-5 grid h-14 w-14 place-items-center rounded-2xl bg-brand-light text-brand"><Icon size={27} /></span>
              <h3 className="text-lg font-bold">{title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-night/65">{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-sand py-16">
        <div className="container-x">
          <div className="mb-7">
            <p className="section-kicker-dark">Organiser son séjour</p>
            <h2 className="section-title">{t('home.when')}</h2>
            <p className="mt-2 text-sm text-night/65">Repères saisonniers généraux, à adapter selon les régions et les activités.</p>
          </div>
          <div className="grid grid-cols-4 gap-2 sm:grid-cols-6 lg:grid-cols-12">
            {MONTHS.map((m, i) => (
              <div key={m} className={`rounded-2xl p-3 text-center text-sm font-semibold shadow-sm ${COLORS[SEASON[i]]} ${SEASON[i] === 3 ? 'text-white' : 'text-night'}`}>{m}</div>
            ))}
          </div>
          <p className="mt-3 text-xs text-night/55">Vert foncé : période généralement favorable · gris : saison des pluies. Les conditions varient selon les régions.</p>
        </div>
      </section>

      <section className="container-x py-16">
        <div className="mb-8 flex items-center gap-3">
          <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-light text-brand"><Globe2 size={24} /></span>
          <div>
            <h2 className="font-display text-3xl font-extrabold tracking-[-0.01em] text-night sm:text-4xl">Explorer la carte du Sénégal</h2>
            <p className="text-sm text-night/60">Repérez les destinations présentées sur le site.</p>
          </div>
        </div>
        <Suspense fallback={<div className="h-[420px] animate-pulse rounded-3xl bg-night/10" />}>
          <DestinationMap items={destinations} />
        </Suspense>
      </section>

      <section className="container-x pb-20">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-dark via-brand to-brand px-7 py-14 text-center text-white sm:px-12"><span aria-hidden="true" className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-sun/30 blur-2xl" /><span aria-hidden="true" className="pointer-events-none absolute -bottom-20 -left-10 h-48 w-48 rounded-full bg-white/10 blur-2xl" /><div className="relative">
          <p className="text-sm font-bold uppercase tracking-widest text-sun">Votre projet commence ici</p>
          <h2 className="mt-3 font-display text-4xl font-bold leading-[1.12] tracking-[-0.01em] sm:text-5xl">Imaginons votre découverte du Sénégal</h2>
          <p className="mx-auto mt-4 max-w-2xl text-white/85">Partagez vos dates, vos envies et le nombre de voyageurs pour préparer une demande adaptée.</p>
          <Link to="/contact" className="btn-sun mt-7">Demander un devis <ArrowRight size={17} /></Link></div>
        </div>
      </section>
    </>
  );
}
