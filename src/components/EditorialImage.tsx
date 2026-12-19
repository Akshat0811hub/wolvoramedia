import React from "react";

interface EditorialImageProps {
  src: string;
  alt: string;
  caption?: string;
  proofCode?: string;
  aspectClass?: string;
  priority?: boolean;
  className?: string;
  imgClassName?: string;
  width?: number;
  height?: number;
  objectPosition?: string;
}

/**
 * Fast responsive WebP image with reserved aspect ratio, optional -sm.webp srcSet,
 * proof mark stamp and readable editorial caption.
 */
export function EditorialImage({
  src,
  alt,
  caption,
  proofCode,
  aspectClass = "aspect-[4/3]",
  priority = false,
  className = "",
  imgClassName = "",
  width = 1600,
  height = 1200,
  objectPosition = "center",
}: EditorialImageProps) {
  const smSrc = src.endsWith(".webp") ? src.replace(/\.webp$/, "-sm.webp") : src;

  return (
    <figure className={`group ${className}`}>
      <div
        className={`relative overflow-hidden rounded-xl border border-ink/15 bg-ivory-deep ${aspectClass}`}
      >
        <img
          src={src}
          srcSet={`${smSrc} 720w, ${src} 1600w`}
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 60vw, 800px"
          alt={alt}
          width={width}
          height={height}
          loading={priority ? "eager" : "lazy"}
          decoding={priority ? "sync" : "async"}
          fetchPriority={priority ? "high" : "auto"}
          style={{ objectPosition }}
          className={`h-full w-full object-cover ${imgClassName}`}
        />
        {proofCode && (
          <span
            className="pointer-events-none absolute top-3 left-3 rounded bg-ink/85 px-2 py-0.5 font-mono text-[11px] uppercase tracking-wider text-ivory"
            aria-hidden="true"
          >
            {proofCode}
          </span>
        )}
      </div>
      {caption && (
        <figcaption className="mt-2.5 flex items-start gap-2 text-sm leading-snug text-ink-muted">
          <span
            className="mt-1.5 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-tangerine"
            aria-hidden="true"
          />
          <span>{caption}</span>
        </figcaption>
      )}
    </figure>
  );
}
