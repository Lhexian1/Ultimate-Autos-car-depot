import { useEffect, useState } from 'react';
import { Car } from 'lucide-react';
import { resolveShowcaseImage } from '../data/showcaseMedia';

interface VehicleImageProps {
  src?: string;
  alt: string;
  className?: string;
  priority?: boolean;
}

export function VehicleImage({ src, alt, className = '', priority = false }: VehicleImageProps) {
  const resolvedSrc = src?.startsWith('media:') ? resolveShowcaseImage(src.slice(6)) : src;
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [resolvedSrc]);

  if (!resolvedSrc || failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`w-full h-full bg-[#101114] text-[#A5A7AD] flex flex-col items-center justify-center p-6 ${className}`}
      >
        <Car className="w-10 h-10 text-[#C8A45D]/70 mb-2" aria-hidden="true" />
        <span className="text-xs tracking-wide text-center text-white/70 line-clamp-2">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={resolvedSrc}
      alt={alt}
      referrerPolicy="no-referrer"
      loading={priority ? 'eager' : 'lazy'}
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
