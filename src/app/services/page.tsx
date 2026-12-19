import React, { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ServicesDirectoryClient } from "@/components/services/ServicesDirectoryClient";

export const metadata: Metadata = {
  title: "Services — What do you want to make happen?",
  description:
    "Explore all 18 Wolvora Media services across Influencer Marketing, Content & Discovery, Websites & Automation, and Business Systems & Dashboards.",
};

export default function ServicesDirectoryPage() {
  return (
    <div className="mx-auto max-w-[1380px] px-4 pt-10 pb-20 sm:px-6 lg:px-8 lg:pt-14">
      <header className="max-w-3xl">
        <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted">
          Services directory · 4 families · 18 services
        </span>
        <h1 className="font-editorial mt-3 text-4xl font-extrabold leading-[1.02] text-ink sm:text-6xl">
          What do you want to make{" "}
          <em className="font-italic-accent font-normal text-[1.1em]">
            happen?
          </em>
        </h1>
        <p className="measure-prose mt-4 text-lg text-ink-muted">
          Choose the outcome you need below, or search by tool or problem. Every
          service opens a dedicated page with original studio artwork, a live
          working example and an editable scope.
        </p>
      </header>

      <Suspense
        fallback={
          <div className="mt-10 rounded-2xl border border-ink/15 bg-ivory-deep p-8 text-sm text-ink-muted">
            Loading all 18 services…
          </div>
        }
      >
        <ServicesDirectoryClient />
      </Suspense>

      {/* Bottom handoff to Process & Contact */}
      <div className="mt-16 flex flex-col justify-between gap-6 rounded-2xl border-2 border-ink bg-ink p-6 text-ivory sm:p-8 lg:flex-row lg:items-center">
        <div>
          <span className="font-mono text-xs uppercase tracking-wider text-citron">
            Not sure which service fits?
          </span>
          <h2 className="font-editorial mt-1 text-2xl font-extrabold sm:text-3xl">
            Tell us the bottleneck — we’ll map the shortest path.
          </h2>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/process/"
            className="inline-flex min-h-[46px] items-center rounded-full border border-ivory/35 px-5 py-2 text-sm font-semibold text-ivory hover:bg-ivory hover:text-ink"
          >
            See our process
          </Link>
          <Link
            href="/contact/?service=help-me-choose"
            className="inline-flex min-h-[46px] items-center gap-1.5 rounded-full bg-tangerine px-5 py-2 text-sm font-bold text-ink hover:bg-citron"
          >
            <span>Help me choose</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
