import React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, CheckCircle2, Layers } from "lucide-react";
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
 * ARCHETYPE D — Swiss Blueprint & Bento Engineering Studio
 * Deep ultramarine blueprint grid hero, asymmetric bento visual gallery,
 * connected 4-step pipeline rail & crisp engineering spec sheet.
 */
export function SwissBlueprintLayout({ service, family, adjacent }: LayoutProps) {
  return (
    <div>
      {/* Deep Ultramarine Architectural Blueprint Hero */}
      <section
        data-surface="ultramarine"
        className="blueprint-grid border-b-2 border-ink bg-ultramarine py-12 text-ivory lg:py-18"
      >
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-ivory/20 pb-4">
            <Link
              href={`/services/?family=${family.id}`}
              className="inline-flex items-center gap-1.5 rounded-full border border-ivory/35 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-ivory hover:bg-citron hover:text-ink"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{family.name}</span>
            </Link>
            <span className="rounded bg-citron px-2.5 py-1 font-mono text-xs font-extrabold uppercase tracking-wider text-ink">
              SPEC {service.number} · SWISS BLUEPRINT
            </span>
          </div>

          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-md border border-ivory/30 bg-ivory/10 px-3 py-1 font-mono text-xs font-bold uppercase tracking-wider text-citron">
                <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{service.name}</span>
              </div>

              <EditorialHeadline
                text={service.headline}
                italicWord={service.italicWord}
                as="h1"
                className="mt-4 text-4xl font-extrabold leading-[0.98] text-ivory sm:text-6xl lg:text-[4.2rem]"
              />

              <p className="measure-prose mt-5 text-lg leading-relaxed text-ivory/85 sm:text-xl">
                {service.promise}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href={`/contact/?service=${service.slug}`}
                  className="inline-flex min-h-[54px] items-center gap-2 rounded-full border-2 border-ink bg-citron px-7 py-3 text-base font-extrabold text-ink shadow-[5px_5px_0_#141311] hover:bg-tangerine"
                >
                  <span>{service.ctaLabel}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a
                  href="#blueprint-bento"
                  className="inline-flex min-h-[48px] items-center rounded-full border border-ivory/40 px-5 py-2 text-sm font-bold text-ivory hover:bg-ivory hover:text-ink"
                >
                  Inspect interactive studio ↓
                </a>
              </div>
            </div>

            {/* Framed architectural proof card */}
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border-2 border-ink bg-ivory p-2.5 shadow-[8px_8px_0_#141311]">
                <img
                  src={service.heroImage}
                  alt={service.heroAlt}
                  width={1600}
                  height={1200}
                  loading="eager"
                  fetchPriority="high"
                  className="aspect-[4/3] w-full rounded-xl border border-ink/15 object-cover"
                />
                <div className="mt-2 flex items-center justify-between gap-2 px-1.5 py-1 text-xs text-ink-muted">
                  <span>{service.heroCaption}</span>
                  <span className="shrink-0 font-mono font-bold text-ultramarine">
                    01/03
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Asymmetric Swiss Bento Gallery + Live Interactive Demo */}
      <section
        id="blueprint-bento"
        className="mx-auto max-w-[1380px] px-4 py-16 sm:px-6 lg:px-8"
      >
        <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-ultramarine">
              Live interactive workbench
            </span>
            <h2 className="font-editorial mt-1.5 text-3xl font-extrabold text-ink sm:text-5xl">
              Try it directly — no slide deck required.
            </h2>
          </div>
          <p className="max-w-sm text-sm text-ink-muted">{service.previewLine}</p>
        </div>

        <ServiceDemoRouter slug={service.slug} />

        {/* Asymmetric Bento Photo & Audience Fit Grid */}
        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          <figure className="overflow-hidden rounded-2xl border-2 border-ink bg-ivory lg:col-span-5">
            <img
              src={service.detailImage}
              alt={service.detailAlt}
              width={1600}
              height={1200}
              loading="lazy"
              className="aspect-[4/3] w-full object-cover"
            />
            <figcaption className="border-t border-ink/15 p-4 text-xs leading-snug text-ink-muted">
              <strong className="mr-1.5 font-mono text-ultramarine">02 · DETAIL</strong>
              {service.detailCaption}
            </figcaption>
          </figure>

          <div className="flex flex-col justify-between rounded-2xl border-2 border-ink bg-citron p-6 lg:col-span-3">
            <div>
              <span className="font-mono text-xs font-extrabold uppercase tracking-wider text-ink">
                Best suited for
              </span>
              <ul className="mt-4 space-y-3 text-sm font-semibold leading-snug text-ink">
                {service.suitsWho.map((s) => (
                  <li key={s} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            </div>
            <Link
              href="/process/"
              className="mt-5 inline-flex items-center gap-1 text-xs font-extrabold uppercase tracking-wider text-ink underline underline-offset-4"
            >
              <span>Inspect our Build track</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <figure className="overflow-hidden rounded-2xl border-2 border-ink bg-ivory lg:col-span-4">
            <img
              src={service.deliverableImage}
              alt={service.deliverableAlt}
              width={1600}
              height={1200}
              loading="lazy"
              className="aspect-[4/3] w-full object-cover"
            />
            <figcaption className="border-t border-ink/15 p-4 text-xs leading-snug text-ink-muted">
              <strong className="mr-1.5 font-mono text-ultramarine">03 · SHIPPED</strong>
              {service.deliverableCaption}
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Connected 4-Stage Pipeline Rail */}
      <section className="border-y-2 border-ink bg-ivory-deep/75 py-16">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-ultramarine">
                Architecture &amp; scope pipeline
              </span>
              <h2 className="font-editorial mt-1.5 text-3xl font-extrabold text-ink sm:text-4xl">
                Four clean milestones from audit to handover
              </h2>
            </div>
            <span className="font-mono text-xs text-ink-muted">
              Editable proposal · Commercial terms confirmed per scope
            </span>
          </div>

          <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {service.scopeItems.map((item, idx) => (
              <li
                key={item.title}
                className="relative flex flex-col justify-between rounded-2xl border-2 border-ink bg-ivory p-5 shadow-[4px_4px_0_#2848E8]"
              >
                <div>
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-ultramarine font-mono text-xs font-extrabold text-citron">
                    0{idx + 1}
                  </span>
                  <h3 className="font-editorial mt-4 text-lg font-extrabold text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {item.detail}
                  </p>
                </div>
                <span className="mt-4 block border-t border-ink/10 pt-2.5 font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                  Stage 0{idx + 1} sign-off gate
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Compact Technical Q&A + Closing Blueprint CTA */}
      <section className="mx-auto max-w-[1380px] px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-ink-muted">
              Technical &amp; practical Q&amp;A
            </span>
            <h2 className="font-editorial mt-1.5 mb-5 text-3xl font-extrabold text-ink">
              Straight answers on {service.name}
            </h2>
            <ServiceFaqAccordion faqs={service.faqs} accentColor="#DFFF59" />
          </div>

          <div className="flex flex-col justify-between gap-6 lg:col-span-5">
            <div
              data-surface="ultramarine"
              className="blueprint-grid rounded-3xl border-2 border-ink bg-ultramarine p-7 text-ivory shadow-[6px_6px_0_#141311]"
            >
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-citron">
                Start with {service.name}
              </span>
              <h3 className="font-editorial mt-2 text-3xl font-extrabold leading-tight">
                Ready for a cleaner, faster build?
              </h3>
              <p className="mt-2 text-sm text-ivory/85">
                Opening the brief pre-selects {service.name} and asks what stack
                or spreadsheet you’re working with today.
              </p>
              <Link
                href={`/contact/?service=${service.slug}`}
                className="mt-6 inline-flex min-h-[52px] items-center gap-2 rounded-full border-2 border-ink bg-citron px-6 py-2.5 text-sm font-extrabold text-ink hover:bg-tangerine"
              >
                <span>{service.ctaLabel}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            {adjacent && (
              <Link
                href={`/services/${adjacent.slug}/`}
                className="group flex items-center justify-between rounded-2xl border-2 border-ink bg-ivory p-5 hover:bg-ivory-deep"
              >
                <div>
                  <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-ink-muted">
                    Adjacent service · {adjacent.number}
                  </span>
                  <span className="mt-0.5 block font-editorial text-lg font-extrabold text-ink group-hover:text-ultramarine">
                    {adjacent.name}
                  </span>
                </div>
                <ArrowUpRight className="h-5 w-5 text-ink" aria-hidden="true" />
              </Link>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
