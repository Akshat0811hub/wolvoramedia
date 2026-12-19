"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  Play,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  X,
  ArrowUpRight,
} from "lucide-react";

interface ReelFrame {
  id: string;
  code: string;
  project: string;
  projectSlug: string;
  discipline: string;
  headline: string;
  caption: string;
  image: string;
  alt: string;
  accent: string;
  accentInk: string;
  timecode: string;
}

const REEL_FRAMES: ReelFrame[] = [
  {
    id: "peel-01",
    code: "FRAME 01 / 06",
    project: "Peel Session",
    projectSlug: "peel-session",
    discipline: "Creator launch · Store visit",
    headline: "Saturday 09:30 — The first pour hits local feeds.",
    caption:
      "A neighbourhood creator films condensation on a matte guava citrus can against striped terrycloth and tags Corner Stall 4.",
    image: "/images/peel-session-hero.webp",
    alt: "Condensation-covered matte guava soda can beside sliced blood oranges on striped terrycloth",
    accent: "#FF681D",
    accentInk: "#141311",
    timecode: "00:00 — 00:05",
  },
  {
    id: "peel-02",
    code: "FRAME 02 / 06",
    project: "Peel Session",
    projectSlug: "peel-session",
    discipline: "UGC · Vertical framing",
    headline: "Tight 9:16 crop puts motion ahead of atmosphere.",
    caption:
      "We cropped onto the blood-orange highlight so the scroll stops even with phone sound muted.",
    image: "/images/peel-pour-detail.webp",
    alt: "Tight close-up of chilled guava beverage can beside sliced blood oranges in bright sunlight",
    accent: "#FFA2BA",
    accentInk: "#141311",
    timecode: "00:05 — 00:10",
  },
  {
    id: "split-03",
    code: "FRAME 03 / 06",
    project: "Split Time",
    projectSlug: "split-time",
    discipline: "Identity · Micro creators",
    headline: "One cobalt race bib carried from street poster to phone.",
    caption:
      "Running-club micro creators wear and share the exact ultramarine-and-citron palette seen on local café windows.",
    image: "/images/split-time-hero.webp",
    alt: "Wrinkled ultramarine cobalt race bib with citron tape beside dusty running shoe on sunlit gravel",
    accent: "#2848E8",
    accentInk: "#FFF5E7",
    timecode: "00:10 — 00:15",
  },
  {
    id: "split-04",
    code: "FRAME 04 / 06",
    project: "Split Time",
    projectSlug: "split-time",
    discipline: "Website development",
    headline: "A fast sign-up page that keeps the bib’s nerve on 360px.",
    caption:
      "No generic grey ticketing redirect — runners pick a pace corral and register with one thumb on the pavement.",
    image: "/images/svc-website.webp",
    alt: "Physical geometric print proof sheet laid flat on ultramarine desk beside brass loupe",
    accent: "#2848E8",
    accentInk: "#FFF5E7",
    timecode: "00:15 — 00:20",
  },
  {
    id: "desk-05",
    code: "FRAME 05 / 06",
    project: "The Enquiry Desk",
    projectSlug: "enquiry-desk",
    discipline: "AI voice caller",
    headline: "Saturday 10:14 — Someone calls to ask where the stall is.",
    caption:
      "While the founder pours drinks, the inbound voice assistant confirms verified hours and logs reference PS-104.",
    image: "/images/svc-voice.webp",
    alt: "Sculptural ultramarine desk telephone photographed sharply against a vivid citron yellow paper backdrop",
    accent: "#DFFF59",
    accentInk: "#141311",
    timecode: "00:20 — 00:25",
  },
  {
    id: "desk-06",
    code: "FRAME 06 / 06",
    project: "The Enquiry Desk",
    projectSlug: "enquiry-desk",
    discipline: "CRM · Company dashboards",
    headline: "18 seconds later, the owner sees the enquiry and its post.",
    caption:
      "Enquiry PS-104 arrives in the CRM with owner assigned, callback window set and source post linked.",
    image: "/images/enquiry-desk-hero.webp",
    alt: "Ultramarine desk telephone beside guava-pink message slip and structured screen record",
    accent: "#DFFF59",
    accentInk: "#141311",
    timecode: "00:25 — 00:30",
  },
];

export function HomeHeroAndReel() {
  const [reelOpen, setReelOpen] = useState(false);
  const [frameIndex, setFrameIndex] = useState(0);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  const currentFrame = REEL_FRAMES[frameIndex];

  const openReel = () => {
    setFrameIndex(0);
    setReelOpen(true);
  };

  const closeReel = () => {
    setReelOpen(false);
    // Restore focus cleanly to the button that opened the reel
    requestAnimationFrame(() => {
      triggerRef.current?.focus();
    });
  };

  useEffect(() => {
    if (!reelOpen) return;
    closeBtnRef.current?.focus();

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        e.preventDefault();
        closeReel();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        setFrameIndex((i) => Math.min(i + 1, REEL_FRAMES.length - 1));
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        setFrameIndex((i) => Math.max(i - 1, 0));
      }
    }

    document.addEventListener("keydown", onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [reelOpen]);

  return (
    <>
      <section className="mx-auto max-w-[1380px] px-4 pt-6 pb-10 sm:px-6 lg:px-8 lg:pt-10 lg:pb-12">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left editorial split — immediately readable & actionable on mobile and laptop */}
          <div className="order-1 lg:col-span-6">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-ink/15 bg-ivory-deep px-3 py-1 font-mono text-xs uppercase tracking-[0.14em] text-ink">
              <span
                className="h-2 w-2 rounded-full bg-tangerine"
                aria-hidden="true"
              />
              <span>Digital marketing &amp; technology studio</span>
            </div>

            <h1 className="font-editorial text-[3.15rem] leading-[0.95] font-extrabold tracking-[-0.035em] text-ink sm:text-[4.25rem] lg:text-[5rem] xl:text-[5.6rem]">
              <span className="block">Worth a</span>
              <span className="font-italic-accent -mt-1 block text-[1.16em] font-normal text-ink">
                replay.
              </span>
            </h1>

            <p className="measure-prose mt-5 text-[1.08rem] leading-[1.58] text-ink/90 sm:text-[1.18rem]">
              We make creator campaigns, websites and the software that follows
              up when someone says, “I’m interested.”
            </p>

            {/* Primary actions — reachable immediately on mobile without animation delay */}
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <button
                ref={triggerRef}
                type="button"
                onClick={openReel}
                className="inline-flex min-h-[52px] items-center gap-3 rounded-full bg-tangerine px-6 py-3 text-base font-bold text-ink shadow-[0_6px_0_#141311] ring-2 ring-ink transition-transform active:translate-y-0.5 hover:bg-citron"
              >
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-ink text-ivory">
                  <Play className="h-3.5 w-3.5 fill-current ml-0.5" aria-hidden="true" />
                </span>
                <span>Play the studio reel</span>
              </button>

              <Link
                href="/services/"
                className="inline-flex min-h-[48px] items-center gap-2 px-2 py-2 text-base font-semibold text-ink underline decoration-ink/40 decoration-2 underline-offset-4 transition-colors hover:text-ultramarine hover:decoration-ultramarine"
              >
                <span>Explore services</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            {/* Quiet two-persona recognition strip */}
            <div className="mt-8 grid gap-3 border-t border-ink/12 pt-5 sm:grid-cols-2">
              <Link
                href="/services/?family=influencer-marketing"
                className="group rounded-xl border border-ink/12 bg-ivory-deep/65 p-3.5 transition-colors hover:border-ink hover:bg-ivory-deep"
              >
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                  Launching a product?
                </span>
                <p className="mt-1 text-sm font-semibold text-ink group-hover:text-ultramarine">
                  Find creators, UGC &amp; store visits →
                </p>
              </Link>
              <Link
                href="/services/?family=business-systems-and-dashboards"
                className="group rounded-xl border border-ink/12 bg-ivory-deep/65 p-3.5 transition-colors hover:border-ink hover:bg-ivory-deep"
              >
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                  Outgrowing spreadsheets?
                </span>
                <p className="mt-1 text-sm font-semibold text-ink group-hover:text-ultramarine">
                  CRM, voice reception &amp; stock dashboards →
                </p>
              </Link>
            </div>
          </div>

          {/* Right hero photograph — Ceramic wolf pressing translucent orange acrylic play key */}
          <div className="order-2 lg:col-span-6">
            <div className="relative overflow-hidden rounded-2xl border-2 border-ink bg-ivory-deep shadow-[8px_8px_0_#141311]">
              <img
                src="/images/hero-wolf.webp"
                srcSet="/images/hero-wolf-sm.webp 720w, /images/hero-wolf.webp 1152w"
                sizes="(max-width: 1024px) 100vw, 50vw"
                alt="Glazed ceramic collectible wolf with cool-grey ears and cream paws pressing a translucent orange acrylic triangular play key onto cobalt and pink proof sheets"
                width={1152}
                height={864}
                loading="eager"
                decoding="sync"
                fetchPriority="high"
                className="aspect-[4/3] w-full object-cover"
              />

              {/* Subtle live editorial proof stamp & interactive play affordance */}
              <div className="flex items-center justify-between gap-3 border-t border-ink/15 bg-ivory px-4 py-3">
                <div className="min-w-0">
                  <span className="block font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                    Proof 01 · Studio concept reel (6 frames)
                  </span>
                  <span className="block truncate text-sm font-medium text-ink">
                    Press play to watch Peel Session, Split Time &amp; The Enquiry Desk unfold.
                  </span>
                </div>
                <button
                  type="button"
                  onClick={openReel}
                  aria-label="Play the studio concept reel"
                  className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-ink bg-tangerine text-ink transition-colors hover:bg-citron"
                >
                  <Play className="h-4 w-4 fill-current ml-0.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Accessible keyboard-controlled Studio Concept Reel Dialog */}
      {reelOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="studio-reel-title"
          className="fixed inset-0 z-[80] flex items-center justify-center bg-ink/85 p-3 backdrop-blur-sm sm:p-6"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeReel();
          }}
        >
          <div
            data-surface="dark"
            className="on-dark relative flex max-h-[94vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border-2 border-ivory/25 bg-ink text-ivory shadow-2xl"
          >
            {/* Top bar */}
            <div className="flex items-center justify-between gap-4 border-b border-ivory/15 px-4 py-3.5 sm:px-6">
              <div className="flex items-center gap-3">
                <span
                  className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-tangerine text-ink"
                  aria-hidden="true"
                >
                  <Play className="h-3 w-3 fill-current ml-0.5" />
                </span>
                <div>
                  <h2
                    id="studio-reel-title"
                    className="font-editorial text-base font-bold leading-none text-ivory sm:text-lg"
                  >
                    Studio concept reel
                  </h2>
                  <p className="mt-0.5 font-mono text-[11px] uppercase tracking-wider text-ivory/70">
                    {currentFrame.code} · {currentFrame.timecode}
                  </p>
                </div>
              </div>

              <button
                ref={closeBtnRef}
                type="button"
                onClick={closeReel}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-ivory/25 px-3.5 py-1.5 text-sm font-semibold text-ivory hover:bg-ivory hover:text-ink"
              >
                <X className="h-4 w-4" aria-hidden="true" />
                <span>Close</span>
              </button>
            </div>

            {/* Main frame viewer */}
            <div className="grid flex-1 overflow-y-auto md:grid-cols-12">
              <div className="relative bg-black md:col-span-7">
                <img
                  src={currentFrame.image}
                  alt={currentFrame.alt}
                  width={1600}
                  height={1200}
                  className="aspect-[4/3] h-full w-full object-cover"
                />
                <span
                  className="absolute top-3 left-3 rounded-full px-3 py-1 font-mono text-xs font-bold uppercase tracking-wider"
                  style={{
                    backgroundColor: currentFrame.accent,
                    color: currentFrame.accentInk,
                  }}
                >
                  {currentFrame.project} · Studio concept
                </span>
              </div>

              <div className="flex flex-col justify-between p-5 sm:p-6 md:col-span-5">
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-citron">
                    {currentFrame.discipline}
                  </p>
                  <h3 className="font-editorial mt-2 text-2xl font-bold leading-tight text-ivory">
                    {currentFrame.headline}
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-ivory/80">
                    {currentFrame.caption}
                  </p>

                  <Link
                    href={`/work/${currentFrame.projectSlug}/`}
                    onClick={() => setReelOpen(false)}
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-citron underline underline-offset-4 hover:text-tangerine"
                  >
                    <span>Inspect {currentFrame.project} case study</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>

                {/* Filmstrip frame dots */}
                <div className="mt-6">
                  <div className="mb-3 flex gap-1.5" role="tablist" aria-label="Reel frames">
                    {REEL_FRAMES.map((frame, i) => (
                      <button
                        key={frame.id}
                        type="button"
                        role="tab"
                        aria-selected={i === frameIndex}
                        aria-label={`Jump to frame ${i + 1}: ${frame.project}`}
                        onClick={() => setFrameIndex(i)}
                        className={`h-2.5 flex-1 rounded-full transition-colors ${
                          i === frameIndex
                            ? "bg-tangerine"
                            : "bg-ivory/25 hover:bg-ivory/50"
                        }`}
                      />
                    ))}
                  </div>

                  {/* User controls: Previous, Next, Replay */}
                  <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setFrameIndex((i) => Math.max(i - 1, 0))}
                        disabled={frameIndex === 0}
                        className="inline-flex min-h-[42px] items-center gap-1 rounded-full border border-ivory/30 px-3.5 py-2 text-sm font-semibold text-ivory disabled:opacity-35 hover:enabled:bg-ivory hover:enabled:text-ink"
                      >
                        <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                        <span>Previous</span>
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          setFrameIndex((i) =>
                            Math.min(i + 1, REEL_FRAMES.length - 1)
                          )
                        }
                        disabled={frameIndex === REEL_FRAMES.length - 1}
                        className="inline-flex min-h-[42px] items-center gap-1 rounded-full bg-tangerine px-4 py-2 text-sm font-bold text-ink disabled:opacity-35 hover:enabled:bg-citron"
                      >
                        <span>Next</span>
                        <ChevronRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => setFrameIndex(0)}
                      className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full border border-ivory/25 px-3.5 py-2 text-xs font-semibold text-ivory/85 hover:bg-ivory/15"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Replay</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
