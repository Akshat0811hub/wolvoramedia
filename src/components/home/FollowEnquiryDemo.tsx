"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, PhoneCall, CheckCircle2, Sparkles, ExternalLink } from "lucide-react";

interface EnquiryStep {
  id: "post" | "call" | "handoff" | "dashboard";
  tabLabel: string;
  stepNum: string;
  accent: string;
  accentInk: string;
  image: string;
  imageAlt: string;
  timestamp: string;
  caption: string;
  serviceLabel: string;
  serviceSlug: string;
  evidenceTitle: string;
  evidenceLines: { label: string; value: string }[];
}

const ENQUIRY_REF = "PS-104";

const STEPS: EnquiryStep[] = [
  {
    id: "post",
    tabLabel: "The post",
    stepNum: "01",
    accent: "#FF681D",
    accentInk: "#141311",
    image: "/images/peel-session-hero.webp",
    imageAlt:
      "Condensation-covered matte guava soda can beside blood oranges on striped terrycloth towel",
    timestamp: "Sat · 09:32",
    caption:
      "Creator Rhea K. publishes her Peel Session store-visit pour with the corner street pin and pop-up info line. Enquiry reference PS-104 starts here.",
    serviceLabel: "Store Visit Influencer Marketing",
    serviceSlug: "store-visit-influencer-marketing",
    evidenceTitle: "Source post · Reel #04 (Studio concept)",
    evidenceLines: [
      { label: "Creator", value: "Rhea K. · Neighbourhood food walk" },
      { label: "Tagged landmark", value: "Corner Stall 4, Saturday Market" },
      { label: "Campaign ref", value: ENQUIRY_REF },
    ],
  },
  {
    id: "call",
    tabLabel: "The call",
    stepNum: "02",
    accent: "#2848E8",
    accentInk: "#FFF5E7",
    image: "/images/svc-voice.webp",
    imageAlt:
      "Sculptural ultramarine desk telephone against vivid citron studio backdrop",
    timestamp: "Sat · 10:14",
    caption:
      "A viewer sees the reel and calls while the stall is pouring drinks. The voice assistant answers verified hours and captures caller details under PS-104.",
    serviceLabel: "AI Voice Caller for Inbound Enquiries",
    serviceSlug: "ai-voice-caller",
    evidenceTitle: "Inbound call transcript excerpt (Fictional)",
    evidenceLines: [
      { label: "Caller question", value: "“Just saw Rhea’s reel — where’s the stall, and can you hold a 6-pack for 11:30?”" },
      { label: "Verified reply", value: "Confirmed Corner Stall 4 (open until 17:00) & logged hold request." },
      { label: "Enquiry ref", value: ENQUIRY_REF },
    ],
  },
  {
    id: "handoff",
    tabLabel: "The handoff",
    stepNum: "03",
    accent: "#FFA2BA",
    accentInk: "#141311",
    image: "/images/svc-automation.webp",
    imageAlt:
      "Three colour-coded routing trays in tangerine, ultramarine and citron holding crisp ivory slips",
    timestamp: "Sat · 10:14 (+12s)",
    caption:
      "Twelve seconds after hang-up, the workflow checks for duplicates, attaches source post #04 and assigns PS-104 to the stall owner with an 11:15 reminder.",
    serviceLabel: "Workflow Automations",
    serviceSlug: "workflow-automations",
    evidenceTitle: "Automated routing log · Duplicate-safe",
    evidenceLines: [
      { label: "Trigger", value: "Voice call completed → structured JSON payload" },
      { label: "Duplicate check", value: "New caller confirmed · Ref PS-104 created" },
      { label: "Assigned owner", value: "Dev (Stall Lead) · Alert sent to counter phone" },
    ],
  },
  {
    id: "dashboard",
    tabLabel: "The dashboard",
    stepNum: "04",
    accent: "#DFFF59",
    accentInk: "#141311",
    image: "/images/svc-crm.webp",
    imageAlt:
      "Overhead open linen sales notebook with citron and tangerine tabs and kraft enquiry cards",
    timestamp: "Sat · 10:15",
    caption:
      "The owner opens the live enquiry desk, sees PS-104 queued for 11:30 pickup — and can click the record right below to trace it straight back to the creator post.",
    serviceLabel: "CRM Development",
    serviceSlug: "crm-development",
    evidenceTitle: "Live owner dashboard · Click PS-104 to inspect source",
    evidenceLines: [
      { label: "Record ID", value: ENQUIRY_REF },
      { label: "Status", value: "6-pack chilled & held for 11:30 pickup" },
      { label: "Attributed channel", value: "Peel Session · Creator Store Visit" },
    ],
  },
];

export function FollowEnquiryDemo() {
  const [activeId, setActiveId] = useState<EnquiryStep["id"]>("post");
  const [selectedRecord, setSelectedRecord] = useState(false);

  const active = STEPS.find((s) => s.id === activeId)!;

  return (
    <section
      aria-labelledby="follow-enquiry-heading"
      className="border-y border-ink/15 bg-ivory-deep/65 py-16 lg:py-22"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
        {/* Header with orange-stained receipt anchor */}
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full bg-ink px-3 py-1 font-mono text-xs uppercase tracking-wider text-ivory">
              <span>Studio concept · Ref {ENQUIRY_REF}</span>
            </span>
            <h2
              id="follow-enquiry-heading"
              className="font-editorial mt-4 text-3xl font-extrabold leading-[1.05] text-ink sm:text-5xl"
            >
              Follow <em className="font-italic-accent font-normal text-[1.1em]">one</em>{" "}
              enquiry across both sides of the counter.
            </h2>
            <p className="measure-prose mt-4 text-base text-ink-muted sm:text-lg">
              Most agencies stop at the post. Most software teams never see the
              campaign. Step through one Saturday morning pop-up enquiry —
              without waiting for a video to load.
            </p>
          </div>

          {/* Anchor receipt still life */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-4 rounded-2xl border border-ink/15 bg-ivory p-3 shadow-sm">
              <img
                src="/images/home-receipt-sm.webp"
                alt="Overhead photograph of a crumpled orange-stained Saturday pop-up paper receipt beside blood orange peel and brass clip"
                width={200}
                height={150}
                loading="lazy"
                className="h-24 w-32 shrink-0 rounded-xl border border-ink/10 object-cover"
              />
              <div className="min-w-0">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-tangerine">
                  Peel Session · Sat Pop-Up
                </span>
                <p className="mt-1 text-sm leading-snug text-ink">
                  One orange-stained receipt, one enquiry number (
                  <span className="font-mono font-semibold">{ENQUIRY_REF}</span>
                  ), four connected moments.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Four accessible frame selectors */}
        <div
          role="tablist"
          aria-label="Follow one enquiry stages"
          className="mt-8 grid grid-cols-2 gap-2.5 sm:grid-cols-4"
        >
          {STEPS.map((step) => {
            const isSelected = step.id === activeId;
            return (
              <button
                key={step.id}
                type="button"
                role="tab"
                id={`enquiry-tab-${step.id}`}
                aria-selected={isSelected}
                aria-controls="enquiry-stage-panel"
                onClick={() => {
                  setActiveId(step.id);
                  if (step.id !== "dashboard") setSelectedRecord(false);
                }}
                className={`flex min-h-[56px] items-center justify-between gap-2 rounded-xl border-2 px-4 py-3 text-left transition-colors ${
                  isSelected
                    ? "border-ink bg-ink text-ivory shadow-[4px_4px_0_#FF681D]"
                    : "border-ink/20 bg-ivory text-ink hover:border-ink"
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <span
                    className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full font-mono text-[11px] font-bold"
                    style={{
                      backgroundColor: step.accent,
                      color: step.accentInk,
                    }}
                  >
                    {step.stepNum}
                  </span>
                  <span className="font-editorial text-base font-bold leading-tight">
                    {step.tabLabel}
                  </span>
                </span>
                <span
                  className={`hidden font-mono text-[11px] sm:inline ${
                    isSelected ? "text-citron" : "text-ink-muted"
                  }`}
                >
                  {step.timestamp}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active stage panel */}
        <div
          id="enquiry-stage-panel"
          role="tabpanel"
          aria-labelledby={`enquiry-tab-${active.id}`}
          className="mt-6 grid overflow-hidden rounded-2xl border-2 border-ink bg-ivory lg:grid-cols-12"
        >
          {/* Large frame image */}
          <div className="relative bg-ivory-deep lg:col-span-6">
            <img
              src={active.image}
              alt={active.imageAlt}
              width={1600}
              height={1200}
              loading="lazy"
              className="aspect-[4/3] h-full w-full object-cover"
            />
            <div className="absolute top-4 left-4 flex flex-wrap items-center gap-2">
              <span
                className="rounded-full px-3 py-1 font-mono text-xs font-bold uppercase tracking-wider"
                style={{
                  backgroundColor: active.accent,
                  color: active.accentInk,
                }}
              >
                Step {active.stepNum} · {active.tabLabel}
              </span>
              <span className="rounded-full bg-ink px-3 py-1 font-mono text-xs font-semibold text-ivory">
                Ref {ENQUIRY_REF}
              </span>
            </div>
          </div>

          {/* Live HTML record & link to service */}
          <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-6">
            <div>
              <div className="flex items-center justify-between gap-2 border-b border-ink/12 pb-3">
                <span className="font-mono text-xs uppercase tracking-wider text-ink-muted">
                  {active.evidenceTitle}
                </span>
                <span className="font-mono text-xs font-semibold text-ink tabular-nums">
                  {active.timestamp}
                </span>
              </div>

              <p className="mt-4 text-lg font-medium leading-relaxed text-ink">
                {active.caption}
              </p>

              {/* Live HTML structured evidence rows */}
              {active.id !== "dashboard" ? (
                <dl className="mt-6 space-y-3 rounded-xl border border-ink/15 bg-ivory-deep/65 p-4">
                  {active.evidenceLines.map((row) => (
                    <div
                      key={row.label}
                      className="flex flex-col gap-0.5 border-b border-ink/10 pb-2.5 last:border-b-0 last:pb-0 sm:flex-row sm:justify-between sm:gap-4"
                    >
                      <dt className="font-mono text-xs uppercase tracking-wider text-ink-muted">
                        {row.label}
                      </dt>
                      <dd className="text-sm font-semibold text-ink sm:text-right">
                        {row.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              ) : (
                /* Interactive dashboard table where clicking PS-104 opens the originating post! */
                <div className="mt-5 space-y-3">
                  <div className="overflow-hidden rounded-xl border border-ink/20 bg-ivory">
                    <div className="flex items-center justify-between border-b border-ink/15 bg-ink px-4 py-2 text-xs font-mono text-ivory">
                      <span>Owner Queue · Saturday Pop-Up</span>
                      <span className="text-citron">3 active</span>
                    </div>
                    <div className="divide-y divide-ink/10">
                      <button
                        type="button"
                        onClick={() => setSelectedRecord((v) => !v)}
                        aria-expanded={selectedRecord}
                        className={`flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left transition-colors ${
                          selectedRecord
                            ? "bg-citron/55"
                            : "bg-ivory hover:bg-citron/25"
                        }`}
                      >
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="rounded bg-ink px-1.5 py-0.5 font-mono text-xs font-bold text-citron">
                              {ENQUIRY_REF}
                            </span>
                            <span className="font-semibold text-ink">
                              Nikhil M. · Hold 6-pack (11:30)
                            </span>
                          </div>
                          <p className="mt-0.5 text-xs text-ink-muted">
                            Source: Inbound voice call · Owner: Dev · Tap to inspect originating post
                          </p>
                        </div>
                        <span className="shrink-0 rounded-full border border-ink px-2.5 py-1 font-mono text-[11px] font-bold text-ink">
                          {selectedRecord ? "Hide source" : "Inspect post"}
                        </span>
                      </button>

                      <div className="flex items-center justify-between gap-3 px-4 py-3 text-sm text-ink-muted">
                        <span>
                          <span className="mr-2 font-mono text-xs">PS-103</span>
                          Aarti V. · Corner stall directions
                        </span>
                        <span className="inline-flex items-center gap-1 font-mono text-xs text-ink">
                          <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                          Answered
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Origin post trace panel when PS-104 is selected */}
                  {selectedRecord && (
                    <div className="flex flex-col gap-4 rounded-xl border-2 border-ink bg-tangerine/15 p-4 sm:flex-row sm:items-center">
                      <img
                        src="/images/peel-session-hero-sm.webp"
                        alt="Originating Peel Session creator post showing chilled guava can on striped terrycloth"
                        width={120}
                        height={90}
                        className="h-20 w-28 shrink-0 rounded-lg border border-ink/20 object-cover"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-ink">
                          <Sparkles className="h-3.5 w-3.5 text-tangerine" aria-hidden="true" />
                          <span>Attributed back to originating post</span>
                        </div>
                        <p className="mt-1 text-sm font-semibold text-ink">
                          Rhea K. · Peel Session Store Visit Reel #04 (Published Sat 09:32)
                        </p>
                        <p className="mt-0.5 text-xs text-ink-muted">
                          Caller mentioned Rhea’s corner landmark pin during the 10:14 call — logged automatically on {ENQUIRY_REF}.
                        </p>
                        <button
                          type="button"
                          onClick={() => setActiveId("post")}
                          className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-ultramarine underline underline-offset-2"
                        >
                          <span>Jump back to Step 01 (The post)</span>
                          <ExternalLink className="h-3 w-3" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Link directly to the service powering this stage */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-ink/12 pt-5">
              <div>
                <span className="block font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                  Made possible by
                </span>
                <Link
                  href={`/services/${active.serviceSlug}/`}
                  className="inline-flex items-center gap-1.5 font-editorial text-lg font-bold text-ink underline decoration-2 underline-offset-4 hover:text-ultramarine"
                  style={{ textDecorationColor: active.accent }}
                >
                  <span>{active.serviceLabel}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>

              {active.id !== "dashboard" ? (
                <button
                  type="button"
                  onClick={() => {
                    const idx = STEPS.findIndex((s) => s.id === activeId);
                    setActiveId(STEPS[idx + 1].id);
                  }}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-ink px-4 py-2 text-sm font-semibold text-ivory hover:bg-ultramarine"
                >
                  <span>Next: {STEPS[STEPS.findIndex((s) => s.id === activeId) + 1].tabLabel}</span>
                  <PhoneCall className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              ) : (
                <Link
                  href="/work/enquiry-desk/"
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-sm font-semibold text-ivory hover:bg-ultramarine"
                >
                  <span>Read The Enquiry Desk study</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
