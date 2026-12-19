"use client";

import React, { useState } from "react";
import { Film, Sparkles, Newspaper, Search, ArrowRight, CheckCircle2 } from "lucide-react";

/* ============================================================================
 * 6. UGC / USER-GENERATED CONTENT — 3 opening hooks -> 3 storyboard frames
 * ========================================================================== */
export function UgcDemo() {
  const [hookId, setHookId] = useState<"question" | "demo" | "impression">("question");

  const hooks = {
    question: {
      label: "Question opening",
      subtitle: "Stops scrollers who share the same frustration.",
      frames: [
        {
          time: "0:00 – 0:03",
          shot: "Tight hand-held pour in window light",
          caption: "“Why does every citrus soda taste like melted orange candy?”",
        },
        {
          time: "0:03 – 0:07",
          shot: "Close-up of matte guava can condensation + fresh blood orange",
          caption: "“Peel Session uses pressed blood-orange peel — half the sugar, crisp bite.”",
        },
        {
          time: "0:07 – 0:12",
          shot: "Ice clink + crisp sip reaction at kitchen table",
          caption: "“Poured cold this Saturday at Corner Stall 4 — or grab a chilled 4-pack.”",
        },
      ],
    },
    demo: {
      label: "Demonstration opening",
      subtitle: "Visual proof in the first two seconds — works completely muted.",
      frames: [
        {
          time: "0:00 – 0:03",
          shot: "Macro crack of can tab + bright ruby fizz hitting crystal ice",
          caption: "“Watch the colour — zero food dye, just pressed blood orange.”",
        },
        {
          time: "0:03 – 0:08",
          shot: "Side-by-side glass compare next to fresh orange wedge",
          caption: "“Dry finish like a proper spritz, zero alcohol, cold in 90 seconds.”",
        },
        {
          time: "0:08 – 0:14",
          shot: "Creator packs 4-pack into canvas tote",
          caption: "“Stocked for the weekend. Tap below to find Saturday’s stall pin.”",
        },
      ],
    },
    impression: {
      label: "First-impression opening",
      subtitle: "Honest candid reaction for warm organic & retargeting feeds.",
      frames: [
        {
          time: "0:00 – 0:03",
          shot: "Creator lifts chilled can out of tangerine mailer box",
          caption: "“Okay, I’m genuinely picky about orange sodas — let’s try this cold.”",
        },
        {
          time: "0:03 – 0:08",
          shot: "First sip pause + eyebrow lift in bright morning daylight",
          caption: "“Wait — that actually finishes tart, not syrupy. You taste the rind.”",
        },
        {
          time: "0:08 – 0:13",
          shot: "Glass set beside Saturday pop-up paper slip",
          caption: "“If you’re near the market Saturday morning, stop by Corner Stall 4.”",
        },
      ],
    },
  };

  const active = hooks[hookId];

  return (
    <div className="rounded-2xl border-2 border-ink bg-ivory p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-ink/12 pb-3">
        <div className="flex items-center gap-2">
          <Film className="h-5 w-5 text-ink" aria-hidden="true" />
          <span className="font-editorial text-lg font-bold text-ink">
            Switch the opening hook — inspect the first 3 storyboard frames
          </span>
        </div>
        <span className="font-mono text-xs text-ink-muted">9:16 + 4:5 deliverables</span>
      </div>

      <div className="mt-4 flex flex-wrap gap-2" role="tablist" aria-label="UGC opening styles">
        {(Object.keys(hooks) as (keyof typeof hooks)[]).map((key) => (
          <button
            key={key}
            type="button"
            role="tab"
            aria-selected={hookId === key}
            onClick={() => setHookId(key)}
            className={`min-h-[44px] rounded-full border-2 px-4 py-2 text-sm font-bold transition-colors ${
              hookId === key
                ? "border-ink bg-guava text-ink shadow-[3px_3px_0_#141311]"
                : "border-ink/20 bg-ivory-deep/50 text-ink hover:border-ink"
            }`}
          >
            {hooks[key].label}
          </button>
        ))}
      </div>

      <p className="mt-3 text-sm text-ink-muted">{active.subtitle}</p>

      <div className="mt-4 grid gap-4 md:grid-cols-3">
        {active.frames.map((frame, i) => (
          <div
            key={frame.time}
            className="flex flex-col justify-between rounded-xl border-2 border-ink/20 bg-ivory-deep/55 p-4"
          >
            <div>
              <div className="flex items-center justify-between font-mono text-[11px] font-bold uppercase tracking-wider text-ink-muted">
                <span>Frame 0{i + 1}</span>
                <span className="rounded bg-ink px-2 py-0.5 text-ivory tabular-nums">
                  {frame.time}
                </span>
              </div>
              <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-ink-muted">
                Camera: {frame.shot}
              </p>
              <blockquote className="mt-2 rounded-lg border border-ink/15 bg-ivory p-3 font-editorial text-base font-bold leading-snug text-ink">
                {frame.caption}
              </blockquote>
            </div>
            <span className="mt-3 font-mono text-[11px] text-ink-muted">
              Captions synced · Safe zone verified
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ============================================================================
 * 7. AI INFLUENCER VIDEOS — Script tone selector + clearly disclosed AI presenter
 * ========================================================================== */
export function AiVideoDemo() {
  const [tone, setTone] = useState<"warm" | "explainer" | "launch">("warm");

  const scripts = {
    warm: {
      label: "Warm host",
      voiceSpec: "Authorised warm studio voice · 142 WPM · Natural pause cadence",
      frames: [
        { beat: "01 · Greeting", line: "“Morning — quick heads-up before you plan Saturday coffee.”" },
        { beat: "02 · Product beat", line: "“Peel Session is pouring cold blood-orange soda at Corner Stall 4 from 10 AM.”" },
        { beat: "03 · Disclosure & CTA", line: "“Call the info line if you’d like a chilled 6-pack held behind the counter.”" },
      ],
    },
    explainer: {
      label: "Crisp product explainer",
      voiceSpec: "Authorised clear neutral voice · 155 WPM · Structured emphasis",
      frames: [
        { beat: "01 · Problem", line: "“Most citrus sodas pack 30 grams of syrup into a 330ml can.”" },
        { beat: "02 · Proof", line: "“Peel Session cold-presses whole blood orange peel for a dry, bright finish.”" },
        { beat: "03 · Next step", line: "“Available in 4-packs online and by the chilled cup this Saturday.”" },
      ],
    },
    launch: {
      label: "Multilingual promo cut",
      voiceSpec: "Authorised bilingual voice model · Lip-sync verified · SRT included",
      frames: [
        { beat: "01 · Hook", line: "“One Saturday. Four hundred chilled cans. Corner Stall 4.”" },
        { beat: "02 · Detail", line: "“Bring a friend, scan the counter slip, or call ahead to reserve.”" },
        { beat: "03 · Close", line: "“Doors open at 10:00 sharp — see you on the corner.”" },
      ],
    },
  };

  const active = scripts[tone];

  return (
    <div className="rounded-2xl border-2 border-ink bg-ivory p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-ink/12 pb-3">
        <div className="flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-ink" aria-hidden="true" />
          <span className="font-editorial text-lg font-bold text-ink">
            Compare script tones for a disclosed AI presenter
          </span>
        </div>
        <span className="rounded-full border border-ink bg-guava px-3 py-0.5 font-mono text-[11px] font-bold uppercase tracking-wider text-ink">
          AI-generated presenter · Labelled
        </span>
      </div>

      <div className="mt-4 flex flex-wrap gap-2" role="tablist" aria-label="AI presenter script tone">
        {(Object.keys(scripts) as (keyof typeof scripts)[]).map((k) => (
          <button
            key={k}
            type="button"
            role="tab"
            aria-selected={tone === k}
            onClick={() => setTone(k)}
            className={`min-h-[44px] rounded-full border-2 px-4 py-2 text-sm font-bold transition-colors ${
              tone === k
                ? "border-ink bg-ink text-ivory shadow-[3px_3px_0_#FFA2BA]"
                : "border-ink/20 bg-ivory-deep/50 text-ink hover:border-ink"
            }`}
          >
            {scripts[k].label}
          </button>
        ))}
      </div>

      <p className="mt-3 font-mono text-xs text-ink-muted">{active.voiceSpec}</p>

      <div className="mt-4 grid gap-4 md:grid-cols-3">
        {active.frames.map((f) => (
          <div
            key={f.beat}
            className="rounded-xl border border-ink/20 bg-ink p-4 text-ivory"
          >
            <div className="flex items-center justify-between font-mono text-[11px] text-guava">
              <span>{f.beat}</span>
              <span>AI PRESENTER</span>
            </div>
            <p className="mt-3 font-editorial text-base font-bold leading-snug text-ivory">
              {f.line}
            </p>
            <p className="mt-3 border-t border-ivory/15 pt-2 font-mono text-[10px] uppercase tracking-wider text-ivory/65">
              On-screen credit: “AI presenter · Authorised studio voice”
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ============================================================================
 * 8. PR & MEME MARKETING — Flip editorial sheet between Press Pitch & Social Joke
 * ========================================================================== */
export function PrMemeDemo() {
  const [side, setSide] = useState<"press" | "meme">("press");

  return (
    <div className="rounded-2xl border-2 border-ink bg-ivory p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/12 pb-3">
        <div className="flex items-center gap-2">
          <Newspaper className="h-5 w-5 text-ink" aria-hidden="true" />
          <span className="font-editorial text-lg font-bold text-ink">
            Shared detail: Citrus soda sold by the chilled slice at a Saturday pop-up
          </span>
        </div>

        <div className="flex gap-2" role="tablist" aria-label="Flip between Press pitch and Meme">
          <button
            type="button"
            role="tab"
            aria-selected={side === "press"}
            onClick={() => setSide("press")}
            className={`min-h-[42px] rounded-full border-2 px-4 py-1.5 text-sm font-bold ${
              side === "press"
                ? "border-ink bg-ink text-ivory"
                : "border-ink/20 bg-ivory text-ink hover:border-ink"
            }`}
          >
            Side A · Press pitch
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={side === "meme"}
            onClick={() => setSide("meme")}
            className={`min-h-[42px] rounded-full border-2 px-4 py-1.5 text-sm font-bold ${
              side === "meme"
                ? "border-ink bg-guava text-ink"
                : "border-ink/20 bg-ivory text-ink hover:border-ink"
            }`}
          >
            Side B · Original social meme
          </button>
        </div>
      </div>

      {side === "press" ? (
        <div className="mt-5 grid gap-5 md:grid-cols-12">
          <div className="rounded-xl border border-ink/20 bg-ivory-deep/70 p-5 md:col-span-7">
            <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-ink-muted">
              Subject line · Food &amp; Weekend Desk
            </span>
            <h3 className="font-editorial mt-1.5 text-xl font-extrabold text-ink">
              “This Saturday stall sells blood-orange soda with a fresh chilled slice on every cup”
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-ink">
              Peel Session opens its first one-day neighbourhood stall at Corner
              Stall 4 this Saturday (10:00–17:00), pouring small-batch dry citrus
              soda cut with half the sugar of mainstream soft drinks. High-res
              daylight photography (zero logos baked in) and founder availability
              attached.
            </p>
          </div>
          <div className="space-y-3 rounded-xl border border-ink/20 bg-ivory p-4 md:col-span-5">
            <div>
              <span className="block font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                Image treatment
              </span>
              <p className="mt-1 text-sm font-semibold text-ink">
                Clean editorial still life (guava can + sliced blood orange on terrycloth).
              </p>
            </div>
            <div>
              <span className="block font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                Distribution &amp; honest reporting
              </span>
              <p className="mt-1 text-sm text-ink-muted">
                Targeted outreach to 18 local food &amp; design editors. Outreach
                sent is logged separately from confirmed published coverage.
              </p>
            </div>
          </div>
        </div>
      ) : (
        <div className="mt-5 grid gap-5 md:grid-cols-12">
          <div className="rounded-xl border-2 border-ink bg-guava/35 p-5 md:col-span-7">
            <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-ink">
              Original social frame · Group-chat shareable
            </span>
            <div className="mt-3 rounded-lg border-2 border-ink bg-ivory p-4">
              <p className="font-mono text-xs uppercase text-ink-muted">
                Me at 09:45 Saturday: “Just stepping out for errands.”
              </p>
              <p className="font-editorial mt-2 text-2xl font-extrabold text-ink">
                Me at 10:15 holding three cold blood-orange slices and a 6-pack like it’s a newborn.
              </p>
            </div>
            <p className="mt-3 text-xs font-medium text-ink">
              Caption: “Corner Stall 4 till 5 PM. No judgement, extra ice.”
            </p>
          </div>
          <div className="space-y-3 rounded-xl border border-ink/20 bg-ivory p-4 md:col-span-5">
            <div>
              <span className="block font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                Image treatment
              </span>
              <p className="mt-1 text-sm font-semibold text-ink">
                Tight candid hand-held crop with live native text overlay — feels human, not billboard.
              </p>
            </div>
            <div>
              <span className="block font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                Distribution &amp; review
              </span>
              <p className="mt-1 text-sm text-ink-muted">
                Brand-reviewed ahead of launch day; measured on sends, saves and reply threads rather than empty vanity impressions.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ============================================================================
 * 9. SEO — Trace sample search -> compare original vs revised title -> internal link
 * ========================================================================== */
export function SeoDemo() {
  const [titleVersion, setTitleVersion] = useState<"original" | "revised">("revised");
  const [followedLink, setFollowedLink] = useState(false);

  return (
    <div className="rounded-2xl border-2 border-ink bg-ivory p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-ink/12 pb-3">
        <div className="flex items-center gap-2">
          <Search className="h-5 w-5 text-ink" aria-hidden="true" />
          <span className="font-editorial text-lg font-bold text-ink">
            Follow one search query from intent to page title &amp; internal link
          </span>
        </div>
        <span className="rounded-full bg-guava px-3 py-0.5 font-mono text-xs font-bold text-ink">
          Intent: Local purchase
        </span>
      </div>

      {/* Query bar */}
      <div className="mt-4 flex flex-wrap items-center gap-3 rounded-xl border-2 border-ink bg-ivory-deep/75 px-4 py-3">
        <Search className="h-4 w-4 shrink-0 text-ink-muted" aria-hidden="true" />
        <span className="font-mono text-sm font-bold text-ink">
          “where to buy blood orange soda”
        </span>
        <span className="ml-auto font-mono text-xs text-ink-muted">
          Proposed landing page: /stockists/blood-orange-soda/
        </span>
      </div>

      {/* Compare original vs revised title */}
      <div className="mt-5">
        <div className="mb-3 flex flex-wrap items-center gap-2" role="group" aria-label="Compare page titles">
          <button
            type="button"
            aria-pressed={titleVersion === "original"}
            onClick={() => setTitleVersion("original")}
            className={`min-h-[40px] rounded-full border-2 px-4 py-1 text-sm font-bold ${
              titleVersion === "original"
                ? "border-ink bg-ink text-ivory"
                : "border-ink/20 bg-ivory text-ink hover:border-ink"
            }`}
          >
            Original title (Vague)
          </button>
          <button
            type="button"
            aria-pressed={titleVersion === "revised"}
            onClick={() => setTitleVersion("revised")}
            className={`min-h-[40px] rounded-full border-2 px-4 py-1 text-sm font-bold ${
              titleVersion === "revised"
                ? "border-ink bg-citron text-ink"
                : "border-ink/20 bg-ivory text-ink hover:border-ink"
            }`}
          >
            Revised title (Meets the question)
          </button>
        </div>

        <div className="rounded-xl border border-ink/20 bg-ivory p-4 shadow-sm">
          <span className="block font-mono text-xs text-ink-muted">
            peelsession.example › stockists › blood-orange-soda
          </span>
          <h3 className="mt-1 font-editorial text-xl font-bold text-ultramarine">
            {titleVersion === "original"
              ? "Peel Session — Refresh Your Everyday Moments | Home"
              : "Where to Buy Peel Session Blood Orange Soda — Cold Stockists & Saturday Stall"}
          </h3>
          <p className="mt-1.5 text-sm text-ink-muted">
            {titleVersion === "original"
              ? "Discover our delicious citrus drinks made with care. Explore our story and join our community today."
              : "Find chilled 4-packs at 9 neighbourhood cafés, order local delivery, or visit Corner Stall 4 every Saturday (10:00–17:00)."}
          </p>
        </div>
      </div>

      {/* Internal link pathway */}
      <div className="mt-4 flex flex-col justify-between gap-3 rounded-xl border border-ink/15 bg-ivory-deep/60 p-4 sm:flex-row sm:items-center">
        <div>
          <span className="block font-mono text-[11px] uppercase tracking-wider text-ink-muted">
            Next logical internal link on page
          </span>
          <p className="mt-0.5 text-sm font-semibold text-ink">
            “Ordering for a studio shoot or team fridge? See chilled 6-pack &amp; wholesale enquiries.”
          </p>
        </div>
        <button
          type="button"
          onClick={() => setFollowedLink((v) => !v)}
          className="inline-flex min-h-[42px] shrink-0 items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-xs font-bold text-ivory hover:bg-ultramarine"
        >
          <span>{followedLink ? "Hide destination" : "Follow internal link"}</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>

      {followedLink && (
        <div className="mt-3 flex items-start gap-3 rounded-xl border-2 border-ink bg-citron/35 p-4 text-sm text-ink">
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
          <div>
            <strong className="block">Destination reached: /wholesale-and-events/</strong>
            <span>
              Passes topical relevance from local retail search straight to high-intent
              case orders, with the enquiry form pre-tagged to source “Organic Search — Stockists”.
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
