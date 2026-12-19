import React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Play, Sparkles, CheckCircle2 } from "lucide-react";
import type { ServiceFamily, ServiceItem } from "@/data/services";
import { EditorialHeadline } from "@/components/EditorialHeadline";
import { KineticMarquee } from "@/components/KineticMarquee";
import { ServiceDemoRouter } from "@/components/services/ServiceDemoRouter";
import { ServiceFaqAccordion } from "@/components/services/ServiceFaqAccordion";

interface LayoutProps {
  service: ServiceItem;
  family: ServiceFamily;
  adjacent?: ServiceItem;
}

/**
 * ARCHETYPE A — Zine & Collage Scrapbook
 * Playful PLM-inspired editorial collage: kinetic marquee, tilted taped polaroids,
 * peeking Wolvora wolf sticker, saturated interactive stage & dark manifesto scope.
 */
export function ZineScrapbookLayout({ service, family, adjacent }: LayoutProps) {
  return (
    <div>
      <KineticMarquee
        items={[
          service.name,
          family.name,
          "Worth a replay",
          "Original studio craft",
          "Clear terms up front",
        ]}
        bgClass="bg-ink"
        textClass="text-ivory"
        accentDotClass={
          family.id === "content-and-discovery" ? "bg-guava" : "bg-tangerine"
        }
      />

      {/* Asymmetric Collage Hero on warm ivory */}
      <section className="mx-auto max-w-[1380px] px-4 pt-10 pb-14 sm:px-6 lg:px-8 lg:pt-14">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <Link
            href={`/services/?family=${family.id}`}
            className="inline-flex items-center gap-1.5 rounded-full border-2 border-ink bg-ivory px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-ink hover:bg-citron"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{family.name}</span>
          </Link>
          <span
            className="rounded-full border-2 border-ink px-3.5 py-1 font-mono text-xs font-extrabold uppercase tracking-wider"
            style={{ backgroundColor: family.color, color: family.inkOnColor }}
          >
            Issue {service.number} · Scrapbook feature
          </span>
        </div>

        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full bg-ink px-3.5 py-1 font-mono text-xs font-bold uppercase tracking-wider text-citron">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{service.name}</span>
            </div>

            <EditorialHeadline
              text={service.headline}
              italicWord={service.italicWord}
              as="h1"
              className="mt-4 text-4xl font-extrabold leading-[0.98] text-ink sm:text-6xl lg:text-[4.25rem]"
            />

            <p className="measure-prose mt-5 text-lg leading-relaxed text-ink-muted sm:text-xl">
              {service.promise}
            </p>

            {/* Playful sticker pill traits */}
            <div className="mt-6 flex flex-wrap gap-2">
              {service.suitsWho.map((item, idx) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-1.5 rounded-full border border-ink/25 bg-ivory-deep px-3.5 py-1.5 text-xs font-semibold text-ink"
                >
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: idx % 2 === 0 ? family.color : "#2848E8" }}
                    aria-hidden="true"
                  />
                  <span>{item.split("—")[0].split(".")[0]}</span>
                </span>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href={`/contact/?service=${service.slug}`}
                className="inline-flex min-h-[54px] items-center gap-2 rounded-full border-2 border-ink px-7 py-3 text-base font-extrabold shadow-[5px_5px_0_#141311] transition-transform hover:-translate-y-0.5"
                style={{ backgroundColor: family.color, color: family.inkOnColor }}
              >
                <span>{service.ctaLabel}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href="#interactive-stage"
                className="inline-flex min-h-[50px] items-center gap-2 rounded-full border-2 border-ink bg-ivory px-5 py-2.5 text-sm font-bold text-ink hover:bg-ink hover:text-ivory"
              >
                <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                <span>Try interactive workbench</span>
              </a>
            </div>
          </div>

          {/* Tilted editorial polaroid card with Wolvora wolf sticker peeking */}
          <div className="relative lg:col-span-5">
            <div
              className="relative rotate-1 rounded-2xl border-2 border-ink bg-ivory p-3.5 shadow-[10px_10px_0_#141311] transition-transform hover:rotate-0"
            >
              {/* Washi tape top strip */}
              <span
                className="pointer-events-none absolute -top-3.5 left-1/2 h-7 w-28 -translate-x-1/2 -rotate-2 rounded-sm border border-ink/25 opacity-95"
                style={{ backgroundColor: family.color }}
                aria-hidden="true"
              />
              <img
                src={service.heroImage}
                alt={service.heroAlt}
                width={1600}
                height={1200}
                loading="eager"
                fetchPriority="high"
                className="aspect-[4/3] w-full rounded-xl border border-ink/15 object-cover"
              />
              <div className="mt-3 flex items-center justify-between gap-3 px-1">
                <p className="text-xs leading-snug text-ink-muted">
                  {service.heroCaption}
                </p>
                <img
                  src="/images/wolvora-logo-mark.webp"
                  alt=""
                  aria-hidden="true"
                  width={44}
                  height={50}
                  className="-mt-7 h-12 w-auto shrink-0 rounded-full border-2 border-ink bg-ivory p-1 shadow"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Saturated full-bleed colour stage for Interactive Demo */}
      <section
        id="interactive-stage"
        style={{ backgroundColor: family.color }}
        className="border-y-2 border-ink py-14 lg:py-20"
      >
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="mb-7 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <span className="inline-block rounded-full bg-ink px-3 py-1 font-mono text-xs font-bold uppercase tracking-wider text-citron">
                Interactive studio demo
              </span>
              <h2 className="font-editorial mt-3 text-3xl font-extrabold text-ink sm:text-5xl">
                Hands on with {service.name}.
              </h2>
            </div>
            <p className="max-w-sm text-sm font-semibold text-ink/85">
              {service.previewLine}
            </p>
          </div>

          <ServiceDemoRouter slug={service.slug} />
        </div>
      </section>

      {/* Staggered Polaroid Proof Strip */}
      <section className="mx-auto max-w-[1380px] px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-end justify-between gap-4">
          <h2 className="font-editorial text-2xl font-extrabold text-ink sm:text-4xl">
            From studio counter to{" "}
            <em className="font-italic-accent font-normal text-[1.12em]">live</em>{" "}
            feed.
          </h2>
          <span className="font-mono text-xs uppercase tracking-wider text-ink-muted">
            Proof plates 02 &amp; 03
          </span>
        </div>

        <div className="grid gap-10 md:grid-cols-2">
          <figure className="rounded-2xl border-2 border-ink bg-ivory p-4 shadow-[6px_6px_0_#141311] md:-rotate-1">
            <img
              src={service.detailImage}
              alt={service.detailAlt}
              width={1600}
              height={1200}
              loading="lazy"
              className="aspect-[4/3] w-full rounded-xl border border-ink/15 object-cover"
            />
            <figcaption className="mt-3 flex items-start gap-2.5 text-sm text-ink-muted">
              <span className="rounded bg-ink px-2 py-0.5 font-mono text-[11px] font-bold text-citron">
                DETAIL
              </span>
              <span>{service.detailCaption}</span>
            </figcaption>
          </figure>

          <figure className="rounded-2xl border-2 border-ink bg-ivory p-4 shadow-[6px_6px_0_#141311] md:mt-8 md:rotate-1">
            <img
              src={service.deliverableImage}
              alt={service.deliverableAlt}
              width={1600}
              height={1200}
              loading="lazy"
              className="aspect-[4/3] w-full rounded-xl border border-ink/15 object-cover"
            />
            <figcaption className="mt-3 flex items-start gap-2.5 text-sm text-ink-muted">
              <span
                className="rounded px-2 py-0.5 font-mono text-[11px] font-bold"
                style={{ backgroundColor: family.color, color: family.inkOnColor }}
              >
                OUTPUT
              </span>
              <span>{service.deliverableCaption}</span>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Dark Manifesto Scope Poster + Interactive FAQ Accordion */}
      <section className="mx-auto max-w-[1380px] px-4 pb-16 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12">
          <div
            data-surface="dark"
            className="on-dark rounded-3xl border-2 border-ink bg-ink p-7 text-ivory shadow-[8px_8px_0_#FF681D] sm:p-10 lg:col-span-7"
          >
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-citron">
              Editable scope manifesto
            </span>
            <h2 className="font-editorial mt-2 text-3xl font-extrabold sm:text-4xl">
              What we handle — so nothing falls between DMs.
            </h2>

            <ol className="mt-7 divide-y divide-ivory/15">
              {service.scopeItems.map((item, idx) => (
                <li key={item.title} className="flex gap-4 py-4">
                  <span
                    className="font-mono text-sm font-extrabold"
                    style={{ color: family.color }}
                  >
                    0{idx + 1}
                  </span>
                  <div>
                    <h3 className="font-editorial text-lg font-extrabold text-ivory">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-ivory/75">
                      {item.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="mt-6 flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/process/"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-citron underline underline-offset-4"
              >
                <span>Inspect our Campaign process</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-8 lg:col-span-5">
            <div>
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-ink-muted">
                Straight answers
              </span>
              <h2 className="font-editorial mt-2 mb-5 text-3xl font-extrabold text-ink">
                Before you brief us
              </h2>
              <ServiceFaqAccordion faqs={service.faqs} accentColor={family.color} />
            </div>

            <div className="rounded-2xl border-2 border-ink bg-ivory-deep p-5">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-ink-muted">
                Built for
              </span>
              <ul className="mt-3 space-y-2 text-sm text-ink">
                {service.suitsWho.map((s) => (
                  <li key={s} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-tangerine" aria-hidden="true" />
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Closing CTA Banner + Adjacent Service */}
      <section className="mx-auto max-w-[1380px] px-4 pb-20 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-12">
          <div
            style={{ backgroundColor: family.color, color: family.inkOnColor }}
            className="flex flex-col justify-between gap-6 rounded-3xl border-2 border-ink p-7 shadow-[6px_6px_0_#141311] sm:p-10 lg:col-span-8"
          >
            <div>
              <span className="font-mono text-xs font-bold uppercase tracking-wider">
                Next step · {service.name}
              </span>
              <h2 className="font-editorial mt-2 text-3xl font-extrabold leading-tight sm:text-5xl">
                Let’s make something people send to their group chat.
              </h2>
            </div>
            <div>
              <Link
                href={`/contact/?service=${service.slug}`}
                className="inline-flex min-h-[54px] items-center gap-2 rounded-full bg-ink px-7 py-3 text-base font-extrabold text-ivory hover:bg-ultramarine"
              >
                <span>{service.ctaLabel}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {adjacent && (
            <Link
              href={`/services/${adjacent.slug}/`}
              className="group flex flex-col justify-between rounded-3xl border-2 border-ink bg-ivory p-7 transition-colors hover:bg-citron/35 lg:col-span-4"
            >
              <div>
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-ink-muted">
                  Next in studio · {adjacent.number}
                </span>
                <h3 className="font-editorial mt-2 text-2xl font-extrabold text-ink">
                  {adjacent.name}
                </h3>
                <p className="mt-2 text-sm text-ink-muted">{adjacent.shortDesc}</p>
              </div>
              <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-ink">
                <span>Flip to {adjacent.name}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </Link>
          )}
        </div>
      </section>
    </div>
  );
}
