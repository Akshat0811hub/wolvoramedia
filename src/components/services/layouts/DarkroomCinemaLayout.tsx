import React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Play, CheckCircle2 } from "lucide-react";
import type { ServiceFamily, ServiceItem } from "@/data/services";
import { EditorialHeadline } from "@/components/EditorialHeadline";
import { ServiceDemoRouter } from "@/components/services/ServiceDemoRouter";
import { ServiceFaqAccordion } from "@/components/services/ServiceFaqAccordion";

interface LayoutProps {
  service: ServiceItem;
  family: ServiceFamily;
  adjacent?: ServiceItem;
}

/**
 * ARCHETYPE B — Cinema Darkroom & 35mm Contact Sheet
 * Dramatic dark-mode editorial experience for flagship talent launches,
 * AI presenters, and inbound voice reception — with sprocket filmstrip & call-sheet specs.
 */
export function DarkroomCinemaLayout({ service, family, adjacent }: LayoutProps) {
  const glowColor = family.color === "#2848E8" ? "#DFFF59" : family.color;

  return (
    <div data-surface="dark" className="on-dark bg-ink text-ivory">
      {/* Cinema timecode bar */}
      <div className="border-b border-ivory/15 bg-black/50">
        <div className="mx-auto flex max-w-[1380px] flex-wrap items-center justify-between gap-3 px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-ivory/75 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 text-tangerine font-bold">
              <span className="h-2 w-2 rounded-full bg-tangerine" aria-hidden="true" />
              REC · ROLL {service.number}
            </span>
            <span>24 FPS · STUDIO CONCEPT</span>
          </div>
          <Link
            href={`/services/?family=${family.id}`}
            className="inline-flex items-center gap-1.5 text-ivory hover:text-citron"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to {family.name}</span>
          </Link>
        </div>
      </div>

      {/* Dramatic Darkroom Hero */}
      <section className="mx-auto max-w-[1380px] px-4 pt-12 pb-16 sm:px-6 lg:px-8 lg:pt-16">
        <div className="grid items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span
              className="inline-block rounded-full px-3.5 py-1 font-mono text-xs font-extrabold uppercase tracking-wider text-ink"
              style={{ backgroundColor: glowColor }}
            >
              {service.name}
            </span>

            <EditorialHeadline
              text={service.headline}
              italicWord={service.italicWord}
              as="h1"
              className="mt-5 text-4xl font-extrabold leading-[0.98] text-ivory sm:text-6xl lg:text-[4.35rem]"
            />

            <p className="measure-prose mt-5 text-lg leading-relaxed text-ivory/80 sm:text-xl">
              {service.promise}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href={`/contact/?service=${service.slug}`}
                className="inline-flex min-h-[54px] items-center gap-2 rounded-full px-7 py-3 text-base font-extrabold text-ink transition-transform hover:-translate-y-0.5"
                style={{ backgroundColor: glowColor }}
              >
                <span>{service.ctaLabel}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href="#director-deck"
                className="inline-flex min-h-[50px] items-center gap-2 rounded-full border border-ivory/35 px-5 py-2.5 text-sm font-bold text-ivory hover:bg-ivory hover:text-ink"
              >
                <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                <span>Open live interactive sequence</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-ivory/20 bg-black">
              <img
                src={service.heroImage}
                alt={service.heroAlt}
                width={1600}
                height={1200}
                loading="eager"
                fetchPriority="high"
                className="aspect-[4/3] w-full object-cover"
              />
              <p className="border-t border-ivory/15 px-4 py-3 font-mono text-xs text-ivory/70">
                {service.heroCaption}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Authentic 35mm Sprocket Contact Sheet showing all 3 visual frames */}
      <section className="border-y border-ivory/15 bg-black/55 py-10">
        <div className="sprocket-rail mb-6" aria-hidden="true" />
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="mb-5 flex items-center justify-between font-mono text-xs uppercase tracking-wider text-ivory/65">
            <span>Contact sheet · {service.name}</span>
            <span>Frames 35A — 37A</span>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {[
              { code: "35A · SCENE", img: service.heroImage, alt: service.heroAlt, cap: service.heroCaption },
              { code: "36A · DETAIL", img: service.detailImage, alt: service.detailAlt, cap: service.detailCaption },
              { code: "37A · MASTER", img: service.deliverableImage, alt: service.deliverableAlt, cap: service.deliverableCaption },
            ].map((f) => (
              <figure
                key={f.code}
                className="rounded-xl border border-ivory/15 bg-ink p-3"
              >
                <span
                  className="mb-2 block font-mono text-[11px] font-bold tracking-wider"
                  style={{ color: glowColor }}
                >
                  {f.code}
                </span>
                <img
                  src={f.img}
                  alt={f.alt}
                  width={1600}
                  height={1200}
                  loading="lazy"
                  className="aspect-[4/3] w-full rounded-lg object-cover"
                />
                <figcaption className="mt-2.5 text-xs leading-snug text-ivory/75">
                  {f.cap}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
        <div className="sprocket-rail mt-6" aria-hidden="true" />
      </section>

      {/* Elevated Warm-Ivory Interactive Workbench floating on Darkroom */}
      <section
        id="director-deck"
        className="mx-auto max-w-[1380px] px-4 py-16 sm:px-6 lg:px-8 lg:py-20"
      >
        <div className="mb-7 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <span
              className="font-mono text-xs font-bold uppercase tracking-wider"
              style={{ color: glowColor }}
            >
              Director’s interactive monitor
            </span>
            <h2 className="font-editorial mt-2 text-3xl font-extrabold text-ivory sm:text-5xl">
              Step through the live example.
            </h2>
          </div>
          <p className="max-w-md text-sm text-ivory/75">{service.previewLine}</p>
        </div>

        {/* Reset surface to light inside demo for crystal-clear readability */}
        <div data-surface="light" className="text-ink">
          <ServiceDemoRouter slug={service.slug} />
        </div>
      </section>

      {/* Film Call-Sheet Ruled Specification Table */}
      <section className="border-t border-ivory/15 py-16">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-ivory/65">
                Production call-sheet · Editable scope
              </span>
              <h2 className="font-editorial mt-2 text-3xl font-extrabold text-ivory sm:text-4xl">
                Every stage accounted for before roll-out
              </h2>

              <div className="mt-7 divide-y divide-ivory/15 border-y border-ivory/20">
                {service.scopeItems.map((item, idx) => (
                  <div
                    key={item.title}
                    className="grid gap-2 py-5 sm:grid-cols-12 sm:gap-4"
                  >
                    <span
                      className="font-mono text-xs font-bold sm:col-span-2"
                      style={{ color: glowColor }}
                    >
                      UNIT 0{idx + 1}
                    </span>
                    <h3 className="font-editorial text-lg font-extrabold text-ivory sm:col-span-4">
                      {item.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-ivory/75 sm:col-span-6">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-8 lg:col-span-5">
              <div className="rounded-2xl border border-ivory/20 bg-ivory/5 p-6">
                <span
                  className="font-mono text-xs font-bold uppercase tracking-wider"
                  style={{ color: glowColor }}
                >
                  Ideal fit
                </span>
                <ul className="mt-4 space-y-3 text-sm leading-relaxed text-ivory/85">
                  {service.suitsWho.map((s) => (
                    <li key={s} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0"
                        style={{ color: glowColor }}
                        aria-hidden="true"
                      />
                      <span>{s}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href="/process/"
                  className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-citron underline underline-offset-4"
                >
                  <span>Inspect full process track</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>

              <div>
                <h3 className="font-editorial mb-4 text-2xl font-extrabold text-ivory">
                  Questions on set
                </h3>
                <ServiceFaqAccordion
                  faqs={service.faqs}
                  dark
                  accentColor={glowColor}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Closing Luminous CTA Banner */}
      <section className="mx-auto max-w-[1380px] px-4 pb-20 sm:px-6 lg:px-8">
        <div
          className="grid items-center gap-6 rounded-3xl p-8 text-ink sm:p-10 lg:grid-cols-12"
          style={{ backgroundColor: glowColor }}
        >
          <div className="lg:col-span-8">
            <span className="font-mono text-xs font-bold uppercase tracking-wider">
              Ready for action · {service.name}
            </span>
            <h2 className="font-editorial mt-2 text-3xl font-extrabold leading-tight sm:text-5xl">
              Lock your date, talent or call flow with one clean brief.
            </h2>
          </div>
          <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
            <Link
              href={`/contact/?service=${service.slug}`}
              className="inline-flex min-h-[54px] items-center gap-2 rounded-full bg-ink px-7 py-3 text-base font-extrabold text-ivory hover:bg-ultramarine"
            >
              <span>{service.ctaLabel}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            {adjacent && (
              <Link
                href={`/services/${adjacent.slug}/`}
                className="inline-flex min-h-[48px] items-center gap-1.5 rounded-full border-2 border-ink px-5 py-2 text-sm font-bold text-ink hover:bg-ivory"
              >
                <span>Next: {adjacent.name}</span>
              </Link>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
