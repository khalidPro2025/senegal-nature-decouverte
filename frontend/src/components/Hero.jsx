import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { ChevronDown, Compass } from 'lucide-react';
import SmartImage from './SmartImage';
import SearchBar from './SearchBar';

export default function Hero() {
  const { t } = useTranslation();

  return (
    <section className="relative flex min-h-[88vh] items-center overflow-visible pb-20 text-white">
      <SmartImage
        src="/images/hero.jpg"
        alt="Paysage de baobabs au Sénégal"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-night/90 via-night/60 to-night/25" />
      <div className="container-x relative z-10 pt-28">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="max-w-3xl"
        >
          <p className="mb-5 inline-flex items-center gap-2 rounded-full bg-sun px-4 py-2 text-xs font-bold uppercase tracking-widest text-night">
            <Compass size={15} /> {t('hero.kicker')}
          </p>
          <h1 className="font-display text-4xl font-extrabold leading-[1.02] tracking-[-0.015em] sm:text-6xl lg:text-7xl">
            {t('hero.title')}
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/85 sm:text-xl">
            {t('hero.subtitle')}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/circuits" className="btn-sun">{t('hero.cta1')}</Link>
            <Link to="/destinations" className="btn-ghost">{t('hero.cta2')}</Link>
          </div>
        </motion.div>
        <div className="mt-12 max-w-4xl">
          <SearchBar />
        </div>
      </div>
      <ChevronDown className="absolute bottom-5 left-1/2 z-10 -translate-x-1/2 animate-bounce" />
    </section>
  );
}
