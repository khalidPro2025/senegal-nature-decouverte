import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Clock, Gauge, ArrowUpRight } from 'lucide-react';
import SmartImage from './SmartImage';

export default function CircuitCard({ c }) {
  const { t } = useTranslation();

  return (
    <Link
      to={`/circuits/${c.slug}`}
      className="group flex flex-col overflow-hidden rounded-3xl bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <SmartImage
          src={c.image}
          alt={c.title}
          className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
        />
        <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-brand">
          {c.days} {t('common.days')}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-xl font-bold">{c.title}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-night/70">{c.summary}</p>
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-night/10 pt-4">
          <span className="flex flex-wrap items-center gap-3 text-xs text-night/60">
            <span className="flex items-center gap-1"><Clock size={14} /> {c.days} j</span>
            <span className="flex items-center gap-1"><Gauge size={14} /> {c.level}</span>
          </span>
          <span className="text-right text-xs text-night/60">
            Tarif indicatif
            <b className="block text-sm text-earth">{c.price} € / personne*</b>
          </span>
        </div>
        <span className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-brand">
          Demander des informations <ArrowUpRight size={16} />
        </span>
        <p className="mt-2 text-[11px] text-night/50">* Montant à confirmer selon les dates et prestations.</p>
      </div>
    </Link>
  );
}
