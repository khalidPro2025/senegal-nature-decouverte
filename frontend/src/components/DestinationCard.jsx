import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MapPin, ArrowUpRight } from 'lucide-react';
import SmartImage from './SmartImage';

export default function DestinationCard({ d }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.45 }}
    >
      <Link
        to={`/destinations/${d.slug}`}
        className="group relative block aspect-[4/5] overflow-hidden rounded-3xl bg-night shadow-md"
      >
        <SmartImage
          src={d.image}
          alt={d.name}
          className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-night/95 via-night/15 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-6 text-white">
          <p className="mb-2 flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-sun">
            <MapPin size={14} /> {d.region}
          </p>
          <h3 className="text-2xl font-bold">{d.name}</h3>
          <p className="mt-2 line-clamp-2 text-sm text-white/80">{d.tagline}</p>
          <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-sun">
            Découvrir <ArrowUpRight size={17} />
          </span>
        </div>
      </Link>
    </motion.article>
  );
}
