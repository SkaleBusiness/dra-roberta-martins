import { useState } from 'react';
import { Sparkles } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  fallbackTitle?: string;
  darkSurface?: boolean;
}

export function SafeImage({
  src,
  alt,
  className = '',
  priority = false,
  fallbackTitle = 'Dra. Roberta Martins – Odontologia',
  darkSurface = false,
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center p-6 text-center ${
          darkSurface
            ? 'bg-gradient-to-br from-[#1C1C1C] via-[#141414] to-[#101010] text-[#E8D8BD]'
            : 'bg-gradient-to-br from-[#F8F7F4] via-[#F1E9DC] to-[#E8D8BD]/60 text-[#686868]'
        } ${className}`}
      >
        <Sparkles className="w-6 h-6 text-[#C5A77B] mb-2 opacity-80" strokeWidth={1.3} />
        <span className="font-serif text-sm tracking-wide">{fallbackTitle}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      fetchPriority={priority ? 'high' : 'auto'}
      onLoad={() => setIsLoaded(true)}
      onError={() => setHasError(true)}
      className={`transition-opacity duration-500 ${priority || isLoaded ? 'opacity-100' : 'opacity-0'} ${className}`}
    />
  );
}
