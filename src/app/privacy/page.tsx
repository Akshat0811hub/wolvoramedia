import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Privacy",
  description:
    "How Wolvora Media handles project briefs, site assets and privacy choices.",
};

const SECTIONS = [
  { id: "what-we-collect", label: "1. What information this site collects" },
  { id: "brief-destination", label: "2. Where project briefs go" },
  { id: "analytics-media", label: "3. Analytics, cookies and media" },
  { id: "your-choices", label: "4. Access, edits and deletion" },
  { id: "owner-review", label: "5. Business details (Owner review)" },
];

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-[1140px] px-4 pt-10 pb-20 sm:px-6 lg:px-8 lg:pt-14">
      <header className="max-w-3xl">
        <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted">
          Privacy notice · Plain language
        </span>
        <h1 className="font-editorial mt-3 text-4xl font-extrabold text-ink sm:text-5xl">
          How your brief and browsing are handled.
        </h1>
        <p className="measure-prose mt-4 text-lg text-ink-muted">
          This notice matches the actual form fields, submission handling and
          media setup active on this Wolvora Media deployment.
        </p>
      </header>

      <div className="mt-10 grid gap-10 lg:grid-cols-12">
        {/* Anchored table of contents */}
        <aside className="lg:col-span-4">
          <nav
            aria-label="Privacy sections"
            className="rounded-2xl border border-ink/15 bg-ivory-deep/65 p-5 lg:sticky lg:top-24"
          >
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-ink-muted">
              Jump to section
            </span>
            <ul className="mt-3 space-y-2 text-sm font-semibold">
              {SECTIONS.map((s) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    className="block rounded px-2 py-1 text-ink hover:bg-ivory hover:text-ultramarine"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </aside>

        {/* Readable content column */}
        <div className="measure-prose space-y-10 lg:col-span-8">
          <section id="what-we-collect" className="scroll-mt-24">
            <h2 className="font-editorial text-2xl font-extrabold text-ink">
              1. What information this site collects
            </h2>
            <p className="mt-3 text-base leading-relaxed text-ink/90">
              Interactive demos across the 18 service pages (such as unpacking
              the barter mailer, testing the AI voice transcript, or logging
              cartons in the stock ledger) run completely inside your browser
              memory and reset when you leave or press Reset.
            </p>
            <p className="mt-3 text-base leading-relaxed text-ink/90">
              On the{" "}
              <Link href="/contact/" className="font-semibold underline">
                Contact
              </Link>{" "}
              page, the project brief asks for: your name, work email,
              organisation (optional), chosen service, an optional
              service-specific context answer, your short project brief, and
              optional timeline and budget preferences.
            </p>
          </section>

          <section id="brief-destination" className="scroll-mt-24">
            <h2 className="font-editorial text-2xl font-extrabold text-ink">
              2. Where project briefs go
            </h2>
            <p className="mt-3 text-base leading-relaxed text-ink/90">
              {siteConfig.formEndpoint
                ? "When you submit the Contact form, your brief is transmitted via HTTPS to Wolvora Media’s configured form endpoint solely to respond to your enquiry and scope your requested project."
                : "In this studio concept deployment, no external form endpoint is configured. Pressing “Download project brief” builds a formatted text file locally inside your browser and saves it straight to your device — nothing is transmitted to a remote server."}
            </p>
          </section>

          <section id="analytics-media" className="scroll-mt-24">
            <h2 className="font-editorial text-2xl font-extrabold text-ink">
              3. Analytics, cookies and media
            </h2>
            <p className="mt-3 text-base leading-relaxed text-ink/90">
              This site does not load third-party advertising pixels, marketing
              cookies or external video-player trackers. All studio photography
              and editorial assets are hosted directly as static WebP files on
              the site’s own origin, and editorial web fonts are loaded cleanly
              from Google Fonts stylesheets without advertising cookies.
            </p>
            <p className="mt-3 text-base leading-relaxed text-ink/90">
              If privacy-friendly analytics or embedded booking tools are added
              in a future production update, cookie preferences and sub-processor
              details will be added here before activation.
            </p>
          </section>

          <section id="your-choices" className="scroll-mt-24">
            <h2 className="font-editorial text-2xl font-extrabold text-ink">
              4. Access, edits and deletion
            </h2>
            <p className="mt-3 text-base leading-relaxed text-ink/90">
              If you submit a project brief once live enquiry routing is active,
              you may request a copy, correction or deletion of your enquiry
              record at any time by reaching out via the studio’s verified
              contact channel.
            </p>
          </section>

          <section
            id="owner-review"
            className="scroll-mt-24 rounded-2xl border border-ink/20 bg-ivory-deep/65 p-5"
          >
            <h2 className="font-editorial text-xl font-extrabold text-ink">
              5. Business details (Editable for owner review)
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              Legal entity name, registered studio address, data-protection
              contact email and jurisdiction details can be supplied in{" "}
              <code className="rounded bg-ivory px-1.5 py-0.5 font-mono text-xs text-ink">
                src/data/site.ts
              </code>{" "}
              and environment variables prior to connecting a production domain.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
