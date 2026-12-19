import React from "react";
import Link from "next/link";
import { ArrowUpRight, ArrowUp } from "lucide-react";
import { WolvoraLogo } from "./WolvoraLogo";
import { SERVICE_FAMILIES, getServicesByFamily } from "@/data/services";
import { siteConfig } from "@/data/site";

export function SiteFooter() {
  const { email, phone, location, socialLinks } = siteConfig.contactDetails;

  return (
    <footer
      data-surface="dark"
      className="on-dark border-t-2 border-ink bg-ink text-ivory"
    >
      <div className="mx-auto max-w-[1380px] px-4 pt-16 pb-10 sm:px-6 lg:px-8 lg:pt-20">
        {/* Top clean editorial CTA bar */}
        <div className="flex flex-col justify-between gap-8 rounded-3xl border border-ivory/15 bg-ivory/[0.04] p-7 sm:p-10 lg:flex-row lg:items-center">
          <div className="max-w-xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-citron/15 px-3 py-1 font-mono text-xs font-bold uppercase tracking-wider text-citron">
              <span className="h-2 w-2 rounded-full bg-citron" aria-hidden="true" />
              <span>Open for new campaigns &amp; custom builds</span>
            </span>
            <h2 className="font-editorial mt-3 text-3xl font-extrabold leading-tight text-ivory sm:text-4xl">
              Launch louder. Follow up faster. Run everything in one place.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/contact/"
              className="inline-flex min-h-[52px] items-center gap-2 rounded-full bg-tangerine px-7 py-3 text-base font-extrabold text-ink transition-colors hover:bg-citron"
            >
              <span>Start a project</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/services/"
              className="inline-flex min-h-[52px] items-center rounded-full border border-ivory/30 px-6 py-3 text-sm font-bold text-ivory transition-colors hover:bg-ivory hover:text-ink"
            >
              All 18 services
            </Link>
          </div>
        </div>

        {/* Main clean 12-column structured directory */}
        <div className="mt-14 grid gap-12 border-b border-ivory/15 pb-14 lg:grid-cols-12">
          {/* Brand column */}
          <div className="space-y-5 lg:col-span-4">
            <Link
              href="/"
              className="inline-block rounded-2xl transition-transform hover:-rotate-1"
            >
              <WolvoraLogo variant="stacked" inverted />
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-ivory/75">
              Independent digital marketing &amp; technology studio. We pair
              creator campaigns and performance growth with custom websites, AI
              voice reception, CRMs and operational dashboards.
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              {[
                { label: "Work", href: "/work/" },
                { label: "About", href: "/about/" },
                { label: "Process", href: "/process/" },
                { label: "Journal", href: "/journal/" },
                { label: "Contact", href: "/contact/" },
                { label: "Privacy", href: "/privacy/" },
              ].map((nav) => (
                <Link
                  key={nav.href}
                  href={nav.href}
                  className="rounded-full border border-ivory/20 px-3.5 py-1.5 text-xs font-semibold text-ivory/85 transition-colors hover:border-citron hover:text-citron"
                >
                  {nav.label}
                </Link>
              ))}
            </div>
          </div>

          {/* 4 clean service-family columns */}
          <div className="grid gap-8 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-4">
            {SERVICE_FAMILIES.map((family) => {
              const items = getServicesByFamily(family.id);
              return (
                <div key={family.id}>
                  <Link
                    href={`/services/?family=${family.id}`}
                    className="mb-3.5 flex items-center gap-2 font-editorial text-sm font-extrabold text-ivory hover:text-citron"
                  >
                    <span
                      className="h-2.5 w-2.5 shrink-0 rounded-full"
                      style={{ backgroundColor: family.color }}
                      aria-hidden="true"
                    />
                    <span>{family.name}</span>
                  </Link>
                  <ul className="space-y-2.5">
                    {items.map((service) => (
                      <li key={service.slug}>
                        <Link
                          href={`/services/${service.slug}/`}
                          className="block text-[13px] leading-snug text-ivory/70 transition-colors hover:text-ivory"
                        >
                          {service.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>

        {/* Oversized clean brand signature + bottom legal strip */}
        <div className="pt-8">
          <div
            aria-hidden="true"
            className="select-none overflow-hidden pb-6 text-center font-editorial text-[clamp(2.5rem,9vw,7.5rem)] font-extrabold leading-none tracking-[-0.04em] text-ivory/[0.08]"
          >
            WOLVORA MEDIA
          </div>

          <div className="flex flex-col justify-between gap-4 border-t border-ivory/12 pt-6 text-xs text-ivory/60 sm:flex-row sm:items-center">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <span className="font-mono">
                © {new Date().getFullYear()} Wolvora Media · Worth a replay.
              </span>
              {email && (
                <a href={`mailto:${email}`} className="hover:text-citron">
                  {email}
                </a>
              )}
              {phone && (
                <a href={`tel:${phone}`} className="hover:text-citron">
                  {phone}
                </a>
              )}
              {location && <span>{location}</span>}
              {socialLinks.map((social) => (
                <a
                  key={social.href}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-citron"
                >
                  {social.label}
                </a>
              ))}
            </div>

            <a
              href="#main-content"
              className="inline-flex w-fit items-center gap-1.5 rounded-full border border-ivory/20 px-3.5 py-1.5 font-mono text-[11px] font-semibold text-ivory/80 hover:border-citron hover:text-citron"
            >
              <span>Back to top</span>
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
