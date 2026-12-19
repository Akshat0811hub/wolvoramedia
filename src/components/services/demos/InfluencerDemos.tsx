"use client";

import React, { useState } from "react";
import { Package, CheckCircle2, MapPin, Calendar, Languages, Users, Sparkles } from "lucide-react";

/* ============================================================================
 * 1. BARTER INFLUENCER MARKETING — Unpack 3 mailer items to reveal agreed terms
 * ========================================================================== */
export function BarterDemo() {
  const [unpacked, setUnpacked] = useState<string[]>(["product"]);

  const items = [
    {
      id: "product",
      tag: "Item 01",
      title: "Chilled 4-pack Peel Session",
      termTitle: "What the creator receives",
      detail:
        "One 4-pack of chilled blood-orange soda + striped tasting cloth shipped via tracked courier. No hidden obligation to pay shipping or return props.",
      agreedCheck: "Confirmed dispatch · Courier #WL-8821",
    },
    {
      id: "brief",
      tag: "Item 02",
      title: "Handwritten one-page brief",
      termTitle: "What the creator makes",
      detail:
        "One 20–30s natural-light pour reel + two still frames delivered within 7 days of parcel arrival, with honest first impressions and clear barter disclosure.",
      agreedCheck: "Draft review window: 48 hrs before posting",
    },
    {
      id: "slip",
      tag: "Item 03",
      title: "Usage & repost slip",
      termTitle: "Where the brand may use it",
      detail:
        "Organic brand Instagram reposting with creator tag for 90 days. Paid ad whitelisting is excluded unless upgraded to a paid usage addendum.",
      agreedCheck: "Signed digitally before mailer leaves studio",
    },
  ];

  const toggleItem = (id: string) => {
    setUnpacked((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const registerRows = [
    { creator: "Meera S.", dispatch: "Delivered Thu 11:20", deliverable: "1 Reel + 2 Stills", status: "Approved" },
    { creator: "Rohan V.", dispatch: "In transit", deliverable: "1 Reel", status: "Awaiting draft" },
    { creator: "Tanya K.", dispatch: "Address verified", deliverable: "1 Story set + 1 Still", status: "Packing" },
  ];

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border-2 border-ink bg-ivory p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-ink/12 pb-3">
          <div className="flex items-center gap-2">
            <Package className="h-5 w-5 text-tangerine" aria-hidden="true" />
            <span className="font-editorial text-lg font-bold text-ink">
              Unpack the Peel Session barter mailer
            </span>
          </div>
          <span className="font-mono text-xs text-ink-muted tabular-nums">
            {unpacked.length} / 3 terms inspected
          </span>
        </div>

        <p className="mt-3 text-sm text-ink-muted">
          Select each item inside the tangerine mailer box to inspect the term
          both sides agree before dispatch.
        </p>

        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          {items.map((item) => {
            const isOpen = unpacked.includes(item.id);
            return (
              <button
                key={item.id}
                type="button"
                aria-expanded={isOpen}
                onClick={() => toggleItem(item.id)}
                className={`flex min-h-[112px] flex-col justify-between rounded-xl border-2 p-4 text-left transition-colors ${
                  isOpen
                    ? "border-ink bg-tangerine/20 shadow-[3px_3px_0_#141311]"
                    : "border-ink/20 bg-ivory-deep/60 hover:border-ink"
                }`}
              >
                <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-ink-muted">
                  {item.tag} · {isOpen ? "Unpacked" : "Tap to unpack"}
                </span>
                <span className="font-editorial mt-2 text-base font-bold text-ink">
                  {item.title}
                </span>
              </button>
            );
          })}
        </div>

        {unpacked.length > 0 && (
          <div className="mt-5 space-y-3">
            {items
              .filter((i) => unpacked.includes(i.id))
              .map((item) => (
                <div
                  key={item.id}
                  className="rounded-xl border border-ink/20 bg-ivory-deep/75 p-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs font-bold uppercase tracking-wider text-tangerine">
                      Agreed term · {item.termTitle}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-ink px-2.5 py-0.5 font-mono text-[11px] text-citron">
                      <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                      {item.agreedCheck}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-ink">
                    {item.detail}
                  </p>
                </div>
              ))}
          </div>
        )}
      </div>

      {/* Deliverables register sample */}
      <div className="overflow-hidden rounded-2xl border border-ink/20 bg-ivory">
        <div className="flex items-center justify-between border-b border-ink/15 bg-ink px-4 py-2.5 font-mono text-xs text-ivory">
          <span>Deliverables &amp; dispatch register (Studio concept sample)</span>
          <span className="text-tangerine">3 active boxes</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-ink/10 bg-ivory-deep/60 font-mono text-[11px] uppercase tracking-wider text-ink-muted">
              <tr>
                <th className="px-4 py-2.5">Creator</th>
                <th className="px-4 py-2.5">Dispatch</th>
                <th className="px-4 py-2.5">Agreed output</th>
                <th className="px-4 py-2.5">Register status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ink/10">
              {registerRows.map((row) => (
                <tr key={row.creator}>
                  <td className="px-4 py-3 font-semibold text-ink">{row.creator}</td>
                  <td className="px-4 py-3 text-ink-muted">{row.dispatch}</td>
                  <td className="px-4 py-3 text-ink">{row.deliverable}</td>
                  <td className="px-4 py-3">
                    <span className="rounded-full bg-ivory-deep px-2.5 py-0.5 font-mono text-xs font-semibold text-ink">
                      {row.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
 * 2. MICRO INFLUENCER MARKETING — Running niche goal -> creator perspective match
 * ========================================================================== */
export function MicroDemo() {
  const [goalId, setGoalId] = useState<"credibility" | "signups" | "durability">("credibility");

  const goals = [
    {
      id: "credibility" as const,
      label: "Build training credibility",
      prop: "Coach’s stopwatch",
      profile: "Vikram N. · Pacing Coach (Fictional profile)",
      audience: "14.2K marathon trainees · 6.4% save rate",
      reason:
        "Runners save Vikram’s hydration and pacing breakdowns before weekend long runs. Pairing a factual recovery or timing angle with his stopwatch voice earns trust instead of hype.",
      briefAngle: "Post-tempo hydration check — why low-sugar citrus beats syrupy gels at km 12.",
      metrics: { saves: "412 saves", replies: "68 Q&A replies", clicks: "194 route clicks" },
    },
    {
      id: "signups" as const,
      label: "Fill Saturday run sign-ups",
      prop: "Club organiser’s route sheet",
      profile: "Ananya P. · Saturday Run Club Lead (Fictional profile)",
      audience: "8.9K local runners · 82% same-city followers",
      reason:
        "Her followers already meet at 06:30 every Saturday. One route-sheet story with the finish-line refreshment pin drives immediate group attendance.",
      briefAngle: "Show the 8K loop map ending right beside the Peel Session Saturday corner stall.",
      metrics: { saves: "238 saves", replies: "91 DM RSVPs", clicks: "310 sign-up taps" },
    },
    {
      id: "durability" as const,
      label: "Answer gear & product doubts",
      prop: "Shoe reviewer’s worn outsole",
      profile: "Kabir M. · 400km Gear Tester (Fictional profile)",
      audience: "22.5K detail-focused runners · High comment depth",
      reason:
        "People ask Kabir blunt questions in comments because he shows real 400km wear and tear. He works best when a product has a verifiable material or performance edge.",
      briefAngle: "Side-by-side honesty test after three wet-gravel morning sessions — zero script polish.",
      metrics: { saves: "604 saves", replies: "114 comment threads", clicks: "275 spec views" },
    },
  ];

  const active = goals.find((g) => g.id === goalId)!;

  return (
    <div className="rounded-2xl border-2 border-ink bg-ivory p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-ink/12 pb-3">
        <div className="flex items-center gap-2">
          <Users className="h-5 w-5 text-tangerine" aria-hidden="true" />
          <span className="font-editorial text-lg font-bold text-ink">
            Choose an audience goal inside one niche (Running)
          </span>
        </div>
        <span className="font-mono text-xs uppercase tracking-wider text-ink-muted">
          Fictional profiles · Studio concept
        </span>
      </div>

      <div
        role="tablist"
        aria-label="Running audience goals"
        className="mt-4 grid gap-2.5 sm:grid-cols-3"
      >
        {goals.map((g) => {
          const selected = g.id === goalId;
          return (
            <button
              key={g.id}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => setGoalId(g.id)}
              className={`min-h-[54px] rounded-xl border-2 px-4 py-3 text-left transition-colors ${
                selected
                  ? "border-ink bg-tangerine text-ink font-bold shadow-[3px_3px_0_#141311]"
                  : "border-ink/20 bg-ivory-deep/60 text-ink hover:border-ink"
              }`}
            >
              <span className="block font-mono text-[11px] uppercase tracking-wider opacity-80">
                Goal
              </span>
              <span className="mt-0.5 block text-sm font-bold">{g.label}</span>
            </button>
          );
        })}
      </div>

      <div className="mt-5 grid gap-5 rounded-xl border border-ink/20 bg-ivory-deep/60 p-5 md:grid-cols-12">
        <div className="space-y-2 md:col-span-7">
          <span className="inline-block rounded-full bg-ink px-3 py-0.5 font-mono text-[11px] font-semibold text-citron">
            Matched workspace · {active.prop}
          </span>
          <h3 className="font-editorial text-xl font-extrabold text-ink">
            {active.profile}
          </h3>
          <p className="font-mono text-xs text-ink-muted">{active.audience}</p>
          <p className="pt-1 text-sm leading-relaxed text-ink">
            {active.reason}
          </p>
          <div className="mt-3 rounded-lg border border-ink/15 bg-ivory p-3">
            <span className="block font-mono text-[11px] uppercase tracking-wider text-tangerine">
              Tailored individual brief
            </span>
            <p className="mt-1 text-sm font-medium text-ink">
              {active.briefAngle}
            </p>
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-xl border border-ink/15 bg-ivory p-4 md:col-span-5">
          <span className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
            Sample post-campaign readout (Illustrative)
          </span>
          <dl className="my-3 space-y-2.5 tabular-nums">
            <div className="flex justify-between border-b border-ink/10 pb-2 text-sm">
              <dt className="text-ink-muted">Saves</dt>
              <dd className="font-bold text-ink">{active.metrics.saves}</dd>
            </div>
            <div className="flex justify-between border-b border-ink/10 pb-2 text-sm">
              <dt className="text-ink-muted">Comments / DMs</dt>
              <dd className="font-bold text-ink">{active.metrics.replies}</dd>
            </div>
            <div className="flex justify-between text-sm">
              <dt className="text-ink-muted">Tracked clicks</dt>
              <dd className="font-bold text-ink">{active.metrics.clicks}</dd>
            </div>
          </dl>
          <p className="text-xs text-ink-muted">
            Shortlist criteria: comment depth, local overlap &amp; natural filming light.
          </p>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
 * 3. MACRO INFLUENCER MARKETING — Backstage release calendar
 * ========================================================================== */
export function MacroDemo() {
  const [stageIdx, setStageIdx] = useState(0);

  const stages = [
    {
      id: "teaser",
      phase: "Phase 01 · Teaser (T − 3 days)",
      sheetFrame: "Contact sheet #01 · Talent mark",
      asset: "15s behind-the-scenes studio pour teaser + countdown sticker",
      owner: "Wolvora Producer + Talent Manager",
      approvalDue: "Wednesday 14:00 (72h safety buffer before launch)",
      usageNote: "Organic talent Story + Brand Story repost · No paid spend yet",
      checklist: [
        "Floor mark & lighting gel matched to Peel Session tangerine swatch",
        "Product hold & pronunciation checked on first rough cut",
      ],
    },
    {
      id: "launch",
      phase: "Phase 02 · Launch day (Saturday 09:30)",
      sheetFrame: "Contact sheet #02 · Hero frame",
      asset: "45s flagship launch reel + 3 high-res editorial stills + pinned location comment",
      owner: "Lead Talent + Brand Manager sign-off",
      approvalDue: "Locked Thursday 18:00 · Zero launch-morning edits",
      usageNote: "90-day paid social whitelisting + launch landing page hero license",
      checklist: [
        "Tracked shortlink & Saturday stall phone number verified live",
        "Supporting micro creators staggered 45 minutes behind hero post",
      ],
    },
    {
      id: "followup",
      phase: "Phase 03 · Follow-up (T + 2 days)",
      sheetFrame: "Contact sheet #03 · Audience Q&A cut",
      asset: "Comment-reply Story reel answering top 3 viewer questions + stockist link",
      owner: "Wolvora Editorial Desk + Client CRM Lead",
      approvalDue: "Monday 11:00 using weekend comment & enquiry readout",
      usageNote: "Extends reach into second wave while comments stay hot",
      checklist: [
        "Top question from Saturday calls (‘Monday 6-pack delivery?’) answered directly",
        "Final raw masters archived with usage expiry calendar reminder",
      ],
    },
  ];

  const active = stages[stageIdx];

  return (
    <div className="rounded-2xl border-2 border-ink bg-ivory p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-ink/12 pb-3">
        <div className="flex items-center gap-2">
          <Calendar className="h-5 w-5 text-tangerine" aria-hidden="true" />
          <span className="font-editorial text-lg font-bold text-ink">
            Release calendar — advance from teaser to follow-up
          </span>
        </div>
        <span className="font-mono text-xs text-ink-muted tabular-nums">
          Stage 0{stageIdx + 1} / 03
        </span>
      </div>

      <div className="mt-4 grid gap-2.5 sm:grid-cols-3" role="tablist" aria-label="Launch release phases">
        {stages.map((s, idx) => (
          <button
            key={s.id}
            type="button"
            role="tab"
            aria-selected={idx === stageIdx}
            onClick={() => setStageIdx(idx)}
            className={`min-h-[54px] rounded-xl border-2 px-4 py-3 text-left transition-colors ${
              idx === stageIdx
                ? "border-ink bg-ink text-ivory shadow-[3px_3px_0_#FF681D]"
                : "border-ink/20 bg-ivory-deep/60 text-ink hover:border-ink"
            }`}
          >
            <span className="block font-mono text-[11px] uppercase tracking-wider opacity-75">
              {s.sheetFrame}
            </span>
            <span className="mt-0.5 block text-sm font-bold">{s.phase.split("·")[1]}</span>
          </button>
        ))}
      </div>

      <div className="mt-5 rounded-xl border border-ink/20 bg-ivory-deep/65 p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="rounded-full bg-tangerine px-3 py-1 font-mono text-xs font-bold text-ink">
            {active.phase}
          </span>
          <span className="font-mono text-xs font-semibold text-ink-muted">
            {active.usageNote}
          </span>
        </div>

        <dl className="mt-4 grid gap-4 sm:grid-cols-3">
          <div className="rounded-lg border border-ink/15 bg-ivory p-3.5">
            <dt className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
              Deliverable asset
            </dt>
            <dd className="mt-1.5 text-sm font-semibold text-ink">
              {active.asset}
            </dd>
          </div>
          <div className="rounded-lg border border-ink/15 bg-ivory p-3.5">
            <dt className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
              Accountable owner
            </dt>
            <dd className="mt-1.5 text-sm font-semibold text-ink">
              {active.owner}
            </dd>
          </div>
          <div className="rounded-lg border border-ink/15 bg-ivory p-3.5">
            <dt className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
              Approval due
            </dt>
            <dd className="mt-1.5 text-sm font-semibold text-ink">
              {active.approvalDue}
            </dd>
          </div>
        </dl>

        <ul className="mt-4 space-y-1.5 border-t border-ink/10 pt-3.5 text-sm text-ink">
          {active.checklist.map((c) => (
            <li key={c} className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-tangerine" aria-hidden="true" />
              <span>{c}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* ============================================================================
 * 4. REGIONAL INFLUENCER MARKETING — Region & language adaptation workbench
 * ========================================================================== */
export function RegionalDemo() {
  const [region, setRegion] = useState<"mumbai" | "chennai">("mumbai");

  const markets = {
    mumbai: {
      city: "Mumbai · Bandra West",
      language: "Hindi / Hinglish (Reviewed)",
      badgeColor: "#FF681D",
      framingNote:
        "Shot on a humid Saturday morning sidewalk beside a tiled corner café; quick handheld cut matching local weekend brunch rhythm.",
      localLine:
        "“Bandra ki garmi mein asli blood orange, bina extra meetha — seedha corner stall pe thanda pour.”",
      englishMeaning:
        "“Real blood orange for Mumbai heat without syrupy sweetness — poured ice-cold right at the corner stall.”",
      editorialNote:
        "Editorial adaptation: Instead of literally translating ‘crafted small-batch citrus’, we led with ‘bina extra meetha’ (without cloying sweetness) — the exact phrase Mumbai café regulars use when ordering cold drinks.",
    },
    chennai: {
      city: "Chennai · Besant Nagar",
      language: "Tamil (Reviewed)",
      badgeColor: "#2848E8",
      framingNote:
        "Filmed just after the morning beach walk in warm coastal sunlight, focusing on clinking glass and fresh citrus peel.",
      localLine:
        "“காலை நடைக்குப் பிறகு குளிரான ரத்த ஆரஞ்சு சோடா — அதிக இனிப்பில்லை, நேராக கவுண்டரில்.”",
      englishMeaning:
        "“Ice-cold blood orange soda after the morning walk — not overly sweet, poured fresh at the counter.”",
      editorialNote:
        "Editorial adaptation: Swapped ‘Saturday pop-up hype’ for ‘காலை நடைக்குப் பிறகு’ (after the morning walk) to anchor the drink inside Besant Nagar’s familiar 7 AM–10 AM routine.",
    },
  };

  const current = markets[region];

  return (
    <div className="rounded-2xl border-2 border-ink bg-ivory p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/12 pb-3">
        <div className="flex items-center gap-2">
          <Languages className="h-5 w-5 text-tangerine" aria-hidden="true" />
          <span className="font-editorial text-lg font-bold text-ink">
            One campaign brief, adapted for two neighbourhoods
          </span>
        </div>

        <div className="flex gap-2" role="tablist" aria-label="Select regional market">
          <button
            type="button"
            role="tab"
            aria-selected={region === "mumbai"}
            onClick={() => setRegion("mumbai")}
            className={`min-h-[40px] rounded-full border-2 px-4 py-1 text-sm font-bold ${
              region === "mumbai"
                ? "border-ink bg-tangerine text-ink"
                : "border-ink/20 bg-ivory text-ink hover:border-ink"
            }`}
          >
            Mumbai · Hindi
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={region === "chennai"}
            onClick={() => setRegion("chennai")}
            className={`min-h-[40px] rounded-full border-2 px-4 py-1 text-sm font-bold ${
              region === "chennai"
                ? "border-ink bg-ultramarine text-ivory"
                : "border-ink/20 bg-ivory text-ink hover:border-ink"
            }`}
          >
            Chennai · Tamil
          </button>
        </div>
      </div>

      <div className="mt-5 grid gap-5 md:grid-cols-12">
        <div className="space-y-4 md:col-span-7">
          <div className="rounded-xl border border-ink/20 bg-ivory-deep/75 p-4">
            <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-ink-muted">
              {current.city} · {current.language}
            </span>
            <p className="mt-2 font-editorial text-xl font-bold leading-snug text-ink">
              {current.localLine}
            </p>
            <p className="mt-3 border-t border-ink/10 pt-2.5 text-sm text-ink-muted">
              <strong className="text-ink">Reviewed English meaning:</strong>{" "}
              {current.englishMeaning}
            </p>
          </div>

          <div className="rounded-xl border-2 border-ink bg-citron/35 p-4">
            <div className="flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-ink">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Why this line changed</span>
            </div>
            <p className="mt-1.5 text-sm leading-relaxed text-ink">
              {current.editorialNote}
            </p>
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-xl border border-ink/20 bg-ivory-deep/45 p-4 md:col-span-5">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
              Neighbourhood visual framing
            </span>
            <p className="mt-2 text-sm leading-relaxed text-ink">
              {current.framingNote}
            </p>
          </div>

          <div className="mt-4 rounded-lg border border-ink/15 bg-ivory p-3 text-xs text-ink-muted">
            <strong className="block text-ink">Master English brief held constant:</strong>
            “Low-sugar blood-orange soda poured cold at Saturday corner pop-up.”
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
 * 5. STORE VISIT INFLUENCER MARKETING — Fold-out 4-stop illustrated store route
 * ========================================================================== */
export function StoreVisitDemo() {
  const [stopIdx, setStopIdx] = useState(0);

  const stops = [
    {
      num: "01",
      name: "Street sign",
      shot: "Wide 2-second establishing clip from across the sunlit footpath",
      filmingNote:
        "Show the recognisable corner awning and cross-street landmark so local viewers immediately think ‘I walk past there every week.’",
      duration: "0:00 – 0:03",
      permission: "Public sidewalk · Zero customer faces framed closely",
      attribution: "Geotag exact street pin + neighbourhood landmark caption",
    },
    {
      num: "02",
      name: "Shop entrance",
      shot: "Walking POV stepping across the threshold into cool shade",
      filmingNote:
        "Hold steady on the open front door and chalkboard hours sign for 1.5 seconds so weekend opening hours are legible without voiceover.",
      duration: "0:03 – 0:07",
      permission: "Store manager briefed · Filmed 15 min before Saturday rush",
      attribution: "Pinned comment repeats opening hours & parking landmark",
    },
    {
      num: "03",
      name: "Counter demo",
      shot: "Tight close-up of chilled guava can opening & citrus pour over ice",
      filmingNote:
        "Capture natural room audio (tab click + fizz) before cutting to creator tasting reaction at the counter.",
      duration: "0:07 – 0:18",
      permission: "Staff hands-only pour approved (no staff forced on camera)",
      attribution: "First frame of counter pour reused as clean thumbnail",
    },
    {
      num: "04",
      name: "Offer slip & attribution",
      shot: "Creator picks up a chilled 4-pack + orange-stamped counter card",
      filmingNote:
        "Close on one clear invitation: mention ‘Peel Saturday’ at the till or call the pop-up info line to hold a pack.",
      duration: "0:18 – 0:25",
      permission: "Optional redemption tracking enabled at till & inbound phone",
      attribution: "When configured, counter code & voice line log redemptions directly to CRM ref PS-104",
    },
  ];

  const active = stops[stopIdx];

  return (
    <div className="rounded-2xl border-2 border-ink bg-ivory p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-ink/12 pb-3">
        <div className="flex items-center gap-2">
          <MapPin className="h-5 w-5 text-tangerine" aria-hidden="true" />
          <span className="font-editorial text-lg font-bold text-ink">
            Fold-out store route — tap each stop for shot &amp; filming note
          </span>
        </div>
        <span className="font-mono text-xs text-ink-muted tabular-nums">
          Total shoot window: ~45 mins
        </span>
      </div>

      {/* Fold-out connected 4-stop route map */}
      <div
        role="tablist"
        aria-label="Store visit route stops"
        className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4"
      >
        {stops.map((stop, idx) => {
          const isCurrent = idx === stopIdx;
          return (
            <button
              key={stop.num}
              type="button"
              role="tab"
              aria-selected={isCurrent}
              onClick={() => setStopIdx(idx)}
              className={`relative flex min-h-[76px] flex-col justify-between rounded-xl border-2 p-3.5 text-left transition-colors ${
                isCurrent
                  ? "border-ink bg-tangerine text-ink shadow-[4px_4px_0_#141311]"
                  : "border-ink/20 bg-ivory-deep/65 text-ink hover:border-ink"
              }`}
            >
              <span className="flex items-center justify-between font-mono text-[11px] font-bold">
                <span>STOP {stop.num}</span>
                <span className="opacity-75">{stop.duration}</span>
              </span>
              <span className="font-editorial mt-1 text-base font-bold leading-tight">
                {stop.name}
              </span>
            </button>
          );
        })}
      </div>

      {/* Selected stop filming card */}
      <div className="mt-5 rounded-xl border border-ink/20 bg-ivory-deep/70 p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-editorial text-xl font-extrabold text-ink">
            Stop {active.num} · {active.name}
          </h3>
          <span className="rounded-full bg-ink px-3 py-0.5 font-mono text-xs text-citron tabular-nums">
            Timecode {active.duration}
          </span>
        </div>

        <p className="mt-3 text-base font-semibold text-ink">{active.shot}</p>
        <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
          {active.filmingNote}
        </p>

        <div className="mt-4 grid gap-3 border-t border-ink/10 pt-3.5 sm:grid-cols-2">
          <div className="rounded-lg bg-ivory p-3">
            <span className="block font-mono text-[11px] uppercase tracking-wider text-ink-muted">
              Store permission &amp; prep
            </span>
            <span className="mt-1 block text-xs font-semibold text-ink">
              {active.permission}
            </span>
          </div>
          <div className="rounded-lg bg-ivory p-3">
            <span className="block font-mono text-[11px] uppercase tracking-wider text-tangerine">
              Location &amp; attribution note
            </span>
            <span className="mt-1 block text-xs font-semibold text-ink">
              {active.attribution}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
