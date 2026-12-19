import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, CheckCircle2, Play } from "lucide-react";
import {
  SERVICES,
  getFamilyById,
  getServiceBySlug,
} from "@/data/services";
import { EditorialHeadline } from "@/components/EditorialHeadline";
import { EditorialImage } from "@/components/EditorialImage";
import { ServiceDemoRouter } from "@/components/services/ServiceDemoRouter";

export function generateStaticParams() {
  return SERVICES.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return { title: "Service not found" };

  return {
    title: `${service.name} — ${service.headline}`,
    description: service.promise,
    openGraph: {
      title: `${service.name} | Wolvora Media`,
      description: service.promise,
      images: [{ url: service.heroImage, alt: service.heroAlt }],
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const family = getFamilyById(service.familyId);
  const adjacent = getServiceBySlug(service.adjacentSlug);
  const isDarkBand = family.inkOnColor === "#FFF5E7";

  return (
    <div>
      {/* Dominant family-coloured magazine opening spread */}
      <section
        data-surface={isDarkBand ? "ultramarine" : undefined}
        style={{ backgroundColor: family.color, color: family.inkOnColor }}
        className="border-b-2 border-ink py-10 lg:py-16"
      >
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <Link
              href={`/services/?family=${family.id}`}
              className="inline-flex items-center gap-1.5 rounded-full border border-current/30 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider hover:bg-ink hover:text-ivory"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {family.name} ({family.index})
              </span>
            </Link>
            <span className="font-mono text-xs font-bold uppercase tracking-wider opacity-85 tabular-nums">
              Service {service.number} / 18
            </span>
          </div>

          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              {/* Visibly display the service name right above its headline */}
              <p className="inline-block rounded-md border border-current/25 bg-current/10 px-3 py-1 font-mono text-xs font-bold uppercase tracking-[0.12em]">
                {service.name}
              </p>

              <EditorialHeadline
                text={service.headline}
                italicWord={service.italicWord}
                as="h1"
                className="mt-4 text-4xl leading-[1.02] font-extrabold sm:text-5xl lg:text-[3.75rem]"
              />

              <p className="measure-prose mt-5 text-lg leading-relaxed opacity-92 sm:text-xl">
                {service.promise}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <Link
                  href={`/contact/?service=${service.slug}`}
                  className={`inline-flex min-h-[52px] items-center gap-2 rounded-full border-2 border-ink px-6 py-3 text-base font-extrabold shadow-[4px_4px_0_#141311] transition-colors ${
                    isDarkBand
                      ? "bg-citron text-ink hover:bg-tangerine"
                      : "bg-ink text-ivory hover:bg-ultramarine"
                  }`}
                >
                  <span>{service.ctaLabel}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>

                <a
                  href="#interactive-example"
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-full border-2 border-current/35 px-4 py-2 text-sm font-bold hover:bg-ink hover:text-ivory"
                >
                  <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                  <span>Try the interactive example</span>
                </a>
              </div>
            </div>

            {/* Hero scene visual */}
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border-2 border-ink bg-ivory shadow-[8px_8px_0_#141311]">
                <img
                  src={service.heroImage}
                  srcSet={`${service.heroImage.replace(/\.webp$/, "-sm.webp")} 720w, ${service.heroImage} 1600w`}
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  alt={service.heroAlt}
                  width={1600}
                  height={1200}
                  loading="eager"
                  decoding="sync"
                  fetchPriority="high"
                  className="aspect-[4/3] w-full object-cover"
                />
                <p className="border-t border-ink/15 bg-ivory px-4 py-3 text-xs leading-snug text-ink-muted">
                  {service.heroCaption}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive working example */}
      <section
        id="interactive-example"
        aria-labelledby="demo-heading"
        className="mx-auto max-w-[1380px] px-4 py-14 sm:px-6 lg:px-8 lg:py-18"
      >
        <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted">
              Press play · Interactive studio example
            </span>
            <h2
              id="demo-heading"
              className="font-editorial mt-1.5 text-2xl font-extrabold text-ink sm:text-4xl"
            >
              See how {service.name} works in practice.
            </h2>
          </div>
          <span className="font-mono text-xs text-ink-muted">
            Studio concept · Interactive live HTML
          </span>
        </div>

        <ServiceDemoRouter slug={service.slug} />
      </section>

      {/* Complementary detail & deliverable visuals */}
      <section
        aria-label="Detail and deliverable photography"
        className="border-y border-ink/12 bg-ivory-deep/55 py-14"
      >
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="mb-6 flex items-center justify-between">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted">
              Proof sheet · Detail &amp; deliverable
            </span>
            <span className="font-mono text-xs text-ink-muted">
              Frames 02 &amp; 03
            </span>
          </div>
          <div className="grid gap-8 md:grid-cols-2">
            <EditorialImage
              src={service.detailImage}
              alt={service.detailAlt}
              caption={service.detailCaption}
              proofCode="FRAME 02 · DETAIL"
            />
            <EditorialImage
              src={service.deliverableImage}
              alt={service.deliverableAlt}
              caption={service.deliverableCaption}
              proofCode="FRAME 03 · DELIVERABLE"
            />
          </div>
        </div>
      </section>

      {/* Scope proposal & Who it suits */}
      <section className="mx-auto max-w-[1380px] px-4 py-14 sm:px-6 lg:px-8 lg:py-18">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Editable scope proposal */}
          <div className="lg:col-span-7">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted">
              Editable scope proposal
            </span>
            <h2 className="font-editorial mt-2 text-3xl font-extrabold text-ink">
              What a typical engagement covers
            </h2>
            <p className="measure-prose mt-2 text-sm text-ink-muted">
              Every block below is modular — we confirm exact scope, cadence and
              commercial terms together after reviewing your brief.
            </p>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {service.scopeItems.map((item, idx) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-ink/20 bg-ivory-deep/55 p-5"
                >
                  <span
                    className="inline-block rounded px-2 py-0.5 font-mono text-[11px] font-bold"
                    style={{
                      backgroundColor: family.color,
                      color: family.inkOnColor,
                    }}
                  >
                    0{idx + 1}
                  </span>
                  <h3 className="font-editorial mt-2.5 text-lg font-extrabold text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Who it suits */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border-2 border-ink bg-ivory p-6 shadow-[6px_6px_0_#141311]">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-ink-muted">
                Who this suits best
              </span>
              <h2 className="font-editorial mt-2 text-2xl font-extrabold text-ink">
                Built for teams ready to move past guesswork.
              </h2>
              <ul className="mt-5 space-y-3.5">
                {service.suitsWho.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 text-sm leading-relaxed text-ink sm:text-base"
                  >
                    <CheckCircle2
                      className="mt-1 h-4 w-4 shrink-0 text-ultramarine"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 border-t border-ink/12 pt-5">
                <Link
                  href="/process/"
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-ink underline decoration-2 underline-offset-4 hover:text-ultramarine"
                  style={{ textDecorationColor: family.color }}
                >
                  <span>See how we run projects stage by stage</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Service-specific Q&A */}
      <section
        aria-labelledby="faq-heading"
        className="border-t border-ink/12 bg-ivory-deep/45 py-14"
      >
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted">
              Practical questions
            </span>
            <h2
              id="faq-heading"
              className="font-editorial mt-2 text-3xl font-extrabold text-ink"
            >
              Common questions on {service.name}
            </h2>

            <dl className="mt-6 space-y-4">
              {service.faqs.map((faq) => (
                <div
                  key={faq.question}
                  className="rounded-2xl border border-ink/15 bg-ivory p-5"
                >
                  <dt className="font-editorial text-lg font-extrabold text-ink">
                    {faq.question}
                  </dt>
                  <dd className="measure-prose mt-2 text-sm leading-relaxed text-ink-muted sm:text-base">
                    {faq.answer}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Bottom CTA + Adjacent service link */}
      <section className="mx-auto max-w-[1380px] px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-12">
          <div
            data-surface={isDarkBand ? "ultramarine" : undefined}
            style={{ backgroundColor: family.color, color: family.inkOnColor }}
            className="flex flex-col justify-between gap-6 rounded-2xl border-2 border-ink p-6 sm:p-8 lg:col-span-7"
          >
            <div>
              <span className="font-mono text-xs font-bold uppercase tracking-wider opacity-85">
                Start with {service.name}
              </span>
              <h2 className="font-editorial mt-2 text-3xl font-extrabold leading-tight sm:text-4xl">
                Ready to scope this for your team?
              </h2>
              <p className="mt-2 max-w-xl text-base opacity-90">
                Opening the brief pre-selects {service.name} so you can get
                straight to your goals, timeline or current spreadsheet setup.
              </p>
            </div>
            <div>
              <Link
                href={`/contact/?service=${service.slug}`}
                className={`inline-flex min-h-[52px] items-center gap-2 rounded-full border-2 border-ink px-6 py-3 text-base font-extrabold shadow-[4px_4px_0_#141311] ${
                  isDarkBand
                    ? "bg-citron text-ink hover:bg-tangerine"
                    : "bg-ink text-ivory hover:bg-ultramarine"
                }`}
              >
                <span>{service.ctaLabel}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {adjacent && (
            <Link
              href={`/services/${adjacent.slug}/`}
              className="group flex flex-col justify-between rounded-2xl border-2 border-ink bg-ivory p-6 transition-colors hover:bg-ivory-deep sm:p-8 lg:col-span-5"
            >
              <div>
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-ink-muted">
                  Adjacent service · {adjacent.number}
                </span>
                <h3 className="font-editorial mt-2 text-2xl font-extrabold text-ink group-hover:text-ultramarine">
                  {adjacent.name}
                </h3>
                <p className="mt-2 text-sm text-ink-muted">
                  {adjacent.shortDesc}
                </p>
              </div>
              <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-ink group-hover:text-ultramarine">
                <span>Explore {adjacent.name}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </Link>
          )}
        </div>
      </section>
    </div>
  );
}
