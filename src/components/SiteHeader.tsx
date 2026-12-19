"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X, ArrowUpRight, Play } from "lucide-react";
import { WolvoraLogo } from "./WolvoraLogo";
import {
  SERVICE_FAMILIES,
  SERVICES,
  getServicesByFamily,
  type ServiceItem,
} from "@/data/services";

export function SiteHeader() {
  const pathname = usePathname();
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [expandedFamilies, setExpandedFamilies] = useState<Record<string, boolean>>({
    "influencer-marketing": true,
  });
  const [previewService, setPreviewService] = useState<ServiceItem>(SERVICES[0]);

  const headerRef = useRef<HTMLElement>(null);
  const servicesBtnRef = useRef<HTMLButtonElement>(null);
  const mobileBtnRef = useRef<HTMLButtonElement>(null);

  // Close menus on route change
  useEffect(() => {
    setServicesOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  // Close on Escape and outside click
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        if (servicesOpen) {
          setServicesOpen(false);
          servicesBtnRef.current?.focus();
        }
        if (mobileOpen) {
          setMobileOpen(false);
          mobileBtnRef.current?.focus();
        }
      }
    }

    function onPointerDown(e: MouseEvent) {
      if (
        servicesOpen &&
        headerRef.current &&
        !headerRef.current.contains(e.target as Node)
      ) {
        setServicesOpen(false);
      }
    }

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onPointerDown);
    };
  }, [servicesOpen, mobileOpen]);

  const isActive = (prefix: string) => {
    if (prefix === "/") return pathname === "/";
    return pathname === prefix || pathname.startsWith(`${prefix}/`);
  };

  const previewFamily = SERVICE_FAMILIES.find(
    (f) => f.id === previewService.familyId
  )!;

  const toggleMobileFamily = (id: string) => {
    setExpandedFamilies((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-50 border-b border-ink/12 bg-ivory/95 backdrop-blur-md"
    >
      <div className="mx-auto flex max-w-[1380px] items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Monochrome wolf-and-play lockup with generous clear space */}
        <Link
          href="/"
          className="rounded-md py-1 pr-3 transition-opacity hover:opacity-80"
          aria-current={pathname === "/" ? "page" : undefined}
        >
          <WolvoraLogo />
        </Link>

        {/* Desktop navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 lg:flex"
        >
          <Link
            href="/work/"
            aria-current={isActive("/work") ? "page" : undefined}
            className={`rounded-full px-3.5 py-2 text-[15px] font-medium transition-colors ${
              isActive("/work")
                ? "bg-ink text-ivory"
                : "text-ink hover:bg-ivory-deep"
            }`}
          >
            Work
          </Link>

          <button
            ref={servicesBtnRef}
            type="button"
            aria-expanded={servicesOpen}
            aria-controls="desktop-services-panel"
            onClick={() => setServicesOpen((v) => !v)}
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[15px] font-medium transition-colors ${
              servicesOpen || isActive("/services")
                ? "bg-ink text-ivory"
                : "text-ink hover:bg-ivory-deep"
            }`}
          >
            <span>Services</span>
            <ChevronDown
              className={`h-4 w-4 transition-transform ${
                servicesOpen ? "rotate-180" : ""
              }`}
              aria-hidden="true"
            />
          </button>

          <Link
            href="/about/"
            aria-current={isActive("/about") ? "page" : undefined}
            className={`rounded-full px-3.5 py-2 text-[15px] font-medium transition-colors ${
              isActive("/about")
                ? "bg-ink text-ivory"
                : "text-ink hover:bg-ivory-deep"
            }`}
          >
            About
          </Link>

          <Link
            href="/journal/"
            aria-current={isActive("/journal") ? "page" : undefined}
            className={`rounded-full px-3.5 py-2 text-[15px] font-medium transition-colors ${
              isActive("/journal")
                ? "bg-ink text-ivory"
                : "text-ink hover:bg-ivory-deep"
            }`}
          >
            Journal
          </Link>

          <Link
            href="/contact/"
            aria-current={isActive("/contact") ? "page" : undefined}
            className={`ml-3 inline-flex items-center gap-1.5 rounded-full border-2 border-ink px-4 py-2 text-[15px] font-semibold transition-colors ${
              isActive("/contact")
                ? "bg-tangerine text-ink border-ink"
                : "bg-ink text-ivory hover:bg-tangerine hover:text-ink"
            }`}
          >
            <span>Start a project</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </nav>

        {/* Mobile menu button + direct CTA */}
        <div className="flex items-center gap-2 lg:hidden">
          <Link
            href="/contact/"
            className="inline-flex min-h-[42px] items-center gap-1 rounded-full bg-ink px-3.5 py-2 text-sm font-semibold text-ivory"
          >
            <span>Start a project</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
          <button
            ref={mobileBtnRef}
            type="button"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMobileOpen((v) => !v)}
            className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full border border-ink/25 bg-ivory px-3.5 py-2 text-sm font-semibold text-ink hover:bg-ivory-deep"
          >
            {mobileOpen ? (
              <>
                <X className="h-4 w-4" aria-hidden="true" />
                <span>Close</span>
              </>
            ) : (
              <>
                <Menu className="h-4 w-4" aria-hidden="true" />
                <span>Menu</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Desktop wide ivory Services mega-panel */}
      {servicesOpen && (
        <div
          id="desktop-services-panel"
          role="region"
          aria-label="Services directory menu"
          className="hidden border-t border-ink/15 bg-ivory shadow-[0_24px_48px_rgba(20,19,17,0.14)] lg:block"
        >
          <div className="mx-auto max-w-[1380px] px-8 pt-6 pb-5">
            <div className="mb-4 flex items-center justify-between border-b border-ink/10 pb-3">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-ink-muted">
                18 Services across four practices — select directly or hover to preview
              </p>
              <Link
                href="/services/"
                onClick={() => setServicesOpen(false)}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink underline decoration-tangerine decoration-2 underline-offset-4 hover:text-ultramarine"
              >
                <span>View all services</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            {/* Four stationary columns — links never shift during preview swaps */}
            <div className="grid grid-cols-4 gap-7">
              {SERVICE_FAMILIES.map((family) => {
                const items = getServicesByFamily(family.id);
                return (
                  <div key={family.id} className="flex flex-col">
                    <div className="mb-3 flex items-center gap-3">
                      <img
                        src={family.image.replace(/\.webp$/, "-sm.webp")}
                        alt=""
                        width={56}
                        height={42}
                        className="h-10 w-14 shrink-0 rounded object-cover border border-ink/15"
                      />
                      <div className="min-w-0">
                        <span className="block font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                          {family.index}
                        </span>
                        <Link
                          href={`/services/?family=${family.id}`}
                          onClick={() => setServicesOpen(false)}
                          className="font-editorial text-[15px] font-bold leading-tight text-ink hover:underline"
                        >
                          {family.name}
                        </Link>
                      </div>
                    </div>

                    {/* Coloured rule */}
                    <div
                      className="mb-3 h-[3px] w-full rounded-full"
                      style={{ backgroundColor: family.color }}
                      aria-hidden="true"
                    />

                    {/* Plain-text stationary service links */}
                    <ul className="space-y-1.5">
                      {items.map((service) => {
                        const activePreview =
                          previewService.slug === service.slug;
                        return (
                          <li key={service.slug}>
                            <Link
                              href={`/services/${service.slug}/`}
                              onMouseEnter={() => setPreviewService(service)}
                              onFocus={() => setPreviewService(service)}
                              onClick={() => setServicesOpen(false)}
                              className={`block rounded px-1.5 py-1 text-[14px] leading-snug transition-colors ${
                                activePreview
                                  ? "bg-ivory-deep font-semibold text-ink"
                                  : "text-ink/85 hover:bg-ivory-deep hover:text-ink"
                              }`}
                            >
                              {service.name}
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                );
              })}
            </div>

            {/* One shallow preview strip beneath columns (fixed height prevents layout shift) */}
            <div
              className="mt-5 flex h-[88px] items-center justify-between gap-5 rounded-xl border border-ink/15 bg-ivory-deep/75 px-4 py-2.5"
              aria-live="polite"
            >
              <div className="flex min-w-0 items-center gap-4">
                <div className="relative h-[64px] w-[96px] shrink-0 overflow-hidden rounded-lg border border-ink/15 bg-ivory">
                  <img
                    src={previewService.heroImage.replace(/\.webp$/, "-sm.webp")}
                    alt={previewService.heroAlt}
                    width={96}
                    height={64}
                    className="h-full w-full object-cover"
                  />
                  <span
                    className="absolute right-1.5 bottom-1.5 inline-flex h-5 w-5 items-center justify-center rounded-full"
                    style={{
                      backgroundColor: previewFamily.color,
                      color: previewFamily.inkOnColor,
                    }}
                    aria-hidden="true"
                  >
                    <Play className="h-2.5 w-2.5 fill-current" />
                  </span>
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span
                      className="inline-block rounded px-2 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-wider"
                      style={{
                        backgroundColor: previewFamily.color,
                        color: previewFamily.inkOnColor,
                      }}
                    >
                      {previewService.number} · {previewFamily.name}
                    </span>
                    <span className="truncate font-editorial text-sm font-bold text-ink">
                      {previewService.name}
                    </span>
                  </div>
                  <p className="mt-1 truncate text-sm text-ink-muted">
                    {previewService.previewLine}
                  </p>
                </div>
              </div>

              <Link
                href={`/services/${previewService.slug}/`}
                onClick={() => setServicesOpen(false)}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-xs font-semibold text-ivory hover:bg-ultramarine"
              >
                <span>Open interactive demo</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Mobile navigation drawer with generous tap targets and four expandable service families */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          role="region"
          aria-label="Mobile menu"
          className="max-h-[calc(100vh-70px)] overflow-y-auto border-t border-ink/15 bg-ivory px-4 pt-4 pb-8 lg:hidden"
        >
          <nav aria-label="Mobile primary navigation" className="space-y-1">
            {[
              { href: "/work/", label: "Work" },
              { href: "/services/", label: "All 18 Services" },
              { href: "/about/", label: "About" },
              { href: "/process/", label: "Process" },
              { href: "/journal/", label: "Journal" },
              { href: "/contact/", label: "Start a project ↗" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`flex min-h-[46px] items-center justify-between rounded-lg px-3 py-2 text-base font-semibold ${
                  isActive(item.href.replace(/\/$/, ""))
                    ? "bg-ink text-ivory"
                    : "text-ink hover:bg-ivory-deep"
                }`}
              >
                <span>{item.label}</span>
              </Link>
            ))}
          </nav>

          <div className="mt-6 border-t border-ink/15 pt-5">
            <p className="mb-3 font-mono text-xs uppercase tracking-wider text-ink-muted">
              Explore services by family
            </p>
            <div className="space-y-2.5">
              {SERVICE_FAMILIES.map((family) => {
                const isExp = !!expandedFamilies[family.id];
                const items = getServicesByFamily(family.id);
                return (
                  <div
                    key={family.id}
                    className="overflow-hidden rounded-xl border border-ink/15 bg-ivory"
                  >
                    <button
                      type="button"
                      aria-expanded={isExp}
                      onClick={() => toggleMobileFamily(family.id)}
                      className="flex min-h-[52px] w-full items-center justify-between gap-3 px-4 py-3 text-left"
                    >
                      <span className="flex items-center gap-3">
                        <span
                          className="h-3.5 w-3.5 shrink-0 rounded-full border border-ink/20"
                          style={{ backgroundColor: family.color }}
                          aria-hidden="true"
                        />
                        <span className="font-editorial text-base font-bold text-ink">
                          {family.name}
                        </span>
                      </span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-ink transition-transform ${
                          isExp ? "rotate-180" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    {isExp && (
                      <ul className="border-t border-ink/10 bg-ivory-deep/50 px-2 py-2">
                        {items.map((service) => (
                          <li key={service.slug}>
                            <Link
                              href={`/services/${service.slug}/`}
                              onClick={() => setMobileOpen(false)}
                              className="flex min-h-[44px] items-center rounded-lg px-3 py-2 text-[15px] font-medium text-ink hover:bg-ivory"
                            >
                              <span className="mr-2 font-mono text-xs text-ink-muted">
                                {service.number}
                              </span>
                              <span>{service.name}</span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
