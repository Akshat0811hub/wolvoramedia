import React, { Suspense } from "react";
import type { Metadata } from "next";
import { ContactBriefForm } from "@/components/contact/ContactBriefForm";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact — What are we making?",
  description:
    "Send a useful project brief to Wolvora Media for influencer campaigns, UGC, websites, AI voice callers, CRMs or business dashboards.",
};

export default function ContactPage() {
  const { email, phone, location } = siteConfig.contactDetails;

  return (
    <div className="mx-auto max-w-[1380px] px-4 pt-10 pb-20 sm:px-6 lg:px-8 lg:pt-14">
      <header className="max-w-3xl">
        <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted">
          Start a project
        </span>
        <h1 className="font-editorial mt-3 text-4xl font-extrabold leading-[1.02] text-ink sm:text-6xl">
          What are we{" "}
          <em className="font-italic-accent font-normal text-[1.1em]">
            making?
          </em>
        </h1>
        <p className="measure-prose mt-4 text-lg text-ink-muted sm:text-xl">
          Tell us what you want someone to do, or what your team keeps doing by
          hand.
        </p>

        {/* Only display verified studio contact details when supplied by owner */}
        {(email || phone || location) && (
          <div className="mt-4 flex flex-wrap gap-4 font-mono text-xs text-ink">
            {email && (
              <a href={`mailto:${email}`} className="underline">
                {email}
              </a>
            )}
            {phone && (
              <a href={`tel:${phone}`} className="underline">
                {phone}
              </a>
            )}
            {location && <span>{location}</span>}
          </div>
        )}
      </header>

      <Suspense
        fallback={
          <div className="mt-10 rounded-2xl border border-ink/15 bg-ivory-deep p-8 text-sm text-ink-muted">
            Loading project brief slip…
          </div>
        }
      >
        <ContactBriefForm />
      </Suspense>
    </div>
  );
}
