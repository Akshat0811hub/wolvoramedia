import React from "react";
import Link from "next/link";
import { ArrowUpRight, Play } from "lucide-react";
import { HomeHeroAndReel } from "@/components/home/HomeHeroAndReel";
import { FollowEnquiryDemo } from "@/components/home/FollowEnquiryDemo";
import { HomeCropFlip } from "@/components/home/HomeCropFlip";
import { SERVICE_FAMILIES } from "@/data/services";
import { CASE_STUDIES } from "@/data/work";

export default function HomePage() {
  const [peel, splitTime, enquiryDesk] = CASE_STUDIES;

  return (
    <div>
      {/* 1 & 2. Opening editorial split hero + Studio concept reel viewer */}
      <HomeHeroAndReel />

      {/* 3. In the edit — two big asymmetric covers + quieter systems project */}
      <section
        aria-labelledby="in-the-edit-heading"
        className="mx-auto max-w-[1380px] border-t border-ink/12 px-4 pt-12 pb-16 sm:px-6 lg:px-8 lg:pt-14 lg:pb-22"
      >
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted">
              Selected studies · Studio concepts
            </span>
            <h2
              id="in-the-edit-heading"
              className="font-editorial mt-2 text-3xl font-extrabold text-ink sm:text-5xl"
            >
              In the{" "}
              <em className="font-italic-accent font-normal text-[1.12em]">
                edit.
              </em>
            </h2>
          </div>

          <Link
            href="/work/"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink underline decoration-tangerine decoration-2 underline-offset-4 hover:text-ultramarine"
          >
            <span>See all work</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Two big asymmetric covers */}
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Peel Session — wider lead cover */}
          <article className="group flex flex-col lg:col-span-7">
            <Link
              href={`/work/${peel.slug}/`}
              className="relative block overflow-hidden rounded-2xl border-2 border-ink bg-ivory-deep"
            >
              <img
                src={peel.heroImage}
                srcSet="/images/peel-session-hero-sm.webp 720w, /images/peel-session-hero.webp 1152w"
                sizes="(max-width: 1024px) 100vw, 58vw"
                alt={peel.heroAlt}
                width={1152}
                height={864}
                loading="lazy"
                className="aspect-[4/3] w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
              />
              <span className="absolute top-4 left-4 rounded-full bg-tangerine px-3 py-1 font-mono text-xs font-bold uppercase tracking-wider text-ink">
                {peel.label}
              </span>
              <span className="absolute right-4 bottom-4 inline-flex items-center gap-1.5 rounded-full border-2 border-ink bg-ivory px-3.5 py-1.5 text-xs font-bold text-ink group-hover:bg-citron">
                <Play className="h-3 w-3 fill-current" aria-hidden="true" />
                <span>Open edit</span>
              </span>
            </Link>

            <div className="mt-4 flex flex-col gap-1.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-editorial text-2xl font-extrabold text-ink sm:text-3xl">
                  <Link
                    href={`/work/${peel.slug}/`}
                    className="hover:text-ultramarine"
                  >
                    {peel.title}
                  </Link>
                </h3>
                <span className="font-mono text-xs uppercase tracking-wider text-ink-muted">
                  {peel.discipline}
                </span>
              </div>
              <p className="measure-prose text-base text-ink-muted">
                {peel.summary}
              </p>
              <Link
                href={`/work/${peel.slug}/`}
                className="mt-1 inline-flex w-fit items-center gap-1 text-sm font-bold text-ink underline decoration-tangerine decoration-2 underline-offset-4 hover:text-ultramarine"
              >
                <span>Inspect Peel Session</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </article>

          {/* Split Time — taller offset right cover */}
          <article className="group flex flex-col lg:col-span-5 lg:mt-10">
            <Link
              href={`/work/${splitTime.slug}/`}
              className="relative block overflow-hidden rounded-2xl border-2 border-ink bg-ivory-deep"
            >
              <img
                src={splitTime.heroImage}
                srcSet="/images/split-time-hero-sm.webp 720w, /images/split-time-hero.webp 1152w"
                sizes="(max-width: 1024px) 100vw, 40vw"
                alt={splitTime.heroAlt}
                width={1152}
                height={864}
                loading="lazy"
                className="aspect-[4/4] w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
              />
              <span className="absolute top-4 left-4 rounded-full bg-ultramarine px-3 py-1 font-mono text-xs font-bold uppercase tracking-wider text-ivory">
                {splitTime.label}
              </span>
              <span className="absolute right-4 bottom-4 inline-flex items-center gap-1.5 rounded-full border-2 border-ink bg-ivory px-3.5 py-1.5 text-xs font-bold text-ink group-hover:bg-citron">
                <Play className="h-3 w-3 fill-current" aria-hidden="true" />
                <span>Open edit</span>
              </span>
            </Link>

            <div className="mt-4 flex flex-col gap-1.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-editorial text-2xl font-extrabold text-ink sm:text-3xl">
                  <Link
                    href={`/work/${splitTime.slug}/`}
                    className="hover:text-ultramarine"
                  >
                    {splitTime.title}
                  </Link>
                </h3>
                <span className="font-mono text-xs uppercase tracking-wider text-ink-muted">
                  {splitTime.discipline}
                </span>
              </div>
              <p className="text-base text-ink-muted">{splitTime.summary}</p>
              <Link
                href={`/work/${splitTime.slug}/`}
                className="mt-1 inline-flex w-fit items-center gap-1 text-sm font-bold text-ink underline decoration-ultramarine decoration-2 underline-offset-4 hover:text-ultramarine"
              >
                <span>Inspect Split Time</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </article>
        </div>

        {/* Third, quieter systems project so the technology practice is equally discoverable */}
        <article className="mt-10 grid items-center gap-6 rounded-2xl border-2 border-ink bg-ivory-deep/55 p-5 sm:p-7 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Link
              href={`/work/${enquiryDesk.slug}/`}
              className="relative block overflow-hidden rounded-xl border border-ink/20 bg-ivory"
            >
              <img
                src={enquiryDesk.heroImage}
                srcSet="/images/enquiry-desk-hero-sm.webp 720w, /images/enquiry-desk-hero.webp 1600w"
                sizes="(max-width: 1024px) 100vw, 40vw"
                alt={enquiryDesk.heroAlt}
                width={1600}
                height={1200}
                loading="lazy"
                className="aspect-[4/3] w-full object-cover"
              />
              <span className="absolute top-3 left-3 rounded-full bg-citron px-3 py-1 font-mono text-xs font-bold uppercase tracking-wider text-ink">
                {enquiryDesk.label} · Systems
              </span>
            </Link>
          </div>

          <div className="space-y-3 lg:col-span-7">
            <span className="font-mono text-xs uppercase tracking-wider text-ink-muted">
              {enquiryDesk.discipline}
            </span>
            <h3 className="font-editorial text-2xl font-extrabold text-ink sm:text-3xl">
              <Link
                href={`/work/${enquiryDesk.slug}/`}
                className="hover:text-ultramarine"
              >
                {enquiryDesk.title}
              </Link>
            </h3>
            <p className="measure-prose text-base text-ink-muted">
              {enquiryDesk.summary}
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <Link
                href={`/work/${enquiryDesk.slug}/`}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-ink px-5 py-2 text-sm font-bold text-ivory hover:bg-ultramarine"
              >
                <span>Open systems study</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/services/ai-voice-caller/"
                className="text-sm font-semibold text-ink underline decoration-ink/35 underline-offset-4 hover:text-ultramarine"
              >
                Try the live inbound voice demo →
              </Link>
            </div>
          </div>
        </article>
      </section>

      {/* 4. Follow one enquiry — interactive 4-frame Peel Session journey */}
      <FollowEnquiryDemo />

      {/* 5. What do you need? — four coloured, illustrated service family entrances */}
      <section
        aria-labelledby="what-do-you-need-heading"
        className="mx-auto max-w-[1380px] px-4 py-16 sm:px-6 lg:px-8 lg:py-22"
      >
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted">
              Four practices · Two decisions to the right service
            </span>
            <h2
              id="what-do-you-need-heading"
              className="font-editorial mt-2 text-3xl font-extrabold text-ink sm:text-5xl"
            >
              What do you{" "}
              <em className="font-italic-accent font-normal text-[1.12em]">
                need?
              </em>
            </h2>
          </div>

          <Link
            href="/services/"
            className="inline-flex min-h-[46px] items-center gap-2 rounded-full border-2 border-ink bg-ivory px-5 py-2 text-sm font-bold text-ink transition-colors hover:bg-ink hover:text-ivory"
          >
            <span>Browse all 18 services</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICE_FAMILIES.map((family) => {
            const isDarkFill = family.inkOnColor === "#FFF5E7";
            return (
              <Link
                key={family.id}
                href={`/services/?family=${family.id}`}
                data-surface={isDarkFill ? "ultramarine" : undefined}
                style={{
                  backgroundColor: family.color,
                  color: family.inkOnColor,
                }}
                className="group flex flex-col justify-between overflow-hidden rounded-2xl border-2 border-ink p-5 transition-transform hover:-translate-y-1 shadow-[5px_5px_0_#141311]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-bold uppercase tracking-wider opacity-80">
                      {family.index} · {family.name}
                    </span>
                    <ArrowUpRight
                      className="h-5 w-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </div>

                  <h3 className="font-editorial mt-3 text-2xl font-extrabold leading-tight text-balance">
                    {family.visitorNeed}
                  </h3>

                  <div className="mt-4 overflow-hidden rounded-xl border border-ink/20 bg-ivory">
                    <img
                      src={family.image.replace(/\.webp$/, "-sm.webp")}
                      alt={family.imageAlt}
                      width={720}
                      height={540}
                      loading="lazy"
                      className="aspect-[4/3] w-full object-cover"
                    />
                  </div>
                </div>

                <ul className="mt-4 space-y-1.5 border-t border-current/20 pt-3.5 text-sm font-medium">
                  {family.examples.map((ex) => (
                    <li key={ex} className="flex items-center gap-2">
                      <span
                        className="h-1.5 w-1.5 shrink-0 rounded-full bg-current"
                        aria-hidden="true"
                      />
                      <span>{ex}</span>
                    </li>
                  ))}
                </ul>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 6. Inside the edit — interactive Journal crop flip */}
      <div className="border-t border-ink/12">
        <HomeCropFlip />
      </div>

      {/* 7. Closing ultramarine spread */}
      <section
        data-surface="ultramarine"
        aria-labelledby="home-closing-heading"
        className="bg-ultramarine py-18 text-ivory lg:py-24"
      >
        <div className="mx-auto flex max-w-[1380px] flex-col items-start justify-between gap-8 px-4 sm:px-6 lg:flex-row lg:items-end lg:px-8">
          <div className="max-w-2xl">
            <span className="inline-block rounded-full bg-citron px-3 py-1 font-mono text-xs font-bold uppercase tracking-wider text-ink">
              Campaigns · Websites · Business systems
            </span>
            <h2
              id="home-closing-heading"
              className="font-editorial mt-4 text-4xl font-extrabold leading-[1.02] text-ivory sm:text-6xl"
            >
              What are we{" "}
              <em className="font-italic-accent font-normal text-[1.1em] text-citron">
                making?
              </em>
            </h2>
            <p className="mt-4 max-w-xl text-lg text-ivory/85">
              Tell us whether you’re launching with creators or untangling a
              spreadsheet that grew past its limit. We’ll meet you with a
              practical scope.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/contact/"
              className="inline-flex min-h-[54px] items-center gap-2 rounded-full border-2 border-ink bg-citron px-7 py-3 text-base font-extrabold text-ink shadow-[5px_5px_0_#141311] transition-colors hover:bg-tangerine"
            >
              <span>Start a project</span>
              <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
            </Link>
            <Link
              href="/process/"
              className="inline-flex min-h-[54px] items-center gap-2 rounded-full border-2 border-ivory/40 px-6 py-3 text-base font-semibold text-ivory transition-colors hover:bg-ivory hover:text-ink"
            >
              <span>See our process</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
