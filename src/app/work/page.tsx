import React from "react";
import type { Metadata } from "next";
import { WorkIndexClient } from "@/components/work/WorkIndexClient";

export const metadata: Metadata = {
  title: "Work — In the edit",
  description:
    "Studio concept case studies from Wolvora Media: Peel Session, Split Time, and The Enquiry Desk.",
};

export default function WorkPage() {
  return (
    <div className="mx-auto max-w-[1380px] px-4 pt-10 pb-20 sm:px-6 lg:px-8 lg:pt-14">
      <header className="max-w-3xl">
        <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted">
          Selected studies · Clearly labelled studio concepts
        </span>
        <h1 className="font-editorial mt-3 text-4xl font-extrabold leading-[1.02] text-ink sm:text-6xl">
          In the{" "}
          <em className="font-italic-accent font-normal text-[1.12em]">
            edit.
          </em>
        </h1>
        <p className="measure-prose mt-4 text-lg text-ink-muted">
          Three original studio studies showing how creator campaigns, editorial
          design and operational software reinforce one another around the same
          brief.
        </p>
      </header>

      <WorkIndexClient />
    </div>
  );
}
