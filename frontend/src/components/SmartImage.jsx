import { useState } from 'react';

// Affiche un dégradé aux couleurs du Sénégal si la photo n'existe pas encore
export default function SmartImage({ src, alt, className = '' }) {
  const [err, setErr] = useState(false);
  if (err) {
    return <div role="img" aria-label={alt} className={`bg-gradient-to-br from-brand-dark via-brand to-sun ${className}`} />;
  }
  return <img src={src} alt={alt} loading="lazy" onError={() => setErr(true)} className={className} />;
}
