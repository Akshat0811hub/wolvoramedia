"use client";

import React, { useState } from "react";
import { CheckCircle2, Smartphone, PhoneCall } from "lucide-react";

export function CaseStudyInteractive({
  type,
}: {
  type: "peel-crop" | "split-mobile" | "enquiry-state";
}) {
  if (type === "peel-crop") return <PeelCropExplorer />;
  if (type === "split-mobile") return <SplitTimeMobileExplorer />;
  return <EnquiryStateExplorer />;
}

function PeelCropExplorer() {
  const [format, setFormat] = useState<"poster" | "feed" | "vertical">("vertical");

  const specs = {
    poster: {
      label: "Poster (4:3)",
      aspect: "aspect-[4/3] max-w-[540px]",
      src: "/images/peel-session-hero.webp",
      focalTop: "46%",
      focalLeft: "56%",
      note: "Focal point rests right between the condensation droplets and blood-orange core — generous striped towel margins hold poster headlines cleanly.",
    },
    feed: {
      label: "Feed (1:1)",
      aspect: "aspect-square max-w-[360px]",
      src: "/images/peel-session-hero.webp",
      focalTop: "48%",
      focalLeft: "48%",
      note: "Balanced square framing centres the matte guava can and citrus wedges for carousel covers and stockist grid previews.",
    },
    vertical: {
      label: "Vertical video (9:16)",
      aspect: "aspect-[9/16] max-w-[235px] rounded-[24px] border-[4px]",
      src: "/images/peel-pour-detail.webp",
      focalTop: "40%",
      focalLeft: "46%",
      note: "Focal point climbs into the upper-middle third so chilled texture stops the scroll while leaving the bottom third open for live street captions.",
    },
  };

  const active = specs[format];

  return (
    <div className="rounded-2xl border-2 border-ink bg-ivory p-5 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/12 pb-3">
        <div>
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-tangerine">
            Interactive frame study · Peel Session
          </span>
          <h3 className="font-editorial text-xl font-extrabold text-ink">
            Move the crop between poster, feed and vertical video
          </h3>
        </div>
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Choose crop aspect ratio">
          {(["poster", "feed", "vertical"] as const).map((k) => (
            <button
              key={k}
              type="button"
              role="tab"
              aria-selected={format === k}
              onClick={() => setFormat(k)}
              className={`min-h-[42px] rounded-full border-2 px-4 py-1.5 text-xs font-bold ${
                format === k
                  ? "border-ink bg-tangerine text-ink shadow-[2px_2px_0_#141311]"
                  : "border-ink/20 bg-ivory text-ink hover:border-ink"
              }`}
            >
              {specs[k].label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-5 grid items-center gap-6 lg:grid-cols-12">
        <div className="flex min-h-[360px] items-center justify-center rounded-xl border border-ink/15 bg-ivory-deep p-5 lg:col-span-7">
          <div
            className={`relative w-full overflow-hidden rounded-xl border-2 border-ink bg-ivory shadow-lg transition-all ${active.aspect}`}
          >
            <img
              src={active.src}
              alt={`Peel Session framed for ${active.label}`}
              width={1152}
              height={864}
              className="h-full w-full object-cover"
            />
            <span
              style={{ top: active.focalTop, left: active.focalLeft }}
              className="pointer-events-none absolute flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-ink bg-citron font-mono text-xs font-extrabold text-ink shadow"
            >
              ●
            </span>
          </div>
        </div>

        <div className="space-y-3 lg:col-span-5">
          <span className="inline-block rounded-full bg-ink px-3 py-1 font-mono text-xs text-citron">
            Active crop: {active.label}
          </span>
          <p className="text-base font-medium leading-relaxed text-ink">
            {active.note}
          </p>
          <p className="text-sm text-ink-muted">
            Notice how the focal dot shifts across formats — shooting the master
            with physical margin lets one afternoon shoot deliver street print,
            square feed and 9:16 stories without awkward crops.
          </p>
        </div>
      </div>
    </div>
  );
}

function SplitTimeMobileExplorer() {
  const [corral, setCorral] = useState("Sub-50 min");
  const [registered, setRegistered] = useState(false);

  return (
    <div className="rounded-2xl border-2 border-ink bg-ivory p-5 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-ink/12 pb-3">
        <div className="flex items-center gap-2">
          <Smartphone className="h-5 w-5 text-ultramarine" aria-hidden="true" />
          <h3 className="font-editorial text-xl font-extrabold text-ink">
            How the cobalt &amp; citron “08” bib survives on a 360px phone screen
          </h3>
        </div>
        <span className="font-mono text-xs text-ink-muted">Interactive HTML prototype</span>
      </div>

      <div className="mt-5 grid items-center gap-8 lg:grid-cols-12">
        {/* Live 360px phone frame */}
        <div className="flex justify-center lg:col-span-6">
          <div className="w-full max-w-[330px] overflow-hidden rounded-[26px] border-[4px] border-ink bg-ultramarine text-ivory shadow-[8px_8px_0_#141311]">
            <div className="flex items-center justify-between border-b border-ivory/20 px-4 py-3 font-mono text-[11px]">
              <span>SPLIT TIME · 10K</span>
              <span className="rounded bg-citron px-2 py-0.5 font-extrabold text-ink tabular-nums">
                BIB 08
              </span>
            </div>

            <div className="p-5">
              <p className="font-mono text-[11px] uppercase tracking-wider text-citron">
                Saturday 06:30 · Gravel Loop
              </p>
              <h4 className="font-editorial mt-1 text-3xl font-extrabold leading-[1.02]">
                Run fast. Meet at the corner.
              </h4>

              <div className="mt-4">
                <span className="block font-mono text-[10px] uppercase tracking-wider text-ivory/75">
                  Choose pace corral
                </span>
                <div className="mt-2 grid grid-cols-3 gap-1.5">
                  {["Sub-45 min", "Sub-50 min", "Social pace"].map((p) => (
                    <button
                      key={p}
                      type="button"
                      aria-pressed={corral === p}
                      onClick={() => {
                        setCorral(p);
                        setRegistered(false);
                      }}
                      className={`min-h-[38px] rounded-lg border px-2 py-1 text-[11px] font-bold ${
                        corral === p
                          ? "border-ink bg-citron text-ink"
                          : "border-ivory/30 bg-ivory/10 text-ivory hover:bg-ivory/20"
                      }`}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => setRegistered((v) => !v)}
                className="mt-5 flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border-2 border-ink bg-citron px-4 py-2 text-sm font-extrabold text-ink hover:bg-tangerine"
              >
                {registered ? (
                  <>
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    <span>Spot held ({corral}) · Bib #084</span>
                  </>
                ) : (
                  <span>Reserve {corral} bib →</span>
                )}
              </button>
            </div>
          </div>
        </div>

        <div className="space-y-4 lg:col-span-6">
          <p className="text-base leading-relaxed text-ink">
            Notice that tapping from a street poster QR code or club Instagram
            Story never drops the runner into a generic ticketing screen.
          </p>
          <ul className="space-y-2.5 text-sm text-ink-muted">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-ultramarine" aria-hidden="true" />
              <span>Ultramarine field + citron numeral contrast exceeds WCAG AA at 6.8:1+.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-ultramarine" aria-hidden="true" />
              <span>One-thumb corral selector &amp; 48px primary action button fit cleanly above the fold on 360px.</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

function EnquiryStateExplorer() {
  const [step, setStep] = useState(0);

  const stages = [
    {
      label: "01 · Transcript",
      state: "Incoming call",
      detail: "Caller asks about Saturday stall location & 11:30 6-pack hold while stall is pouring.",
      owner: "Automated voice assistant",
    },
    {
      label: "02 · Assignment",
      state: "Owner assigned",
      detail: "Duplicate check passes; PS-104 created and routed to Dev (Stall Lead) in 12 seconds.",
      owner: "Dev (Stall Lead)",
    },
    {
      label: "03 · Follow-up",
      state: "SMS queued",
      detail: "Caller’s SMS preference respected; 11:15 pickup reminder armed on counter phone.",
      owner: "Dev (Stall Lead)",
    },
    {
      label: "04 · Dashboard state",
      state: "Closed · Picked up (₹1,200)",
      detail: "Monday dashboard reflects 1 attributed store-visit conversion linked back to Rhea K. Reel #04.",
      owner: "Reconciled in Company Dashboard",
    },
  ];

  const active = stages[step];

  return (
    <div className="rounded-2xl border-2 border-ink bg-ivory p-5 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-ink/12 pb-3">
        <div className="flex items-center gap-2">
          <PhoneCall className="h-5 w-5 text-ink" aria-hidden="true" />
          <h3 className="font-editorial text-xl font-extrabold text-ink">
            Watch record PS-104 change state end to end
          </h3>
        </div>
        <span className="rounded-full bg-citron px-3 py-1 font-mono text-xs font-bold text-ink">
          State: {active.state}
        </span>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4" role="tablist" aria-label="Enquiry desk stages">
        {stages.map((s, idx) => (
          <button
            key={s.label}
            type="button"
            role="tab"
            aria-selected={idx === step}
            onClick={() => setStep(idx)}
            className={`min-h-[48px] rounded-xl border-2 px-3 py-2.5 text-left text-xs font-bold ${
              idx === step
                ? "border-ink bg-ink text-citron shadow-[3px_3px_0_#DFFF59]"
                : "border-ink/20 bg-ivory-deep/60 text-ink hover:border-ink"
            }`}
          >
            {s.label}
          </button>
        ))}
      </div>

      <div className="mt-5 rounded-xl border border-ink/20 bg-ivory-deep/70 p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-ink-muted">
          <span>Record: PS-104</span>
          <span>Owner: <strong className="text-ink">{active.owner}</strong></span>
        </div>
        <p className="mt-2 font-editorial text-xl font-bold text-ink">
          {active.detail}
        </p>
      </div>
    </div>
  );
}
