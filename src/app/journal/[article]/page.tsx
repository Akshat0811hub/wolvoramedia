import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { JOURNAL_ARTICLES, getJournalArticleBySlug } from "@/data/journal";
import { getServiceBySlug } from "@/data/services";
import { EditorialImage } from "@/components/EditorialImage";
import { JournalInteractiveModule } from "@/components/journal/JournalInteractiveModule";

export function generateStaticParams() {
  return JOURNAL_ARTICLES.map((a) => ({ article: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ article: string }>;
}): Promise<Metadata> {
  const { article } = await params;
  const post = getJournalArticleBySlug(article);
  if (!post) return { title: "Article not found" };

  return {
    title: `${post.title} — Inside the edit`,
    description: post.excerpt,
    openGraph: {
      title: `${post.title} | Wolvora Media`,
      description: post.excerpt,
      images: [{ url: post.heroImage, alt: post.heroAlt }],
    },
  };
}

export default async function JournalArticlePage({
  params,
}: {
  params: Promise<{ article: string }>;
}) {
  const { article } = await params;
  const post = getJournalArticleBySlug(article);
  if (!post) notFound();

  const relevantService = getServiceBySlug(post.relevantServiceSlug);
  const nextArticle = getJournalArticleBySlug(post.nextArticleSlug);

  return (
    <article className="mx-auto max-w-[1040px] px-4 pt-8 pb-20 sm:px-6 lg:px-8 lg:pt-12">
      <div className="mb-6">
        <Link
          href="/journal/"
          className="inline-flex items-center gap-1.5 text-sm font-bold text-ink hover:text-ultramarine"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Inside the edit</span>
        </Link>
      </div>

      <header>
        <div className="flex flex-wrap items-center gap-3">
          <span
            className="rounded-full px-3 py-1 font-mono text-xs font-bold uppercase tracking-wider"
            style={{
              backgroundColor: post.categoryColor,
              color: post.categoryInk,
            }}
          >
            {post.category}
          </span>
          <span className="font-mono text-xs text-ink-muted">
            {post.author} · {post.date} · {post.readingTime}
          </span>
        </div>

        <h1 className="font-editorial mt-4 text-4xl font-extrabold leading-[1.04] text-ink sm:text-5xl lg:text-6xl">
          {post.title}
        </h1>

        <p className="measure-prose mt-5 text-lg leading-relaxed text-ink-muted sm:text-xl">
          {post.intro}
        </p>
      </header>

      <div className="mt-8">
        <EditorialImage
          src={post.heroImage}
          alt={post.heroAlt}
          caption={post.heroCaption}
          proofCode={`JOURNAL · ${post.category.toUpperCase()}`}
          priority
        />
      </div>

      {/* Interactive hands-on editorial module */}
      <JournalInteractiveModule type={post.interactiveModule} />

      {/* Readable editorial text column (~65ch) */}
      <div className="measure-prose mt-10 space-y-10">
        {post.sections.map((sec) => (
          <section key={sec.heading}>
            <h2 className="font-editorial text-2xl font-extrabold text-ink sm:text-3xl">
              {sec.heading}
            </h2>
            <div className="mt-3 space-y-4 text-base leading-[1.72] text-ink/90 sm:text-lg">
              {sec.paragraphs.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>
            {sec.callout && (
              <aside className="mt-5 rounded-xl border-2 border-ink bg-citron/40 p-4 text-sm font-semibold leading-relaxed text-ink">
                {sec.callout}
              </aside>
            )}
          </section>
        ))}
      </div>

      {/* Relevant service + Next article */}
      <footer className="mt-16 grid gap-6 border-t-2 border-ink/15 pt-10 md:grid-cols-2">
        {relevantService && (
          <div className="flex flex-col justify-between rounded-2xl border-2 border-ink bg-ivory-deep/65 p-6">
            <div>
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-ink-muted">
                Relevant service
              </span>
              <h3 className="font-editorial mt-2 text-2xl font-extrabold text-ink">
                {relevantService.name}
              </h3>
              <p className="mt-2 text-sm text-ink-muted">
                {relevantService.shortDesc}
              </p>
            </div>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link
                href={`/services/${relevantService.slug}/`}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-xs font-bold text-ivory hover:bg-ultramarine"
              >
                <span>Try interactive demo</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <Link
                href={`/contact/?service=${relevantService.slug}`}
                className="inline-flex min-h-[44px] items-center text-xs font-bold text-ink underline underline-offset-4 hover:text-ultramarine"
              >
                {relevantService.ctaLabel} →
              </Link>
            </div>
          </div>
        )}

        {nextArticle && (
          <Link
            href={`/journal/${nextArticle.slug}/`}
            className="group flex flex-col justify-between rounded-2xl border-2 border-ink bg-ivory p-6 transition-colors hover:bg-ivory-deep"
          >
            <div>
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-ink-muted">
                Next article · {nextArticle.category}
              </span>
              <h3 className="font-editorial mt-2 text-2xl font-extrabold text-ink group-hover:text-ultramarine">
                {nextArticle.title}
              </h3>
              <p className="mt-2 text-sm text-ink-muted">
                {nextArticle.excerpt}
              </p>
            </div>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-ink group-hover:text-ultramarine">
              <span>Read next</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </span>
          </Link>
        )}
      </footer>
    </article>
  );
}
