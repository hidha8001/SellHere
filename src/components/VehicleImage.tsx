import { useState } from 'react';
import { CarFront } from 'lucide-react';

interface VehicleImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  filterClassName?: string;
  objectPosition?: string;
  scale?: number;
  loading?: 'eager' | 'lazy';
}

export default function VehicleImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  filterClassName = '',
  objectPosition = 'center center',
  scale = 1,
  loading = 'lazy',
}: VehicleImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#EEF0F4] text-[#0B192C]/60 ${className}`}
        role="img"
        aria-label={alt}
      >
        <CarFront className="h-9 w-9 stroke-[1.5]" aria-hidden="true" />
        <span className="mt-2 px-4 text-center text-xs font-medium text-[#0B192C]/70">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <div className={`overflow-hidden bg-[#EEF0F4] ${className}`}>
      <img
        src={src}
        alt={alt}
        loading={loading}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        style={{
          objectPosition,
          transform: scale !== 1 ? `scale(${scale})` : undefined,
        }}
        className={`h-full w-full object-cover transition-transform duration-300 ease-out ${filterClassName} ${imgClassName}`}
      />
    </div>
  );
}
