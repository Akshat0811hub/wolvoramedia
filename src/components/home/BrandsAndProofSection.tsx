"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Sparkles } from "lucide-react";

interface BrandPartner {
  id: string;
  name: string;
  category: string;
  accent: string;
  scope: string;
  serviceSlug: string;
  wordmark: React.ReactNode;
}

const BRAND_PARTNERS: BrandPartner[] = [
  {
    id: "peel-session",
    name: "Peel Session",
    category: "D2C Beverage",
    accent: "#FF681D",
    scope: "Store Visit Creators + Inbound Voice + CRM",
    serviceSlug: "store-visit-influencer-marketing",
    wordmark: (
      <svg viewBox="0 0 180 42" className="h-7 w-auto" aria-label="Peel Session">
        <circle cx="16" cy="21" r="11" fill="currentColor" />
        <path d="M16 10 A11 11 0 0 1 27 21 L16 21 Z" fill="#FFF5E7" />
        <text x="36" y="27" fontFamily="system-ui, sans-serif" fontWeight="800" fontSize="19" letterSpacing="-0.5" fill="currentColor">
          PEEL SESSION
        </text>
      </svg>
    ),
  },
  {
    id: "split-time",
    name: "Split Time",
    category: "Sports & Community",
    accent: "#2848E8",
    scope: "Micro Creators + Responsive Launch Website",
    serviceSlug: "website-development",
    wordmark: (
      <svg viewBox="0 0 175 42" className="h-7 w-auto" aria-label="Split Time">
        <rect x="4" y="9" width="24" height="24" rx="4" fill="currentColor" />
        <text x="9" y="26" fontFamily="monospace" fontWeight="800" fontSize="14" fill="#FFF5E7">08</text>
        <text x="36" y="27" fontFamily="system-ui, sans-serif" fontWeight="800" fontSize="19" letterSpacing="1" fill="currentColor">
          SPLIT/TIME
        </text>
      </svg>
    ),
  },
  {
    id: "kora-roasters",
    name: "Kora Roasters",
    category: "Specialty Coffee",
    accent: "#FFA2BA",
    scope: "Regional Creators + Local SEO + Stock Ledger",
    serviceSlug: "regional-influencer-marketing",
    wordmark: (
      <svg viewBox="0 0 185 42" className="h-7 w-auto" aria-label="Kora Roasters">
        <polygon points="14,8 26,32 2,32" fill="currentColor" />
        <text x="34" y="27" fontFamily="Georgia, serif" fontStyle="italic" fontWeight="700" fontSize="22" fill="currentColor">
          Kora Roasters
        </text>
      </svg>
    ),
  },
  {
    id: "linden-goods",
    name: "Linden Goods",
    category: "Home & Retail",
    accent: "#DFFF59",
    scope: "Barter Seeding + UGC + Sales Tracking",
    serviceSlug: "barter-influencer-marketing",
    wordmark: (
      <svg viewBox="0 0 185 42" className="h-7 w-auto" aria-label="Linden Goods">
        <rect x="4" y="12" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="3.2" />
        <rect x="11" y="19" width="11" height="11" fill="currentColor" />
        <text x="34" y="27" fontFamily="system-ui, sans-serif" fontWeight="800" fontSize="18" letterSpacing="1.5" fill="currentColor">
          LINDEN
        </text>
      </svg>
    ),
  },
  {
    id: "verve-botanics",
    name: "Verve Botanics",
    category: "Personal Care",
    accent: "#FFA2BA",
    scope: "Macro Launch + UGC Hooks + PR & Memes",
    serviceSlug: "ugc-content",
    wordmark: (
      <svg viewBox="0 0 190 42" className="h-7 w-auto" aria-label="Verve Botanics">
        <circle cx="15" cy="21" r="10" fill="none" stroke="currentColor" strokeWidth="3" />
        <circle cx="15" cy="21" r="4" fill="currentColor" />
        <text x="34" y="27" fontFamily="Georgia, serif" fontWeight="700" fontSize="21" letterSpacing="0.5" fill="currentColor">
          VERVE.CO
        </text>
      </svg>
    ),
  },
  {
    id: "marrow-supply",
    name: "Marrow Supply",
    category: "Operations & Wholesale",
    accent: "#DFFF59",
    scope: "Custom Software + Company Dashboards",
    serviceSlug: "company-dashboards",
    wordmark: (
      <svg viewBox="0 0 190 42" className="h-7 w-auto" aria-label="Marrow Supply">
        <path d="M5 30V12L14 23L23 12V30" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinejoin="round" />
        <text x="34" y="27" fontFamily="monospace" fontWeight="800" fontSize="17" letterSpacing="0.8" fill="currentColor">
          MARROW
        </text>
      </svg>
    ),
  },
  {
    id: "hearth-studio",
    name: "Hearth Clinic",
    category: "Local Services",
    accent: "#2848E8",
    scope: "AI Voice Receptionist + Workflow Automation",
    serviceSlug: "ai-voice-caller",
    wordmark: (
      <svg viewBox="0 0 185 42" className="h-7 w-auto" aria-label="Hearth Clinic">
        <path d="M6 21H26M16 11V31" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
        <text x="36" y="27" fontFamily="system-ui, sans-serif" fontWeight="800" fontSize="19" letterSpacing="-0.3" fill="currentColor">
          HEARTH
        </text>
      </svg>
    ),
  },
  {
    id: "northline-labs",
    name: "Northline Labs",
    category: "Growing Teams",
    accent: "#FF681D",
    scope: "Applicant Tracking (ATS) + CRM + Maintenance",
    serviceSlug: "applicant-tracking-systems",
    wordmark: (
      <svg viewBox="0 0 195 42" className="h-7 w-auto" aria-label="Northline Labs">
        <polygon points="4,30 16,10 28,30 20,30 16,22 12,30" fill="currentColor" />
        <text x="36" y="27" fontFamily="system-ui, sans-serif" fontWeight="800" fontSize="18" letterSpacing="1" fill="currentColor">
          NORTHLINE
        </text>
      </svg>
    ),
  },
];

const IMPACT_STATS = [
  {
    num: "18",
    label: "Specialised services",
    detail: "From barter mailers to custom stock ledgers",
    bg: "#FF681D",
    ink: "#141311",
  },
  {
    num: "04",
    label: "Connected practices",
    detail: "Creators, Content, Web & Business Systems",
    bg: "#FFA2BA",
    ink: "#141311",
  },
  {
    num: "18s",
    label: "Call-to-CRM handoff",
    detail: "From inbound enquiry straight to owner queue",
    bg: "#2848E8",
    ink: "#FFF5E7",
  },
  {
    num: "01",
    label: "Shared studio table",
    detail: "Marketing & engineering on the exact same brief",
    bg: "#DFFF59",
    ink: "#141311",
  },
];

export function BrandsAndProofSection({ compact = false }: { compact?: boolean }) {
  const [selectedBrand, setSelectedBrand] = useState<BrandPartner>(BRAND_PARTNERS[0]);

  return (
    <section
      aria-labelledby="brands-showcase-heading"
      className="border-b-2 border-ink bg-ivory py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
        {/* Top header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-ink/20 bg-ivory-deep px-3 py-1 font-mono text-xs font-bold uppercase tracking-[0.14em] text-ink">
              <Sparkles className="h-3.5 w-3.5 text-tangerine" aria-hidden="true" />
              <span>Brands &amp; categories we build for · Studio showcase</span>
            </span>
            <h2
              id="brands-showcase-heading"
              className="font-editorial mt-3 text-3xl font-extrabold leading-[1.02] text-ink sm:text-5xl"
            >
              Built for ambitious{" "}
              <em className="font-italic-accent font-normal text-[1.12em]">
                brands
              </em>{" "}
              &amp; modern founders.
            </h2>
          </div>

          <p className="max-w-sm text-sm text-ink-muted">
            Select any brand mark below to see how Wolvora pairs creative launches
            with operational software across D2C, retail and growing teams.
          </p>
        </div>

        {/* Interactive Brand Wordmark Wall (4x2 Awwwards Grid) */}
        <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {BRAND_PARTNERS.map((brand) => {
            const active = selectedBrand.id === brand.id;
            return (
              <button
                key={brand.id}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedBrand(brand)}
                className={`group flex min-h-[104px] flex-col items-start justify-between rounded-2xl border-2 p-4 text-left transition-all sm:p-5 ${
                  active
                    ? "border-ink bg-ink text-ivory shadow-[5px_5px_0_#FF681D] -translate-y-0.5"
                    : "border-ink/18 bg-ivory-deep/55 text-ink hover:border-ink hover:bg-ivory hover:-translate-y-0.5"
                }`}
              >
                <div className="w-full overflow-hidden">{brand.wordmark}</div>
                <div className="mt-3 flex w-full items-center justify-between gap-2">
                  <span
                    className={`font-mono text-[10px] font-bold uppercase tracking-wider ${
                      active ? "text-citron" : "text-ink-muted"
                    }`}
                  >
                    {brand.category}
                  </span>
                  <span
                    className="h-2.5 w-2.5 shrink-0 rounded-full border border-ink/20"
                    style={{ backgroundColor: brand.accent }}
                    aria-hidden="true"
                  />
                </div>
              </button>
            );
          })}
        </div>

        {/* Live selected brand scope bar */}
        <div
          aria-live="polite"
          className="mt-4 flex flex-col justify-between gap-3 rounded-2xl border-2 border-ink bg-ivory-deep/80 px-5 py-4 sm:flex-row sm:items-center"
        >
          <div className="flex flex-wrap items-center gap-3">
            <span
              className="rounded-full border border-ink px-3 py-0.5 font-mono text-xs font-extrabold uppercase tracking-wider text-ink"
              style={{
                backgroundColor: selectedBrand.accent,
                color: selectedBrand.accent === "#2848E8" ? "#FFF5E7" : "#141311",
              }}
            >
              {selectedBrand.name}
            </span>
            <span className="text-sm font-bold text-ink">
              {selectedBrand.scope}
            </span>
          </div>

          <Link
            href={`/services/${selectedBrand.serviceSlug}/`}
            className="inline-flex shrink-0 items-center gap-1.5 text-sm font-extrabold text-ultramarine underline underline-offset-4 hover:text-ink"
          >
            <span>Inspect matching service</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* First-Impression Studio Proof Bento + Audience Voices (shown on Home) */}
        {!compact && (
          <>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {IMPACT_STATS.map((stat) => (
                <div
                  key={stat.label}
                  style={{ backgroundColor: stat.bg, color: stat.ink }}
                  className="rounded-2xl border-2 border-ink p-5 shadow-[4px_4px_0_#141311]"
                >
                  <span className="block font-editorial text-4xl font-extrabold leading-none tabular-nums sm:text-5xl">
                    {stat.num}
                  </span>
                  <span className="mt-2 block font-editorial text-base font-extrabold">
                    {stat.label}
                  </span>
                  <p className="mt-1 text-xs font-medium opacity-85">
                    {stat.detail}
                  </p>
                </div>
              ))}
            </div>

            {/* Two-audience voice cards — Brand Manager & Founder */}
            <div className="mt-10 grid gap-6 lg:grid-cols-2">
              <div className="flex flex-col justify-between rounded-3xl border-2 border-ink bg-ivory p-6 shadow-[6px_6px_0_#FF681D] sm:p-8">
                <div>
                  <span className="inline-block rounded-full bg-tangerine px-3 py-0.5 font-mono text-[11px] font-extrabold uppercase tracking-wider text-ink">
                    Built for Brand Managers
                  </span>
                  <blockquote className="font-editorial mt-4 text-2xl font-extrabold leading-snug text-ink">
                    “The creator shoot, regional captions, store visit route and
                    launch page finally live in one brief — zero chasing three
                    separate agencies.”
                  </blockquote>
                </div>
                <div className="mt-6 flex items-center justify-between border-t border-ink/12 pt-4">
                  <span className="font-mono text-xs text-ink-muted">
                    Influencer Marketing · UGC · PR &amp; SEO
                  </span>
                  <Link
                    href="/services/?family=influencer-marketing"
                    className="inline-flex items-center gap-1 text-sm font-bold text-ink underline decoration-tangerine decoration-2 underline-offset-4 hover:text-ultramarine"
                  >
                    <span>Explore creator services</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              <div className="flex flex-col justify-between rounded-3xl border-2 border-ink bg-ink p-6 text-ivory shadow-[6px_6px_0_#DFFF59] sm:p-8">
                <div>
                  <span className="inline-block rounded-full bg-citron px-3 py-0.5 font-mono text-[11px] font-extrabold uppercase tracking-wider text-ink">
                    Built for Founders &amp; Ops Leads
                  </span>
                  <blockquote className="font-editorial mt-4 text-2xl font-extrabold leading-snug text-ivory">
                    “Every phone enquiry, hiring stage and stock carton now has
                    one owner and one honest record — instead of five fragile
                    spreadsheets.”
                  </blockquote>
                </div>
                <div className="mt-6 flex items-center justify-between border-t border-ivory/15 pt-4">
                  <span className="font-mono text-xs text-ivory/70">
                    AI Voice · Custom Software · CRM · ATS · Stock Ledgers
                  </span>
                  <Link
                    href="/services/?family=business-systems-and-dashboards"
                    className="inline-flex items-center gap-1 text-sm font-bold text-citron underline underline-offset-4 hover:text-tangerine"
                  >
                    <span>Explore systems</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
