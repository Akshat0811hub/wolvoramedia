"use client";

import React, { useState } from "react";
import {
  ClipboardList,
  History,
  UserPlus,
  CalendarClock,
  BarChart3,
  PackageCheck,
  RotateCcw,
  FileText,
  CheckCircle2,
} from "lucide-react";

/* ============================================================================
 * 15. CRM DEVELOPMENT — Assign PS-104, add follow-up date & reopen activity history
 * ========================================================================== */
export function CrmDemo() {
  const [owner, setOwner] = useState("Unassigned");
  const [followUpDate, setFollowUpDate] = useState("2026-12-19");
  const [stage, setStage] = useState<"New enquiry" | "Owner assigned" | "Pickup scheduled">("New enquiry");
  const [showHistory, setShowHistory] = useState(true);
  const [history, setHistory] = useState<
    { time: string; text: string }[]
  >([
    {
      time: "Sat 10:14",
      text: "Inbound AI voice call captured PS-104 (Nikhil M. · Hold 6-pack for 11:30 · Source: Rhea K. Store Visit Reel #04).",
    },
  ]);

  const assignOwner = (nextOwner: string) => {
    setOwner(nextOwner);
    setStage("Owner assigned");
    setHistory((prev) => [
      { time: "Just now", text: `Assigned record PS-104 to ${nextOwner}.` },
      ...prev,
    ]);
  };

  const saveFollowUp = () => {
    setStage("Pickup scheduled");
    setHistory((prev) => [
      {
        time: "Just now",
        text: `Follow-up date set to ${followUpDate} · SMS confirmation queued for Nikhil M.`,
      },
      ...prev,
    ]);
  };

  return (
    <div className="rounded-2xl border-2 border-ink bg-ivory p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-ink/12 pb-3">
        <div className="flex items-center gap-2">
          <ClipboardList className="h-5 w-5 text-ink" aria-hidden="true" />
          <span className="font-editorial text-lg font-bold text-ink">
            Incoming record PS-104 — assign owner &amp; schedule next step
          </span>
        </div>
        <span className="rounded-full bg-citron px-3 py-1 font-mono text-xs font-bold text-ink">
          Stage: {stage}
        </span>
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-12">
        <div className="space-y-4 rounded-xl border border-ink/20 bg-ivory-deep/65 p-4 lg:col-span-7">
          <div>
            <span className="font-mono text-xs font-bold text-ink-muted">
              PS-104 · Nikhil M. · Peel Session Saturday Pop-Up
            </span>
            <p className="mt-1 text-sm font-semibold text-ink">
              “Hold a chilled 6-pack for 11:30 pickup — saw Rhea’s store visit reel.”
            </p>
          </div>

          {/* Assign owner buttons */}
          <div>
            <span className="block font-mono text-[11px] font-bold uppercase tracking-wider text-ink-muted">
              1. Assign owner (Current: {owner})
            </span>
            <div className="mt-2 flex flex-wrap gap-2">
              {["Dev (Stall Lead)", "Priya (Partnerships)", "Rohan (Wholesale)"].map(
                (person) => (
                  <button
                    key={person}
                    type="button"
                    aria-pressed={owner === person}
                    onClick={() => assignOwner(person)}
                    className={`min-h-[40px] rounded-full border-2 px-3.5 py-1.5 text-xs font-bold transition-colors ${
                      owner === person
                        ? "border-ink bg-ink text-citron"
                        : "border-ink/20 bg-ivory text-ink hover:border-ink"
                    }`}
                  >
                    {person}
                  </button>
                )
              )}
            </div>
          </div>

          {/* Follow-up date */}
          <div className="flex flex-wrap items-end gap-3 border-t border-ink/10 pt-3">
            <div className="flex-1 min-w-[180px]">
              <label
                htmlFor="crm-followup-date"
                className="block font-mono text-[11px] font-bold uppercase tracking-wider text-ink-muted"
              >
                2. Next follow-up date
              </label>
              <input
                id="crm-followup-date"
                type="date"
                value={followUpDate}
                onChange={(e) => setFollowUpDate(e.target.value)}
                className="mt-1 min-h-[42px] w-full rounded-lg border border-ink/25 bg-ivory px-3 py-1.5 text-sm font-medium text-ink tabular-nums"
              />
            </div>
            <button
              type="button"
              onClick={saveFollowUp}
              className="inline-flex min-h-[42px] items-center rounded-full bg-tangerine px-4 py-2 text-xs font-bold text-ink ring-1 ring-ink hover:bg-citron"
            >
              Save follow-up step
            </button>
          </div>
        </div>

        {/* Collapsible activity history */}
        <div className="rounded-xl border border-ink/20 bg-ivory p-4 lg:col-span-5">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider text-ink">
              <History className="h-4 w-4" aria-hidden="true" />
              <span>Activity history ({history.length})</span>
            </span>
            <button
              type="button"
              onClick={() => setShowHistory((v) => !v)}
              className="text-xs font-bold text-ultramarine underline"
            >
              {showHistory ? "Collapse" : "Reopen history"}
            </button>
          </div>

          {showHistory && (
            <ol className="mt-3 space-y-2.5 text-xs">
              {history.map((h, i) => (
                <li
                  key={i}
                  className="rounded-lg border border-ink/10 bg-ivory-deep/65 p-2.5"
                >
                  <span className="block font-mono text-[10px] font-bold text-ink-muted tabular-nums">
                    {h.time}
                  </span>
                  <span className="mt-0.5 block text-ink">{h.text}</span>
                </li>
              ))}
            </ol>
          )}
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
 * 16. ATS / APPLICANT TRACKING SYSTEMS — Advance applicant + pick slot + task list
 * ========================================================================== */
export function AtsDemo() {
  const [stage, setStage] = useState<"Review" | "Interview scheduled">("Review");
  const [slot, setSlot] = useState("Tue 11:00");
  const [tasks, setTasks] = useState<string[]>([
    "Review portfolio & operations case note from Sanya Kulkarni",
    "Confirm 30-min interview rubric with Store Lead",
  ]);

  const scheduleInterview = (chosenSlot: string) => {
    setSlot(chosenSlot);
    setStage("Interview scheduled");
    setTasks([
      `Send calendar invite to Sanya Kulkarni (${chosenSlot})`,
      "Share human review scorecard with hiring panel 24h ahead",
      "Prepare Store Experience Lead practical walkthrough prompt",
    ]);
  };

  return (
    <div className="rounded-2xl border-2 border-ink bg-ivory p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-ink/12 pb-3">
        <div className="flex items-center gap-2">
          <UserPlus className="h-5 w-5 text-ink" aria-hidden="true" />
          <span className="font-editorial text-lg font-bold text-ink">
            Fictional applicant board — move from review to interview
          </span>
        </div>
        <span className="rounded-full border border-ink bg-citron px-3 py-0.5 font-mono text-[11px] font-bold text-ink">
          Human-led decisions only
        </span>
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-12">
        <div className="space-y-4 rounded-xl border border-ink/20 bg-ivory-deep/65 p-4 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                Requisition REQ-09 · Store Experience Lead
              </span>
              <h3 className="font-editorial text-xl font-extrabold text-ink">
                Sanya Kulkarni (Fictional applicant)
              </h3>
            </div>
            <span
              className={`rounded-full px-3 py-1 font-mono text-xs font-bold ${
                stage === "Interview scheduled"
                  ? "bg-citron text-ink"
                  : "bg-ivory text-ink border border-ink/25"
              }`}
            >
              {stage}
            </span>
          </div>

          <p className="text-sm text-ink-muted">
            4 years running pop-up beverage counters and stockroom inventory.
            Shortlisted by human reviewer Dev on Thursday.
          </p>

          <div>
            <span className="block font-mono text-[11px] font-bold uppercase tracking-wider text-ink">
              Advance to interview &amp; pick sample time slot:
            </span>
            <div className="mt-2 flex flex-wrap gap-2">
              {["Tue 11:00", "Wed 15:30", "Thu 10:00"].map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => scheduleInterview(t)}
                  className={`inline-flex min-h-[42px] items-center gap-1.5 rounded-full border-2 px-4 py-1.5 text-xs font-bold transition-colors ${
                    stage === "Interview scheduled" && slot === t
                      ? "border-ink bg-ink text-citron"
                      : "border-ink/25 bg-ivory text-ink hover:border-ink"
                  }`}
                >
                  <CalendarClock className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Updated recruiter task list */}
        <div className="rounded-xl border border-ink/20 bg-ivory p-4 lg:col-span-5">
          <span className="block font-mono text-xs font-bold uppercase tracking-wider text-ink">
            Recruiter’s live task list
          </span>
          <ul className="mt-3 space-y-2.5 text-sm">
            {tasks.map((task) => (
              <li
                key={task}
                className="flex items-start gap-2 rounded-lg bg-ivory-deep/70 p-2.5 text-xs font-medium text-ink"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-ultramarine" aria-hidden="true" />
                <span>{task}</span>
              </li>
            ))}
          </ul>
          <p className="mt-3 font-mono text-[11px] text-ink-muted">
            Role-based access: salary bands restricted to hiring lead.
          </p>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
 * 17. COMPANY DASHBOARDS — Sales / Operations / Leadership on consistent dataset
 * ========================================================================== */
export function CompanyDashboardDemo() {
  const [view, setView] = useState<"sales" | "operations" | "leadership">("operations");
  const [openLate, setOpenLate] = useState(true);

  const views = {
    sales: {
      question: "Which active enquiries need follow-up before Friday close?",
      kpis: [
        { label: "Open enquiries", value: "19", note: "14–20 Dec" },
        { label: "Pop-up attributed", value: "11", note: "58% of pipeline" },
        { label: "Closed this week", value: "₹1,42,000", note: "6 wholesale + stall" },
      ],
      recordsTitle: "Priority follow-up queue",
      records: [
        { id: "PS-104", label: "Nikhil M. · 6-pack pickup", owner: "Dev", state: "Confirmed 11:30" },
        { id: "WH-019", label: "Linden Coffee · 10-case trial", owner: "Priya", state: "Quote sent" },
        { id: "WH-021", label: "Studio North · Shoot fridge", owner: "Rohan", state: "Call due today" },
      ],
    },
    operations: {
      question: "Which orders are running late today — and who owns each one?",
      kpis: [
        { label: "Orders dispatched", value: "42", note: "14–20 Dec" },
        { label: "Late orders", value: "3", note: "Tap below to inspect" },
        { label: "Cartons on hand", value: "18", note: "Blood Orange 330ml" },
      ],
      recordsTitle: "Late orders requiring owner action (3)",
      records: [
        { id: "ORD-882", label: "Kora Bakery · 4 cartons (+3h)", owner: "Asha (Dispatch)", state: "Courier rerouted" },
        { id: "ORD-885", label: "Bandra Bookshop · 2 cartons (+1h)", owner: "Dev (Van 02)", state: "En route" },
        { id: "ORD-889", label: "Weekend Pop-Up Ice Cooler", owner: "Meera (Ops)", state: "Confirmed 09:00" },
      ],
    },
    leadership: {
      question: "Is the Saturday campaign paying back in repeat wholesale orders?",
      kpis: [
        { label: "Weekly gross revenue", value: "₹1,42,000", note: "Consistent across views" },
        { label: "Repeat stockist share", value: "46%", note: "Up from 31% Nov" },
        { label: "Avg enquiry response", value: "14 min", note: "Target < 30 min" },
      ],
      recordsTitle: "Channel contribution summary (14–20 Dec)",
      records: [
        { id: "CH-01", label: "Creator Store Visits + Voice Line", owner: "Marketing + Ops", state: "11 enquiries · ₹64,000" },
        { id: "CH-02", label: "Repeat Café Stockists", owner: "Priya", state: "6 reorders · ₹58,000" },
        { id: "CH-03", label: "Direct Website Stockist Page", owner: "Web SEO", state: "4 orders · ₹20,000" },
      ],
    },
  };

  const active = views[view];

  return (
    <div className="rounded-2xl border-2 border-ink bg-ivory p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/12 pb-3">
        <div className="flex items-center gap-2">
          <BarChart3 className="h-5 w-5 text-ink" aria-hidden="true" />
          <span className="font-editorial text-lg font-bold text-ink">
            Peel Beverage Co. · Monday Dataset (14–20 Dec)
          </span>
        </div>

        <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Choose Monday meeting perspective">
          {(["sales", "operations", "leadership"] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              role="tab"
              aria-selected={view === tab}
              onClick={() => setView(tab)}
              className={`min-h-[40px] rounded-full border-2 px-4 py-1 text-xs font-bold capitalize transition-colors ${
                view === tab
                  ? "border-ink bg-citron text-ink shadow-[2px_2px_0_#141311]"
                  : "border-ink/20 bg-ivory text-ink hover:border-ink"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <p className="mt-4 font-editorial text-xl font-extrabold text-ink">
        Decision on screen: “{active.question}”
      </p>

      {/* Consistent KPI row */}
      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        {active.kpis.map((k) => (
          <div
            key={k.label}
            className="rounded-xl border border-ink/20 bg-ivory-deep/65 p-4"
          >
            <span className="block font-mono text-[11px] uppercase tracking-wider text-ink-muted">
              {k.label}
            </span>
            <span className="mt-1 block font-editorial text-3xl font-extrabold text-ink tabular-nums">
              {k.value}
            </span>
            <span className="mt-0.5 block font-mono text-[11px] text-ink-muted">
              {k.note}
            </span>
          </div>
        ))}
      </div>

      {/* Underlying records drill-down */}
      <div className="mt-4 overflow-hidden rounded-xl border border-ink/20 bg-ivory">
        <div className="flex items-center justify-between border-b border-ink/15 bg-ink px-4 py-2.5 font-mono text-xs text-ivory">
          <span>{active.recordsTitle}</span>
          {view === "operations" && (
            <button
              type="button"
              onClick={() => setOpenLate((v) => !v)}
              className="rounded bg-citron px-2 py-0.5 font-bold text-ink"
            >
              {openLate ? "Hide late orders" : "Open late orders"}
            </button>
          )}
        </div>
        {(view !== "operations" || openLate) && (
          <div className="divide-y divide-ink/10">
            {active.records.map((rec) => (
              <div
                key={rec.id}
                className="flex flex-col justify-between gap-1 px-4 py-3 text-sm sm:flex-row sm:items-center"
              >
                <div>
                  <span className="mr-2 font-mono text-xs font-bold text-ultramarine">
                    {rec.id}
                  </span>
                  <span className="font-semibold text-ink">{rec.label}</span>
                </div>
                <div className="flex items-center gap-3 text-xs">
                  <span className="font-medium text-ink-muted">
                    Owner: <strong className="text-ink">{rec.owner}</strong>
                  </span>
                  <span className="rounded-full bg-ivory-deep px-2.5 py-0.5 font-mono font-semibold text-ink">
                    {rec.state}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

/* ============================================================================
 * 18. SALES, PURCHASE & RECORD-TRACKING DASHBOARDS
 * Start at 0 -> Receive 24 cartons -> Sell 6 -> Show 18 on hand -> Inspect source -> Reset
 * ========================================================================== */
interface StockEntry {
  id: string;
  type: "Purchase receipt" | "Sales dispatch";
  delta: number;
  runningBalance: number;
  docRef: string;
  party: string;
  date: string;
  notes: string;
}

export function SalesPurchaseDemo() {
  const [entries, setEntries] = useState<StockEntry[]>([]);
  const [inspectedId, setInspectedId] = useState<string | null>(null);

  const onHand = entries.reduce((sum, e) => sum + e.delta, 0);
  const hasReceived = entries.some((e) => e.id === "ENT-01");
  const hasSold = entries.some((e) => e.id === "ENT-02");

  const receive24 = () => {
    if (hasReceived) return;
    const nextBalance = onHand + 24;
    const entry: StockEntry = {
      id: "ENT-01",
      type: "Purchase receipt",
      delta: 24,
      runningBalance: nextBalance,
      docRef: "PO-408 · Delivery Slip #882",
      party: "Citrus Bottling Works (Supplier)",
      date: "19 Dec 2026 · 08:15",
      notes: "24 cartons × 12 chilled matte guava cans · Batch BO-19 · Signed by Asha at loading bay.",
    };
    setEntries((prev) => [...prev, entry]);
    setInspectedId(entry.id);
  };

  const sell6 = () => {
    if (!hasReceived || hasSold) return;
    const nextBalance = onHand - 6;
    const entry: StockEntry = {
      id: "ENT-02",
      type: "Sales dispatch",
      delta: -6,
      runningBalance: nextBalance,
      docRef: "SL-219 · Carbon Receipt #104",
      party: "Corner Stall 4 Saturday Pop-Up",
      date: "19 Dec 2026 · 12:40",
      notes: "6 cartons sold across morning pop-up rush + PS-104 6-pack holds · Reconciled against till tally.",
    };
    setEntries((prev) => [...prev, entry]);
    setInspectedId(entry.id);
  };

  const resetDemo = () => {
    setEntries([]);
    setInspectedId(null);
  };

  const inspected = entries.find((e) => e.id === inspectedId) || null;

  return (
    <div className="rounded-2xl border-2 border-ink bg-ivory p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/12 pb-4">
        <div className="flex items-center gap-2">
          <PackageCheck className="h-5 w-5 text-ink" aria-hidden="true" />
          <div>
            <span className="block font-editorial text-lg font-bold text-ink">
              Interactive carton ledger · Peel Session 330ml
            </span>
            <span className="block font-mono text-xs text-ink-muted">
              Start at zero, receive 24 cartons, sell 6 and inspect either source entry.
            </span>
          </div>
        </div>

        {/* Live stock on hand counter */}
        <div
          aria-live="polite"
          className="rounded-xl border-2 border-ink bg-citron px-4 py-2 text-right shadow-[3px_3px_0_#141311]"
        >
          <span className="block font-mono text-[10px] font-bold uppercase tracking-wider text-ink">
            Stock on hand
          </span>
          <span className="font-editorial text-3xl font-extrabold leading-none text-ink tabular-nums">
            {onHand}{" "}
            <span className="text-sm font-bold">cartons</span>
          </span>
        </div>
      </div>

      {/* Large mobile-friendly action buttons (48px+ tap targets) */}
      <div className="mt-4 flex flex-wrap gap-2.5">
        <button
          type="button"
          onClick={receive24}
          disabled={hasReceived}
          className="inline-flex min-h-[48px] items-center gap-2 rounded-full border-2 border-ink bg-ink px-5 py-2.5 text-sm font-bold text-citron disabled:opacity-40 hover:enabled:bg-ultramarine hover:enabled:text-ivory"
        >
          <span>+ Receive 24 cartons</span>
        </button>

        <button
          type="button"
          onClick={sell6}
          disabled={!hasReceived || hasSold}
          className="inline-flex min-h-[48px] items-center gap-2 rounded-full border-2 border-ink bg-tangerine px-5 py-2.5 text-sm font-bold text-ink disabled:opacity-40 hover:enabled:bg-citron"
        >
          <span>− Sell 6 cartons</span>
        </button>

        <button
          type="button"
          onClick={resetDemo}
          disabled={entries.length === 0}
          className="inline-flex min-h-[48px] items-center gap-1.5 rounded-full border border-ink/30 bg-ivory px-4 py-2.5 text-sm font-semibold text-ink disabled:opacity-40 hover:enabled:bg-ivory-deep"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          <span>Reset demo</span>
        </button>
      </div>

      {/* Ledger table + source document inspector */}
      <div className="mt-5 grid gap-5 lg:grid-cols-12">
        <div className="overflow-hidden rounded-xl border border-ink/20 bg-ivory lg:col-span-7">
          <div className="border-b border-ink/15 bg-ivory-deep px-4 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-ink">
            Stock movement ledger ({entries.length} entries)
          </div>

          {entries.length === 0 ? (
            <div className="p-6 text-center text-sm text-ink-muted">
              Balance starts at <strong className="text-ink tabular-nums">0 cartons</strong>. Tap{" "}
              <strong className="text-ink">“+ Receive 24 cartons”</strong> above to log the morning delivery.
            </div>
          ) : (
            <div className="divide-y divide-ink/12">
              {entries.map((entry) => {
                const isInspected = inspectedId === entry.id;
                return (
                  <button
                    key={entry.id}
                    type="button"
                    onClick={() => setInspectedId(entry.id)}
                    aria-expanded={isInspected}
                    className={`flex min-h-[60px] w-full items-center justify-between gap-3 px-4 py-3 text-left transition-colors ${
                      isInspected
                        ? "bg-citron/45"
                        : "bg-ivory hover:bg-ivory-deep/65"
                    }`}
                  >
                    <div className="min-w-0">
                      <span className="block font-mono text-xs font-bold text-ink">
                        {entry.docRef}
                      </span>
                      <span className="block truncate text-xs text-ink-muted">
                        {entry.type} · {entry.party}
                      </span>
                    </div>
                    <div className="shrink-0 text-right tabular-nums">
                      <span
                        className={`block font-mono text-sm font-extrabold ${
                          entry.delta > 0 ? "text-ultramarine" : "text-tangerine"
                        }`}
                      >
                        {entry.delta > 0 ? `+${entry.delta}` : entry.delta}
                      </span>
                      <span className="block font-mono text-[11px] text-ink-muted">
                        Bal: {entry.runningBalance}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Source document inspector */}
        <div className="rounded-xl border-2 border-ink bg-ivory-deep/65 p-4 lg:col-span-5">
          <div className="flex items-center gap-2 border-b border-ink/12 pb-2.5">
            <FileText className="h-4 w-4 text-ink" aria-hidden="true" />
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-ink">
              Source document inspector
            </span>
          </div>

          {inspected ? (
            <dl className="mt-3 space-y-2.5 text-sm">
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                  Source document
                </dt>
                <dd className="font-bold text-ink">{inspected.docRef}</dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                  Party
                </dt>
                <dd className="font-semibold text-ink">{inspected.party}</dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                  Date &amp; time
                </dt>
                <dd className="font-mono text-xs font-semibold text-ink tabular-nums">
                  {inspected.date}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                  Reconciliation note
                </dt>
                <dd className="text-xs leading-relaxed text-ink">
                  {inspected.notes}
                </dd>
              </div>
            </dl>
          ) : (
            <p className="mt-4 text-xs leading-relaxed text-ink-muted">
              Select any entry in the ledger to inspect its source document,
              party, date and reconciliation note.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
