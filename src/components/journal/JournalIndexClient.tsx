"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { JOURNAL_ARTICLES, type JournalCategory } from "@/data/journal";

const CATEGORIES: ("All" | JournalCategory)[] = [
  "All",
  "Creator practice",
  "Design",
  "Systems",
];

export function JournalIndexClient() {
  const [cat, setCat] = useState<"All" | JournalCategory>("All");

  const filtered =
    cat === "All"
      ? JOURNAL_ARTICLES
      : JOURNAL_ARTICLES.filter((a) => a.category === cat);

  const [cover, ...rest] = filtered;

  return (
    <div>
      <div
        role="tablist"
        aria-label="Filter journal by topic"
        className="mt-8 flex flex-wrap gap-2"
      >
        {CATEGORIES.map((c) => (
          <button
            key={c}
            type="button"
            role="tab"
            aria-selected={cat === c}
            onClick={() => setCat(c)}
            className={`min-h-[44px] rounded-full border-2 px-4 py-2 text-sm font-bold ${
              cat === c
                ? "border-ink bg-ink text-ivory shadow-[3px_3px_0_#FFA2BA]"
                : "border-ink/20 bg-ivory text-ink hover:border-ink"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      {/* Confident editorial cover */}
      {cover && (
        <article className="mt-10 grid overflow-hidden rounded-2xl border-2 border-ink bg-ivory shadow-[8px_8px_0_#141311] lg:grid-cols-12">
          <Link
            href={`/journal/${cover.slug}/`}
            className="block overflow-hidden bg-ivory-deep lg:col-span-6"
          >
            <img
              src={cover.heroImage}
              alt={cover.heroAlt}
              width={1600}
              height={1200}
              loading="eager"
              className="aspect-[4/3] h-full w-full object-cover transition-transform duration-300 hover:scale-[1.02]"
            />
          </Link>

          <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-6">
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <span
                  className="rounded-full px-3 py-1 font-mono text-xs font-bold uppercase tracking-wider"
                  style={{
                    backgroundColor: cover.categoryColor,
                    color: cover.categoryInk,
                  }}
                >
                  {cover.category}
                </span>
                <span className="font-mono text-xs text-ink-muted">
                  {cover.readingTime} · {cover.date}
                </span>
              </div>

              <h2 className="font-editorial mt-4 text-3xl font-extrabold leading-tight text-ink sm:text-4xl">
                <Link
                  href={`/journal/${cover.slug}/`}
                  className="hover:text-ultramarine"
                >
                  {cover.title}
                </Link>
              </h2>

              <p className="measure-prose mt-3 text-base leading-relaxed text-ink-muted">
                {cover.excerpt}
              </p>
            </div>

            <div className="mt-6 border-t border-ink/12 pt-5">
              <Link
                href={`/journal/${cover.slug}/`}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-bold text-ivory hover:bg-ultramarine"
              >
                <span>Read article</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </article>
      )}

      {/* Remaining articles */}
      {rest.length > 0 && (
        <div className="mt-10 grid gap-8 md:grid-cols-2">
          {rest.map((article) => (
            <article
              key={article.slug}
              className="flex flex-col overflow-hidden rounded-2xl border-2 border-ink bg-ivory"
            >
              <Link
                href={`/journal/${article.slug}/`}
                className="block overflow-hidden bg-ivory-deep"
              >
                <img
                  src={article.heroImage}
                  alt={article.heroAlt}
                  width={1600}
                  height={1200}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover transition-transform duration-300 hover:scale-[1.02]"
                />
              </Link>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span
                      className="rounded-full px-3 py-0.5 font-mono text-xs font-bold uppercase tracking-wider"
                      style={{
                        backgroundColor: article.categoryColor,
                        color: article.categoryInk,
                      }}
                    >
                      {article.category}
                    </span>
                    <span className="font-mono text-xs text-ink-muted">
                      {article.readingTime}
                    </span>
                  </div>

                  <h2 className="font-editorial mt-3 text-2xl font-extrabold text-ink">
                    <Link
                      href={`/journal/${article.slug}/`}
                      className="hover:text-ultramarine"
                    >
                      {article.title}
                    </Link>
                  </h2>

                  <p className="mt-2 text-sm leading-relaxed text-ink-muted sm:text-base">
                    {article.excerpt}
                  </p>
                </div>

                <Link
                  href={`/journal/${article.slug}/`}
                  className="mt-5 inline-flex w-fit items-center gap-1.5 text-sm font-bold text-ink underline decoration-2 underline-offset-4 hover:text-ultramarine"
                  style={{ textDecorationColor: article.categoryColor }}
                >
                  <span>Read {article.title}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
