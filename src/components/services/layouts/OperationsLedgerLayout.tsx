import React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, FileSpreadsheet, CheckCircle2 } from "lucide-react";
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

const RETIRED_SHEETS: Record<string, string> = {
  "software-development": "Approvals_FINAL_v9_DO_NOT_EDIT.xlsx",
  "workflow-automations": "CopyPaste_Leads_WhatsApp_Dump.csv",
  "crm-development": "Enquiries_Master_2026_Shared_v4.xlsx",
};

/**
 * ARCHETYPE E — Tactile Operations Desk & Paper Ledger
 * Built for founders retiring messy spreadsheets: graph-paper canvas,
 * struck-through retired filename tag, brutalist workbench & 3-column newspaper scope.
 */
export function OperationsLedgerLayout({
  service,
  family,
  adjacent,
}: LayoutProps) {
  const retiredFile =
    RETIRED_SHEETS[service.slug] || "Operations_Tracker_FINAL_v6.xlsx";

  return (
    <div className="ledger-grid">
      {/* Problem-First Operations Desk Hero */}
      <section className="mx-auto max-w-[1380px] px-4 pt-10 pb-14 sm:px-6 lg:px-8 lg:pt-14">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <Link
            href={`/services/?family=${family.id}`}
            className="inline-flex items-center gap-1.5 rounded-full border-2 border-ink bg-ivory px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-ink hover:bg-citron"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{family.name}</span>
          </Link>

          {/* Playful struck-through retired spreadsheet tag */}
          <span className="inline-flex items-center gap-2 rounded-full border border-ink/25 bg-ivory px-3.5 py-1 font-mono text-xs text-ink-muted">
            <FileSpreadsheet className="h-3.5 w-3.5 text-tangerine" aria-hidden="true" />
            <span>Retiring:</span>
            <del className="font-bold text-ink">{retiredFile}</del>
          </span>
        </div>

        <div className="grid items-center gap-10 rounded-3xl border-2 border-ink bg-ivory p-6 shadow-[10px_10px_0_#141311] sm:p-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span
              className="inline-block rounded-md border border-ink px-3 py-1 font-mono text-xs font-extrabold uppercase tracking-wider"
              style={{ backgroundColor: family.color, color: family.inkOnColor }}
            >
              {service.name}
            </span>

            <EditorialHeadline
              text={service.headline}
              italicWord={service.italicWord}
              as="h1"
              className="mt-4 text-4xl font-extrabold leading-[0.98] text-ink sm:text-5xl lg:text-[4rem]"
            />

            <p className="measure-prose mt-4 text-lg leading-relaxed text-ink-muted">
              {service.promise}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <Link
                href={`/contact/?service=${service.slug}`}
                className="inline-flex min-h-[54px] items-center gap-2 rounded-full border-2 border-ink bg-citron px-7 py-3 text-base font-extrabold text-ink shadow-[4px_4px_0_#141311] hover:bg-tangerine"
              >
                <span>{service.ctaLabel}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href="#operations-workbench"
                className="text-sm font-bold text-ink underline decoration-ultramarine decoration-2 underline-offset-4 hover:text-ultramarine"
              >
                Test the live workflow below ↓
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border-2 border-ink bg-ivory-deep">
              <img
                src={service.heroImage}
                alt={service.heroAlt}
                width={1600}
                height={1200}
                loading="eager"
                fetchPriority="high"
                className="aspect-[4/3] w-full object-cover"
              />
              <p className="border-t border-ink/15 bg-ivory px-4 py-2.5 font-mono text-[11px] text-ink-muted">
                {service.heroCaption}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Raised Brutalist Paper-Ledger Interactive Workbench */}
      <section
        id="operations-workbench"
        className="mx-auto max-w-[1380px] px-4 pb-16 sm:px-6 lg:px-8"
      >
        <div className="rounded-3xl border-2 border-ink bg-ink p-4 shadow-[8px_8px_0_#DFFF59] sm:p-7">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-2 px-1 text-ivory">
            <div>
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-citron">
                Interactive operations desk · Try it now
              </span>
              <h2 className="font-editorial mt-1 text-2xl font-extrabold sm:text-3xl">
                {service.previewLine}
              </h2>
            </div>
            <span className="rounded-full bg-ivory/15 px-3 py-1 font-mono text-[11px] text-ivory">
              Runs locally · Zero login required
            </span>
          </div>

          <div className="text-ink">
            <ServiceDemoRouter slug={service.slug} />
          </div>
        </div>
      </section>

      {/* Newspaper-Style Editorial Scope Columns */}
      <section className="border-y-2 border-ink bg-ivory py-16">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="mb-10 grid items-end gap-4 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-ink-muted">
                Editable system scope
              </span>
              <h2 className="font-editorial mt-2 text-3xl font-extrabold text-ink sm:text-5xl">
                Built around how your team actually works.
              </h2>
            </div>
            <div className="lg:col-span-5 lg:text-right">
              <Link
                href="/process/"
                className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider text-ultramarine underline underline-offset-4"
              >
                <span>See 5-stage Build process</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="grid gap-8 border-y-2 border-ink py-8 md:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-ink/20">
            {service.scopeItems.map((item, idx) => (
              <div key={item.title} className="lg:px-5 lg:first:pl-0 lg:last:pr-0">
                <span className="font-mono text-xs font-extrabold text-ultramarine">
                  SECTION 0{idx + 1}
                </span>
                <h3 className="font-editorial mt-2 text-xl font-extrabold text-ink">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>

          {/* Who it suits horizontal callout */}
          <div className="mt-8 rounded-2xl border-2 border-ink bg-citron/45 p-6">
            <span className="font-mono text-xs font-extrabold uppercase tracking-wider text-ink">
              Who replaces spreadsheets with {service.name}
            </span>
            <div className="mt-3 grid gap-4 md:grid-cols-3">
              {service.suitsWho.map((pt) => (
                <p key={pt} className="flex items-start gap-2 text-sm font-semibold text-ink">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{pt}</span>
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Proof Diptych + FAQ + Closing Citron Banner */}
      <section className="mx-auto max-w-[1380px] px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-2">
          <EditorialImage
            src={service.detailImage}
            alt={service.detailAlt}
            caption={service.detailCaption}
            proofCode="WORKFLOW DETAIL"
          />
          <EditorialImage
            src={service.deliverableImage}
            alt={service.deliverableAlt}
            caption={service.deliverableCaption}
            proofCode="SHIPPED SYSTEM"
          />
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="font-editorial mb-5 text-3xl font-extrabold text-ink">
              Questions founders ask first
            </h2>
            <ServiceFaqAccordion faqs={service.faqs} accentColor="#DFFF59" />
          </div>

          <div className="flex flex-col justify-between gap-5 lg:col-span-5">
            <div className="rounded-3xl border-2 border-ink bg-citron p-7 shadow-[6px_6px_0_#141311]">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-ink">
                Send us the spreadsheet
              </span>
              <h3 className="font-editorial mt-2 text-3xl font-extrabold leading-tight text-ink">
                Show us the manual step you want gone.
              </h3>
              <Link
                href={`/contact/?service=${service.slug}`}
                className="mt-6 inline-flex min-h-[52px] items-center gap-2 rounded-full bg-ink px-6 py-2.5 text-sm font-extrabold text-ivory hover:bg-ultramarine"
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
                    Related system · {adjacent.number}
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
