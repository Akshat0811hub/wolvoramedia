import React from "react";
import type { Metadata } from "next";
import { JournalIndexClient } from "@/components/journal/JournalIndexClient";

export const metadata: Metadata = {
  title: "Journal — Inside the edit",
  description:
    "Practical notes from Wolvora Media on creator briefs, campaign framing, and AI enquiry handoffs.",
};

export default function JournalPage() {
  return (
    <div className="mx-auto max-w-[1380px] px-4 pt-10 pb-20 sm:px-6 lg:px-8 lg:pt-14">
      <header className="max-w-3xl">
        <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted">
          Journal · Creator practice · Design · Systems
        </span>
        <h1 className="font-editorial mt-3 text-4xl font-extrabold leading-[1.02] text-ink sm:text-6xl">
          Inside the{" "}
          <em className="font-italic-accent font-normal text-[1.12em]">
            edit.
          </em>
        </h1>
        <p className="measure-prose mt-4 text-lg text-ink-muted">
          Working notes, annotated templates and crop decisions from the studio
          table — written so you can take something useful straight into your
          next launch.
        </p>
      </header>

      <JournalIndexClient />
    </div>
  );
}
