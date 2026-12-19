"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function HomeCropFlip() {
  const [crop, setCrop] = useState<"wide" | "vertical">("vertical");

  return (
    <section
      aria-labelledby="home-journal-heading"
      className="mx-auto max-w-[1380px] px-4 py-16 sm:px-6 lg:px-8 lg:py-22"
    >
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted">
            Inside the edit · Featured journal piece
          </span>
          <h2
            id="home-journal-heading"
            className="font-editorial mt-2 text-3xl font-extrabold text-ink sm:text-4xl"
          >
            Which frame makes you{" "}
            <em className="font-italic-accent font-normal text-[1.12em]">stop?</em>
          </h2>
        </div>

        <Link
          href="/journal/"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink underline decoration-guava decoration-2 underline-offset-4 hover:text-ultramarine"
        >
          <span>All Journal articles</span>
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>

      <div className="grid items-center gap-8 rounded-2xl border-2 border-ink bg-ivory p-5 sm:p-8 lg:grid-cols-12">
        {/* Interactive crop comparison viewport */}
        <div className="lg:col-span-7">
          <div className="mb-4 flex flex-wrap items-center gap-2" role="group" aria-label="Compare campaign crops">
            <button
              type="button"
              aria-pressed={crop === "wide"}
              onClick={() => setCrop("wide")}
              className={`min-h-[42px] rounded-full border-2 px-4 py-1.5 text-sm font-bold transition-colors ${
                crop === "wide"
                  ? "border-ink bg-guava text-ink"
                  : "border-ink/20 bg-ivory text-ink hover:border-ink"
              }`}
            >
              Crop A · Wide 4:3 poster
            </button>
            <button
              type="button"
              aria-pressed={crop === "vertical"}
              onClick={() => setCrop("vertical")}
              className={`min-h-[42px] rounded-full border-2 px-4 py-1.5 text-sm font-bold transition-colors ${
                crop === "vertical"
                  ? "border-ink bg-tangerine text-ink"
                  : "border-ink/20 bg-ivory text-ink hover:border-ink"
              }`}
            >
              Crop B · Tight 9:16 vertical (Chosen)
            </button>
          </div>

          <div className="flex min-h-[340px] items-center justify-center rounded-xl border border-ink/15 bg-ivory-deep p-4 sm:min-h-[400px]">
            {crop === "wide" ? (
              <div className="relative w-full max-w-[540px] overflow-hidden rounded-lg border-2 border-ink bg-ivory shadow-md">
                <img
                  src="/images/peel-session-hero.webp"
                  alt="Wide 4:3 crop showing the matte guava can, sliced blood oranges and generous striped terrycloth background"
                  width={1152}
                  height={864}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover"
                />
                {/* Attention focal crosshair */}
                <span className="pointer-events-none absolute top-[44%] left-[56%] flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-ink bg-guava/90 font-mono text-xs font-bold text-ink">
                  1
                </span>
              </div>
            ) : (
              <div className="relative w-[225px] overflow-hidden rounded-[22px] border-[4px] border-ink bg-ink shadow-xl sm:w-[245px]">
                <img
                  src="/images/peel-pour-detail.webp"
                  alt="Tight 9:16 vertical crop framing chilled condensation on the guava can and bright blood-orange slices up close"
                  width={1600}
                  height={1200}
                  loading="lazy"
                  className="aspect-[9/16] w-full object-cover object-center"
                />
                <span className="pointer-events-none absolute top-[42%] left-[44%] flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-ink bg-citron font-mono text-xs font-bold text-ink">
                  1
                </span>
                <div className="pointer-events-none absolute right-3 bottom-3 left-3 rounded-lg bg-ink/85 px-2.5 py-1.5 font-mono text-[10px] text-ivory">
                  Safe caption zone kept clear below focal line
                </div>
              </div>
            )}
          </div>

          <p className="mt-3 text-sm text-ink-muted">
            {crop === "wide"
              ? "Crop A (4:3): The eye reads the sunlit striped towel first — great for a street poster, too distant for a fast-scrolling phone feed."
              : "Crop B (9:16): Cropping tight onto cold condensation and blood-orange flesh puts texture at point 1 while leaving clean room below for live captions."}
          </p>
        </div>

        {/* Editorial decision note */}
        <div className="space-y-4 lg:col-span-5">
          <span className="inline-block rounded-full bg-guava px-3 py-1 font-mono text-xs font-bold uppercase tracking-wider text-ink">
            Design · 4 min read
          </span>
          <h3 className="font-editorial text-2xl font-bold leading-snug text-ink sm:text-3xl">
            Why we cut away half the table before the Peel Session reel went live.
          </h3>
          <p className="text-base leading-relaxed text-ink-muted">
            Flip between both frames on the left. On a 27-inch studio monitor,
            the wide crop feels calm and generous. On a 390px phone screen in
            bright sunlight, the subject shrinks until viewers scroll straight
            past it.
          </p>
          <p className="text-base leading-relaxed text-ink-muted">
            Read the full three-crop breakdown — and how we leave clean bottom
            space for readable captions and street tags.
          </p>

          <div className="pt-2">
            <Link
              href="/journal/which-frame-makes-you-stop/"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-bold text-ivory transition-colors hover:bg-ultramarine"
            >
              <span>Read the crop decision</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
