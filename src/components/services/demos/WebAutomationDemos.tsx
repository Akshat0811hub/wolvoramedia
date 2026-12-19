"use client";

import React, { useEffect, useState } from "react";
import {
  Monitor,
  Tablet,
  Smartphone,
  CheckCircle2,
  CopyCheck,
  Play,
  Pause,
  RotateCcw,
  PhoneCall,
  AlertTriangle,
  ShieldCheck,
  UserCheck,
} from "lucide-react";

/* ============================================================================
 * 10. WEBSITE DEVELOPMENT — Working HTML Peel Session page with 3 viewport buttons
 * ========================================================================== */
export function WebsiteDemo() {
  const [viewport, setViewport] = useState<"desktop" | "tablet" | "mobile">("desktop");
  const [reserved, setReserved] = useState(false);

  const widthClass =
    viewport === "desktop"
      ? "max-w-full"
      : viewport === "tablet"
      ? "max-w-[540px]"
      : "max-w-[330px]";

  return (
    <div className="rounded-2xl border-2 border-ink bg-ivory p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/12 pb-3">
        <div>
          <span className="font-editorial text-lg font-bold text-ink">
            Try the live HTML launch page across three viewports
          </span>
          <p className="text-xs text-ink-muted">
            Real HTML navigation, story and enquiry action — notice how nothing overflows at 360px.
          </p>
        </div>

        <div className="flex gap-1.5" role="group" aria-label="Preview viewport size">
          {(
            [
              { id: "desktop", label: "Desktop", Icon: Monitor },
              { id: "tablet", label: "Tablet", Icon: Tablet },
              { id: "mobile", label: "Mobile", Icon: Smartphone },
            ] as const
          ).map(({ id, label, Icon }) => (
            <button
              key={id}
              type="button"
              aria-pressed={viewport === id}
              onClick={() => setViewport(id)}
              className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-full border-2 px-3.5 py-1.5 text-xs font-bold transition-colors ${
                viewport === id
                  ? "border-ink bg-ultramarine text-ivory"
                  : "border-ink/20 bg-ivory text-ink hover:border-ink"
              }`}
            >
              <Icon className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Live responsive HTML canvas */}
      <div className="mt-5 flex justify-center rounded-xl border border-ink/15 bg-ivory-deep p-4">
        <div
          className={`w-full overflow-hidden rounded-xl border-2 border-ink bg-ivory shadow-md transition-all ${widthClass}`}
        >
          {/* Mini site bar */}
          <div className="flex items-center justify-between border-b border-ink/15 bg-ivory px-4 py-2.5">
            <span className="font-editorial text-sm font-extrabold text-ink">
              PEEL SESSION
            </span>
            <div className="flex items-center gap-3 text-xs font-semibold text-ink">
              {viewport !== "mobile" && (
                <>
                  <span>Flavours</span>
                  <span>Saturday Stall</span>
                </>
              )}
              <span className="rounded-full bg-tangerine px-2.5 py-1 text-[11px] font-bold text-ink">
                {viewport === "mobile" ? "Menu" : "Reserve"}
              </span>
            </div>
          </div>

          {/* Mini site hero */}
          <div
            className={`grid gap-4 p-4 ${
              viewport === "desktop" ? "grid-cols-12 items-center" : "grid-cols-1"
            }`}
          >
            <div className={viewport === "desktop" ? "col-span-7" : ""}>
              <span className="font-mono text-[10px] uppercase tracking-wider text-ultramarine">
                Corner Stall 4 · Sat 10:00–17:00
              </span>
              <h4 className="font-editorial mt-1 text-2xl font-extrabold leading-tight text-ink">
                Blood orange, poured cold — not syrupy.
              </h4>
              <p className="mt-2 text-xs leading-relaxed text-ink-muted">
                Pressed whole citrus peel, dry sparkling finish. Hold a chilled
                4-pack for Saturday pickup in two taps.
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setReserved((v) => !v)}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full bg-ultramarine px-4 py-1.5 text-xs font-bold text-ivory hover:bg-ink"
                >
                  {reserved ? "4-pack held ✓ (Undo)" : "Hold a Saturday 4-pack"}
                </button>
                <span className="font-mono text-[11px] text-ink-muted">
                  Zero waitlist · Pay at stall
                </span>
              </div>
            </div>

            <div className={viewport === "desktop" ? "col-span-5" : ""}>
              <img
                src="/images/peel-session-hero-sm.webp"
                alt="Peel Session chilled matte guava can beside sliced blood oranges"
                width={720}
                height={540}
                className="aspect-[4/3] w-full rounded-lg border border-ink/15 object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
 * 11. CUSTOM SOFTWARE DEVELOPMENT — Requester / Manager approval tool + audit trail
 * ========================================================================== */
interface ApprovalRequest {
  id: string;
  item: string;
  requester: string;
  amount: string;
  status: "Pending review" | "Approved" | "Revision requested";
}

export function SoftwareDemo() {
  const [role, setRole] = useState<"requester" | "manager">("requester");
  const [itemText, setItemText] = useState("12 extra cartons chilled Peel Session for Corner Stall 4");
  const [amountText, setAmountText] = useState("₹18,400");
  const [requests, setRequests] = useState<ApprovalRequest[]>([
    {
      id: "REQ-204",
      item: "Striped awning reprint for Saturday pop-up",
      requester: "Rhea (Events)",
      amount: "₹6,200",
      status: "Approved",
    },
  ]);
  const [audit, setAudit] = useState<
    { time: string; actor: string; action: string }[]
  >([
    {
      time: "09:12",
      actor: "Dev (Ops Manager)",
      action: "Approved REQ-204 (Awning reprint) · Budget code POP-04",
    },
  ]);

  const submitRequest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!itemText.trim()) return;
    const nextId = `REQ-${205 + requests.length - 1}`;
    const newReq: ApprovalRequest = {
      id: nextId,
      item: itemText.trim(),
      requester: "Asha (Stock Lead)",
      amount: amountText.trim() || "TBD",
      status: "Pending review",
    };
    setRequests((prev) => [newReq, ...prev]);
    setAudit((prev) => [
      {
        time: "Just now",
        actor: "Asha (Requester)",
        action: `Submitted ${nextId}: ${newReq.item} (${newReq.amount})`,
      },
      ...prev,
    ]);
    setRole("manager");
  };

  const decide = (id: string, nextStatus: "Approved" | "Revision requested") => {
    setRequests((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status: nextStatus } : r))
    );
    setAudit((prev) => [
      {
        time: "Just now",
        actor: "Dev (Manager)",
        action: `${nextStatus} ${id} · Logged with immutable timestamp`,
      },
      ...prev,
    ]);
  };

  return (
    <div className="rounded-2xl border-2 border-ink bg-ivory p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/12 pb-3">
        <div className="flex items-center gap-2">
          <UserCheck className="h-5 w-5 text-ultramarine" aria-hidden="true" />
          <span className="font-editorial text-lg font-bold text-ink">
            Tiny approval tool — submit, switch role &amp; inspect audit trail
          </span>
        </div>

        <div className="flex gap-1.5" role="tablist" aria-label="Switch active role">
          <button
            type="button"
            role="tab"
            aria-selected={role === "requester"}
            onClick={() => setRole("requester")}
            className={`min-h-[40px] rounded-full border-2 px-4 py-1 text-xs font-bold ${
              role === "requester"
                ? "border-ink bg-ultramarine text-ivory"
                : "border-ink/20 bg-ivory text-ink hover:border-ink"
            }`}
          >
            Requester view
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={role === "manager"}
            onClick={() => setRole("manager")}
            className={`min-h-[40px] rounded-full border-2 px-4 py-1 text-xs font-bold ${
              role === "manager"
                ? "border-ink bg-citron text-ink"
                : "border-ink/20 bg-ivory text-ink hover:border-ink"
            }`}
          >
            Manager view ({requests.filter((r) => r.status === "Pending review").length} pending)
          </button>
        </div>
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-12">
        <div className="lg:col-span-7">
          {role === "requester" ? (
            <form
              onSubmit={submitRequest}
              className="space-y-3 rounded-xl border border-ink/20 bg-ivory-deep/60 p-4"
            >
              <span className="block font-mono text-xs font-bold uppercase tracking-wider text-ultramarine">
                New purchase / dispatch request (Fictional)
              </span>
              <div>
                <label
                  htmlFor="demo-req-item"
                  className="block text-xs font-semibold text-ink"
                >
                  What do you need approved?
                </label>
                <input
                  id="demo-req-item"
                  type="text"
                  value={itemText}
                  onChange={(e) => setItemText(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-ink/25 bg-ivory px-3 py-2 text-sm text-ink"
                />
              </div>
              <div>
                <label
                  htmlFor="demo-req-amt"
                  className="block text-xs font-semibold text-ink"
                >
                  Estimated cost
                </label>
                <input
                  id="demo-req-amt"
                  type="text"
                  value={amountText}
                  onChange={(e) => setAmountText(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-ink/25 bg-ivory px-3 py-2 text-sm text-ink tabular-nums"
                />
              </div>
              <button
                type="submit"
                className="inline-flex min-h-[44px] items-center rounded-full bg-ultramarine px-5 py-2 text-sm font-bold text-ivory hover:bg-ink"
              >
                Submit request &amp; switch to Manager →
              </button>
            </form>
          ) : (
            <div className="space-y-3">
              {requests.map((req) => (
                <div
                  key={req.id}
                  className="rounded-xl border border-ink/20 bg-ivory-deep/55 p-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs font-bold text-ink">
                      {req.id} · {req.requester}
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 font-mono text-[11px] font-bold ${
                        req.status === "Approved"
                          ? "bg-citron text-ink"
                          : req.status === "Pending review"
                          ? "bg-tangerine text-ink"
                          : "bg-guava text-ink"
                      }`}
                    >
                      {req.status}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm font-bold text-ink">
                    {req.item} · <span className="tabular-nums">{req.amount}</span>
                  </p>
                  {req.status === "Pending review" && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => decide(req.id, "Approved")}
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-ink px-4 py-1.5 text-xs font-bold text-citron hover:bg-ultramarine hover:text-ivory"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Approve request</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => decide(req.id, "Revision requested")}
                        className="inline-flex min-h-[40px] items-center rounded-full border border-ink/30 bg-ivory px-3.5 py-1.5 text-xs font-semibold text-ink hover:bg-ivory-deep"
                      >
                        Request note
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Audit trail */}
        <div className="rounded-xl border border-ink/20 bg-ink p-4 text-ivory lg:col-span-5">
          <span className="block font-mono text-xs font-bold uppercase tracking-wider text-citron">
            Immutable audit trail
          </span>
          <ol className="mt-3 space-y-2.5 text-xs">
            {audit.map((entry, idx) => (
              <li
                key={`${entry.time}-${idx}`}
                className="border-l-2 border-citron pl-3"
              >
                <span className="block font-mono text-[11px] text-ivory/65 tabular-nums">
                  {entry.time} · {entry.actor}
                </span>
                <span className="mt-0.5 block text-ivory">{entry.action}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
 * 12. WORKFLOW AUTOMATIONS — 3 colour-coded trays + "Try a duplicate" control
 * ========================================================================== */
export function AutomationDemo() {
  const [stage, setStage] = useState<0 | 1 | 2 | 3>(0);
  const [duplicateTested, setDuplicateTested] = useState(false);

  const runEnquiry = () => {
    setDuplicateTested(false);
    setStage(3);
  };

  const tryDuplicate = () => {
    setStage(3);
    setDuplicateTested(true);
  };

  const trays = [
    {
      num: "01",
      title: "Capture tray",
      color: "#FF681D",
      ink: "#141311",
      active: stage >= 1,
      status:
        stage >= 1
          ? duplicateTested
            ? "Duplicate fingerprint matched (nikhil@example.com + 24h)"
            : "Webhook received · Ref PS-104 validated"
          : "Waiting for incoming form or call payload",
    },
    {
      num: "02",
      title: "Assign tray",
      color: "#2848E8",
      ink: "#FFF5E7",
      active: stage >= 2,
      status:
        stage >= 2
          ? duplicateTested
            ? "Merged into existing PS-104 (0 duplicate records created)"
            : "Assigned to Dev (Stall Lead) · Priority: Same-day pickup"
          : "Routes by service type & store location",
    },
    {
      num: "03",
      title: "Follow-up tray",
      color: "#DFFF59",
      ink: "#141311",
      active: stage >= 3,
      status:
        stage >= 3
          ? duplicateTested
            ? "Duplicate customer email suppressed · Internal note appended"
            : "Acknowledgement sent + 11:15 pickup reminder scheduled"
          : "Triggers confirmation & SLA nudge cleanly",
    },
  ];

  return (
    <div className="rounded-2xl border-2 border-ink bg-ivory p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/12 pb-3">
        <span className="font-editorial text-lg font-bold text-ink">
          Trace an enquiry across three colour-coded trays
        </span>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={runEnquiry}
            className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full bg-ultramarine px-4 py-2 text-xs font-bold text-ivory hover:bg-ink"
          >
            <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
            <span>Run sample enquiry</span>
          </button>
          <button
            type="button"
            onClick={tryDuplicate}
            className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full border-2 border-ink bg-citron px-4 py-2 text-xs font-bold text-ink hover:bg-tangerine"
          >
            <CopyCheck className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Try a duplicate</span>
          </button>
          {stage > 0 && (
            <button
              type="button"
              onClick={() => {
                setStage(0);
                setDuplicateTested(false);
              }}
              className="inline-flex min-h-[42px] items-center rounded-full border border-ink/25 px-3 py-2 text-xs font-semibold text-ink hover:bg-ivory-deep"
            >
              Reset
            </button>
          )}
        </div>
      </div>

      <div className="mt-5 grid gap-4 md:grid-cols-3">
        {trays.map((t) => (
          <div
            key={t.num}
            className={`rounded-xl border-2 p-4 transition-all ${
              t.active
                ? "border-ink shadow-[4px_4px_0_#141311]"
                : "border-ink/20 opacity-80"
            }`}
            style={{
              backgroundColor: t.active ? t.color : "#F4E7D3",
              color: t.active ? t.ink : "#141311",
            }}
          >
            <span className="font-mono text-[11px] font-bold uppercase tracking-wider opacity-85">
              Tray {t.num}
            </span>
            <h3 className="font-editorial mt-1 text-lg font-extrabold">
              {t.title}
            </h3>
            <p className="mt-2 rounded-lg bg-ivory/92 p-3 text-xs font-semibold leading-snug text-ink">
              {t.status}
            </p>
          </div>
        ))}
      </div>

      {duplicateTested && (
        <div
          role="status"
          className="mt-4 flex items-start gap-2.5 rounded-xl border-2 border-ink bg-ivory-deep p-3.5 text-sm text-ink"
        >
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-ultramarine" aria-hidden="true" />
          <span>
            <strong>Duplicate handled safely:</strong> Idempotency key{" "}
            <code className="rounded bg-ivory px-1.5 py-0.5 font-mono text-xs">
              enquiry:PS-104
            </code>{" "}
            prevented a second CRM record and stopped a repeat confirmation email.
          </span>
        </div>
      )}
    </div>
  );
}

/* ============================================================================
 * 13. AI VOICE CALLER — Scripted inbound call playback + Human escalation example
 * ========================================================================== */
interface TranscriptTurn {
  speaker: "Assistant" | "Caller" | "System";
  text: string;
  extract?: { field: string; value: string };
}

const VOICE_SCENARIOS: Record<
  "popup" | "handoff",
  {
    label: string;
    subtitle: string;
    turns: TranscriptTurn[];
  }
> = {
  popup: {
    label: "Call 01 · Pop-up enquiry (PS-104)",
    subtitle: "Scripted fictional call — verified stall answers + clean CRM capture.",
    turns: [
      {
        speaker: "Assistant",
        text: "Hi, you’ve reached Peel Session’s automated pop-up assistant. I can share today’s stall location or pass a message straight to the team.",
      },
      {
        speaker: "Caller",
        text: "Hey! I just saw Rhea’s video — where is the stall set up today, and can someone keep a chilled 6-pack aside for me?",
        extract: { field: "Enquiry type", value: "Pop-up location + 6-pack hold" },
      },
      {
        speaker: "Assistant",
        text: "We’re at Corner Stall 4 opposite the bookshop, open 10:00 to 17:00 today. What time would you like to pick up, and what’s the best number for confirmation?",
      },
      {
        speaker: "Caller",
        text: "Around 11:30 works great. I’m Nikhil — a quick SMS confirmation is better than a call while I’m driving.",
        extract: { field: "Requested time", value: "Today · 11:30 pickup" },
      },
      {
        speaker: "System",
        text: "Structured record PS-104 filed to CRM · Callback preference saved as SMS only · Assigned to Dev.",
        extract: { field: "Callback preference", value: "SMS confirmation · Ref PS-104" },
      },
    ],
  },
  handoff: {
    label: "Call 02 · Caller asks for a person",
    subtitle: "Scripted fictional call — immediate human escalation without friction.",
    turns: [
      {
        speaker: "Assistant",
        text: "Hi, you’ve reached Peel Session’s automated assistant. How can I help today?",
      },
      {
        speaker: "Caller",
        text: "Hi, I run a café two streets over and want to talk to the owner directly about stocking 10 cases next week — can I speak to a real person?",
        extract: { field: "Enquiry type", value: "Wholesale stockist · Human requested" },
      },
      {
        speaker: "Assistant",
        text: "Of course — let me connect you to Dev right away. If he’s pouring at the stall, I’ll mark this as a priority wholesale callback.",
        extract: { field: "Requested time", value: "Immediate live transfer / Priority callback" },
      },
      {
        speaker: "System",
        text: "Escalated immediately · Zero invented pricing · Warm context card sent to Dev’s phone.",
        extract: { field: "Callback preference", value: "Direct phone call from founder" },
      },
    ],
  },
};

export function VoiceCallerDemo() {
  const [scenario, setScenario] = useState<"popup" | "handoff">("popup");
  const [visibleCount, setVisibleCount] = useState(5);
  const [playing, setPlaying] = useState(false);

  const current = VOICE_SCENARIOS[scenario];

  useEffect(() => {
    if (!playing) return;
    if (visibleCount >= current.turns.length) {
      setPlaying(false);
      return;
    }
    const t = setTimeout(() => {
      setVisibleCount((c) => c + 1);
    }, 1150);
    return () => clearTimeout(t);
  }, [playing, visibleCount, current.turns.length]);

  const startPlayback = () => {
    setVisibleCount(1);
    setPlaying(true);
  };

  const switchScenario = (next: "popup" | "handoff") => {
    setPlaying(false);
    setScenario(next);
    setVisibleCount(VOICE_SCENARIOS[next].turns.length);
  };

  const visibleTurns = current.turns.slice(0, visibleCount);
  const extracted = visibleTurns
    .map((t) => t.extract)
    .filter(Boolean) as { field: string; value: string }[];

  return (
    <div className="rounded-2xl border-2 border-ink bg-ivory p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/12 pb-3">
        <div className="flex items-center gap-2">
          <PhoneCall className="h-5 w-5 text-ultramarine" aria-hidden="true" />
          <span className="font-editorial text-lg font-bold text-ink">
            Scripted inbound call &amp; live structured capture
          </span>
        </div>

        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Choose inbound call scenario">
          <button
            type="button"
            role="tab"
            aria-selected={scenario === "popup"}
            onClick={() => switchScenario("popup")}
            className={`min-h-[40px] rounded-full border-2 px-3.5 py-1 text-xs font-bold ${
              scenario === "popup"
                ? "border-ink bg-ultramarine text-ivory"
                : "border-ink/20 bg-ivory text-ink hover:border-ink"
            }`}
          >
            Pop-up enquiry
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={scenario === "handoff"}
            onClick={() => switchScenario("handoff")}
            className={`min-h-[40px] rounded-full border-2 px-3.5 py-1 text-xs font-bold ${
              scenario === "handoff"
                ? "border-ink bg-citron text-ink"
                : "border-ink/20 bg-ivory text-ink hover:border-ink"
            }`}
          >
            Human handoff
          </button>
        </div>
      </div>

      {/* Controls: Play scripted call OR read in silence */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs text-ink-muted">{current.subtitle}</p>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => (playing ? setPlaying(false) : startPlayback())}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-tangerine px-4 py-1.5 text-xs font-bold text-ink ring-1 ring-ink hover:bg-citron"
          >
            {playing ? (
              <>
                <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Pause sequence</span>
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                <span>Replay scripted call</span>
              </>
            )}
          </button>
          <button
            type="button"
            onClick={() => {
              setPlaying(false);
              setVisibleCount(current.turns.length);
            }}
            className="inline-flex min-h-[40px] items-center gap-1 rounded-full border border-ink/25 px-3 py-1.5 text-xs font-semibold text-ink hover:bg-ivory-deep"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Read all</span>
          </button>
        </div>
      </div>

      <div className="mt-4 grid gap-5 lg:grid-cols-12">
        {/* Readable transcript */}
        <div className="space-y-2.5 lg:col-span-7" aria-live="polite">
          {visibleTurns.map((turn, idx) => (
            <div
              key={idx}
              className={`rounded-xl border p-3.5 text-sm ${
                turn.speaker === "Caller"
                  ? "border-ink bg-citron/35 text-ink"
                  : turn.speaker === "System"
                  ? "border-ultramarine bg-ultramarine text-ivory"
                  : "border-ink/15 bg-ivory-deep/75 text-ink"
              }`}
            >
              <span className="block font-mono text-[10px] font-bold uppercase tracking-wider opacity-75">
                {turn.speaker}
              </span>
              <p className="mt-1 leading-snug">{turn.text}</p>
            </div>
          ))}
        </div>

        {/* Highlighted structured extraction card */}
        <div className="flex flex-col justify-between rounded-xl border-2 border-ink bg-ink p-4 text-ivory lg:col-span-5">
          <div>
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-citron">
              Structured capture · Live fields
            </span>
            <dl className="mt-4 space-y-3">
              {["Enquiry type", "Requested time", "Callback preference"].map(
                (fieldName) => {
                  const found = extracted.find((e) => e.field === fieldName);
                  return (
                    <div
                      key={fieldName}
                      className="rounded-lg border border-ivory/15 bg-ivory/5 p-3"
                    >
                      <dt className="font-mono text-[10px] uppercase tracking-wider text-ivory/65">
                        {fieldName}
                      </dt>
                      <dd
                        className={`mt-1 text-sm font-bold ${
                          found ? "text-citron" : "text-ivory/35"
                        }`}
                      >
                        {found ? found.value : "Listening…"}
                      </dd>
                    </div>
                  );
                }
              )}
            </dl>
          </div>

          <p className="mt-4 border-t border-ivory/15 pt-3 font-mono text-[11px] text-ivory/70">
            Fictional sample data · Caller informed at start · Human escalation always one phrase away.
          </p>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
 * 14. WEBSITE MAINTENANCE & MONITORING DASHBOARDS — Incident timeline inspector
 * ========================================================================== */
export function MaintenanceDemo() {
  const [selectedId, setSelectedId] = useState("INC-41");

  const incidents = [
    {
      id: "INC-41",
      title: "Enquiry form webhook slow response",
      status: "Resolved · 11m",
      began: "Sat 10:04 UTC",
      visitorImpact:
        "Submissions succeeded cleanly, but confirmation spinner took 4.2s instead of 0.4s.",
      changeMade:
        "Switched webhook delivery to async queue with 3x automatic retry and preserved form payload.",
      recoveryCheck:
        "Verified 10 consecutive synthetic form tests at < 350ms and zero dropped records.",
    },
    {
      id: "INC-40",
      title: "Scheduled dependency & security patch",
      status: "Verified · Zero downtime",
      began: "Thu 06:30 UTC",
      visitorImpact: "None — tested on staging preview prior to production promotion.",
      changeMade:
        "Updated framework patch release and verified canonical tags + sitemap generation.",
      recoveryCheck:
        "Automated link check passed across all 28 routes; Lighthouse mobile score held at 98.",
    },
    {
      id: "INC-39",
      title: "SSL certificate renewal audit",
      status: "Healthy · Auto-renewed",
      began: "Mon 02:15 UTC",
      visitorImpact: "None — renewed 28 days before expiry.",
      changeMade: "Confirmed clean TLS chain across apex domain and www redirect.",
      recoveryCheck: "HTTPS redirect & HSTS headers verified across desktop and mobile carriers.",
    },
  ];

  const active = incidents.find((i) => i.id === selectedId)!;

  return (
    <div className="rounded-2xl border-2 border-ink bg-ivory p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/12 pb-3">
        <div className="flex items-center gap-2">
          <ShieldCheck className="h-5 w-5 text-ultramarine" aria-hidden="true" />
          <span className="font-editorial text-lg font-bold text-ink">
            Live-style maintenance &amp; recovery log (Sample)
          </span>
        </div>
        <div className="flex flex-wrap gap-2 font-mono text-[11px] tabular-nums">
          <span className="rounded-full bg-citron px-2.5 py-1 font-bold text-ink">
            Status: All systems normal
          </span>
          <span className="rounded-full bg-ivory-deep px-2.5 py-1 text-ink">
            Last backup: Today 04:00 UTC
          </span>
        </div>
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-12">
        <div className="space-y-2 lg:col-span-5" role="tablist" aria-label="Sample maintenance incidents">
          {incidents.map((inc) => {
            const isSel = inc.id === selectedId;
            return (
              <button
                key={inc.id}
                type="button"
                role="tab"
                aria-selected={isSel}
                onClick={() => setSelectedId(inc.id)}
                className={`w-full rounded-xl border-2 p-3.5 text-left transition-colors ${
                  isSel
                    ? "border-ink bg-ultramarine text-ivory shadow-[3px_3px_0_#141311]"
                    : "border-ink/20 bg-ivory-deep/60 text-ink hover:border-ink"
                }`}
              >
                <div className="flex items-center justify-between font-mono text-[11px] opacity-85">
                  <span>{inc.id}</span>
                  <span>{inc.began}</span>
                </div>
                <span className="mt-1 block text-sm font-bold">{inc.title}</span>
                <span className="mt-1 inline-block font-mono text-[11px] opacity-90">
                  {inc.status}
                </span>
              </button>
            );
          })}
        </div>

        <div className="rounded-xl border border-ink/20 bg-ivory-deep/65 p-5 lg:col-span-7">
          <div className="flex items-center gap-2">
            <AlertTriangle className="h-4 w-4 text-ultramarine" aria-hidden="true" />
            <h3 className="font-editorial text-lg font-extrabold text-ink">
              {active.id} · {active.title}
            </h3>
          </div>

          <dl className="mt-4 space-y-3 text-sm">
            <div className="rounded-lg bg-ivory p-3">
              <dt className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                When it began
              </dt>
              <dd className="mt-0.5 font-semibold text-ink tabular-nums">
                {active.began}
              </dd>
            </div>
            <div className="rounded-lg bg-ivory p-3">
              <dt className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                What visitors experienced
              </dt>
              <dd className="mt-0.5 text-ink">{active.visitorImpact}</dd>
            </div>
            <div className="rounded-lg bg-ivory p-3">
              <dt className="font-mono text-[11px] uppercase tracking-wider text-ultramarine">
                What the maintainer changed
              </dt>
              <dd className="mt-0.5 font-medium text-ink">{active.changeMade}</dd>
            </div>
            <div className="rounded-lg border border-ink/15 bg-citron/35 p-3">
              <dt className="font-mono text-[11px] uppercase tracking-wider text-ink">
                How recovery was checked
              </dt>
              <dd className="mt-0.5 font-semibold text-ink">
                {active.recoveryCheck}
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  );
}
