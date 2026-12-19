import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { WorkIndexClient } from "@/components/work/WorkIndexClient";
import { KineticMarquee } from "@/components/KineticMarquee";

export const metadata: Metadata = {
  title: "Work — In the edit",
  description:
    "Studio concept case studies from Wolvora Media: Peel Session, Split Time, and The Enquiry Desk.",
};

export default function WorkPage() {
  return (
    <div>
      {/* Bold editorial header band */}
      <section className="border-b-2 border-ink bg-ivory-deep/55 py-12 lg:py-16">
        <div className="mx-auto flex max-w-[1380px] flex-col justify-between gap-6 px-4 sm:px-6 lg:flex-row lg:items-end lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-block rounded-full border-2 border-ink bg-tangerine px-3.5 py-1 font-mono text-xs font-extrabold uppercase tracking-[0.14em] text-ink">
              Selected studies · Clearly labelled studio concepts
            </span>
            <h1 className="font-editorial mt-4 text-5xl font-extrabold leading-[0.96] text-ink sm:text-7xl">
              In the{" "}
              <em className="font-italic-accent font-normal text-[1.12em]">
                edit.
              </em>
            </h1>
            <p className="measure-prose mt-4 text-lg text-ink-muted sm:text-xl">
              Three original studio studies showing how creator campaigns,
              editorial design and operational software reinforce one another
              around the same brief.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <img
              src="/images/wolvora-logo-mark.webp"
              alt="Wolvora Media mark"
              width={64}
              height={72}
              className="h-16 w-auto rounded-2xl border-2 border-ink bg-ivory p-1.5 shadow-[4px_4px_0_#141311]"
            />
            <div className="font-mono text-xs text-ink-muted">
              <strong className="block text-ink">03 Studio Studies</strong>
              <span>Peel Session · Split Time · Enquiry Desk</span>
            </div>
          </div>
        </div>
      </section>

      <KineticMarquee
        items={[
          "Peel Session — Citrus Launch",
          "Split Time — 10K Race Identity & Web",
          "The Enquiry Desk — Voice to CRM",
          "Worth a replay",
        ]}
        bgClass="bg-ink"
        textClass="text-ivory"
        accentDotClass="bg-citron"
      />

      <div className="mx-auto max-w-[1380px] px-4 pt-6 pb-20 sm:px-6 lg:px-8">
        <WorkIndexClient />

        <div className="mt-16 flex flex-col justify-between gap-6 rounded-3xl border-2 border-ink bg-ultramarine p-7 text-ivory shadow-[8px_8px_0_#141311] sm:p-10 lg:flex-row lg:items-center">
          <div>
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-citron">
              Have a launch or system brief?
            </span>
            <h2 className="font-editorial mt-1.5 text-3xl font-extrabold sm:text-4xl">
              Let’s build your next piece worth a replay.
            </h2>
          </div>
          <Link
            href="/contact/"
            className="inline-flex min-h-[52px] shrink-0 items-center gap-2 rounded-full border-2 border-ink bg-citron px-6 py-2.5 text-sm font-extrabold text-ink hover:bg-tangerine"
          >
            <span>Start a project</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
