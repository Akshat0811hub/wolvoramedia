"use client";

import React, { useState } from "react";
import { Copy, Check, AlertTriangle, CheckCircle2 } from "lucide-react";

export function JournalInteractiveModule({
  type,
}: {
  type: "crop-study" | "brief-template" | "receptionist-handoff";
}) {
  if (type === "crop-study") return <ThreeCropStudy />;
  if (type === "brief-template") return <AnnotatedBriefModule />;
  return <ReceptionistHandoffModule />;
}

function ThreeCropStudy() {
  const [selected, setSelected] = useState<"wide" | "square" | "vertical">("vertical");

  const crops = {
    wide: {
      label: "01 · Wide 4:3 (Table)",
      attention: "Point 1: Sunlit striped towel & breathing room",
      verdict: "Best for print posters & desktop hero spreads.",
      frameClass: "aspect-[4/3] max-w-[480px]",
      src: "/images/peel-session-hero.webp",
      dot: { top: "48%", left: "58%" },
    },
    square: {
      label: "02 · Square 1:1 (Feed)",
      attention: "Point 1: Balanced midpoint between can & fruit",
      verdict: "Clean for grid carousels; calm rather than urgent.",
      frameClass: "aspect-square max-w-[330px]",
      src: "/images/peel-session-hero.webp",
      dot: { top: "48%", left: "48%" },
    },
    vertical: {
      label: "03 · Tight 9:16 (Chosen)",
      attention: "Point 1: Cold condensation & ruby citrus highlight",
      verdict: "Chosen for Peel Session launch reel — stops the thumb muted.",
      frameClass: "aspect-[9/16] max-w-[220px] rounded-[22px] border-[4px]",
      src: "/images/peel-pour-detail.webp",
      dot: { top: "40%", left: "45%" },
    },
  };

  const active = crops[selected];

  return (
    <div className="my-8 rounded-2xl border-2 border-ink bg-ivory-deep/65 p-5 sm:p-6">
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Compare three Peel Session crops">
        {(["wide", "square", "vertical"] as const).map((k) => (
          <button
            key={k}
            type="button"
            role="tab"
            aria-selected={selected === k}
            onClick={() => setSelected(k)}
            className={`min-h-[42px] rounded-full border-2 px-4 py-1.5 text-xs font-bold ${
              selected === k
                ? "border-ink bg-guava text-ink shadow-[2px_2px_0_#141311]"
                : "border-ink/20 bg-ivory text-ink hover:border-ink"
            }`}
          >
            {crops[k].label}
          </button>
        ))}
      </div>

      <div className="mt-5 flex flex-col items-center gap-5 md:flex-row">
        <div className="flex min-h-[300px] w-full flex-1 items-center justify-center rounded-xl border border-ink/15 bg-ivory p-4">
          <div
            className={`relative w-full overflow-hidden rounded-lg border-2 border-ink ${active.frameClass}`}
          >
            <img
              src={active.src}
              alt={`Peel Session ${active.label}`}
              width={1152}
              height={864}
              className="h-full w-full object-cover"
            />
            <span
              style={{ top: active.dot.top, left: active.dot.left }}
              className="pointer-events-none absolute flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-ink bg-citron font-mono text-xs font-extrabold text-ink"
            >
              1
            </span>
          </div>
        </div>

        <div className="w-full space-y-2 md:w-72">
          <span className="inline-block rounded bg-ink px-2.5 py-0.5 font-mono text-[11px] text-citron">
            First point of attention
          </span>
          <p className="font-editorial text-lg font-extrabold text-ink">
            {active.attention}
          </p>
          <p className="text-sm text-ink-muted">{active.verdict}</p>
        </div>
      </div>
    </div>
  );
}

const BLANK_BRIEF_TEMPLATE = `ONE-PAGE CREATOR BRIEF — WOLVORA TEMPLATE
=========================================
1. OBJECTIVE (One sentence):
   [What should a viewer recognise or do after watching?]

2. SINGLE KEY FACT (Non-negotiable):
   [One concrete, verifiable product or launch detail]

3. CREATOR FREEDOM (Keep it natural):
   [Tone, opening line, kitchen/street setting, editing rhythm — creator's call]

4. DELIVERABLES:
   - Format & count: [e.g. 1 × 9:16 Reel (20-30s) + 2 still frames]
   - Disclosure tag: [e.g. Paid partnership / Gifted barter clearly labelled]
   - Tag / Pin / Link: [Exact handle, street pin or tracked link]

5. USAGE RIGHTS:
   - Organic brand reposting: [Yes / No · Duration]
   - Paid ad whitelisting: [Excluded / Included for __ days]

6. REVIEW & PUBLISH DATES:
   - Draft due for factual check: [Date & Time]
   - Target publish window: [Date & Time]
`;

function AnnotatedBriefModule() {
  const [copied, setCopied] = useState(false);

  const annotations = [
    {
      num: "01",
      field: "Objective",
      example: "Let local Saturday market-goers recognise Corner Stall 4 and know cold Peel Session is pouring until 17:00.",
      why: "Prevents vague ‘raise awareness’ briefs.",
    },
    {
      num: "02",
      field: "Key fact",
      example: "Pressed whole blood-orange peel; crisp dry finish (half the sugar of standard soda).",
      why: "One honest fact beats five crammed claims.",
    },
    {
      num: "03",
      field: "Creator freedom",
      example: "Choose your own opening line, morning setting and reaction — keep your real voice.",
      why: "Audiences trust the creator’s cadence, not ad copy.",
    },
    {
      num: "04",
      field: "Deliverables",
      example: "1 × 25s 9:16 reel (captioned) + 2 daylight stills + geotagged street pin.",
      why: "Removes ambiguity on format and captions.",
    },
    {
      num: "05",
      field: "Usage",
      example: "90-day organic repost with tag. Paid ad whitelisting excluded unless upgraded.",
      why: "Protects both brand and creator up front.",
    },
    {
      num: "06",
      field: "Review date",
      example: "Draft due Thursday 16:00 for factual & hours check; publish Saturday 09:30.",
      why: "Gives a calm buffer without launch-morning panic.",
    },
  ];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(BLANK_BRIEF_TEMPLATE);
      setCopied(true);
      setTimeout(() => setCopied(false), 2600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="my-8 space-y-5">
      <div className="rounded-2xl border-2 border-ink bg-ivory p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/12 pb-3">
          <span className="font-editorial text-lg font-extrabold text-ink">
            Annotated one-page brief (Peel Session example)
          </span>
          <span className="rounded-full bg-tangerine px-3 py-0.5 font-mono text-xs font-bold text-ink">
            6 essential blocks
          </span>
        </div>

        <dl className="mt-4 divide-y divide-ink/12">
          {annotations.map((row) => (
            <div
              key={row.num}
              className="grid gap-2 py-3.5 sm:grid-cols-12 sm:gap-4"
            >
              <dt className="sm:col-span-3">
                <span className="font-mono text-xs font-bold text-tangerine">
                  {row.num}
                </span>
                <span className="ml-2 font-editorial text-base font-extrabold text-ink">
                  {row.field}
                </span>
              </dt>
              <dd className="sm:col-span-6 text-sm font-medium text-ink">
                {row.example}
              </dd>
              <dd className="sm:col-span-3 text-xs text-ink-muted">
                <strong className="text-ink">Why:</strong> {row.why}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      {/* Copyable blank version */}
      <div className="rounded-2xl border-2 border-ink bg-ink p-5 text-ivory">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-citron">
            Usable blank template — copy into your next campaign
          </span>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-citron px-4 py-1.5 text-xs font-extrabold text-ink hover:bg-tangerine"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Copied blank brief</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Copy blank brief</span>
              </>
            )}
          </button>
        </div>

        <pre className="mt-3 overflow-x-auto rounded-xl bg-ivory/10 p-4 font-mono text-xs leading-relaxed text-ivory/90">
          {BLANK_BRIEF_TEMPLATE}
        </pre>
      </div>
    </div>
  );
}

function ReceptionistHandoffModule() {
  const [layer, setLayer] = useState<"all" | "ambiguous">("all");

  return (
    <div className="my-8 rounded-2xl border-2 border-ink bg-ivory p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/12 pb-3">
        <span className="font-editorial text-lg font-extrabold text-ink">
          Three-layer call handoff (Fictional transcript)
        </span>
        <button
          type="button"
          onClick={() => setLayer((l) => (l === "all" ? "ambiguous" : "all"))}
          className={`min-h-[40px] rounded-full border-2 px-4 py-1 text-xs font-bold ${
            layer === "ambiguous"
              ? "border-ink bg-tangerine text-ink"
              : "border-ink/25 bg-ivory-deep text-ink hover:border-ink"
          }`}
        >
          {layer === "ambiguous"
            ? "Showing human-escalation flag"
            : "Highlight ambiguous answer"}
        </button>
      </div>

      <div className="mt-5 grid gap-4 md:grid-cols-3">
        {/* Layer 1: Caller's own words */}
        <div className="rounded-xl border border-ink/20 bg-ivory-deep/65 p-4">
          <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-ink-muted">
            01 · Caller’s own words
          </span>
          <p className="mt-2 text-sm leading-relaxed text-ink">
            “Hi, where’s your Saturday stall? Also we’re shooting nearby on
            Monday —{" "}
            <mark
              className={`rounded px-1 ${
                layer === "ambiguous"
                  ? "bg-tangerine font-bold text-ink"
                  : "bg-citron/70 text-ink"
              }`}
            >
              could you send a few chilled cases over before noon?
            </mark>
            ”
          </p>
        </div>

        {/* Layer 2: Structured request */}
        <div className="rounded-xl border border-ink/20 bg-ivory-deep/65 p-4">
          <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-ultramarine">
            02 · Structured request
          </span>
          <dl className="mt-2 space-y-2 text-xs">
            <div>
              <dt className="text-ink-muted">Verified Q answered:</dt>
              <dd className="font-bold text-ink">Corner Stall 4 (Sat 10:00–17:00)</dd>
            </div>
            <div
              className={`rounded p-2 ${
                layer === "ambiguous"
                  ? "border-2 border-ink bg-tangerine/35"
                  : "bg-ivory"
              }`}
            >
              <dt className="flex items-center gap-1 font-bold text-ink">
                <AlertTriangle className="h-3.5 w-3.5 text-tangerine" aria-hidden="true" />
                <span>Ambiguous field (Needs human):</span>
              </dt>
              <dd className="mt-0.5 text-ink">
                “A few chilled cases Monday” — exact count, wholesale rate &amp; chilled courier unconfirmed.
              </dd>
            </div>
          </dl>
        </div>

        {/* Layer 3: Team follow-up task */}
        <div className="rounded-xl border-2 border-ink bg-ink p-4 text-ivory">
          <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-citron">
            03 · Team follow-up task
          </span>
          <p className="mt-2 flex items-start gap-2 text-sm font-bold">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-citron" aria-hidden="true" />
            <span>Call Priya back before 14:00 to confirm case count &amp; Monday cold courier.</span>
          </p>
          <p className="mt-2 text-xs text-ivory/75">
            Assistant never guessed a price or promised Monday delivery — it
            captured the exact quote and handed judgement to the owner.
          </p>
        </div>
      </div>
    </div>
  );
}
