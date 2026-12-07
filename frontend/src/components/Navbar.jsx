import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Menu, X, Leaf, Languages } from 'lucide-react';

const navigation = [
  { key: 'home', path: '/' },
  { key: 'destinations', path: '/destinations' },
  { key: 'circuits', path: '/circuits' },
  { key: 'excursions', path: '/excursions' },
  { key: 'accommodations', path: '/hebergements' },
  { key: 'culture', path: '/culture' },
  { key: 'guide', path: '/guide' },
  { key: 'contact', path: '/contact' },
];

export default function Navbar() {
  const { t, i18n } = useTranslation();
  const location = useLocation();

  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const changeLanguage = () => {
    const nextLanguage = i18n.language === 'fr' ? 'en' : 'fr';
    i18n.changeLanguage(nextLanguage);
  };

  const linkClass = ({ isActive }) =>
    `rounded-full px-3 py-2 text-sm font-semibold transition-colors ${
      isActive
        ? 'bg-brand-light text-brand-dark'
        : 'text-night hover:bg-brand-light hover:text-brand-dark'
    }`;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 shadow-md backdrop-blur'
          : 'bg-white/90 backdrop-blur'
      }`}
    >
      <a href="#main-content" className="skip-link">
        Aller au contenu
      </a>

      <div className="container-x flex min-h-[76px] items-center justify-between gap-4">
        <Link
          to="/"
          className="flex shrink-0 items-center gap-2"
          aria-label="Sénégal Nature & Découverte - Accueil"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand text-white">
            <Leaf size={22} aria-hidden="true" />
          </span>

          <span className="text-sm font-extrabold leading-tight text-brand-dark sm:text-base">
            Sénégal Nature & Découverte
          </span>
        </Link>

        <nav
          className="hidden items-center gap-1 xl:flex"
          aria-label="Navigation principale"
        >
          {navigation.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              className={linkClass}
            >
              {t(`nav.${item.key}`)}
            </NavLink>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={changeLanguage}
            className="inline-flex min-h-10 items-center gap-1 rounded-full border border-gray-200 px-3 text-sm font-semibold hover:bg-brand-light"
            aria-label={t('nav.language')}
            title={t('nav.language')}
          >
            <Languages size={17} aria-hidden="true" />
            {i18n.language === 'fr' ? 'EN' : 'FR'}
          </button>

          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 text-night hover:bg-brand-light xl:hidden"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? t('nav.closeMenu') : t('nav.openMenu')}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
          >
            {menuOpen ? (
              <X size={22} aria-hidden="true" />
            ) : (
              <Menu size={22} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-navigation"
          className="border-t border-gray-100 bg-white px-4 py-4 shadow-lg xl:hidden"
          aria-label="Navigation mobile"
        >
          <div className="container-x grid gap-1">
            {navigation.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                className={({ isActive }) =>
                  `rounded-lg px-4 py-3 text-sm font-semibold ${
                    isActive
                      ? 'bg-brand-light text-brand-dark'
                      : 'text-night hover:bg-gray-50'
                  }`
                }
              >
                {t(`nav.${item.key}`)}
              </NavLink>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
