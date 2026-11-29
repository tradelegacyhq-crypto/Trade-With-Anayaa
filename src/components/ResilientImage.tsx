import { useState } from 'react';
import { LineChart } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle: string;
  fallbackSubtitle?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  fallbackSubtitle,
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#1B2027] text-[#C8D0DA] p-4 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <LineChart className="w-6 h-6 mb-1.5 text-[#38A1F3]" strokeWidth={1.75} aria-hidden="true" />
        <p className="font-display text-sm font-semibold text-white">{fallbackTitle}</p>
        {fallbackSubtitle && (
          <p className="mt-0.5 text-[11px] text-[#9AA4B2]">{fallbackSubtitle}</p>
        )}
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
