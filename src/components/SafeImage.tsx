import { useState } from 'react';
import { Image as ImageIcon } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function SafeImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackTitle,
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#eaf6ee] via-[#dff2e6] to-[#cce8d6] p-6 text-center text-[#4a5e53] ${className}`}
      >
        <ImageIcon className="h-7 w-7 text-[#0f7a3e]/70" strokeWidth={1.6} />
        <span className="text-sm font-bold text-[#111b21]">
          {fallbackTitle || SITE_CONFIG.brandName}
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
