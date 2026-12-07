import { useState } from 'react';
import { Sparkles } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  fallbackBg?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackLabel,
  fallbackBg = 'from-amber-100 to-emerald-100',
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br ${fallbackBg} text-[#3B2314] p-4 text-center ${className}`}
      >
        <Sparkles className="w-7 h-7 mb-1.5 opacity-70" aria-hidden="true" />
        <span className="font-display text-sm font-semibold">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
