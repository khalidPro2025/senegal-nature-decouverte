import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Mail, Phone, MapPin, Leaf, ArrowUpRight } from 'lucide-react';
import { CONTACT } from '../config';

export default function Footer() {
  const { t } = useTranslation();

  const links = [
    ['/destinations', 'nav.destinations'],
    ['/circuits', 'nav.circuits'],
    ['/excursions', 'nav.excursions'],
    ['/hebergements', 'nav.accommodations'],
    ['/culture', 'nav.culture'],
    ['/guide', 'nav.guide'],
    ['/contact', 'nav.contact'],
  ];

  return (
    <footer className="mt-20 bg-night text-white/75">
      <div className="container-x grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div className="lg:col-span-2">
          <Link to="/" className="inline-flex items-center gap-2">
            <Leaf className="text-sun" size={27} />
            <span className="font-display text-xl font-bold text-white sm:text-2xl">
              Sénégal Nature & Découverte
            </span>
          </Link>

          <p className="mt-4 max-w-md text-sm leading-relaxed text-white/65">
            {t('footer.tagline')}
          </p>
        </div>

        <div>
          <h2 className="mb-5 font-bold text-white">
            {t('footer.explore')}
          </h2>

          <ul className="space-y-3 text-sm">
            {links.map(([to, key]) => (
              <li key={to}>
                <Link
                  className="group inline-flex items-center gap-1 transition hover:text-sun"
                  to={to}
                >
                  {t(key)}
                  <ArrowUpRight
                    size={13}
                    className="opacity-0 transition group-hover:opacity-100"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="mb-5 font-bold text-white">
            {t('footer.contact')}
          </h2>

          <ul className="space-y-4 text-sm">
            {CONTACT.emails.map((email) => (
              <li key={email} className="flex items-start gap-3">
                <Mail size={17} className="mt-0.5 shrink-0 text-sun" />
                <a href={`mailto:${email}`} className="transition hover:text-sun">
                  {email}
                </a>
              </li>
            ))}

            {CONTACT.phones.map((phone) => (
              <li key={phone} className="flex items-start gap-3">
                <Phone size={17} className="mt-0.5 shrink-0 text-sun" />
                <a
                  href={`tel:${phone.replace(/[^\d+]/g, '')}`}
                  className="transition hover:text-sun"
                >
                  {phone}
                </a>
              </li>
            ))}

            <li className="flex items-start gap-3">
              <MapPin size={17} className="mt-0.5 shrink-0 text-sun" />
              <span>{CONTACT.address}</span>
            </li>
          </ul>

          <p className="mt-5 text-xs leading-relaxed text-white/45">
            {t('footer.contactNotice')}
          </p>
        </div>
      </div>

      <div className="border-t border-white/10 px-4 py-5 text-center text-xs text-white/55">
        © {new Date().getFullYear()} Sénégal Nature & Découverte. {t('footer.rights')}
      </div>
    </footer>
  );
}
