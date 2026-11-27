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
    <figure
      className={`tactile-raised relative overflow-hidden p-1.5 ${aspectClass} ${className}`}
    >
      <div className="relative h-full w-full overflow-hidden rounded-[12px] bg-[#E4DDD0]">
        {!failed ? (
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className="h-full w-full object-cover transition-transform duration-500 ease-out"
          />
        ) : (
          <div className="drafting-grid flex h-full w-full flex-col items-center justify-center gap-3 px-6 text-center text-[#5F5A51]">
            <Compass className="h-7 w-7 text-[#0F5E62]" aria-hidden="true" />
            <span className="text-sm font-medium text-[#2B2824]">{alt}</span>
          </div>
        )}
        {caption && (
          <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#2B2824]/90 via-[#2B2824]/50 to-transparent px-4 pb-3 pt-10 text-xs text-[#FAF8F2]/95">
            {caption}
          </figcaption>
        )}
      </div>
    </figure>
  );
}
