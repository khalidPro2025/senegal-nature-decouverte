import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import SmartImage from './SmartImage';

export default function ExperienceCard({ item }) {
  return (
    <Link
      to={item.href || '/excursions'}
      className="group overflow-hidden rounded-3xl bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <SmartImage
          src={item.image}
          alt={item.title}
          className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
        />
        <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-brand">
          {item.category}
        </span>
      </div>
      <div className="flex items-center justify-between gap-3 p-5">
        <div>
          <h3 className="text-lg font-bold">{item.title}</h3>
          <p className="mt-1 text-sm text-night/65">{item.description}</p>
        </div>
        <ArrowUpRight className="shrink-0 text-brand transition group-hover:translate-x-1" />
      </div>
    </Link>
  );
}
