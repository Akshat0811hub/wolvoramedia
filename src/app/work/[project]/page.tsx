import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { CASE_STUDIES, getCaseStudyBySlug } from "@/data/work";
import { getServiceBySlug } from "@/data/services";
import { EditorialImage } from "@/components/EditorialImage";
import { CaseStudyInteractive } from "@/components/work/CaseStudyInteractive";

export function generateStaticParams() {
  return CASE_STUDIES.map((c) => ({ project: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ project: string }>;
}): Promise<Metadata> {
  const { project } = await params;
  const study = getCaseStudyBySlug(project);
  if (!study) return { title: "Case study not found" };

  return {
    title: `${study.title} — ${study.label}`,
    description: study.summary,
    openGraph: {
      title: `${study.title} | Wolvora Media`,
      description: study.summary,
      images: [{ url: study.heroImage, alt: study.heroAlt }],
    },
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ project: string }>;
}) {
  const { project } = await params;
  const study = getCaseStudyBySlug(project);
  if (!study) notFound();

  const related = getCaseStudyBySlug(study.relatedProjectSlug);
  const linkedServices = study.linkedServices
    .map((slug) => getServiceBySlug(slug))
    .filter(Boolean);

  return (
    <div className="mx-auto max-w-[1380px] px-4 pt-8 pb-20 sm:px-6 lg:px-8 lg:pt-12">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/work/"
          className="inline-flex items-center gap-1.5 text-sm font-bold text-ink hover:text-ultramarine"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to In the edit</span>
        </Link>
        <span
          className="rounded-full px-3 py-1 font-mono text-xs font-bold uppercase tracking-wider"
          style={{ backgroundColor: study.accentColor, color: study.accentInk }}
        >
          {study.label}
        </span>
      </div>

      {/* Hero header */}
      <header className="grid items-end gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="font-mono text-xs uppercase tracking-wider text-ink-muted">
            {study.discipline}
          </p>
          <h1 className="font-editorial mt-2 text-4xl font-extrabold leading-[1.02] text-ink sm:text-6xl">
            {study.title}
          </h1>
          <p className="measure-prose mt-4 text-lg leading-relaxed text-ink-muted sm:text-xl">
            {study.summary}
          </p>
        </div>

        <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
          <Link
            href={`/contact/?project=${study.slug}&service=${study.linkedServices[0]}`}
            className="inline-flex min-h-[50px] items-center gap-2 rounded-full border-2 border-ink bg-tangerine px-6 py-2.5 text-sm font-extrabold text-ink shadow-[4px_4px_0_#141311] hover:bg-citron"
          >
            <span>Start a similar project</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </header>

      {/* Large hero still life */}
      <div className="mt-8">
        <EditorialImage
          src={study.heroImage}
          alt={study.heroAlt}
          caption={study.heroCaption}
          proofCode={`${study.label.toUpperCase()} · HERO`}
          aspectClass="aspect-[16/10]"
          priority
        />
      </div>

      {/* Brief + One consequential decision */}
      <section className="mt-14 grid gap-8 lg:grid-cols-12">
        <div className="rounded-2xl border border-ink/20 bg-ivory-deep/55 p-6 sm:p-8 lg:col-span-5">
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-ink-muted">
            01 · The brief
          </span>
          <p className="measure-prose mt-3 text-base leading-relaxed text-ink sm:text-lg">
            {study.brief}
          </p>
        </div>

        <div className="rounded-2xl border-2 border-ink bg-ivory p-6 shadow-[6px_6px_0_#141311] sm:p-8 lg:col-span-7">
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-ultramarine">
            02 · One consequential decision
          </span>
          <h2 className="font-editorial mt-2 text-2xl font-extrabold leading-snug text-ink sm:text-3xl">
            {study.consequentialDecision.title}
          </h2>
          <p className="measure-prose mt-3 text-base leading-relaxed text-ink-muted sm:text-lg">
            {study.consequentialDecision.body}
          </p>
        </div>
      </section>

      {/* Interactive proof module */}
      <section className="mt-12" aria-label="Interactive case study proof">
        <CaseStudyInteractive type={study.interactiveType} />
      </section>

      {/* Finished work & captioned evidence */}
      <section className="mt-16 border-t border-ink/12 pt-12">
        <span className="font-mono text-xs font-bold uppercase tracking-wider text-ink-muted">
          03 · The finished work
        </span>
        <h2 className="font-editorial mt-2 text-3xl font-extrabold text-ink sm:text-4xl">
          {study.finishedWork.title}
        </h2>
        <p className="measure-prose mt-3 text-base text-ink-muted sm:text-lg">
          {study.finishedWork.body}
        </p>

        <div className="mt-8 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {study.finishedWork.evidence.map((ev) => (
            <EditorialImage
              key={ev.label}
              src={ev.image}
              alt={ev.alt}
              caption={ev.caption}
              proofCode={ev.label}
            />
          ))}
        </div>
      </section>

      {/* Relevant services + Related project + Start a similar project */}
      <section className="mt-16 grid gap-6 border-t border-ink/12 pt-12 lg:grid-cols-12">
        <div className="rounded-2xl border-2 border-ink bg-ivory-deep/65 p-6 lg:col-span-6">
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-ink-muted">
            Services behind this study
          </span>
          <ul className="mt-4 space-y-2.5">
            {linkedServices.map(
              (svc) =>
                svc && (
                  <li key={svc.slug}>
                    <Link
                      href={`/services/${svc.slug}/`}
                      className="flex items-center justify-between rounded-xl border border-ink/15 bg-ivory px-4 py-3 font-editorial text-base font-bold text-ink hover:border-ink hover:text-ultramarine"
                    >
                      <span>{svc.name}</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </li>
                )
            )}
          </ul>
          <div className="mt-5">
            <Link
              href={`/contact/?project=${study.slug}&service=${study.linkedServices[0]}`}
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-bold text-ivory hover:bg-ultramarine"
            >
              <span>Start a similar project</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {related && (
          <Link
            href={`/work/${related.slug}/`}
            className="group flex flex-col justify-between rounded-2xl border-2 border-ink bg-ivory p-6 transition-colors hover:bg-ivory-deep lg:col-span-6"
          >
            <div>
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-ink-muted">
                Related study · {related.label}
              </span>
              <h3 className="font-editorial mt-2 text-2xl font-extrabold text-ink group-hover:text-ultramarine">
                {related.title}
              </h3>
              <p className="mt-2 text-sm text-ink-muted">{related.summary}</p>
            </div>
            <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-ink group-hover:text-ultramarine">
              <span>Open {related.title}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </span>
          </Link>
        )}
      </section>
    </div>
  );
}
