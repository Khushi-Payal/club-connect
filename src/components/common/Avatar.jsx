import { useState } from 'react';
import { getInitials } from '../../utils/formatters';

export default function Avatar({ src, name, size = 'md', className = '' }) {
  const [imgError, setImgError] = useState(false);

  const sizes = {
    xs: 'h-7 w-7 text-xs',
    sm: 'h-9 w-9 text-xs',
    md: 'h-11 w-11 text-sm',
    lg: 'h-16 w-16 text-lg',
    xl: 'h-24 w-24 text-2xl',
  };

  const sizeClass = sizes[size] || sizes.md;

  if (src && !imgError) {
    return (
      <img
        src={src}
        alt={name || 'User avatar'}
        onError={() => setImgError(true)}
        className={`${sizeClass} rounded-full object-cover ring-2 ring-primary-100 dark:ring-primary-900/50 ${className}`}
      />
    );
  }

  return (
    <div
      className={`${sizeClass} flex shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-primary-600 to-secondary-600 font-bold text-white ring-2 ring-primary-100 dark:ring-primary-900/50 ${className}`}
      aria-label={name || 'User avatar'}
    >
      {getInitials(name)}
    </div>
  );
}
