import React from "react";

interface WolvoraLogoProps {
  className?: string;
  compact?: boolean;
  inverted?: boolean;
}

/**
 * Original monochrome wolf-and-play lockup for Wolvora Media.
 * Keeps generous clear space around the mark and uses currentColor / ink/ivory contrast.
 */
export function WolvoraLogo({
  className = "",
  compact = false,
  inverted = false,
}: WolvoraLogoProps) {
  const strokeInk = inverted ? "#FFF5E7" : "#141311";
  const cutFill = inverted ? "#141311" : "#FFF5E7";

  return (
    <span
      className={`inline-flex items-center gap-3 select-none ${className}`}
      aria-label="Wolvora Media"
    >
      <svg
        width="38"
        height="34"
        viewBox="0 0 44 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Play button key beneath wolf paws */}
        <path
          d="M11 22.5L34.5 29.8C36.4 30.4 36.4 33.1 34.5 33.7L11 39C9.4 39.4 8 38.2 8 36.5V24.9C8 23.2 9.4 22 11 22.5Z"
          fill={strokeInk}
        />
        {/* Crisp cutout play triangle mark inside key */}
        <path d="M16 26.8L25.5 30.8L16 34.8V26.8Z" fill={cutFill} />

        {/* Stylized geometric wolf head perched above the play button */}
        <path
          d="M11.5 18.5L13 5.5L19.5 11.2H25.5L32 5.5L33.5 18.5L26.5 24.5H18.5L11.5 18.5Z"
          fill={strokeInk}
        />
        {/* Eyes & muzzle precision cutouts */}
        <polygon points="17,15.2 20,16.4 17.4,17.2" fill={cutFill} />
        <polygon points="28,15.2 25,16.4 27.6,17.2" fill={cutFill} />
        <polygon points="21,19.4 24,19.4 22.5,21.5" fill={cutFill} />

        {/* Two resting paws gripping the top edge of the play key */}
        <rect
          x="12.5"
          y="20.8"
          width="5.2"
          height="3.8"
          rx="1.9"
          fill={cutFill}
          stroke={strokeInk}
          strokeWidth="1.6"
        />
        <rect
          x="27.3"
          y="20.8"
          width="5.2"
          height="3.8"
          rx="1.9"
          fill={cutFill}
          stroke={strokeInk}
          strokeWidth="1.6"
        />
      </svg>

      {!compact && (
        <span className="flex flex-col leading-none">
          <span
            className={`font-editorial text-[1.15rem] font-extrabold tracking-[-0.03em] ${
              inverted ? "text-ivory" : "text-ink"
            }`}
          >
            Wolvora
          </span>
          <span
            className={`font-mono text-[0.65rem] uppercase tracking-[0.18em] mt-0.5 ${
              inverted ? "text-ivory/75" : "text-ink-muted"
            }`}
          >
            Media
          </span>
        </span>
      )}
    </span>
  );
}
