import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Hotel,
  TentTree,
  Waves,
  Home,
  ArrowRight,
  MapPin,
  Compass,
  BedDouble,
} from 'lucide-react';

import SEO from '../components/SEO';
import SmartImage from '../components/SmartImage';

const types = [
  {
    icon: Hotel,
    number: '01',
    title: 'Hôtels & maisons d’hôtes',
    text: 'Des établissements en ville ou dans les régions touristiques, pour un séjour confortable et pratique.',
    detail: 'Confort, accueil et proximité des services.',
  },
  {
    icon: TentTree,
    number: '02',
    title: 'Campements & écolodges',
    text: 'Des hébergements proches de la nature, notamment dans les espaces ruraux et les zones de découverte.',
    detail: 'Nature, tranquillité et environnement.',
  },
  {
    icon: Waves,
    number: '03',
    title: 'Séjours en bord de mer',
    text: 'Des possibilités de séjour sur la Petite Côte, à Saint-Louis ou en Casamance, selon vos préférences.',
    detail: 'Littoral, détente et paysages marins.',
  },
  {
    icon: Home,
    number: '04',
    title: 'Hébergements chez l’habitant',
    text: 'Une formule qui peut favoriser les échanges avec les communautés locales, lorsque les conditions sont adaptées.',
    detail: 'Échanges, proximité et découverte locale.',
  },
];

export default function Hebergements() {
  return (
    <>
      <SEO
        title="Hébergements au Sénégal"
        description="Découvrez les différentes catégories d'hébergement pour préparer votre séjour au Sénégal : hôtels, maisons d'hôtes, campements, écolodges et séjours en bord de mer."
      />

      <main id="main-content">
        {/* =====================================================
            HERO — HÉBERGEMENTS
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

                <p className="text-xs font-semibold uppercase tracking-[0.28em] text-sun">
                  Confort, accueil & art de vivre
                </p>
              </div>

              <h1 className="font-display text-4xl font-extrabold leading-[1.02] tracking-[-0.015em] sm:text-6xl lg:text-7xl">
                Trouvez votre
                <span className="mt-2 block text-sun">
                  façon de séjourner au Sénégal
                </span>
              </h1>

              <p className="mt-7 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
                Hôtel, maison d’hôtes, campement ou écolodge :
                découvrez les différentes possibilités d’hébergement
                pour choisir un séjour adapté à votre destination,
                à vos envies et à votre budget.
              </p>

              <div className="mt-9 flex flex-wrap gap-4">
                <Link
                  to="/contact"
                  className="btn-sun inline-flex items-center gap-2"
                >
                  Demander des informations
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
                <span>Hôtels & maisons d’hôtes</span>
                <span>Nature & écolodges</span>
                <span>Séjours au bord de mer</span>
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
              Organiser son séjour
            </p>

            <h2 className="mt-3 font-display text-4xl font-bold leading-[1.12] tracking-[-0.01em] text-night sm:text-5xl">
              Un hébergement adapté à chaque expérience
            </h2>

            <p className="mt-5 text-base leading-relaxed text-night/70 sm:text-lg">
              Le choix d’un hébergement dépend de votre destination,
              de votre budget, du niveau de confort souhaité et de
              la période de votre séjour. Le Sénégal propose plusieurs
              formes d’accueil, des centres urbains aux espaces naturels.
            </p>
          </div>
        </section>

        {/* =====================================================
            CATÉGORIES D'HÉBERGEMENT
        ====================================================== */}
        <section className="bg-sand py-20 sm:py-24">
          <div className="container-x">
            <div className="mb-12 text-center">
              <p className="section-kicker-dark">
                Les possibilités de séjour
              </p>

              <h2 className="mt-3 font-display text-4xl font-bold leading-[1.12] tracking-[-0.01em] text-night sm:text-5xl">
                Quatre façons de découvrir le Sénégal
              </h2>

              <p className="mx-auto mt-5 max-w-2xl leading-relaxed text-night/65">
                Découvrez les principales catégories d’hébergement
                pour identifier le type de séjour qui correspond
                le mieux à votre projet.
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              {types.map((type, index) => {
                const Icon = type.icon;

                return (
                  <motion.article
                    key={type.number}
                    initial={{ opacity: 0, y: 22 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.45,
                      delay: index * 0.08,
                    }}
                    className="group flex h-full flex-col rounded-3xl border border-black/5 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-9"
                  >
                    <div className="flex items-center justify-between">
                      <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-light text-brand-dark transition group-hover:bg-brand group-hover:text-white">
                        <Icon size={27} />
                      </span>

                      <span className="font-display text-3xl font-bold text-brand/15">
                        {type.number}
                      </span>
                    </div>

                    <h3 className="mt-7 text-xl font-bold text-night sm:text-2xl">
                      {type.title}
                    </h3>

                    <p className="mt-4 flex-1 leading-relaxed text-night/65">
                      {type.text}
                    </p>

                    <div className="mt-6 flex items-center gap-3 border-t border-night/10 pt-5">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sand text-brand">
                        <Compass size={18} />
                      </span>

                      <p className="text-sm font-semibold text-night/70">
                        {type.detail}
                      </p>
                    </div>
                  </motion.article>
                );
              })}
            </div>

            <div className="mt-10 rounded-2xl border border-brand/10 bg-white/70 px-6 py-5">
              <p className="text-center text-sm leading-relaxed text-night/60">
                Les catégories présentées sont indicatives. Les
                établissements, les disponibilités, les tarifs et les
                conditions de séjour doivent être vérifiés auprès
                des prestataires concernés.
              </p>
            </div>
          </div>
        </section>

        {/* =====================================================
            CONSEILS POUR CHOISIR SON HÉBERGEMENT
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
                Bien préparer son voyage
              </p>

              <h2 className="mt-3 font-display text-4xl font-bold leading-[1.12] tracking-[-0.01em] text-night sm:text-5xl">
                Le bon hébergement contribue à la réussite du séjour
              </h2>

              <p className="mt-6 leading-relaxed text-night/70">
                Avant de choisir votre hébergement, prenez en compte
                la localisation, l’accès aux transports, les services
                proposés, le confort et votre budget.
              </p>

              <p className="mt-4 leading-relaxed text-night/70">
                Pensez également à vérifier les conditions d’accueil,
                les modalités de réservation et les informations
                communiquées directement par l’établissement.
              </p>

              <Link
                to="/contact"
                className="btn-primary mt-8 inline-flex items-center gap-2"
              >
                Demander des informations
                <ArrowRight size={17} />
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative overflow-hidden rounded-3xl bg-brand-dark"
            >
              <SmartImage
                src="/images/saloum.jpg"
                alt="Paysage naturel du delta du Saloum"
                className="h-[320px] w-full object-cover sm:h-[420px]"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-night/80 via-night/10 to-transparent" />

              <div className="absolute bottom-7 left-7 right-7 text-white">
                <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-xs font-semibold backdrop-blur">
                  <MapPin size={14} className="text-sun" />
                  Sénégal
                </span>

                <h3 className="mt-4 font-display text-2xl font-bold sm:text-3xl">
                  Choisissez un séjour à votre image
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-white/80">
                  Ville, littoral ou nature : chaque destination
                  offre une autre manière de vivre le voyage.
                </p>
              </div>
            </motion.div>
          </div>
        </section>

        {/* =====================================================
            CTA FINAL — HÉBERGEMENTS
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
              <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-sun">
                <BedDouble size={27} />
              </span>

              <p className="mt-6 text-xs font-bold uppercase tracking-[0.22em] text-sun">
                Préparer votre séjour
              </p>

              <h2 className="mt-5 font-display text-4xl font-bold leading-[1.12] tracking-[-0.01em] sm:text-5xl">
                Trouvons le cadre idéal pour votre voyage
              </h2>

              <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
                Faites-nous part de votre destination, de vos dates
                et de vos préférences. Vous pourrez ainsi préciser
                vos besoins et demander des informations adaptées
                à votre projet de séjour.
              </p>

              <div className="mt-9 flex flex-wrap justify-center gap-4">
                <Link
                  to="/contact"
                  className="btn-sun inline-flex items-center gap-2"
                >
                  Présenter mon projet
                  <ArrowRight size={17} />
                </Link>

                <Link
                  to="/destinations"
                  className="inline-flex items-center gap-2 rounded-full border border-white/60 px-6 py-3 font-semibold text-white transition hover:border-sun hover:bg-white/10"
                >
                  Explorer le Sénégal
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

