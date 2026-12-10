import { useState } from 'react';
import { BookOpen, GraduationCap } from 'lucide-react';

interface AcademyImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  variant?: 'photo' | 'logo';
}

export function AcademyImage({
  src,
  alt,
  className = '',
  fallbackLabel,
  variant = 'photo',
}: AcademyImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    if (variant === 'logo') {
      return (
        <div
          role="img"
          aria-label={alt}
          className={`flex items-center justify-center bg-secondary text-on-secondary font-headline font-bold select-none ${className}`}
        >
          <GraduationCap className="w-5 h-5" aria-hidden="true" />
        </div>
      );
    }

    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-surface-container to-surface-container-high text-primary p-4 text-center ${className}`}
      >
        <BookOpen className="w-8 h-8 text-secondary" aria-hidden="true" />
        <span className="font-title text-sm font-semibold text-on-surface">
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
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
