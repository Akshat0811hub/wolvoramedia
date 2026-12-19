import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { WolvoraLogo } from "./WolvoraLogo";
import { SERVICE_FAMILIES, getServicesByFamily } from "@/data/services";
import { siteConfig } from "@/data/site";

export function SiteFooter() {
  const { email, phone, location, socialLinks } = siteConfig.contactDetails;

  return (
    <footer
      data-surface="dark"
      className="on-dark border-t border-ivory/15 bg-ink text-ivory"
    >
      <div className="mx-auto max-w-[1380px] px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        {/* Top brand lockup with generous clear space + direct project brief CTA */}
        <div className="flex flex-col justify-between gap-8 border-b border-ivory/15 pb-12 md:flex-row md:items-end">
          <div className="max-w-md space-y-5">
            <Link
              href="/"
              className="inline-block rounded-2xl transition-transform hover:-rotate-1"
            >
              <WolvoraLogo variant="stacked" inverted />
            </Link>
            <p className="text-base leading-relaxed text-ivory/80">
              Independent digital marketing and technology studio. We make
              creator campaigns, websites and the software that follows up when
              someone says, “I’m interested.”
            </p>
            {siteConfig.isConceptDeployment && (
              <p className="inline-block rounded-md border border-ivory/20 bg-ivory/5 px-3 py-1.5 font-mono text-xs text-ivory/75">
                Studio concept release — Peel Session, Split Time and The
                Enquiry Desk are illustrative studio studies.
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/contact/"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-tangerine px-6 py-3 text-base font-bold text-ink transition-colors hover:bg-citron"
            >
              <span>Start a project</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/services/"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-ivory/30 px-5 py-3 text-sm font-semibold text-ivory transition-colors hover:bg-ivory hover:text-ink"
            >
              Browse all 18 services
            </Link>
          </div>
        </div>

        {/* Full four-family service directory */}
        <div className="grid gap-10 border-b border-ivory/15 py-12 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICE_FAMILIES.map((family) => {
            const items = getServicesByFamily(family.id);
            return (
              <div key={family.id}>
                <div className="mb-3 flex items-center gap-2.5">
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: family.color }}
                    aria-hidden="true"
                  />
                  <Link
                    href={`/services/?family=${family.id}`}
                    className="font-editorial text-sm font-bold uppercase tracking-wider text-ivory hover:underline"
                  >
                    {family.name}
                  </Link>
                </div>
                <ul className="space-y-2">
                  {items.map((service) => (
                    <li key={service.slug}>
                      <Link
                        href={`/services/${service.slug}/`}
                        className="text-sm leading-snug text-ivory/75 transition-colors hover:text-citron"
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

        {/* Bottom navigation, verified contact details & legal */}
        <div className="flex flex-col justify-between gap-6 pt-8 md:flex-row md:items-center">
          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-medium text-ivory/85"
          >
            <Link href="/work/" className="hover:text-citron">
              Work
            </Link>
            <Link href="/services/" className="hover:text-citron">
              Services
            </Link>
            <Link href="/about/" className="hover:text-citron">
              About
            </Link>
            <Link href="/process/" className="hover:text-citron">
              Process
            </Link>
            <Link href="/journal/" className="hover:text-citron">
              Journal
            </Link>
            <Link href="/contact/" className="hover:text-citron">
              Contact
            </Link>
            <Link href="/privacy/" className="hover:text-citron">
              Privacy
            </Link>
          </nav>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-ivory/65">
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
            <span className="font-mono">
              © {new Date().getFullYear()} Wolvora Media · Worth a replay.
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
