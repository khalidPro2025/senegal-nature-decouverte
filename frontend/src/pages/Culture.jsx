import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Music,
  Utensils,
  Palette,
  Landmark,
  ArrowRight,
  BookOpen,
  Compass,
} from 'lucide-react';

import SEO from '../components/SEO';
import SmartImage from '../components/SmartImage';

const culturalThemes = [
  {
    icon: Landmark,
    number: '01',
    title: 'Histoire & patrimoine',
    description:
      'Découvrez les lieux de mémoire, les architectures historiques et les sites qui témoignent de l’histoire du Sénégal.',
    examples:
      'Saint-Louis, l’île de Gorée et les sites historiques du pays.',
  },
  {
    icon: Music,
    number: '02',
    title: 'Musique & traditions',
    description:
      'Explorez les expressions musicales, les danses, les fêtes et les traditions qui rythment la vie des différentes communautés.',
    examples:
      'Sabar, kora, percussions et expressions musicales contemporaines.',
  },
  {
    icon: Utensils,
    number: '03',
    title: 'Gastronomie sénégalaise',
    description:
      'Découvrez une cuisine généreuse, marquée par les produits locaux, les recettes familiales et les influences régionales.',
    examples:
      'Thiéboudienne, yassa, mafé et autres spécialités locales.',
  },
  {
    icon: Palette,
    number: '04',
    title: 'Artisanat & savoir-faire',
    description:
      'Partez à la découverte des métiers artisanaux, des créations textiles, de la sculpture et des savoir-faire transmis entre générations.',
    examples:
      'Tissage, travail du bois, poterie, cuir et création artisanale.',
  },
];

export default function Culture() {
  return (
    <>
      <SEO
        title="Culture et patrimoine du Sénégal"
        description="Découvrez la culture sénégalaise à travers son histoire, son patrimoine, sa musique, sa gastronomie et ses savoir-faire artisanaux."
      />

      <main id="main-content">
        {/* =====================================================
            HERO — CULTURE & PATRIMOINE
        ====================================================== */}
        <section className="relative flex min-h-[620px] items-center overflow-hidden bg-night py-28 text-white sm:min-h-[680px]">
          <SmartImage
            src="/images/saint-louis.jpg"
            alt="Architecture historique de Saint-Louis du Sénégal"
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
                  L'âme et les traditions du Sénégal
                </p>
              </div>

              <h1 className="font-display text-4xl font-extrabold leading-[1.02] tracking-[-0.015em] sm:text-6xl lg:text-7xl">
                Une terre de cultures,
                <span className="mt-2 block text-sun">
                  d'histoire et de rencontres
                </span>
              </h1>

              <p className="mt-7 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
                Du patrimoine historique aux traditions vivantes,
                découvrez les histoires, les expressions artistiques,
                les saveurs et les savoir-faire qui façonnent
                l'identité du Sénégal.
              </p>

              <div className="mt-9 flex flex-wrap gap-4">
                <Link
                  to="/destinations"
                  className="btn-sun inline-flex items-center gap-2"
                >
                  Explorer le Sénégal
                  <ArrowRight size={17} />
                </Link>

                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-full border border-white/60 px-6 py-3 font-semibold text-white transition hover:border-sun hover:bg-white/10"
                >
                  Préparer ma découverte
                  <ArrowRight size={17} />
                </Link>
              </div>

              <div className="mt-12 flex flex-wrap gap-x-8 gap-y-3 border-t border-white/20 pt-6 text-sm text-white/75">
                <span>Patrimoine historique</span>
                <span>Arts & traditions</span>
                <span>Gastronomie & savoir-faire</span>
              </div>
            </motion.div>
          </div>
        </section>

        {/* =====================================================
            INTRODUCTION
        ====================================================== */}
        <section className="container-x py-20 sm:py-24">
          <div className="mx-auto max-w-3xl text-center">
            <p className="section-kicker-dark">
              Identité & diversité
            </p>

            <h2 className="mt-3 font-display text-4xl font-bold leading-[1.12] tracking-[-0.01em] text-night sm:text-5xl">
              Les richesses culturelles du Sénégal
            </h2>

            <p className="mt-5 text-base leading-relaxed text-night/70 sm:text-lg">
              Le patrimoine, les expressions artistiques, la gastronomie
              et les savoir-faire constituent autant de portes d’entrée
              pour découvrir les différentes facettes du pays.
            </p>
          </div>
        </section>

        {/* =====================================================
            LES QUATRE THÉMATIQUES CULTURELLES
        ====================================================== */}
        <section className="bg-sand py-20 sm:py-24">
          <div className="container-x">
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {culturalThemes.map((theme, index) => {
                const Icon = theme.icon;

                return (
                  <motion.article
                    key={theme.number}
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.45,
                      delay: index * 0.08,
                    }}
                    className="group flex h-full flex-col rounded-3xl border border-black/5 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                  >
                    <div className="flex items-center justify-between">
                      <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-light text-brand-dark transition group-hover:bg-brand group-hover:text-white">
                        <Icon size={27} />
                      </span>

                      <span className="font-display text-3xl font-bold text-brand/15">
                        {theme.number}
                      </span>
                    </div>

                    <h3 className="mt-7 text-xl font-bold text-night">
                      {theme.title}
                    </h3>

                    <p className="mt-4 flex-1 text-sm leading-relaxed text-night/70">
                      {theme.description}
                    </p>

                    <div className="mt-6 border-t border-night/10 pt-5">
                      <p className="text-xs font-bold uppercase tracking-wider text-brand">
                        À découvrir
                      </p>

                      <p className="mt-2 text-sm leading-relaxed text-night/65">
                        {theme.examples}
                      </p>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </section>

        {/* =====================================================
            PATRIMOINE ET TERRITOIRES
        ====================================================== */}
        <section className="container-x py-20 sm:py-24">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <motion.div
              initial={{ opacity: 0, x: -25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <p className="section-kicker-dark">
                Au-delà des paysages
              </p>

              <h2 className="mt-3 font-display text-4xl font-bold leading-[1.12] tracking-[-0.01em] text-night sm:text-5xl">
                Chaque territoire raconte une histoire
              </h2>

              <p className="mt-6 leading-relaxed text-night/70">
                Des villes historiques aux villages, des traditions
                culinaires aux expressions artistiques, la découverte
                culturelle permet de mieux comprendre les territoires
                et leur diversité.
              </p>

              <p className="mt-4 leading-relaxed text-night/70">
                À Saint-Louis, l’architecture et l’histoire façonnent
                l’identité de la ville. En Casamance, les paysages et
                les traditions locales invitent à découvrir d’autres
                facettes du Sénégal.
              </p>

              <Link
                to="/destinations"
                className="btn-primary mt-8 inline-flex items-center gap-2"
              >
                Découvrir les destinations
                <ArrowRight size={17} />
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="grid grid-cols-2 gap-4"
            >
              <figure className="overflow-hidden rounded-3xl">
                <SmartImage
                  src="/images/saint-louis.jpg"
                  alt="Patrimoine architectural de Saint-Louis"
                  className="h-64 w-full object-cover transition duration-700 hover:scale-105 sm:h-80"
                />

                <figcaption className="mt-3 text-sm font-semibold text-night">
                  Patrimoine architectural de Saint-Louis
                </figcaption>
              </figure>

              <figure className="mt-10 overflow-hidden rounded-3xl">
                <SmartImage
                  src="/images/casamance.jpg"
                  alt="Paysage de Casamance au Sénégal"
                  className="h-64 w-full object-cover transition duration-700 hover:scale-105 sm:h-80"
                />

                <figcaption className="mt-3 text-sm font-semibold text-night">
                  Paysages de Casamance
                </figcaption>
              </figure>
            </motion.div>
          </div>
        </section>

        {/* =====================================================
            CTA FINAL — DÉCOUVRIR LE SÉNÉGAL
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
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-sun">
                Votre voyage commence par une rencontre
              </p>

              <h2 className="mt-5 font-display text-4xl font-bold leading-[1.12] tracking-[-0.01em] sm:text-5xl">
                Découvrez le Sénégal dans toute sa richesse
              </h2>

              <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
                Patrimoine, traditions, gastronomie et paysages :
                composez une découverte qui vous ressemble et partez
                à la rencontre des territoires sénégalais.
              </p>

              <div className="mt-9 flex flex-wrap justify-center gap-4">
                <Link
                  to="/destinations"
                  className="btn-sun inline-flex items-center gap-2"
                >
                  Découvrir nos destinations
                  <ArrowRight size={17} />
                </Link>

                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-full border border-white/60 px-6 py-3 font-semibold text-white transition hover:border-sun hover:bg-white/10"
                >
                  Échanger avec notre équipe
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

