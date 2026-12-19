import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { AboutWorktableClient } from "@/components/about/AboutWorktableClient";

export const metadata: Metadata = {
  title: "About — The campaign and the callback belong in the same conversation.",
  description:
    "Wolvora Media brings creators, designers and developers around the same brief.",
};

export default function AboutPage() {
  const principles = [
    {
      num: "01",
      title: "A shared brief",
      body: "Marketing and engineering sit at one table from day one — so the landing page, phone script and CRM fields reflect the exact promise made in the creator’s opening three seconds.",
    },
    {
      num: "02",
      title: "Visible decisions",
      body: "You see real crops, creator terms, clickable prototypes and staging data along the way — never a black-box reveal two days before launch.",
    },
    {
      num: "03",
      title: "A practical handover",
      body: "Campaigns wrap with clean raw archives and usage expiry dates; builds wrap with full repository ownership, plain-English runbooks and structured content your team can edit.",
    },
  ];

  return (
    <div className="mx-auto max-w-[1380px] px-4 pt-10 pb-20 sm:px-6 lg:px-8 lg:pt-14">
      <header className="max-w-4xl">
        <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted">
          About Wolvora Media
        </span>
        <h1 className="font-editorial mt-3 text-4xl font-extrabold leading-[1.03] text-ink sm:text-6xl">
          The campaign and the callback belong in the{" "}
          <em className="font-italic-accent font-normal text-[1.1em]">same</em>{" "}
          conversation.
        </h1>
        <p className="measure-prose mt-5 text-lg leading-relaxed text-ink-muted sm:text-xl">
          Wolvora Media brings creators, designers and developers around the
          same brief. We think about what makes someone stop, and what happens
          when they get in touch.
        </p>
      </header>

      {/* Interactive overhead studio worktable */}
      <AboutWorktableClient />

      {/* How the studio works with clients */}
      <section className="mt-16 border-t border-ink/12 pt-12">
        <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted">
          Working together
        </span>
        <h2 className="font-editorial mt-2 text-3xl font-extrabold text-ink sm:text-4xl">
          Three habits we protect on every engagement
        </h2>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {principles.map((p) => (
            <div
              key={p.num}
              className="rounded-2xl border-2 border-ink bg-ivory p-6"
            >
              <span className="inline-block rounded bg-citron px-2.5 py-0.5 font-mono text-xs font-bold text-ink">
                {p.num}
              </span>
              <h3 className="font-editorial mt-3 text-2xl font-extrabold text-ink">
                {p.title}
              </h3>
              <p className="mt-2 text-base leading-relaxed text-ink-muted">
                {p.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Closing CTA strip */}
      <section className="mt-16 flex flex-col justify-between gap-6 rounded-2xl border-2 border-ink bg-ultramarine p-7 text-ivory sm:p-10 lg:flex-row lg:items-center">
        <div>
          <h2 className="font-editorial text-3xl font-extrabold sm:text-4xl">
            Want to see how a brief moves from day one to handover?
          </h2>
          <p className="mt-2 max-w-xl text-base text-ivory/85">
            Inspect every client review gate and sample artefact on our Process
            page, or tell us what you’re building directly.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <Link
            href="/process/"
            className="inline-flex min-h-[50px] items-center rounded-full border-2 border-ivory/40 px-5 py-2.5 text-sm font-bold text-ivory hover:bg-ivory hover:text-ink"
          >
            See our process
          </Link>
          <Link
            href="/contact/"
            className="inline-flex min-h-[50px] items-center gap-2 rounded-full border-2 border-ink bg-citron px-6 py-2.5 text-sm font-extrabold text-ink shadow-[4px_4px_0_#141311] hover:bg-tangerine"
          >
            <span>Meet us through a project brief</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
