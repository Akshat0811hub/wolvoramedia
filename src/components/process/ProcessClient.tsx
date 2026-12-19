"use client";

import React, { useEffect, useRef, useState } from "react";
import { FileText, X, CheckCircle2 } from "lucide-react";
import { PROCESS_TRACKS, type ProcessStage } from "@/data/process";

export function ProcessClient() {
  const [trackId, setTrackId] = useState<"campaign" | "build">("campaign");
  const [openArtefact, setOpenArtefact] = useState<ProcessStage | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  const track = PROCESS_TRACKS.find((t) => t.id === trackId)!;

  useEffect(() => {
    if (!openArtefact) return;
    closeRef.current?.focus();

    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpenArtefact(null);
        requestAnimationFrame(() => lastTriggerRef.current?.focus());
      }
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [openArtefact]);

  const closeModal = () => {
    setOpenArtefact(null);
    requestAnimationFrame(() => lastTriggerRef.current?.focus());
  };

  return (
    <div>
      {/* Track toggle: Campaign vs Build */}
      <div
        role="tablist"
        aria-label="Choose process track"
        className="mt-8 inline-flex flex-wrap gap-2 rounded-2xl border-2 border-ink bg-ivory-deep p-2"
      >
        {PROCESS_TRACKS.map((t) => {
          const active = t.id === trackId;
          return (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setTrackId(t.id)}
              style={
                active
                  ? { backgroundColor: t.accentColor, color: t.accentInk }
                  : undefined
              }
              className={`min-h-[48px] rounded-xl px-6 py-2.5 font-editorial text-base font-extrabold transition-colors ${
                active
                  ? "border-2 border-ink shadow-[3px_3px_0_#141311]"
                  : "text-ink hover:bg-ivory"
              }`}
            >
              {t.label} track ({t.stages.length} stages)
            </button>
          );
        })}
      </div>

      <p className="mt-4 text-base text-ink-muted">{track.subtitle}</p>

      {/* Vertical stage sequence (works seamlessly on mobile and desktop) */}
      <ol className="mt-8 space-y-6">
        {track.stages.map((stage) => (
          <li
            key={stage.step}
            className="rounded-2xl border-2 border-ink bg-ivory p-5 sm:p-7"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/12 pb-4">
              <div className="flex items-center gap-3">
                <span
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border-2 border-ink font-mono text-sm font-extrabold"
                  style={{
                    backgroundColor: track.accentColor,
                    color: track.accentInk,
                  }}
                >
                  {stage.step}
                </span>
                <h2 className="font-editorial text-2xl font-extrabold text-ink sm:text-3xl">
                  {stage.name}
                </h2>
              </div>

              <button
                type="button"
                onClick={(e) => {
                  lastTriggerRef.current = e.currentTarget;
                  setOpenArtefact(stage);
                }}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border-2 border-ink bg-ivory-deep px-4 py-2 text-xs font-bold text-ink transition-colors hover:bg-citron"
              >
                <FileText className="h-4 w-4" aria-hidden="true" />
                <span>Inspect sample artefact: {stage.artefactType}</span>
              </button>
            </div>

            <div className="mt-5 grid gap-4 md:grid-cols-3">
              <div className="rounded-xl border border-ink/15 bg-ivory-deep/55 p-4">
                <span className="block font-mono text-[11px] font-bold uppercase tracking-wider text-ink-muted">
                  What Wolvora does
                </span>
                <p className="mt-1.5 text-sm leading-relaxed text-ink">
                  {stage.wolvoraDoes}
                </p>
              </div>

              <div className="rounded-xl border border-ink/15 bg-ivory-deep/55 p-4">
                <span className="block font-mono text-[11px] font-bold uppercase tracking-wider text-ultramarine">
                  What you review
                </span>
                <p className="mt-1.5 text-sm leading-relaxed text-ink">
                  {stage.clientReviews}
                </p>
              </div>

              <div className="rounded-xl border border-ink/15 bg-citron/30 p-4">
                <span className="block font-mono text-[11px] font-bold uppercase tracking-wider text-ink">
                  Handed over at sign-off
                </span>
                <p className="mt-1.5 flex items-start gap-2 text-sm font-semibold leading-relaxed text-ink">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{stage.handedOver}</span>
                </p>
              </div>
            </div>
          </li>
        ))}
      </ol>

      {/* Real-size sample artefact modal */}
      {openArtefact && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="artefact-dialog-title"
          className="fixed inset-0 z-[80] flex items-center justify-center bg-ink/80 p-4 backdrop-blur-sm"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeModal();
          }}
        >
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border-2 border-ink bg-ivory p-6 shadow-2xl sm:p-8">
            <div className="flex items-start justify-between gap-4 border-b border-ink/15 pb-4">
              <div>
                <span
                  className="inline-block rounded-full px-3 py-0.5 font-mono text-xs font-bold uppercase tracking-wider"
                  style={{
                    backgroundColor: track.accentColor,
                    color: track.accentInk,
                  }}
                >
                  Stage {openArtefact.step} · {openArtefact.artefactType}
                </span>
                <h3
                  id="artefact-dialog-title"
                  className="font-editorial mt-2 text-2xl font-extrabold text-ink"
                >
                  {openArtefact.artefactTitle}
                </h3>
              </div>

              <button
                ref={closeRef}
                type="button"
                onClick={closeModal}
                className="inline-flex min-h-[40px] items-center gap-1 rounded-full border border-ink/25 px-3 py-1.5 text-xs font-bold text-ink hover:bg-ink hover:text-ivory"
              >
                <X className="h-4 w-4" aria-hidden="true" />
                <span>Close</span>
              </button>
            </div>

            <p className="mt-4 text-sm text-ink-muted">
              {openArtefact.artefactSummary}
            </p>

            <dl className="mt-5 divide-y divide-ink/12 rounded-xl border-2 border-ink bg-ivory-deep/55">
              {openArtefact.artefactRows.map((row) => (
                <div
                  key={row.label}
                  className="flex flex-col justify-between gap-1 p-4 sm:flex-row sm:items-center sm:gap-4"
                >
                  <dt className="font-mono text-xs font-bold uppercase tracking-wider text-ink-muted">
                    {row.label}
                  </dt>
                  <dd className="text-sm font-semibold text-ink sm:text-right">
                    {row.value}
                    {row.note && (
                      <span className="mt-0.5 block font-mono text-[11px] font-normal text-ink-muted">
                        {row.note}
                      </span>
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      )}
    </div>
  );
}
