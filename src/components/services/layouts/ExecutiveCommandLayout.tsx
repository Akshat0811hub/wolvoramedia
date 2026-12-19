import React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, CheckCircle2, Sparkles } from "lucide-react";
import type { ServiceFamily, ServiceItem } from "@/data/services";
import { EditorialHeadline } from "@/components/EditorialHeadline";
import { EditorialImage } from "@/components/EditorialImage";
import { WolvoraLogo } from "@/components/WolvoraLogo";
import { ServiceDemoRouter } from "@/components/services/ServiceDemoRouter";
import { ServiceFaqAccordion } from "@/components/services/ServiceFaqAccordion";

interface LayoutProps {
  service: ServiceItem;
  family: ServiceFamily;
  adjacent?: ServiceItem;
}

const COMMAND_BADGES: Record<string, string[]> = {
  "applicant-tracking-systems": [
    "Human-led hiring decisions",
    "Role-scoped permissions",
    "Live recruiter task lists",
  ],
  "company-dashboards": [
    "1 Monday table · 3 roles",
    "Click any KPI to see owners",
    "Consistent date ranges",
  ],
  "sales-purchase-tracking": [
    "0 → 24 → 18 cartons live",
    "Source document on every row",
    "Phone-ready stockroom controls",
  ],
};

/**
 * ARCHETYPE F — Executive Control Room & Modular Data Spread
 * High-contrast Citron (#DFFF59) + Near-Black command spread with floating metric badges,
 * full-width interactive dashboard stage & two-track Day-1 ownership matrix.
 */
export function ExecutiveCommandLayout({
  service,
  family,
  adjacent,
}: LayoutProps) {
  const badges = COMMAND_BADGES[service.slug] || [
    "Consistent sample data",
    "Role-based views",
    "Clean CSV exports",
  ];

  return (
    <div>
      {/* High-Contrast Citron Command Header */}
      <section className="border-b-2 border-ink bg-citron py-12 text-ink lg:py-16">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <Link
              href={`/services/?family=${family.id}`}
              className="inline-flex items-center gap-1.5 rounded-full border-2 border-ink bg-ivory px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-ink hover:bg-ink hover:text-ivory"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{family.name}</span>
            </Link>
            <span className="rounded-full bg-ink px-3.5 py-1 font-mono text-xs font-bold uppercase tracking-wider text-citron">
              System {service.number} / 18
            </span>
          </div>

          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="inline-flex items-center gap-1.5 rounded-md bg-ink px-3 py-1 font-mono text-xs font-bold uppercase tracking-wider text-ivory">
                <Sparkles className="h-3.5 w-3.5 text-citron" aria-hidden="true" />
                <span>{service.name}</span>
              </p>

              <EditorialHeadline
                text={service.headline}
                italicWord={service.italicWord}
                as="h1"
                className="mt-4 text-4xl font-extrabold leading-[0.98] text-ink sm:text-6xl lg:text-[4.2rem]"
              />

              <p className="measure-prose mt-4 text-lg font-medium leading-relaxed text-ink/85 sm:text-xl">
                {service.promise}
              </p>

              {/* Floating operational callout pills */}
              <div className="mt-6 flex flex-wrap gap-2">
                {badges.map((b) => (
                  <span
                    key={b}
                    className="rounded-full border-2 border-ink bg-ivory px-3.5 py-1 font-mono text-xs font-bold text-ink"
                  >
                    {b}
                  </span>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href={`/contact/?service=${service.slug}`}
                  className="inline-flex min-h-[54px] items-center gap-2 rounded-full border-2 border-ink bg-ink px-7 py-3 text-base font-extrabold text-ivory shadow-[5px_5px_0_#FF681D] hover:bg-ultramarine"
                >
                  <span>{service.ctaLabel}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a
                  href="#command-stage"
                  className="inline-flex min-h-[48px] items-center rounded-full border-2 border-ink bg-ivory px-5 py-2 text-sm font-bold text-ink hover:bg-ink hover:text-citron"
                >
                  Open live interactive dashboard ↓
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border-2 border-ink bg-ivory p-3 shadow-[10px_10px_0_#141311]">
                <img
                  src={service.heroImage}
                  alt={service.heroAlt}
                  width={1600}
                  height={1200}
                  loading="eager"
                  fetchPriority="high"
                  className="aspect-[4/3] w-full rounded-xl border border-ink/15 object-cover"
                />
                <p className="mt-2.5 px-1 text-xs leading-snug text-ink-muted">
                  {service.heroCaption}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Full-Width Elevated Command Stage */}
      <section
        id="command-stage"
        className="mx-auto max-w-[1380px] px-4 py-16 sm:px-6 lg:px-8"
      >
        <div className="mb-7 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-ink-muted">
              Interactive live command board
            </span>
            <h2 className="font-editorial mt-1.5 text-3xl font-extrabold text-ink sm:text-5xl">
              Use the controls right here.
            </h2>
          </div>
          <p className="max-w-md text-sm text-ink-muted">{service.previewLine}</p>
        </div>

        <ServiceDemoRouter slug={service.slug} />
      </section>

      {/* Two-Track Ownership Matrix: What Wolvora Builds vs What Your Team Owns */}
      <section className="border-y-2 border-ink bg-ivory-deep/65 py-16">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="rounded-3xl border-2 border-ink bg-ivory p-6 sm:p-8 lg:col-span-7">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-ultramarine">
                Track A · What Wolvora maps &amp; builds (Editable)
              </span>
              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                {service.scopeItems.map((item, idx) => (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-ink/15 bg-ivory-deep/55 p-4"
                  >
                    <span className="font-mono text-xs font-extrabold text-tangerine">
                      0{idx + 1}
                    </span>
                    <h3 className="font-editorial mt-1.5 text-lg font-extrabold text-ink">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-ink-muted">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-3xl border-2 border-ink bg-ink p-6 text-ivory sm:p-8 lg:col-span-5">
              <div>
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-citron">
                  Track B · Who this transforms on Day 1
                </span>
                <h2 className="font-editorial mt-2 text-2xl font-extrabold sm:text-3xl">
                  Built for calm Monday decisions.
                </h2>
                <ul className="mt-5 space-y-3.5 text-sm leading-relaxed text-ivory/85">
                  {service.suitsWho.map((pt) => (
                    <li key={pt} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-citron"
                        aria-hidden="true"
                      />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 border-t border-ivory/15 pt-5">
                <Link
                  href="/process/"
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-citron underline underline-offset-4"
                >
                  <span>Inspect handover &amp; acceptance checks</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Proof Gallery + FAQs + Dark Closing Stamp */}
      <section className="mx-auto max-w-[1380px] px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-2">
          <EditorialImage
            src={service.detailImage}
            alt={service.detailAlt}
            caption={service.detailCaption}
            proofCode="SOURCE EVIDENCE"
          />
          <EditorialImage
            src={service.deliverableImage}
            alt={service.deliverableAlt}
            caption={service.deliverableCaption}
            proofCode="REPORTING VIEW"
          />
        </div>

        <div className="mt-14 max-w-3xl">
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-ink-muted">
            Practical answers
          </span>
          <h2 className="font-editorial mt-1.5 mb-5 text-3xl font-extrabold text-ink">
            Common questions on {service.name}
          </h2>
          <ServiceFaqAccordion faqs={service.faqs} accentColor="#DFFF59" />
        </div>

        {/* Closing stamp featuring official Wolvora wolf badge */}
        <div className="mt-14 grid items-center gap-6 rounded-3xl border-2 border-ink bg-ink p-7 text-ivory sm:p-10 lg:grid-cols-12">
          <div className="flex items-center gap-5 lg:col-span-8">
            <WolvoraLogo variant="mark" inverted className="hidden shrink-0 sm:inline-flex" />
            <div>
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-citron">
                {service.name}
              </span>
              <h2 className="font-editorial mt-1 text-2xl font-extrabold sm:text-4xl">
                Ready to run the business from one honest place?
              </h2>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
            <Link
              href={`/contact/?service=${service.slug}`}
              className="inline-flex min-h-[52px] items-center gap-2 rounded-full bg-citron px-6 py-2.5 text-sm font-extrabold text-ink hover:bg-tangerine"
            >
              <span>{service.ctaLabel}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            {adjacent && (
              <Link
                href={`/services/${adjacent.slug}/`}
                className="inline-flex min-h-[48px] items-center rounded-full border border-ivory/35 px-4 py-2 text-xs font-bold text-ivory hover:bg-ivory hover:text-ink"
              >
                Next: {adjacent.name} →
              </Link>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
