import { useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackVariant?: 'dark' | 'light' | 'logo';
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackVariant = 'light',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    if (fallbackVariant === 'logo') {
      return (
        <span className="inline-flex items-center gap-2 font-display text-title-lg uppercase tracking-wide text-espresso-black whitespace-nowrap">
          <span className="w-2.5 h-2.5 bg-basalt-roast inline-block" aria-hidden="true" />
          Highland Roastery Trade
        </span>
      );
    }

    const containerClasses =
      fallbackVariant === 'dark'
        ? 'bg-gradient-to-br from-espresso-black via-pine-green to-basalt-roast text-craft-paper'
        : 'bg-gradient-to-br from-craft-paper to-surface-container-high text-espresso-black';

    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center p-6 text-center ${containerClasses} ${className}`}
      >
        <span className="material-symbols-outlined text-headline-lg mb-2 opacity-75" aria-hidden="true">
          eco
        </span>
        <span className="font-mono text-mono-sm max-w-xs opacity-80">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
