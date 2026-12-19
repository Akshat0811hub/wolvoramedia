import React from "react";

interface WolvoraLogoProps {
  className?: string;
  variant?: "horizontal" | "stacked" | "mark";
  inverted?: boolean;
}

/**
 * Official Wolvora Media wolf-and-play logo supplied by the studio.
 * Uses transparent WebP crops so it sits cleanly on ivory, bright fills,
 * or inside a crisp warm-ivory sticker badge on dark ink surfaces.
 */
export function WolvoraLogo({
  className = "",
  variant = "horizontal",
  inverted = false,
}: WolvoraLogoProps) {
  if (variant === "stacked") {
    return (
      <span
        className={`inline-flex items-center justify-center select-none ${
          inverted
            ? "rounded-2xl border-2 border-ivory/25 bg-ivory px-5 py-3.5 shadow-[5px_5px_0_#FF681D]"
            : ""
        } ${className}`}
      >
        <img
          src="/images/wolvora-logo-full.webp"
          alt="Wolvora Media"
          width={140}
          height={162}
          className="h-24 w-auto object-contain sm:h-28"
        />
      </span>
    );
  }

  if (variant === "mark") {
    return (
      <span
        className={`inline-flex items-center justify-center select-none ${
          inverted ? "rounded-xl bg-ivory p-1.5" : ""
        } ${className}`}
      >
        <img
          src="/images/wolvora-logo-mark.webp"
          alt="Wolvora Media wolf mark"
          width={56}
          height={64}
          className="h-11 w-auto object-contain"
        />
      </span>
    );
  }

  // Default compact horizontal masthead lockup with generous clear space
  return (
    <span
      className={`inline-flex items-center gap-2.5 select-none ${
        inverted
          ? "rounded-xl bg-ivory px-3 py-1.5 text-ink"
          : "text-ink"
      } ${className}`}
    >
      <img
        src="/images/wolvora-logo-mark.webp"
        alt=""
        aria-hidden="true"
        width={48}
        height={54}
        className="h-11 w-auto shrink-0 object-contain"
      />
      <span className="flex flex-col leading-none">
        <span className="font-editorial text-[1.22rem] font-extrabold tracking-[-0.03em] text-ink">
          Wolvora
        </span>
        <span className="mt-0.5 font-mono text-[0.65rem] font-bold uppercase tracking-[0.2em] text-ink-muted">
          Media
        </span>
      </span>
    </span>
  );
}
