"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, TrendingUp, CheckCircle2 } from "lucide-react";

interface MetricComparison {
  label: string;
  beforeValue: string;
  afterValue: string;
  beforePct: number;
  afterPct: number;
  deltaTag: string;
}

const METRICS: MetricComparison[] = [
  {
    label: "Qualified monthly enquiries",
    beforeValue: "42 / mo",
    afterValue: "318 / mo",
    beforePct: 16,
    afterPct: 96,
    deltaTag: "7.5× volume",
  },
  {
    label: "Cost per qualified lead (CPL)",
    beforeValue: "₹680",
    afterValue: "₹215",
    beforePct: 88,
    afterPct: 28,
    deltaTag: "−68% cost",
  },
  {
    label: "Blended ROAS (Creators + Paid)",
    beforeValue: "1.4×",
    afterValue: "4.6×",
    beforePct: 26,
    afterPct: 92,
    deltaTag: "+3.2× lift",
  },
  {
    label: "Lead response speed",
    beforeValue: "9 hrs (manual)",
    afterValue: "18 sec (AI + CRM)",
    beforePct: 90,
    afterPct: 12,
    deltaTag: "Zero cold leads",
  },
];

export function PerformanceGrowthShowcase() {
  const [view, setView] = useState<"compare" | "before" | "after">("compare");

  return (
    <section
      aria-labelledby="performance-growth-heading"
      className="border-b-2 border-ink bg-ivory py-16 lg:py-22"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border-2 border-ink bg-tangerine px-3.5 py-1 font-mono text-xs font-extrabold uppercase tracking-wider text-ink">
              <TrendingUp className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Performance &amp; Creator Growth · Before → After</span>
            </span>
            <h2
              id="performance-growth-heading"
              className="font-editorial mt-4 text-3xl font-extrabold leading-tight text-ink sm:text-5xl"
            >
              What happens when creators, web and CRM pull together.
            </h2>
            <p className="measure-prose mt-3 text-base text-ink-muted sm:text-lg">
              Illustrative 90-day transformation for a D2C consumer brand moving
              from disconnected ad spend &amp; spreadsheets to one Wolvora
              growth system.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Performance comparison view"
            className="inline-flex rounded-full border-2 border-ink bg-ivory-deep p-1"
          >
            {(
              [
                { id: "compare", label: "Before vs After" },
                { id: "before", label: "Month 0 (Before)" },
                { id: "after", label: "Month 3 (After)" },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={view === tab.id}
                onClick={() => setView(tab.id)}
                className={`min-h-[40px] rounded-full px-4 py-1.5 text-xs font-extrabold transition-colors ${
                  view === tab.id
                    ? "bg-ink text-citron"
                    : "text-ink hover:bg-ivory"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Metrics grid + 3 concrete levers */}
        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Metric comparison cards */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
            {METRICS.map((m) => (
              <div
                key={m.label}
                className="flex flex-col justify-between rounded-2xl border-2 border-ink bg-ivory-deep/55 p-5 shadow-[4px_4px_0_#141311]"
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="text-sm font-bold text-ink">{m.label}</span>
                  <span className="shrink-0 rounded-full bg-citron px-2.5 py-0.5 font-mono text-[11px] font-extrabold text-ink">
                    {m.deltaTag}
                  </span>
                </div>

                <div className="mt-5 space-y-3 tabular-nums">
                  {(view === "compare" || view === "before") && (
                    <div>
                      <div className="flex items-center justify-between text-xs text-ink-muted">
                        <span className="font-mono uppercase">Before Wolvora</span>
                        <span className="font-bold text-ink">{m.beforeValue}</span>
                      </div>
                      <div className="mt-1.5 h-3 w-full overflow-hidden rounded-full bg-ink/12">
                        <div
                          style={{ width: `${m.beforePct}%` }}
                          className="h-full rounded-full bg-ink/40 transition-all duration-500"
                        />
                      </div>
                    </div>
                  )}

                  {(view === "compare" || view === "after") && (
                    <div>
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-mono font-bold uppercase text-ultramarine">
                          After 90 Days
                        </span>
                        <span className="font-editorial text-lg font-extrabold text-ink">
                          {m.afterValue}
                        </span>
                      </div>
                      <div className="mt-1.5 h-3.5 w-full overflow-hidden rounded-full bg-ink/12">
                        <div
                          style={{ width: `${m.afterPct}%` }}
                          className="h-full rounded-full bg-tangerine transition-all duration-500"
                        />
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Right column: Exactly what changed */}
          <div className="flex flex-col justify-between rounded-3xl border-2 border-ink bg-ink p-6 text-ivory shadow-[6px_6px_0_#FF681D] sm:p-7 lg:col-span-4">
            <div>
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-citron">
                How the shift happened
              </span>
              <h3 className="font-editorial mt-2 text-2xl font-extrabold leading-snug text-ivory">
                Three connected fixes — zero wasted clicks.
              </h3>

              <ul className="mt-5 space-y-4 text-sm leading-relaxed text-ivory/85">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-tangerine" aria-hidden="true" />
                  <span>
                    <strong className="text-ivory">Creative reset:</strong>{" "}
                    Replaced polished studio banners with regional micro-creators
                    &amp; 3-hook UGC shoots.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-guava" aria-hidden="true" />
                  <span>
                    <strong className="text-ivory">Faster landing page:</strong>{" "}
                    Rebuilt the slow mobile page into a 2-tap offer flow wired to
                    live tracking.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-citron" aria-hidden="true" />
                  <span>
                    <strong className="text-ivory">Zero lead leak:</strong>{" "}
                    Connected AI voice reception &amp; automated CRM assignment
                    so enquiries answered in 18 seconds.
                  </span>
                </li>
              </ul>
            </div>

            <div className="mt-6 border-t border-ivory/15 pt-5">
              <p className="mb-3 font-mono text-[11px] text-ivory/65">
                Illustrative studio growth benchmark · Scope tailored per brand.
              </p>
              <Link
                href="/contact/?service=ugc-content"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-tangerine px-5 py-2.5 text-sm font-extrabold text-ink hover:bg-citron"
              >
                <span>Plan my growth sprint</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
