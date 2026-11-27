import { useState } from 'react';
import { Compass } from 'lucide-react';

interface EditorialImageProps {
  src: string;
  alt: string;
  caption?: string;
  className?: string;
  aspectClass?: string;
}

export function EditorialImage({
  src,
  alt,
  caption,
  className = '',
  aspectClass = 'aspect-[4/3]',
}: EditorialImageProps) {
  const [failed, setFailed] = useState(false);

  return (
    <figure className={`relative overflow-hidden bg-[#ECEBE6] border border-[#E3E2DC] ${aspectClass} ${className}`}>
      {!failed ? (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover transition-transform duration-500 ease-out"
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center gap-3 drafting-grid px-6 text-center text-[#565B61]">
          <Compass className="h-7 w-7 text-[#1D4ED8]" aria-hidden="true" />
          <span className="text-sm font-medium text-[#181A1B]">{alt}</span>
        </div>
      )}
      {caption && (
        <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#181A1B]/85 via-[#181A1B]/45 to-transparent px-4 pb-3 pt-10 text-xs text-white/95">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
