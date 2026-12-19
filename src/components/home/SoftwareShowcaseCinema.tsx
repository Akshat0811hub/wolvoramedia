"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  Play,
  Pause,
  ArrowUpRight,
  PhoneCall,
  CheckCircle2,
  ShieldCheck,
  Users,
  Briefcase,
  PackageCheck,
  Sparkles,
} from "lucide-react";

interface SoftwareSlide {
  id: string;
  tab: string;
  badge: string;
  title: string;
  description: string;
  serviceSlug: string;
  serviceLabel: string;
  type: "screenshot" | "ai-voice" | "stock-ledger";
  image?: string;
  imageAlt?: string;
  steps: { label: string; detail: string; status: string }[];
}

const SLIDES: SoftwareSlide[] = [
  {
    id: "crm",
    tab: "Sales CRM",
    badge: "Real client build · Anonymised",
    title: "Every lead captured, assigned & followed up — automatically.",
    description:
      "Built for high-volume sales & recruitment teams. Leads from website forms, WhatsApp and calls land in one searchable queue with clear owners and overdue follow-up highlights.",
    serviceSlug: "crm-development",
    serviceLabel: "Explore CRM Development",
    type: "screenshot",
    image: "/images/dash-crm.webp",
    imageAlt:
      "Anonymised production Sales CRM dashboard showing leads table, stage badges, filters and follow-up dates with client names and numbers blurred",
    steps: [
      { label: "01 · Capture", detail: "Website & WhatsApp lead lands cleanly with zero manual copy-paste.", status: "Captured" },
      { label: "02 · Assign", detail: "Auto-routed by service vertical to the right team owner.", status: "Owner set" },
      { label: "03 · Follow-up", detail: "One-click Call & WhatsApp buttons plus timed next-step alerts.", status: "Scheduled" },
      { label: "04 · Export", detail: "CSV import/export & stage conversion tracking in real time.", status: "Tracked" },
    ],
  },
  {
    id: "ats",
    tab: "ATS & Hiring",
    badge: "Real client build · Anonymised",
    title: "AI-assisted applicant tracking built for human hiring teams.",
    description:
      "Upload résumés, match open requisitions, run internal screening pipelines and track recruiter performance from one calm workspace — keeping final hiring decisions in human hands.",
    serviceSlug: "applicant-tracking-systems",
    serviceLabel: "Explore ATS Development",
    type: "screenshot",
    image: "/images/dash-ats.webp",
    imageAlt:
      "Anonymised production Applicant Tracking System dashboard showing ATS Assistant, quick-action tiles, CV timeline chart and pipeline KPIs with names and figures blurred",
    steps: [
      { label: "01 · Intake", detail: "ATS Assistant parses résumés and matches open job requisitions.", status: "Parsed" },
      { label: "02 · Screen", detail: "Recruiters advance candidates across Kanban screening stages.", status: "In review" },
      { label: "03 · Schedule", detail: "Interview slots, alerts and hiring-manager views stay synced.", status: "Booked" },
      { label: "04 · Readout", detail: "Daily CV timeline & acceptance ratios updated live.", status: "Reported" },
    ],
  },
  {
    id: "ops",
    tab: "Verification Portal",
    badge: "Real client build · Anonymised",
    title: "Multi-company verification & MIS billing portal.",
    description:
      "Replaces scattered Excel trackers with live case statuses (Pending, In Progress, Amber, Discrepancy, Green), client portals, progress bars and one-click MIS reports.",
    serviceSlug: "company-dashboards",
    serviceLabel: "Explore Company Dashboards",
    type: "screenshot",
    image: "/images/dash-verification.webp",
    imageAlt:
      "Anonymised production Verification Overview portal showing case status pipeline, company progress bars and MIS billing controls with client names and counts blurred",
    steps: [
      { label: "01 · Create", detail: "New verification case opened with structured check fields.", status: "Logged" },
      { label: "02 · Track", detail: "Live progress bars flag Insufficiency, Amber & Discrepancy.", status: "Monitored" },
      { label: "03 · Clear", detail: "Completed checks turn Green with full client-user visibility.", status: "Verified" },
      { label: "04 · Bill", detail: "Monthly Billing & MIS Report exported in a single click.", status: "Exported" },
    ],
  },
  {
    id: "ai-assistant",
    tab: "AI Voice Assistant",
    badge: "Live interactive walkthrough",
    title: "Answers inbound calls in 2 seconds & files structured enquiries.",
    description:
      "Never miss a warm caller during busy hours. The AI assistant answers approved hours & pricing questions, captures intent and callback time, and hands off immediately when someone asks for a human.",
    serviceSlug: "ai-voice-caller",
    serviceLabel: "Explore AI Voice Caller",
    type: "ai-voice",
    steps: [
      { label: "01 · Ring answered", detail: "Inbound call answered warmly in 1.8s with upfront AI framing.", status: "Connected" },
      { label: "02 · Verified reply", detail: "Shares approved location, hours & stockist facts — zero hallucination.", status: "Answered" },
      { label: "03 · Fields extracted", detail: "Extracts caller name, enquiry type, preferred time & callback mode.", status: "Structured" },
      { label: "04 · CRM handoff", detail: "Record pushed to CRM + owner alert sent in 18 seconds flat.", status: "Filed" },
    ],
  },
  {
    id: "stock",
    tab: "Stock & Billing",
    badge: "Live interactive walkthrough",
    title: "Follow every carton from supplier delivery to daily sale.",
    description:
      "Phone-friendly inventory & sales ledger where every stock-on-hand number traces directly to its purchase order, delivery receipt, party name and date.",
    serviceSlug: "sales-purchase-tracking",
    serviceLabel: "Explore Sales & Stock Tracking",
    type: "stock-ledger",
    steps: [
      { label: "01 · Opening", detail: "Clean opening ledger starts verified at 0 cartons on hand.", status: "0 cartons" },
      { label: "02 · Purchase", detail: "Loading bay logs PO-408 (+24 cartons) against supplier slip.", status: "24 cartons" },
      { label: "03 · Sale", detail: "Counter logs SL-219 (−6 cartons) during Saturday pop-up.", status: "18 cartons" },
      { label: "04 · Reconcile", detail: "Source document, party & batch code inspectable in one tap.", status: "Reconciled" },
    ],
  },
];

export function SoftwareShowcaseCinema() {
  const [activeSlideIdx, setActiveSlideIdx] = useState(0);
  const [stepIdx, setStepIdx] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);

  const slide = SLIDES[activeSlideIdx];
  const activeStep = slide.steps[stepIdx];

  // Smooth self-playing walkthrough cycling through the 4 live steps like a lightweight video
  useEffect(() => {
    if (!autoPlay) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) return;

    const timer = setInterval(() => {
      setStepIdx((prev) => (prev + 1) % slide.steps.length);
    }, 2600);
    return () => clearInterval(timer);
  }, [autoPlay, activeSlideIdx, slide.steps.length]);

  const selectSlide = (idx: number) => {
    setActiveSlideIdx(idx);
    setStepIdx(0);
  };

  return (
    <section
      aria-labelledby="software-cinema-heading"
      data-surface="dark"
      className="on-dark border-b-2 border-ink bg-ink py-16 text-ivory lg:py-22"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-citron px-3.5 py-1 font-mono text-xs font-bold uppercase tracking-wider text-ink">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Real dashboards &amp; software in motion</span>
            </span>
            <h2
              id="software-cinema-heading"
              className="font-editorial mt-4 text-3xl font-extrabold leading-tight text-ivory sm:text-5xl"
            >
              See the software we build — working live.
            </h2>
            <p className="measure-prose mt-3 text-base text-ivory/75 sm:text-lg">
              Real production systems we’ve built (client logos, names and exact
              figures blurred for confidentiality) alongside live animated
              walkthroughs of our AI Voice Assistant and Stock Ledger.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setAutoPlay((v) => !v)}
            className="inline-flex min-h-[46px] w-fit items-center gap-2 rounded-full border border-ivory/30 bg-ivory/10 px-4 py-2 text-xs font-bold uppercase tracking-wider text-ivory hover:bg-ivory hover:text-ink"
          >
            {autoPlay ? (
              <>
                <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Pause walkthrough</span>
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                <span>Auto-play walkthrough</span>
              </>
            )}
          </button>
        </div>

        {/* 5 Software switcher tabs */}
        <div
          role="tablist"
          aria-label="Software and dashboard demos"
          className="mt-8 flex flex-wrap gap-2"
        >
          {SLIDES.map((s, idx) => {
            const active = idx === activeSlideIdx;
            return (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => selectSlide(idx)}
                className={`inline-flex min-h-[46px] items-center gap-2 rounded-full border-2 px-4 py-2 text-sm font-bold transition-colors ${
                  active
                    ? "border-citron bg-citron text-ink"
                    : "border-ivory/20 bg-ivory/5 text-ivory hover:border-ivory/50"
                }`}
              >
                {s.id === "crm" && <Briefcase className="h-4 w-4" aria-hidden="true" />}
                {s.id === "ats" && <Users className="h-4 w-4" aria-hidden="true" />}
                {s.id === "ops" && <ShieldCheck className="h-4 w-4" aria-hidden="true" />}
                {s.id === "ai-assistant" && <PhoneCall className="h-4 w-4" aria-hidden="true" />}
                {s.id === "stock" && <PackageCheck className="h-4 w-4" aria-hidden="true" />}
                <span>{s.tab}</span>
              </button>
            );
          })}
        </div>

        {/* Main Cinema Stage */}
        <div className="mt-6 grid items-stretch gap-6 lg:grid-cols-12">
          {/* Left: Live Animated Screen (8 cols) */}
          <div className="flex flex-col overflow-hidden rounded-3xl border-2 border-ivory/20 bg-[#1B1917] lg:col-span-8">
            {/* Browser / App chrome bar */}
            <div className="flex items-center justify-between gap-3 border-b border-ivory/15 bg-black/50 px-4 py-3">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-tangerine" />
                <span className="h-2.5 w-2.5 rounded-full bg-citron" />
                <span className="h-2.5 w-2.5 rounded-full bg-guava" />
                <span className="ml-2 font-mono text-[11px] uppercase tracking-wider text-ivory/70">
                  {slide.badge}
                </span>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-citron/20 px-2.5 py-0.5 font-mono text-[11px] font-bold text-citron">
                <span className="h-1.5 w-1.5 rounded-full bg-citron" />
                {activeStep.status}
              </span>
            </div>

            {/* Dynamic visual body */}
            <div className="relative flex-1 p-4 sm:p-5">
              {slide.type === "screenshot" && slide.image && (
                <div className="relative overflow-hidden rounded-2xl border border-ivory/15 bg-ivory">
                  <img
                    src={slide.image}
                    alt={slide.imageAlt || slide.title}
                    width={1024}
                    height={490}
                    loading="lazy"
                    className="h-auto w-full object-contain"
                  />
                  {/* Floating live walkthrough callout pill showing what the software is doing right now */}
                  <div className="flex flex-wrap items-center justify-between gap-2 border-t border-ink/15 bg-ivory px-4 py-3 text-ink">
                    <div className="flex items-center gap-2.5">
                      <span className="rounded-md bg-ink px-2 py-0.5 font-mono text-[11px] font-bold text-citron">
                        {activeStep.label}
                      </span>
                      <span className="text-xs font-semibold sm:text-sm">
                        {activeStep.detail}
                      </span>
                    </div>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                      Client data anonymised
                    </span>
                  </div>
                </div>
              )}

              {slide.type === "ai-voice" && (
                <div className="grid h-full gap-4 rounded-2xl border border-ivory/15 bg-black/55 p-4 sm:grid-cols-12 sm:p-6">
                  {/* Animated voice call panel */}
                  <div className="flex flex-col justify-between rounded-xl border border-ivory/15 bg-ink p-4 sm:col-span-7">
                    <div>
                      <div className="flex items-center justify-between border-b border-ivory/15 pb-3">
                        <span className="inline-flex items-center gap-2 font-mono text-xs font-bold text-citron">
                          <PhoneCall className="h-4 w-4" aria-hidden="true" />
                          <span>Inbound Voice Assistant · Live</span>
                        </span>
                        <span className="font-mono text-[11px] text-ivory/65 tabular-nums">
                          00:1{stepIdx + 2}
                        </span>
                      </div>

                      {/* Subtle visual waveform bars */}
                      <div className="my-4 flex h-10 items-end gap-1.5" aria-hidden="true">
                        {[32, 68, 48, 92, 54, 80, 40, 88, 60, 74, 42, 64, 38, 76, 52].map(
                          (h, i) => (
                            <span
                              key={i}
                              style={{
                                height: `${((h + stepIdx * 19) % 85) + 15}%`,
                              }}
                              className="flex-1 rounded-full bg-tangerine transition-all duration-500"
                            />
                          )
                        )}
                      </div>

                      <div className="space-y-2.5 text-xs sm:text-sm">
                        <div className="rounded-lg bg-ivory/10 p-3 text-ivory/90">
                          <strong className="block font-mono text-[10px] uppercase text-citron">
                            Assistant
                          </strong>
                          “Hi! You’ve reached Wolvora’s studio desk. Want timings,
                          a product hold, or a direct callback?”
                        </div>
                        {stepIdx >= 1 && (
                          <div className="rounded-lg bg-tangerine/25 p-3 text-ivory">
                            <strong className="block font-mono text-[10px] uppercase text-tangerine">
                              Caller
                            </strong>
                            “Saw the Saturday reel — can you hold a 6-pack for
                            11:30 and text me confirmation?”
                          </div>
                        )}
                        {stepIdx >= 2 && (
                          <div className="rounded-lg bg-ultramarine/45 p-3 text-ivory">
                            <strong className="block font-mono text-[10px] uppercase text-citron">
                              Assistant (Verified answer)
                            </strong>
                            “Done — Corner Stall 4 is open 10:00–17:00. I’ve
                            logged your 11:30 hold and queued SMS confirmation.”
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Live structured CRM extraction */}
                  <div className="flex flex-col justify-between rounded-xl border border-citron/35 bg-ivory p-4 text-ink sm:col-span-5">
                    <div>
                      <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-ultramarine">
                        Auto-extracted to CRM
                      </span>
                      <dl className="mt-3 space-y-2.5 text-xs">
                        <div className="rounded-lg bg-ivory-deep p-2.5">
                          <dt className="font-mono text-[10px] uppercase text-ink-muted">
                            Enquiry type
                          </dt>
                          <dd className="mt-0.5 font-bold text-ink">
                            {stepIdx >= 1 ? "Pop-up hold + location" : "Listening…"}
                          </dd>
                        </div>
                        <div className="rounded-lg bg-ivory-deep p-2.5">
                          <dt className="font-mono text-[10px] uppercase text-ink-muted">
                            Requested slot
                          </dt>
                          <dd className="mt-0.5 font-bold text-ink tabular-nums">
                            {stepIdx >= 2 ? "Saturday · 11:30 pickup" : "Listening…"}
                          </dd>
                        </div>
                        <div className="rounded-lg bg-ivory-deep p-2.5">
                          <dt className="font-mono text-[10px] uppercase text-ink-muted">
                            CRM Record &amp; Owner
                          </dt>
                          <dd className="mt-0.5 font-bold text-ultramarine">
                            {stepIdx >= 3 ? "PS-104 → Assigned to Dev ✓" : "Preparing record…"}
                          </dd>
                        </div>
                      </dl>
                    </div>
                    <p className="mt-3 border-t border-ink/10 pt-2.5 font-mono text-[10px] text-ink-muted">
                      Asks for a human? Transfers or flags priority immediately.
                    </p>
                  </div>
                </div>
              )}

              {slide.type === "stock-ledger" && (
                <div className="rounded-2xl border border-ivory/15 bg-ivory p-5 text-ink">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/15 pb-3">
                    <div>
                      <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-ink-muted">
                        Live Stock &amp; Billing Ledger
                      </span>
                      <h4 className="font-editorial text-lg font-extrabold text-ink">
                        Peel Session 330ml · Carton Reconciliation
                      </h4>
                    </div>
                    <div className="rounded-xl border-2 border-ink bg-citron px-4 py-1.5 text-right tabular-nums">
                      <span className="block font-mono text-[10px] font-bold uppercase">
                        On hand
                      </span>
                      <span className="font-editorial text-2xl font-extrabold">
                        {stepIdx === 0 ? "0" : stepIdx === 1 ? "24" : "18"} cartons
                      </span>
                    </div>
                  </div>

                  <div className="mt-4 space-y-2.5 text-sm">
                    <div
                      className={`flex items-center justify-between rounded-xl border p-3 transition-all ${
                        stepIdx >= 1
                          ? "border-ink bg-ivory-deep opacity-100"
                          : "border-ink/10 opacity-40"
                      }`}
                    >
                      <div>
                        <span className="font-mono text-xs font-bold text-ultramarine">
                          PO-408 · Purchase receipt
                        </span>
                        <p className="text-xs text-ink-muted">
                          Citrus Bottling Works · Loading bay verified
                        </p>
                      </div>
                      <span className="font-mono text-sm font-extrabold text-ultramarine tabular-nums">
                        +24
                      </span>
                    </div>

                    <div
                      className={`flex items-center justify-between rounded-xl border p-3 transition-all ${
                        stepIdx >= 2
                          ? "border-ink bg-ivory-deep opacity-100"
                          : "border-ink/10 opacity-40"
                      }`}
                    >
                      <div>
                        <span className="font-mono text-xs font-bold text-tangerine">
                          SL-219 · Sales dispatch
                        </span>
                        <p className="text-xs text-ink-muted">
                          Saturday Pop-Up Stall · Till tally matched
                        </p>
                      </div>
                      <span className="font-mono text-sm font-extrabold text-tangerine tabular-nums">
                        −6
                      </span>
                    </div>

                    <div
                      className={`flex items-center justify-between rounded-xl border-2 p-3 transition-all ${
                        stepIdx >= 3
                          ? "border-ink bg-citron/50 opacity-100"
                          : "border-ink/10 opacity-40"
                      }`}
                    >
                      <span className="inline-flex items-center gap-2 text-xs font-bold text-ink">
                        <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                        <span>Source receipts &amp; CSV bookkeeping export ready</span>
                      </span>
                      <span className="font-mono text-xs font-bold tabular-nums">
                        Bal: 18
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right: Step-by-step live narration & CTA (4 cols) */}
          <div className="flex flex-col justify-between rounded-3xl border-2 border-ivory/20 bg-ivory/5 p-6 lg:col-span-4">
            <div>
              <h3 className="font-editorial text-2xl font-extrabold leading-snug text-ivory">
                {slide.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-ivory/75">
                {slide.description}
              </p>

              {/* Clickable step indicators synced to auto-play */}
              <ol className="mt-6 space-y-2">
                {slide.steps.map((st, idx) => {
                  const isCurrent = idx === stepIdx;
                  return (
                    <li key={st.label}>
                      <button
                        type="button"
                        onClick={() => {
                          setStepIdx(idx);
                          setAutoPlay(false);
                        }}
                        className={`w-full rounded-xl border p-3 text-left transition-colors ${
                          isCurrent
                            ? "border-citron bg-citron/15 text-ivory"
                            : "border-ivory/10 bg-transparent text-ivory/65 hover:border-ivory/30"
                        }`}
                      >
                        <div className="flex items-center justify-between font-mono text-[11px] font-bold">
                          <span className={isCurrent ? "text-citron" : ""}>
                            {st.label}
                          </span>
                          <span className="opacity-75">{st.status}</span>
                        </div>
                        <p className="mt-1 text-xs leading-snug">{st.detail}</p>
                      </button>
                    </li>
                  );
                })}
              </ol>
            </div>

            <div className="mt-6 border-t border-ivory/15 pt-5">
              <Link
                href={`/services/${slide.serviceSlug}/`}
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-citron px-5 py-2.5 text-sm font-extrabold text-ink transition-colors hover:bg-tangerine"
              >
                <span>{slide.serviceLabel}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
