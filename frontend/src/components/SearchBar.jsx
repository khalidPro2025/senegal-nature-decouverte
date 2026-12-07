import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Search, X, MapPin } from 'lucide-react';

const destinations = [
  { slug: 'dakar', name: 'Dakar', region: 'Dakar' },
  { slug: 'lac-rose', name: 'Lac Rose', region: 'Dakar' },
  { slug: 'bandia', name: 'Réserve de Bandia', region: 'Thiès' },
  { slug: 'saint-louis', name: 'Saint-Louis', region: 'Saint-Louis' },
  { slug: 'djoudj', name: 'Parc national des oiseaux du Djoudj', region: 'Saint-Louis' },
  { slug: 'saloum', name: 'Delta du Saloum', region: 'Fatick' },
  { slug: 'casamance', name: 'Casamance', region: 'Ziguinchor' },
  { slug: 'kedougou', name: 'Kédougou', region: 'Kédougou' },
];

function normalize(value) {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLocaleLowerCase()
    .trim();
}

export default function SearchBar() {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);

  const results = useMemo(() => {
    const normalizedQuery = normalize(query);

    if (!normalizedQuery) return [];

    return destinations
      .filter((destination) => {
        const searchableText = normalize(
          `${destination.name} ${destination.region} ${destination.slug}`
        );

        return searchableText.includes(normalizedQuery);
      })
      .slice(0, 5);
  }, [query]);

  const goToDestination = (destination) => {
    navigate(`/destinations/${destination.slug}`);
    setQuery('');
    setIsOpen(false);
    setActiveIndex(-1);
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!query.trim()) return;

    if (results.length > 0) {
      goToDestination(results[0]);
      return;
    }

    navigate(`/destinations?search=${encodeURIComponent(query.trim())}`);
    setIsOpen(false);
  };

  const handleKeyDown = (event) => {
    if (event.key === 'Escape') {
      setIsOpen(false);
      setActiveIndex(-1);
      return;
    }

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setIsOpen(true);
      setActiveIndex((current) =>
        Math.min(current + 1, results.length - 1)
      );
    }

    if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActiveIndex((current) => Math.max(current - 1, 0));
    }

    if (event.key === 'Enter' && activeIndex >= 0) {
      event.preventDefault();
      goToDestination(results[activeIndex]);
    }
  };

  const clearSearch = () => {
    setQuery('');
    setIsOpen(false);
    setActiveIndex(-1);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="relative mx-auto w-full max-w-2xl"
      role="search"
    >
      <label htmlFor="destination-search" className="sr-only">
        {t('search.label')}
      </label>

      <div className="flex items-center gap-2 rounded-full border border-white/30 bg-white p-2 shadow-xl">
        <Search
          className="ml-3 shrink-0 text-brand"
          size={21}
          aria-hidden="true"
        />

        <input
          id="destination-search"
          type="search"
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setIsOpen(true);
            setActiveIndex(-1);
          }}
          onFocus={() => setIsOpen(Boolean(query.trim()))}
          onKeyDown={handleKeyDown}
          placeholder={t('search.placeholder')}
          autoComplete="off"
          role="combobox"
          aria-autocomplete="list"
          aria-expanded={isOpen && results.length > 0}
          aria-controls="destination-search-results"
          aria-activedescendant={
            activeIndex >= 0
              ? `destination-result-${activeIndex}`
              : undefined
          }
          className="min-w-0 flex-1 border-0 bg-transparent py-2 text-sm text-night outline-none placeholder:text-gray-500 focus:ring-0"
        />

        {query && (
          <button
            type="button"
            onClick={clearSearch}
            aria-label={t('search.clear')}
            className="rounded-full p-2 text-gray-500 hover:bg-gray-100"
          >
            <X size={17} aria-hidden="true" />
          </button>
        )}

        <button
          type="submit"
          className="btn btn-primary shrink-0"
        >
          {t('search.button')}
        </button>
      </div>

      {isOpen && query.trim() && (
        <div
          id="destination-search-results"
          role="listbox"
          aria-label={t('search.results')}
          className="absolute left-0 right-0 top-full z-40 mt-2 overflow-hidden rounded-2xl border border-gray-100 bg-white py-2 text-night shadow-2xl"
        >
          {results.length > 0 ? (
            results.map((destination, index) => (
              <button
                key={destination.slug}
                id={`destination-result-${index}`}
                type="button"
                role="option"
                aria-selected={activeIndex === index}
                onMouseDown={(event) => event.preventDefault()}
                onClick={() => goToDestination(destination)}
                className={`flex w-full items-center gap-3 px-5 py-3 text-left hover:bg-brand-light ${
                  activeIndex === index ? 'bg-brand-light' : ''
                }`}
              >
                <MapPin
                  size={18}
                  className="shrink-0 text-brand"
                  aria-hidden="true"
                />
                <span>
                  <span className="block font-semibold">
                    {destination.name}
                  </span>
                  <span className="block text-xs text-gray-500">
                    {destination.region}
                  </span>
                </span>
              </button>
            ))
          ) : (
            <p className="px-5 py-4 text-sm text-gray-500">
              {t('search.noResults')}
            </p>
          )}
        </div>
      )}
    </form>
  );
}
