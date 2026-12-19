"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const TABLE_ITEMS = [
  {
    id: "creator",
    discipline: "Creator practice",
    objectName: "Creator’s shot list",
    accent: "#FF681D",
    ink: "#141311",
    contribution:
      "Plans what earns a genuine second look in daylight — matching real local creators, writing one-page briefs that preserve their voice, and filming physical street-to-counter proofs.",
    onPeelSession:
      "Mapped the four-stop store visit route and checked that the chilled guava can pour read cleanly muted.",
    serviceLink: { label: "Explore Influencer Marketing", href: "/services/?family=influencer-marketing" },
  },
  {
    id: "designer",
    discipline: "Design & editorial",
    objectName: "Designer’s print proof",
    accent: "#FFA2BA",
    ink: "#141311",
    contribution:
      "Holds visual discipline across posters, vertical reels and responsive web layouts — pairing warm physical texture with crisp typography and unmistakable contrast.",
    onPeelSession:
      "Set the tangerine, guava and cobalt colour system and decided the tight 9:16 vertical crop over the wide table scene.",
    serviceLink: { label: "Explore Website Development", href: "/services/website-development/" },
  },
  {
    id: "developer",
    discipline: "Systems & engineering",
    objectName: "Developer’s workflow diagram",
    accent: "#2848E8",
    ink: "#FFF5E7",
    contribution:
      "Engineers what happens the second someone gets in touch — duplicate-safe forms, approved inbound voice reception, tailored CRMs and stock ledgers that keep history honest.",
    onPeelSession:
      "Wired enquiry PS-104 from Rhea’s store-visit post through the voice assistant into Dev’s Saturday owner dashboard.",
    serviceLink: { label: "Explore Business Systems", href: "/services/?family=business-systems-and-dashboards" },
  },
] as const;

export function AboutWorktableClient() {
  const [activeId, setActiveId] = useState<(typeof TABLE_ITEMS)[number]["id"]>("creator");
  const active = TABLE_ITEMS.find((t) => t.id === activeId)!;

  return (
    <div className="mt-10 overflow-hidden rounded-2xl border-2 border-ink bg-ivory shadow-[8px_8px_0_#141311]">
      {/* Overhead worktable photograph with interactive selector rail */}
      <div className="relative bg-ivory-deep">
        <img
          src="/images/about-worktable.webp"
          srcSet="/images/about-worktable-sm.webp 720w, /images/about-worktable.webp 1344w"
          sizes="100vw"
          alt="Overhead studio worktable covered in warm ivory paper with a creator's storyboard and camera strap on the left, designer colour proof swatches and brass loupe in the centre, and developer wireframe notebook on the right"
          width={1344}
          height={756}
          loading="eager"
          className="aspect-[16/9] w-full object-cover"
        />
        <span className="absolute top-4 left-4 rounded-full bg-ink/85 px-3 py-1 font-mono text-xs text-ivory">
          Studio worktable · Concept materials labelled by discipline
        </span>
      </div>

      {/* Interactive accessible selectors for each discipline on the table */}
      <div className="p-5 sm:p-8">
        <p className="font-mono text-xs font-bold uppercase tracking-wider text-ink-muted">
          Select a working material on the table to see each role on the same project
        </p>

        <div
          role="tablist"
          aria-label="Studio worktable disciplines"
          className="mt-4 grid gap-3 sm:grid-cols-3"
        >
          {TABLE_ITEMS.map((item) => {
            const isSel = item.id === activeId;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isSel}
                onClick={() => setActiveId(item.id)}
                style={
                  isSel
                    ? { backgroundColor: item.accent, color: item.ink }
                    : undefined
                }
                className={`flex min-h-[68px] flex-col justify-between rounded-xl border-2 p-4 text-left transition-colors ${
                  isSel
                    ? "border-ink shadow-[3px_3px_0_#141311]"
                    : "border-ink/20 bg-ivory-deep/65 text-ink hover:border-ink"
                }`}
              >
                <span className="font-mono text-[11px] font-bold uppercase tracking-wider opacity-85">
                  {item.discipline}
                </span>
                <span className="font-editorial mt-1 text-lg font-extrabold">
                  {item.objectName}
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-5 grid gap-5 rounded-xl border border-ink/20 bg-ivory-deep/65 p-5 md:grid-cols-12">
          <div className="md:col-span-7">
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-ink-muted">
              {active.discipline} · {active.objectName}
            </span>
            <p className="mt-2 text-base leading-relaxed text-ink">
              {active.contribution}
            </p>
          </div>

          <div className="flex flex-col justify-between rounded-xl border border-ink/15 bg-ivory p-4 md:col-span-5">
            <div>
              <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-tangerine">
                Contribution on Peel Session (Studio concept)
              </span>
              <p className="mt-1.5 text-sm text-ink">{active.onPeelSession}</p>
            </div>
            <Link
              href={active.serviceLink.href}
              className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-ultramarine underline underline-offset-4"
            >
              <span>{active.serviceLink.label}</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
