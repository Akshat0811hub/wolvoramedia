import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, XCircle } from "lucide-react";
import { AboutWorktableClient } from "@/components/about/AboutWorktableClient";
import { BrandsAndProofSection } from "@/components/home/BrandsAndProofSection";
import { KineticMarquee } from "@/components/KineticMarquee";
import { WolvoraLogo } from "@/components/WolvoraLogo";

export const metadata: Metadata = {
  title: "About — The campaign and the callback belong in the same conversation.",
  description:
    "Wolvora Media brings creators, designers and developers around the same brief.",
};

export default function AboutPage() {
  const principles = [
    {
      num: "01",
      color: "#FF681D",
      title: "A shared brief",
      body: "Marketing and engineering sit at one table from day one — so the landing page, phone script and CRM fields reflect the exact promise made in the creator’s opening three seconds.",
    },
    {
      num: "02",
      color: "#FFA2BA",
      title: "Visible decisions",
      body: "You see real crops, creator terms, clickable prototypes and staging data along the way — never a black-box reveal two days before launch.",
    },
    {
      num: "03",
      color: "#DFFF59",
      title: "A practical handover",
      body: "Campaigns wrap with clean raw archives and usage expiry dates; builds wrap with full repository ownership, plain-English runbooks and structured content your team can edit.",
    },
  ];

  return (
    <div>
      {/* Editorial Hero with Official Stacked Wolvora Stamp */}
      <section className="mx-auto max-w-[1380px] px-4 pt-10 pb-14 sm:px-6 lg:px-8 lg:pt-14">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <span className="inline-block rounded-full border-2 border-ink bg-guava px-3.5 py-1 font-mono text-xs font-extrabold uppercase tracking-[0.14em] text-ink">
              About Wolvora Media
            </span>
            <h1 className="font-editorial mt-4 text-4xl font-extrabold leading-[1.0] text-ink sm:text-6xl lg:text-[4.4rem]">
              The campaign and the callback belong in the{" "}
              <em className="font-italic-accent font-normal text-[1.12em]">
                same
              </em>{" "}
              conversation.
            </h1>
            <p className="measure-prose mt-5 text-lg leading-relaxed text-ink-muted sm:text-xl">
              Wolvora Media brings creators, designers and developers around the
              same brief. We think about what makes someone stop, and what
              happens when they get in touch.
            </p>
          </div>

          <div className="flex justify-start lg:col-span-4 lg:justify-end">
            <div className="rotate-2 rounded-3xl border-2 border-ink bg-ivory-deep p-6 text-center shadow-[8px_8px_0_#FF681D]">
              <WolvoraLogo variant="stacked" />
              <p className="mt-3 font-mono text-[11px] font-bold uppercase tracking-wider text-ink-muted">
                Independent Studio · Worth a replay.
              </p>
            </div>
          </div>
        </div>

        {/* Interactive overhead studio worktable */}
        <AboutWorktableClient />
      </section>

      <KineticMarquee
        items={[
          "Creators + Designers + Engineers",
          "One shared brief",
          "Zero handoff blind spots",
          "Worth a replay",
        ]}
        bgClass="bg-citron"
        textClass="text-ink"
        accentDotClass="bg-ink"
      />

      {/* Featured brand & category showcase */}
      <BrandsAndProofSection compact />

      {/* How the studio works + Playful PLM-style "What you get vs What you skip" */}
      <section className="mx-auto max-w-[1380px] px-4 py-16 sm:px-6 lg:px-8">
        <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted">
          Working together
        </span>
        <h2 className="font-editorial mt-2 text-3xl font-extrabold text-ink sm:text-5xl">
          Three habits we protect on{" "}
          <em className="font-italic-accent font-normal text-[1.12em]">every</em>{" "}
          brief.
        </h2>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {principles.map((p) => (
            <div
              key={p.num}
              className="rounded-3xl border-2 border-ink bg-ivory p-6 shadow-[6px_6px_0_#141311]"
            >
              <span
                className="inline-block rounded-lg border border-ink px-3 py-1 font-mono text-xs font-extrabold text-ink"
                style={{ backgroundColor: p.color }}
              >
                {p.num}
              </span>
              <h3 className="font-editorial mt-4 text-2xl font-extrabold text-ink">
                {p.title}
              </h3>
              <p className="mt-2 text-base leading-relaxed text-ink-muted">
                {p.body}
              </p>
            </div>
          ))}
        </div>

        {/* Contrast Collage: What you get vs What we skip */}
        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          <div className="rounded-3xl border-2 border-ink bg-citron/45 p-7">
            <span className="font-mono text-xs font-extrabold uppercase tracking-wider text-ink">
              What you get at Wolvora
            </span>
            <ul className="mt-4 space-y-3 text-base font-semibold text-ink">
              {[
                "Creators matched by daylight taste & comment depth, never vanity follower counts.",
                "Campaign landing pages wired straight into duplicate-safe CRMs and voice reception.",
                "Editable scope proposals, honest reporting and full code ownership at handover.",
              ].map((line) => (
                <li key={line} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-ink" aria-hidden="true" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl border-2 border-ink bg-ink p-7 text-ivory">
            <span className="font-mono text-xs font-extrabold uppercase tracking-wider text-guava">
              What we leave behind
            </span>
            <ul className="mt-4 space-y-3 text-base text-ivory/85">
              {[
                "Twelve-slide agency decks that lock creators into robotic ad scripts.",
                "Pretty websites whose contact forms dump enquiries into an unread Gmail folder.",
                "Opaque AI automation that invents answers or traps callers away from a human.",
              ].map((line) => (
                <li key={line} className="flex items-start gap-2.5">
                  <XCircle className="mt-1 h-5 w-5 shrink-0 text-guava" aria-hidden="true" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Closing CTA strip */}
        <div className="mt-16 flex flex-col justify-between gap-6 rounded-3xl border-2 border-ink bg-ultramarine p-7 text-ivory shadow-[8px_8px_0_#141311] sm:p-10 lg:flex-row lg:items-center">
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
        </div>
      </section>
    </div>
  );
}
