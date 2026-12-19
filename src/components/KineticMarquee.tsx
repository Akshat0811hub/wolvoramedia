import React from "react";

interface KineticMarqueeProps {
  items: string[];
  bgClass?: string;
  textClass?: string;
  accentDotClass?: string;
}

/**
 * Editorial kinetic ticker ribbon inspired by playful zine & Awwwards studios.
 * Automatically stays calm and stationary under prefers-reduced-motion.
 */
export function KineticMarquee({
  items,
  bgClass = "bg-ink",
  textClass = "text-ivory",
  accentDotClass = "bg-tangerine",
}: KineticMarqueeProps) {
  const repeated = [...items, ...items, ...items, ...items];

  return (
    <div
      aria-hidden="true"
      className={`relative overflow-hidden border-y-2 border-ink py-3 select-none ${bgClass} ${textClass}`}
    >
      <div className="marquee-track flex w-max items-center gap-7">
        {repeated.map((label, idx) => (
          <span
            key={`${label}-${idx}`}
            className="inline-flex items-center gap-7 whitespace-nowrap font-mono text-xs font-bold uppercase tracking-[0.18em]"
          >
            <span>{label}</span>
            <span
              className={`inline-block h-2 w-2 rotate-45 ${accentDotClass}`}
            />
          </span>
        ))}
      </div>
    </div>
  );
}
