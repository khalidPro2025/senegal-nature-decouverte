import { Helmet } from 'react-helmet-async';

const SITE_NAME = 'Sénégal Nature & Découverte';

const DEFAULT_DESCRIPTION =
  'Découvrez le Sénégal : destinations, circuits, excursions, nature, culture et expériences authentiques. Explorez les richesses du Sénégal avec Sénégal Nature & Découverte.';

export default function SEO({
  title,
  description,
  image = '/images/hero.jpg',
  noindex = false,
}) {
  const fullTitle = title
    ? `${title} | ${SITE_NAME}`
    : SITE_NAME;

  const desc = description || DEFAULT_DESCRIPTION;

  const currentUrl =
    typeof window !== 'undefined'
      ? window.location.href
      : '';

  const canonicalUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}${window.location.pathname}`
      : '';

  const imageUrl =
    typeof window !== 'undefined'
      ? new URL(image, window.location.origin).href
      : image;

  const language =
    typeof document !== 'undefined'
      ? document.documentElement.lang
      : 'fr';

  const locale = language === 'en' ? 'en_US' : 'fr_FR';

  return (
    <Helmet>
      <title>{fullTitle}</title>

      <meta name="description" content={desc} />

      <meta
        name="robots"
        content={noindex ? 'noindex,nofollow' : 'index,follow'}
      />

      {canonicalUrl && (
        <link rel="canonical" href={canonicalUrl} />
      )}

      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={desc} />
      <meta property="og:image" content={imageUrl} />
      <meta property="og:locale" content={locale} />

      {currentUrl && (
        <meta property="og:url" content={currentUrl} />
      )}

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={desc} />
      <meta name="twitter:image" content={imageUrl} />
    </Helmet>
  );
}
