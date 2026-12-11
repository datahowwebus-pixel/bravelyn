import { useState } from 'react';
import { Garment } from '../data/catalog';

interface GarmentVisualProps {
  garment: Garment;
  onHanger?: boolean;
  className?: string;
}

export function GarmentVisual({
  garment,
  onHanger = true,
  className = '',
}: GarmentVisualProps) {
  const [imgError, setImgError] = useState(false);

  if (imgError) {
    return (
      <div
        className={`w-full h-full flex flex-col items-center justify-center bg-[#EAE8E2] text-center p-4 ${className}`}
      >
        <p className="text-[10px] font-semibold tracking-[0.18em] uppercase text-[#76736C]">
          {garment.category}
        </p>
        <p className="font-display text-sm font-semibold text-[#141413] mt-1">
          {garment.name}
        </p>
      </div>
    );
  }

  return (
    <div
      className={`relative w-full h-full flex items-start justify-center overflow-hidden ${className}`}
    >
      <img
        src={garment.imageUrl}
        alt={garment.name}
        loading="eager"
        decoding="sync"
        referrerPolicy="no-referrer"
        onError={() => setImgError(true)}
        className={`w-full h-full object-contain mix-blend-multiply brightness-[1.09] contrast-[1.07] select-none pointer-events-none ${
          onHanger
            ? garment.imageCropClass ?? ''
            : 'scale-[1.12] origin-bottom'
        }`}
      />
    </div>
  );
}
