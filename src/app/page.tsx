import React from "react";
import Link from "next/link";
import { ArrowUpRight, Play, Sparkles, Megaphone, TrendingUp, Bot, LayoutDashboard } from "lucide-react";
import { HomeHeroAndReel } from "@/components/home/HomeHeroAndReel";
import { BrandsAndProofSection } from "@/components/home/BrandsAndProofSection";
import { SoftwareShowcaseCinema } from "@/components/home/SoftwareShowcaseCinema";
import { PerformanceGrowthShowcase } from "@/components/home/PerformanceGrowthShowcase";
import { FollowEnquiryDemo } from "@/components/home/FollowEnquiryDemo";
import { HomeCropFlip } from "@/components/home/HomeCropFlip";
import { KineticMarquee } from "@/components/KineticMarquee";
import { WolvoraLogo } from "@/components/WolvoraLogo";
import { SERVICE_FAMILIES } from "@/data/services";
import { CASE_STUDIES } from "@/data/work";

const CORE_PILLARS = [
  {
    num: "01",
    title: "Influencer & Creator Campaigns",
    desc: "Barter seeding, micro & macro launches, regional languages and filmed store visits.",
    href: "/services/?family=influencer-marketing",
    color: "#FF681D",
    ink: "#141311",
    Icon: Megaphone,
  },
  {
    num: "02",
    title: "Performance & Content",
    desc: "Scroll-stopping UGC hooks, AI presenters, PR & memes, and search-intent SEO.",
    href: "/services/?family=content-and-discovery",
    color: "#FFA2BA",
    ink: "#141311",
    Icon: TrendingUp,
  },
  {
    num: "03",
    title: "Websites & AI Assistants",
    desc: "High-speed websites, inbound AI voice receptionists and duplicate-safe automations.",
    href: "/services/?family=websites-and-automation",
    color: "#2848E8",
    ink: "#FFF5E7",
    Icon: Bot,
  },
  {
    num: "04",
    title: "Custom CRM, ATS & Dashboards",
    desc: "Tailored CRMs, hiring ATS workspaces, verification portals and live stock ledgers.",
    href: "/services/?family=business-systems-and-dashboards",
    color: "#DFFF59",
    ink: "#141311",
    Icon: LayoutDashboard,
  },
];

const QUICK_CTA_PICKS = [
  { label: "Creator Campaign", href: "/contact/?service=barter-influencer-marketing" },
  { label: "Performance & UGC", href: "/contact/?service=ugc-content" },
  { label: "New Website", href: "/contact/?service=website-development" },
  { label: "AI Voice Assistant", href: "/contact/?service=ai-voice-caller" },
  { label: "Custom CRM / ATS", href: "/contact/?service=crm-development" },
  { label: "Company Dashboard", href: "/contact/?service=company-dashboards" },
];

export default function HomePage() {
  const [peel, splitTime, enquiryDesk] = CASE_STUDIES;

  return (
    <div>
      {/* 1. Opening editorial split hero + Studio concept reel viewer */}
      <HomeHeroAndReel />

      {/* Immediate "What Wolvora Media Does" 4-pillar summary — crystal-clear on Screen 1 */}
      <section
        aria-label="What Wolvora Media does at a glance"
        className="mx-auto max-w-[1380px] px-4 pb-12 sm:px-6 lg:px-8"
      >
        <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          {CORE_PILLARS.map(({ num, title, desc, href, color, ink, Icon }) => (
            <Link
              key={num}
              href={href}
              className="group flex flex-col justify-between rounded-2xl border-2 border-ink bg-ivory p-5 transition-all hover:-translate-y-0.5 hover:shadow-[5px_5px_0_#141311]"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    style={{ backgroundColor: color, color: ink }}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-ink"
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-xs font-bold text-ink-muted">
                    {num}
                  </span>
                </div>
                <h2 className="font-editorial mt-3.5 text-lg font-extrabold leading-snug text-ink group-hover:text-ultramarine">
                  {title}
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                  {desc}
                </p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1 font-mono text-xs font-bold text-ink group-hover:text-ultramarine">
                <span>Explore</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Kinetic studio capabilities strip */}
      <KineticMarquee
        items={[
          "Influencer Marketing",
          "Performance & UGC",
          "Websites that convert",
          "AI Voice Receptionists",
          "Custom CRM & ATS",
          "Operations & Stock Dashboards",
        ]}
        bgClass="bg-ink"
        textClass="text-ivory"
        accentDotClass="bg-tangerine"
      />

      {/* 2. Real Software & Dashboards Auto-Playing Showcase Cinema */}
      <SoftwareShowcaseCinema />

      {/* 3. Performance Marketing & Creator Growth Before -> After Proof */}
      <PerformanceGrowthShowcase />

      {/* 4. Brands & Categories We Build For + Studio Impact Metrics */}
      <BrandsAndProofSection />

      {/* 5. In the edit — Selected Case Studies */}
      <section
        aria-labelledby="in-the-edit-heading"
        className="mx-auto max-w-[1380px] px-4 py-16 sm:px-6 lg:px-8 lg:py-22"
      >
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-ink/20 bg-ivory-deep px-3 py-1 font-mono text-xs font-bold uppercase tracking-[0.14em] text-ink">
              <Sparkles className="h-3.5 w-3.5 text-tangerine" aria-hidden="true" />
              <span>Selected studies · Studio concepts</span>
            </span>
            <h2
              id="in-the-edit-heading"
              className="font-editorial mt-3 text-3xl font-extrabold leading-tight text-ink sm:text-5xl"
            >
              In the edit.
            </h2>
          </div>

          <Link
            href="/work/"
            className="inline-flex min-h-[46px] items-center gap-2 rounded-full border-2 border-ink bg-ivory px-5 py-2 text-sm font-extrabold text-ink shadow-[3px_3px_0_#141311] transition-colors hover:bg-tangerine"
          >
            <span>See all work</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          <article className="group flex flex-col lg:col-span-7">
            <Link
              href={`/work/${peel.slug}/`}
              className="relative block overflow-hidden rounded-3xl border-2 border-ink bg-ivory-deep shadow-[8px_8px_0_#141311] transition-transform group-hover:-translate-y-1"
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
              <span className="absolute top-4 left-4 rounded-full border-2 border-ink bg-tangerine px-3.5 py-1 font-mono text-xs font-extrabold uppercase tracking-wider text-ink">
                01 · {peel.label}
              </span>
              <span className="absolute right-4 bottom-4 inline-flex items-center gap-1.5 rounded-full border-2 border-ink bg-ivory px-4 py-2 text-xs font-extrabold text-ink shadow-[3px_3px_0_#141311] group-hover:bg-citron">
                <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                <span>Open edit</span>
              </span>
            </Link>

            <div className="mt-5 flex flex-col gap-1.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-editorial text-2xl font-extrabold text-ink sm:text-3xl">
                  <Link href={`/work/${peel.slug}/`} className="hover:text-ultramarine">
                    {peel.title}
                  </Link>
                </h3>
                <span className="font-mono text-xs uppercase tracking-wider text-ink-muted">
                  {peel.discipline}
                </span>
              </div>
              <p className="measure-prose text-base text-ink-muted">{peel.summary}</p>
            </div>
          </article>

          <article className="group flex flex-col lg:col-span-5 lg:mt-10">
            <Link
              href={`/work/${splitTime.slug}/`}
              className="relative block overflow-hidden rounded-3xl border-2 border-ink bg-ivory-deep shadow-[8px_8px_0_#2848E8] transition-transform group-hover:-translate-y-1"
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
              <span className="absolute top-4 left-4 rounded-full border-2 border-ink bg-ultramarine px-3.5 py-1 font-mono text-xs font-extrabold uppercase tracking-wider text-ivory">
                02 · {splitTime.label}
              </span>
              <span className="absolute right-4 bottom-4 inline-flex items-center gap-1.5 rounded-full border-2 border-ink bg-ivory px-4 py-2 text-xs font-extrabold text-ink shadow-[3px_3px_0_#141311] group-hover:bg-citron">
                <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                <span>Open edit</span>
              </span>
            </Link>

            <div className="mt-5 flex flex-col gap-1.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-editorial text-2xl font-extrabold text-ink sm:text-3xl">
                  <Link href={`/work/${splitTime.slug}/`} className="hover:text-ultramarine">
                    {splitTime.title}
                  </Link>
                </h3>
                <span className="font-mono text-xs uppercase tracking-wider text-ink-muted">
                  {splitTime.discipline}
                </span>
              </div>
              <p className="text-base text-ink-muted">{splitTime.summary}</p>
            </div>
          </article>
        </div>

        {/* Systems project card */}
        <article className="mt-10 grid items-center gap-6 rounded-3xl border-2 border-ink bg-ivory-deep/70 p-6 sm:p-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Link
              href={`/work/${enquiryDesk.slug}/`}
              className="relative block overflow-hidden rounded-2xl border-2 border-ink bg-ivory"
            >
              <img
                src="/images/dash-crm.webp"
                alt="Anonymised CRM & Enquiry Desk workspace built by Wolvora Media"
                width={1024}
                height={490}
                loading="lazy"
                className="aspect-[16/9] w-full object-cover object-top"
              />
              <span className="absolute top-3 left-3 rounded-full border border-ink bg-citron px-3 py-1 font-mono text-xs font-extrabold uppercase tracking-wider text-ink">
                03 · Systems study
              </span>
            </Link>
          </div>

          <div className="space-y-3 lg:col-span-7">
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-ultramarine">
              {enquiryDesk.discipline}
            </span>
            <h3 className="font-editorial text-2xl font-extrabold text-ink sm:text-3xl">
              <Link href={`/work/${enquiryDesk.slug}/`} className="hover:text-ultramarine">
                {enquiryDesk.title}
              </Link>
            </h3>
            <p className="measure-prose text-base text-ink-muted">
              {enquiryDesk.summary}
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <Link
                href={`/work/${enquiryDesk.slug}/`}
                className="inline-flex min-h-[46px] items-center gap-1.5 rounded-full bg-ink px-5 py-2 text-sm font-bold text-ivory hover:bg-ultramarine"
              >
                <span>Open systems study</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/services/ai-voice-caller/"
                className="text-sm font-bold text-ink underline decoration-ultramarine decoration-2 underline-offset-4 hover:text-ultramarine"
              >
                Try the live inbound voice demo →
              </Link>
            </div>
          </div>
        </article>
      </section>

      {/* 6. Follow one enquiry — interactive 4-frame Peel Session journey */}
      <FollowEnquiryDemo />

      {/* 7. What do you need? — four coloured, illustrated service family entrances */}
      <section
        aria-labelledby="what-do-you-need-heading"
        className="mx-auto max-w-[1380px] px-4 py-16 sm:px-6 lg:px-8 lg:py-22"
      >
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted">
              Four practices · 18 services
            </span>
            <h2
              id="what-do-you-need-heading"
              className="font-editorial mt-2 text-3xl font-extrabold text-ink sm:text-5xl"
            >
              What do you need?
            </h2>
          </div>

          <Link
            href="/services/"
            className="inline-flex min-h-[48px] items-center gap-2 rounded-full border-2 border-ink bg-ivory px-5 py-2 text-sm font-extrabold text-ink shadow-[3px_3px_0_#141311] transition-colors hover:bg-ink hover:text-ivory"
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
                className="group flex flex-col justify-between overflow-hidden rounded-3xl border-2 border-ink p-5 shadow-[6px_6px_0_#141311] transition-transform hover:-translate-y-1"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-bold uppercase tracking-wider opacity-85">
                      {family.index} · {family.name}
                    </span>
                    <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
                  </div>

                  <h3 className="font-editorial mt-3 text-2xl font-extrabold leading-tight text-balance">
                    {family.visitorNeed}
                  </h3>

                  <div className="mt-4 overflow-hidden rounded-2xl border-2 border-ink/25 bg-ivory">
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

                <ul className="mt-4 space-y-1.5 border-t border-current/25 pt-3.5 text-sm font-semibold">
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

      {/* 8. Inside the edit — interactive Journal crop flip */}
      <div className="border-t-2 border-ink/12">
        <HomeCropFlip />
      </div>

      {/* 9. Redesigned High-Converting Closing CTA Section — clean, easy to scan, quick-pick chips */}
      <section
        data-surface="ultramarine"
        aria-labelledby="home-closing-heading"
        className="blueprint-grid border-t-2 border-ink bg-ultramarine py-18 text-ivory lg:py-24"
      >
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 rounded-3xl border-2 border-ink bg-ivory p-7 text-ink shadow-[10px_10px_0_#141311] sm:p-10 lg:grid-cols-12 lg:p-14">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-ink/20 bg-ivory-deep px-3.5 py-1.5">
                <WolvoraLogo variant="mark" className="h-6 scale-75 -my-2" />
                <span className="font-mono text-xs font-extrabold uppercase tracking-wider text-ink">
                  Start with a clear 2-minute brief
                </span>
              </div>

              <h2
                id="home-closing-heading"
                className="font-editorial mt-5 text-4xl font-extrabold leading-[1.03] text-ink sm:text-5xl lg:text-6xl"
              >
                What are we making together?
              </h2>

              <p className="measure-prose mt-4 text-base leading-relaxed text-ink-muted sm:text-lg">
                Pick what’s closest to your goal below — it opens our brief slip
                with that service already selected, or start an open brief and
                we’ll help you scope the shortest path.
              </p>

              {/* Quick-pick service chips for frictionless conversion */}
              <div className="mt-6 flex flex-wrap gap-2">
                {QUICK_CTA_PICKS.map((chip) => (
                  <Link
                    key={chip.label}
                    href={chip.href}
                    className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full border-2 border-ink/20 bg-ivory-deep/75 px-4 py-1.5 text-sm font-bold text-ink transition-colors hover:border-ink hover:bg-citron"
                  >
                    <span>{chip.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </div>

            {/* Right action card */}
            <div className="flex flex-col justify-between gap-5 rounded-2xl border-2 border-ink bg-ink p-6 text-ivory sm:p-8 lg:col-span-5">
              <div>
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-citron">
                  Zero fluff · Clear next step
                </span>
                <h3 className="font-editorial mt-2 text-2xl font-extrabold leading-snug">
                  One studio for creators, performance growth &amp; custom
                  software.
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ivory/75">
                  Send your brief today — receive a clear stage map, editable
                  scope and honest recommendations.
                </p>
              </div>

              <div className="space-y-3 pt-2">
                <Link
                  href="/contact/"
                  className="flex min-h-[54px] w-full items-center justify-center gap-2 rounded-full bg-tangerine px-6 py-3 text-base font-extrabold text-ink transition-colors hover:bg-citron"
                >
                  <span>Start a project brief</span>
                  <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
                </Link>
                <Link
                  href="/process/"
                  className="flex min-h-[46px] w-full items-center justify-center rounded-full border border-ivory/30 px-5 py-2 text-sm font-bold text-ivory transition-colors hover:bg-ivory hover:text-ink"
                >
                  Inspect our 5-stage process
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
