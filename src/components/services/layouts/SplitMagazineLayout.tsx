import React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from "lucide-react";
import type { ServiceFamily, ServiceItem } from "@/data/services";
import { EditorialHeadline } from "@/components/EditorialHeadline";
import { EditorialImage } from "@/components/EditorialImage";
import { ServiceDemoRouter } from "@/components/services/ServiceDemoRouter";
import { ServiceFaqAccordion } from "@/components/services/ServiceFaqAccordion";

interface LayoutProps {
  service: ServiceItem;
  family: ServiceFamily;
  adjacent?: ServiceItem;
}

/**
 * ARCHETYPE C — Editorial Split Magazine & Sticky Index
 * Oversized masthead with giant outlined service numeral, full-bleed 50/50 split fold,
 * and sticky left editorial index beside scrolling interactive & proof column.
 */
export function SplitMagazineLayout({ service, family, adjacent }: LayoutProps) {
  return (
    <div>
      {/* Oversized Editorial Masthead Fold */}
      <section className="border-b-2 border-ink bg-ivory">
        <div className="mx-auto max-w-[1380px] px-4 pt-8 pb-10 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/15 pb-4">
            <Link
              href={`/services/?family=${family.id}`}
              className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-ink hover:text-ultramarine"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{family.name}</span>
            </Link>
            <span className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-ink-muted">
              Editorial Feature · {service.name}
            </span>
          </div>

          <div className="mt-6 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-4xl">
              <p className="font-mono text-xs font-bold uppercase tracking-[0.15em] text-tangerine">
                {service.name}
              </p>
              <EditorialHeadline
                text={service.headline}
                italicWord={service.italicWord}
                as="h1"
                className="mt-2 text-4xl font-extrabold leading-[0.98] text-ink sm:text-6xl lg:text-[4.5rem]"
              />
            </div>

            <span
              aria-hidden="true"
              className="outline-numeral hidden font-editorial text-[7rem] font-extrabold leading-none text-ink/25 select-none lg:block"
            >
              {service.number}
            </span>
          </div>
        </div>

        {/* 50/50 Full-Bleed Colour Block + Photograph Band */}
        <div className="grid border-t-2 border-ink lg:grid-cols-2">
          <div
            style={{ backgroundColor: family.color, color: family.inkOnColor }}
            className="flex flex-col justify-between p-6 sm:p-10 lg:p-14"
          >
            <p className="measure-prose text-xl font-semibold leading-relaxed sm:text-2xl">
              {service.promise}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href={`/contact/?service=${service.slug}`}
                className="inline-flex min-h-[54px] items-center gap-2 rounded-full border-2 border-ink bg-ink px-7 py-3 text-base font-extrabold text-ivory shadow-[4px_4px_0_#FFF5E7] hover:bg-ultramarine"
              >
                <span>{service.ctaLabel}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href="#magazine-interactive"
                className="text-sm font-extrabold underline decoration-2 underline-offset-4"
              >
                Jump to live example ↓
              </a>
            </div>
          </div>

          <div className="relative bg-ivory-deep">
            <img
              src={service.heroImage}
              alt={service.heroAlt}
              width={1600}
              height={1200}
              loading="eager"
              fetchPriority="high"
              className="aspect-[4/3] h-full w-full object-cover"
            />
            <span className="absolute right-4 bottom-4 rounded-lg bg-ink/85 px-3 py-1.5 font-mono text-[11px] text-ivory">
              {service.heroCaption}
            </span>
          </div>
        </div>
      </section>

      {/* Sticky Left Brief Rail + Scrolling Editorial Story */}
      <section className="mx-auto max-w-[1380px] px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-12">
          {/* Left sticky editorial index */}
          <aside className="space-y-6 lg:sticky lg:top-24 lg:col-span-4">
            <div className="rounded-2xl border-2 border-ink bg-ivory-deep/75 p-6">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-ink-muted">
                Who chooses {service.name}
              </span>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-ink">
                {service.suitsWho.map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-tangerine"
                      aria-hidden="true"
                    />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 border-t border-ink/15 pt-5 space-y-3">
                <Link
                  href={`/contact/?service=${service.slug}`}
                  className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-extrabold text-ivory hover:bg-ultramarine"
                >
                  <span>{service.ctaLabel}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/process/"
                  className="block text-center text-xs font-bold text-ink underline underline-offset-4 hover:text-ultramarine"
                >
                  See stage-by-stage Campaign process
                </Link>
              </div>
            </div>
          </aside>

          {/* Right scrolling magazine story */}
          <div className="space-y-14 lg:col-span-8">
            <div id="magazine-interactive" className="scroll-mt-24">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-tangerine">
                01 · Interactive studio model
              </span>
              <h2 className="font-editorial mt-1.5 mb-5 text-3xl font-extrabold text-ink">
                Test the approach before you brief it
              </h2>
              <ServiceDemoRouter slug={service.slug} />
            </div>

            {/* Editorial numbered scope chapters */}
            <div className="border-t border-ink/15 pt-10">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-ink-muted">
                02 · Scope chapters (Editable)
              </span>
              <h2 className="font-editorial mt-1.5 text-3xl font-extrabold text-ink">
                How we run it on the ground
              </h2>

              <div className="mt-6 divide-y divide-ink/15">
                {service.scopeItems.map((item, idx) => (
                  <div key={item.title} className="py-5">
                    <div className="flex items-baseline gap-3">
                      <span
                        className="font-editorial text-2xl font-extrabold"
                        style={{ color: family.color }}
                      >
                        0{idx + 1}
                      </span>
                      <h3 className="font-editorial text-xl font-extrabold text-ink">
                        {item.title}
                      </h3>
                    </div>
                    <p className="measure-prose mt-1.5 pl-9 text-base text-ink-muted">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Visual proof plates */}
            <div className="grid gap-6 border-t border-ink/15 pt-10 sm:grid-cols-2">
              <EditorialImage
                src={service.detailImage}
                alt={service.detailAlt}
                caption={service.detailCaption}
                proofCode="DETAIL PLATE"
              />
              <EditorialImage
                src={service.deliverableImage}
                alt={service.deliverableAlt}
                caption={service.deliverableCaption}
                proofCode="DELIVERABLE"
              />
            </div>

            {/* Ruled Q&A */}
            <div className="border-t border-ink/15 pt-10">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-ink-muted">
                03 · Common questions
              </span>
              <h2 className="font-editorial mt-1.5 mb-5 text-3xl font-extrabold text-ink">
                Good to know up front
              </h2>
              <ServiceFaqAccordion faqs={service.faqs} accentColor={family.color} />
            </div>

            {/* Next service editorial card */}
            {adjacent && (
              <Link
                href={`/services/${adjacent.slug}/`}
                className="group flex flex-col justify-between gap-4 rounded-2xl border-2 border-ink bg-ivory-deep p-6 transition-colors hover:bg-citron/45 sm:flex-row sm:items-center"
              >
                <div>
                  <span className="font-mono text-xs font-bold uppercase tracking-wider text-ink-muted">
                    Read next · Service {adjacent.number}
                  </span>
                  <h3 className="font-editorial mt-1 text-2xl font-extrabold text-ink group-hover:text-ultramarine">
                    {adjacent.name}
                  </h3>
                  <p className="mt-1 text-sm text-ink-muted">{adjacent.shortDesc}</p>
                </div>
                <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-ink bg-ivory text-ink group-hover:bg-ink group-hover:text-citron">
                  <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
                </span>
              </Link>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
