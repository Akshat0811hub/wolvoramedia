"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Play } from "lucide-react";
import {
  CASE_STUDIES,
  WORK_FILTERS,
  type WorkFilterCategory,
} from "@/data/work";

export function WorkIndexClient() {
  const [filter, setFilter] = useState<WorkFilterCategory>("all");

  const filtered =
    filter === "all"
      ? CASE_STUDIES
      : CASE_STUDIES.filter((study) => {
          if (filter === "content") {
            return study.slug === "peel-session" || study.slug === "split-time";
          }
          return study.filterCategory === filter;
        });

  const [lead, ...rest] = filtered;

  return (
    <div>
      {/* Filter strip */}
      <div
        role="tablist"
        aria-label="Filter case studies by discipline"
        className="mt-8 flex flex-wrap gap-2"
      >
        {WORK_FILTERS.map((f) => {
          const active = filter === f.id;
          return (
            <button
              key={f.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setFilter(f.id)}
              className={`min-h-[44px] rounded-full border-2 px-4 py-2 text-sm font-bold transition-colors ${
                active
                  ? "border-ink bg-ink text-ivory shadow-[3px_3px_0_#FF681D]"
                  : "border-ink/20 bg-ivory text-ink hover:border-ink"
              }`}
            >
              {f.label}
            </button>
          );
        })}
      </div>

      {/* Lead large cover */}
      {lead && (
        <article className="mt-10 overflow-hidden rounded-2xl border-2 border-ink bg-ivory shadow-[8px_8px_0_#141311]">
          <div className="grid lg:grid-cols-12">
            <Link
              href={`/work/${lead.slug}/`}
              className="group relative block overflow-hidden bg-ivory-deep lg:col-span-7"
            >
              <img
                src={lead.heroImage}
                alt={lead.heroAlt}
                width={1600}
                height={1200}
                loading="eager"
                className="aspect-[4/3] h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
              />
              <span
                className="absolute top-4 left-4 rounded-full px-3 py-1 font-mono text-xs font-bold uppercase tracking-wider"
                style={{
                  backgroundColor: lead.accentColor,
                  color: lead.accentInk,
                }}
              >
                {lead.label}
              </span>
              <span className="absolute right-4 bottom-4 inline-flex items-center gap-1.5 rounded-full border-2 border-ink bg-ivory px-4 py-2 text-xs font-bold text-ink group-hover:bg-citron">
                <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                <span>Open edit</span>
              </span>
            </Link>

            <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
              <div>
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-ink-muted">
                  {lead.discipline}
                </span>
                <h2 className="font-editorial mt-2 text-3xl font-extrabold text-ink sm:text-4xl">
                  <Link
                    href={`/work/${lead.slug}/`}
                    className="hover:text-ultramarine"
                  >
                    {lead.title}
                  </Link>
                </h2>
                <p className="mt-3 text-base leading-relaxed text-ink-muted">
                  {lead.summary}
                </p>
              </div>

              <div className="mt-6 border-t border-ink/12 pt-5">
                <Link
                  href={`/work/${lead.slug}/`}
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-bold text-ivory hover:bg-ultramarine"
                >
                  <span>Read {lead.title} study</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </article>
      )}

      {/* Varied image-led index for remaining studies */}
      {rest.length > 0 && (
        <div className="mt-10 grid gap-8 md:grid-cols-2">
          {rest.map((study) => (
            <article
              key={study.slug}
              className="group flex flex-col overflow-hidden rounded-2xl border-2 border-ink bg-ivory"
            >
              <Link
                href={`/work/${study.slug}/`}
                className="relative block overflow-hidden bg-ivory-deep"
              >
                <img
                  src={study.heroImage}
                  alt={study.heroAlt}
                  width={1600}
                  height={1200}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                />
                <span
                  className="absolute top-4 left-4 rounded-full px-3 py-1 font-mono text-xs font-bold uppercase tracking-wider"
                  style={{
                    backgroundColor: study.accentColor,
                    color: study.accentInk,
                  }}
                >
                  {study.label}
                </span>
                <span className="absolute right-4 bottom-4 inline-flex items-center gap-1.5 rounded-full border-2 border-ink bg-ivory px-3.5 py-1.5 text-xs font-bold text-ink group-hover:bg-citron">
                  <Play className="h-3 w-3 fill-current" aria-hidden="true" />
                  <span>Open edit</span>
                </span>
              </Link>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <span className="font-mono text-xs uppercase tracking-wider text-ink-muted">
                    {study.discipline}
                  </span>
                  <h2 className="font-editorial mt-2 text-2xl font-extrabold text-ink sm:text-3xl">
                    <Link
                      href={`/work/${study.slug}/`}
                      className="hover:text-ultramarine"
                    >
                      {study.title}
                    </Link>
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted sm:text-base">
                    {study.summary}
                  </p>
                </div>

                <Link
                  href={`/work/${study.slug}/`}
                  className="mt-5 inline-flex w-fit items-center gap-1.5 text-sm font-bold text-ink underline decoration-2 underline-offset-4 hover:text-ultramarine"
                  style={{ textDecorationColor: study.accentColor }}
                >
                  <span>Inspect {study.title}</span>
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
