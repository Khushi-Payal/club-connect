import { useEffect, useState } from 'react';
import { createFallbackImage } from '../../utils/formatters';

export default function SmartImage({ src, alt, fallbackLabel, className = '', accent = '#6D28D9' }) {
  const [currentSrc, setCurrentSrc] = useState(src || createFallbackImage(fallbackLabel || alt, accent));

  useEffect(() => {
    setCurrentSrc(src || createFallbackImage(fallbackLabel || alt, accent));
  }, [src, fallbackLabel, alt, accent]);

  return (
    <img
      src={currentSrc}
      alt={alt}
      loading="lazy"
      onError={() => setCurrentSrc(createFallbackImage(fallbackLabel || alt, accent))}
      className={className}
    />
  );
}
