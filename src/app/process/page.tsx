import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ProcessClient } from "@/components/process/ProcessClient";

export const metadata: Metadata = {
  title: "Process — Here’s what you’ll see along the way.",
  description:
    "Inspect Wolvora Media’s Campaign and Build tracks stage by stage, including real-size sample artefacts handed over at every milestone.",
};

export default function ProcessPage() {
  return (
    <div className="mx-auto max-w-[1380px] px-4 pt-10 pb-20 sm:px-6 lg:px-8 lg:pt-14">
      <header className="max-w-3xl">
        <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted">
          Process · Campaign &amp; Build tracks
        </span>
        <h1 className="font-editorial mt-3 text-4xl font-extrabold leading-[1.02] text-ink sm:text-6xl">
          Here’s what you’ll see{" "}
          <em className="font-italic-accent font-normal text-[1.1em]">
            along
          </em>{" "}
          the way.
        </h1>
        <p className="measure-prose mt-4 text-lg text-ink-muted">
          Switch between our Campaign and Build tracks below. Every stage lists
          what Wolvora produces, what your team reviews and what gets handed
          over — with a real-size sample artefact you can open right now.
        </p>
        <p className="mt-3 font-mono text-xs text-ink-muted">
          Note: Exact timelines and pricing depend on agreed scope and are
          confirmed in writing before work begins.
        </p>
      </header>

      <ProcessClient />

      <div className="mt-14 flex flex-col justify-between gap-6 rounded-2xl border-2 border-ink bg-ivory-deep p-6 sm:p-8 lg:flex-row lg:items-center">
        <div>
          <h2 className="font-editorial text-2xl font-extrabold text-ink sm:text-3xl">
            Ready to map Stage 01 together?
          </h2>
          <p className="mt-1 text-base text-ink-muted">
            Send a brief and we’ll respond with a tailored stage map and editable scope.
          </p>
        </div>
        <Link
          href="/contact/"
          className="inline-flex min-h-[50px] shrink-0 items-center gap-2 rounded-full border-2 border-ink bg-tangerine px-6 py-2.5 text-sm font-extrabold text-ink shadow-[4px_4px_0_#141311] hover:bg-citron"
        >
          <span>Start a project</span>
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
