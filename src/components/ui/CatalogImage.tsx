"use client";

import { useState } from "react";
import { Flower2 } from "lucide-react";

interface CatalogImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export function CatalogImage({
  src,
  alt,
  className = "",
  fallbackLabel,
}: CatalogImageProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const hasError = !src || failedSrc === src;

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 rounded-2xl border border-outline-variant/60 bg-surface-container-low p-6 text-center ${className}`}
      >
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-surface-container text-primary">
          <Flower2 className="h-6 w-6" aria-hidden="true" />
        </div>
        <p className="font-serif text-sm font-medium text-on-surface">
          {fallbackLabel ?? alt}
        </p>
        {src ? (
          <p className="max-w-full truncate text-[11px] text-on-surface-variant/75">
            {src}
          </p>
        ) : null}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      onError={() => setFailedSrc(src)}
      className={className}
    />
  );
}
