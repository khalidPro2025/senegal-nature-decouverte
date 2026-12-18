import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Compass,
  Camera,
  Ship,
  Eye,
  Mountain,
  ArrowRight,
  MapPin,
} from 'lucide-react';

import SEO from '../components/SEO';
import SmartImage from '../components/SmartImage';
import { excursions } from '../data/content';

const icons = [Ship, Camera, Eye, Mountain, Compass];

export default function Excursions() {
  return (
    <>
      <SEO
        title="Excursions et expériences au Sénégal"
        description="Explorez le Sénégal autrement à travers des excursions, des paysages naturels, des découvertes culturelles et des expériences authentiques."
      />

      <main id="main-content">
        {/* =====================================================
            HERO — EXCURSIONS
        ====================================================== */}
        <section className="relative flex min-h-[600px] items-center overflow-hidden bg-night py-28 text-white sm:min-h-[660px]">
          <SmartImage
            src="/images/hero.jpg"
            alt="Paysage naturel du Sénégal"
            className="absolute inset-0 h-full w-full object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-r from-night/95 via-night/75 to-night/30" />

          <div className="container-x relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="max-w-3xl"
            >
              <div className="mb-6 flex items-center gap-3">
                <span className="h-px w-10 bg-sun" />
                <p className="text-xs font-bold uppercase tracking-[0.25em] text-sun">
                  Nature, découvertes & émotions
                </p>
              </div>

              <h1 className="font-display text-4xl font-extrabold leading-[1.02] tracking-[-0.015em] sm:text-6xl lg:text-7xl [text-shadow:0_2px_30px_rgba(0,0,0,.25)]">
                Explorez le Sénégal,
                <span className="mt-2 block text-sun">
                  une expérience à la fois
                </span>
              </h1>

              <p className="mt-7 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
                Des réserves naturelles aux paysages côtiers, des
                découvertes culturelles aux escapades en pleine nature,
                partez à la rencontre des multiples visages du Sénégal.
              </p>

              <div className="mt-9 flex flex-wrap gap-4">
                <Link
                  to="/contact"
                  className="btn-sun inline-flex items-center gap-2"
                >
                  Préparer une excursion
                  <ArrowRight size={17} />
                </Link>

                <Link
                  to="/destinations"
                  className="inline-flex items-center gap-2 rounded-full border border-white/60 px-6 py-3 font-semibold text-white transition hover:border-sun hover:bg-white/10"
                >
                  Explorer les destinations
                  <ArrowRight size={17} />
                </Link>
              </div>

              <div className="mt-12 flex flex-wrap gap-x-8 gap-y-3 border-t border-white/20 pt-6 text-sm text-white/75">
                <span>Nature & paysages</span>
                <span>Patrimoine & culture</span>
                <span>Rencontres & découvertes</span>
              </div>
            </motion.div>
          </div>
        </section>

        {/* =====================================================
            INTRODUCTION
        ====================================================== */}
        <section className="container-x py-20 sm:py-24">
          <div className="mx-auto max-w-3xl text-center">
            <p className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.28em] text-brand"><span className="h-px w-10 bg-sun" />
              À la découverte du Sénégal
            </p>

            <h2 className="mt-3 font-display text-4xl font-bold leading-[1.12] tracking-[-0.01em] text-night sm:text-5xl">
              Des expériences pour découvrir le pays autrement
            </h2>

            <p className="mt-5 text-base leading-relaxed text-night/70 sm:text-lg">
              Chaque région possède ses paysages, ses traditions et
              ses particularités. Découvrez différentes idées de sorties
              et d'activités pour enrichir votre séjour au Sénégal.
            </p>
          </div>
        </section>

        {/* =====================================================
            CARTES DES EXCURSIONS
        ====================================================== */}
        <section className="bg-sand py-20 sm:py-24">
          <div className="container-x">
            <div className="mb-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.28em] text-brand"><span className="h-px w-10 bg-sun" />
                  Nos idées de découverte
                </p>

                <h2 className="mt-3 font-display text-4xl font-bold leading-[1.12] tracking-[-0.01em] text-night sm:text-5xl">
                  Des escapades au cœur des territoires
                </h2>
              </div>

              <p className="max-w-md text-sm leading-relaxed text-night/60">
                Explorez les expériences présentées et identifiez
                celles qui correspondent à vos envies de voyage.
              </p>
            </div>

            <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {excursions.map((item, index) => {
                const Icon = icons[index % icons.length];

                return (
                  <motion.article
                    key={item.title}
                    initial={{ opacity: 0, y: 22 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.45,
                      delay: (index % 3) * 0.08,
                    }}
                    className="group flex h-full flex-col overflow-hidden rounded-3xl border border-night/5 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                  >
                    <div className="relative aspect-[16/10] overflow-hidden bg-brand-light">
                      <SmartImage
                        src={item.image}
                        alt={item.title}
                        className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                      />

                      <div className="absolute inset-0 bg-gradient-to-t from-night/55 via-transparent to-transparent" />

                      {item.category && (
                        <span className="absolute bottom-4 left-4 rounded-full bg-night/65 px-3 py-1.5 text-xs font-semibold tracking-wide text-white backdrop-blur-md">
                          {item.category}
                        </span>
                      )}
                    </div>

                    <div className="flex flex-1 flex-col p-6 sm:p-7">
                      <span className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-light text-brand transition group-hover:bg-brand group-hover:text-white">
                        <Icon size={24} />
                      </span>

                      <h3 className="text-xl font-bold text-night">
                        {item.title}
                      </h3>

                      <p className="mt-3 flex-1 text-sm leading-relaxed text-night/65">
                        {item.description}
                      </p>
                 {item.region && <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-brand">{item.region}</p>}
                 {item.highlights && <ul className="mt-4 flex flex-wrap gap-2">{item.highlights.map((h) => <li key={h} className="rounded-full bg-brand-light px-3 py-1 text-xs font-medium text-brand-dark">{h}</li>)}</ul>}

                      <Link
                        to="/contact"
                        className="mt-6 inline-flex items-center gap-2 border-t border-night/10 pt-5 text-sm font-bold text-brand transition hover:gap-3"
                      >
                        Demander des informations
                        <ArrowRight size={16} />
                      </Link>
                    </div>
                  </motion.article>
                );
              })}
            </div>

            <p className="mt-10 text-center text-xs leading-relaxed text-night/55">
              Les activités présentées sont des pistes de découverte.
              Leur disponibilité, leur durée, leurs tarifs et leurs
              conditions sont à confirmer lors de votre demande.
            </p>
          </div>
        </section>

        {/* =====================================================
            SECTION CONSEIL
        ====================================================== */}
        <section className="container-x py-20 sm:py-24">
          <div className="grid items-center gap-10 rounded-3xl bg-white lg:grid-cols-2 lg:gap-16">
            <div>
              <p className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.28em] text-brand"><span className="h-px w-10 bg-sun" />
                Préparer son expérience
              </p>

              <h2 className="mt-3 font-display text-4xl font-bold leading-[1.12] tracking-[-0.01em] text-night sm:text-5xl">
                Une découverte qui suit vos envies
              </h2>

              <p className="mt-5 leading-relaxed text-night/70">
                Observation de la nature, découverte du patrimoine,
                sorties en bateau ou exploration de nouveaux paysages :
                chaque excursion peut contribuer à rendre votre séjour
                plus riche et plus varié.
              </p>

              <p className="mt-4 leading-relaxed text-night/70">
                Le choix des activités dépend notamment de votre
                destination, de la période de voyage et des conditions
                locales.
              </p>

              <Link
                to="/destinations"
                className="btn-primary mt-8 inline-flex items-center gap-2"
              >
                Découvrir les destinations
                <ArrowRight size={17} />
              </Link>
            </div>

            <div className="relative overflow-hidden rounded-3xl">
              <SmartImage
                src="/images/saloum.jpg"
                alt="Paysage naturel du delta du Saloum"
                className="h-[320px] w-full object-cover sm:h-[400px]"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-night/65 via-transparent to-transparent" />

              <div className="absolute bottom-6 left-6 right-6 text-white">
                <p className="flex items-center gap-2 text-sm font-semibold">
                  <MapPin size={16} className="text-sun" />
                  Découverte des territoires
                </p>

                <p className="mt-2 font-display text-2xl font-bold">
                  Le Sénégal au fil de vos envies
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* =====================================================
            CTA FINAL
        ====================================================== */}
        <section className="container-x pb-20 sm:pb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="relative overflow-hidden rounded-3xl bg-brand-dark px-7 py-16 text-center text-white sm:px-12 sm:py-20"
          >
            <div className="absolute -right-20 -top-24 h-72 w-72 rounded-full bg-white/10 blur-3xl" />

            <div className="absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-sun/15 blur-3xl" />

            <div className="relative z-10 mx-auto max-w-3xl">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-sun">
                Votre prochaine aventure
              </p>

              <h2 className="mt-5 font-display text-3xl font-bold leading-tight sm:text-5xl">
                Le Sénégal vous réserve encore de belles découvertes
              </h2>

              <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
                Partagez vos envies, vos centres d'intérêt et votre
                destination. Préparons ensemble les prochaines étapes
                de votre découverte du Sénégal.
              </p>

              <div className="mt-9 flex flex-wrap justify-center gap-4">
                <Link
                  to="/contact"
                  className="btn-sun inline-flex items-center gap-2"
                >
                  Parler de mon projet
                  <ArrowRight size={17} />
                </Link>

                <Link
                  to="/destinations"
                  className="inline-flex items-center gap-2 rounded-full border border-white/60 px-6 py-3 font-semibold text-white transition hover:border-sun hover:bg-white/10"
                >
                  Explorer les destinations
                  <ArrowRight size={17} />
                </Link>
              </div>
            </div>
          </motion.div>
        </section>
      </main>
    </>
  );
}

