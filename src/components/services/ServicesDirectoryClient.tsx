"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Search, X, ArrowUpRight, RotateCcw, Play } from "lucide-react";
import {
  SERVICE_FAMILIES,
  SERVICES,
  type FamilyId,
} from "@/data/services";

const QUICK_TERMS = [
  "influencer",
  "UGC",
  "regional",
  "PR",
  "SEO",
  "website maintenance",
  "AI receptionist",
  "CRM",
  "ATS",
  "hiring",
  "dashboard",
  "stock",
];

export function ServicesDirectoryClient() {
  const searchParams = useSearchParams();
  const initialFamily = (searchParams.get("family") as FamilyId | null) || "all";
  const initialQuery = searchParams.get("q") || "";

  const [activeFamily, setActiveFamily] = useState<FamilyId | "all">(
    SERVICE_FAMILIES.some((f) => f.id === initialFamily) ? initialFamily : "all"
  );
  const [query, setQuery] = useState(initialQuery);

  useEffect(() => {
    const params = new URLSearchParams();
    if (activeFamily !== "all") params.set("family", activeFamily);
    if (query.trim()) params.set("q", query.trim());
    const qs = params.toString();
    const nextUrl = qs ? `/services/?${qs}` : "/services/";
    window.history.replaceState(null, "", nextUrl);
  }, [activeFamily, query]);

  useEffect(() => {
    const fam = searchParams.get("family") as FamilyId | null;
    const q = searchParams.get("q") || "";
    if (fam && SERVICE_FAMILIES.some((f) => f.id === fam)) {
      setActiveFamily(fam);
    } else if (!fam && !q) {
      setActiveFamily("all");
    }
    if (q) setQuery(q);
  }, [searchParams]);

  const filteredServices = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SERVICES.filter((service) => {
      if (activeFamily !== "all" && service.familyId !== activeFamily) {
        return false;
      }
      if (!q) return true;
      const haystack = [
        service.name,
        service.headline,
        service.shortDesc,
        service.promise,
        service.previewLine,
        ...service.keywords,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [activeFamily, query]);

  const groupedFamilies = useMemo(() => {
    return SERVICE_FAMILIES.map((family) => ({
      family,
      services: filteredServices.filter((s) => s.familyId === family.id),
    })).filter((group) => group.services.length > 0);
  }, [filteredServices]);

  const resetAll = () => {
    setActiveFamily("all");
    setQuery("");
  };

  return (
    <div>
      {/* Four visitor-need cards mapping directly to the 4 families */}
      <section aria-label="Filter by visitor need" className="mt-8">
        <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICE_FAMILIES.map((family) => {
            const selected = activeFamily === family.id;
            const isDark = family.inkOnColor === "#FFF5E7";
            return (
              <button
                key={family.id}
                type="button"
                aria-pressed={selected}
                onClick={() =>
                  setActiveFamily((prev) =>
                    prev === family.id ? "all" : family.id
                  )
                }
                style={
                  selected
                    ? { backgroundColor: family.color, color: family.inkOnColor }
                    : undefined
                }
                data-surface={selected && isDark ? "ultramarine" : undefined}
                className={`flex min-h-[124px] flex-col justify-between rounded-2xl border-2 p-5 text-left transition-all ${
                  selected
                    ? "border-ink shadow-[5px_5px_0_#141311] -translate-y-0.5"
                    : "border-ink/20 bg-ivory hover:border-ink hover:-translate-y-0.5"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-wider">
                    <span
                      className="h-3 w-3 rounded-full border border-ink/25"
                      style={{
                        backgroundColor: selected ? family.inkOnColor : family.color,
                      }}
                      aria-hidden="true"
                    />
                    <span>{family.name}</span>
                  </span>
                  <span className="font-mono text-[11px] font-bold opacity-80">
                    {selected ? "Active" : family.index}
                  </span>
                </div>
                <span className="font-editorial mt-3 text-xl font-extrabold leading-tight">
                  {family.visitorNeed}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Search bar + quick-search chips */}
      <section
        aria-label="Search services"
        className="mt-8 rounded-3xl border-2 border-ink bg-ivory-deep/75 p-4 shadow-[5px_5px_0_#141311] sm:p-6"
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <label htmlFor="service-directory-search" className="sr-only">
              Search all 18 services
            </label>
            <Search
              className="pointer-events-none absolute top-1/2 left-4 h-5 w-5 -translate-y-1/2 text-ink-muted"
              aria-hidden="true"
            />
            <input
              id="service-directory-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search e.g. dashboard, AI receptionist, regional, UGC, stock, hiring…"
              className="min-h-[52px] w-full rounded-xl border-2 border-ink bg-ivory pr-11 pl-12 text-base text-ink placeholder:text-ink-muted"
            />
            {query && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => setQuery("")}
                className="absolute top-1/2 right-3 -translate-y-1/2 rounded-full p-1.5 text-ink hover:bg-ivory-deep"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>

          {(activeFamily !== "all" || query) && (
            <button
              type="button"
              onClick={resetAll}
              className="inline-flex min-h-[52px] shrink-0 items-center justify-center gap-1.5 rounded-xl border-2 border-ink bg-citron px-5 text-sm font-extrabold text-ink hover:bg-tangerine"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>Show all 18</span>
            </button>
          )}
        </div>

        <div className="mt-3.5 flex flex-wrap items-center gap-1.5">
          <span className="mr-1 font-mono text-[11px] font-bold uppercase tracking-wider text-ink-muted">
            Quick jumps:
          </span>
          {QUICK_TERMS.map((term) => (
            <button
              key={term}
              type="button"
              onClick={() => {
                setActiveFamily("all");
                setQuery(term);
              }}
              className={`min-h-[34px] rounded-full border-2 px-3 py-1 text-xs font-bold transition-colors ${
                query.toLowerCase() === term.toLowerCase()
                  ? "border-ink bg-ink text-citron"
                  : "border-ink/20 bg-ivory text-ink hover:border-ink"
              }`}
            >
              {term}
            </button>
          ))}
        </div>
      </section>

      {/* Results count */}
      <div className="mt-6 flex items-center justify-between gap-2 text-sm text-ink-muted">
        <p aria-live="polite" className="tabular-nums">
          Showing <strong className="text-ink">{filteredServices.length}</strong>{" "}
          of {SERVICES.length} services
          {activeFamily !== "all" && (
            <>
              {" "}
              in{" "}
              <strong className="text-ink">
                {SERVICE_FAMILIES.find((f) => f.id === activeFamily)?.name}
              </strong>
            </>
          )}
          {query.trim() && (
            <>
              {" "}
              matching “<strong className="text-ink">{query.trim()}</strong>”
            </>
          )}
        </p>
      </div>

      {/* Visually distinct Awwwards spread per family! */}
      {groupedFamilies.length > 0 ? (
        <div className="mt-8 space-y-14">
          {groupedFamilies.map(({ family, services }) => {
            const isDarkFill = family.inkOnColor === "#FFF5E7";
            return (
              <section
                key={family.id}
                aria-labelledby={`family-heading-${family.id}`}
                className="overflow-hidden rounded-3xl border-2 border-ink bg-ivory shadow-[8px_8px_0_#141311]"
              >
                {/* Family colour-blocked editorial header band */}
                <div
                  data-surface={isDarkFill ? "ultramarine" : undefined}
                  style={{ backgroundColor: family.color, color: family.inkOnColor }}
                  className="grid items-center gap-6 border-b-2 border-ink p-6 sm:p-8 lg:grid-cols-12"
                >
                  <div className="lg:col-span-8">
                    <span className="font-mono text-xs font-extrabold uppercase tracking-[0.16em] opacity-85">
                      Practice {family.index} · {family.name} ({services.length})
                    </span>
                    <h2
                      id={`family-heading-${family.id}`}
                      className="font-editorial mt-2 text-3xl font-extrabold leading-tight sm:text-4xl"
                    >
                      {family.visitorNeed}
                    </h2>
                    <p className="measure-prose mt-2 text-base opacity-90">
                      {family.description}
                    </p>
                  </div>

                  <div className="hidden lg:col-span-4 lg:flex lg:justify-end">
                    <img
                      src={family.image.replace(/\.webp$/, "-sm.webp")}
                      alt={family.imageAlt}
                      width={260}
                      height={170}
                      loading="lazy"
                      className="h-32 w-52 rounded-2xl border-2 border-ink object-cover shadow-[4px_4px_0_#141311]"
                    />
                  </div>
                </div>

                {/* Rich visual service cards (real text links + photo thumb + one-line explanation + play tag) */}
                <div className="grid gap-4 p-5 sm:p-7 md:grid-cols-2">
                  {services.map((service) => (
                    <Link
                      key={service.slug}
                      href={`/services/${service.slug}/`}
                      className="group flex flex-col justify-between gap-4 rounded-2xl border-2 border-ink/15 bg-ivory-deep/45 p-4 transition-all hover:border-ink hover:bg-ivory hover:shadow-[4px_4px_0_#141311]"
                    >
                      <div className="flex items-start gap-4">
                        <div className="relative h-20 w-24 shrink-0 overflow-hidden rounded-xl border border-ink/20 bg-ivory">
                          <img
                            src={service.heroImage.replace(/\.webp$/, "-sm.webp")}
                            alt={service.heroAlt}
                            width={180}
                            height={140}
                            loading="lazy"
                            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                          />
                          <span
                            className="absolute right-1 bottom-1 inline-flex h-5 w-5 items-center justify-center rounded-full border border-ink"
                            style={{
                              backgroundColor: family.color,
                              color: family.inkOnColor,
                            }}
                            aria-hidden="true"
                          >
                            <Play className="h-2.5 w-2.5 fill-current" />
                          </span>
                        </div>

                        <div className="min-w-0 flex-1">
                          <span className="font-mono text-[11px] font-bold text-ink-muted tabular-nums">
                            {service.number}
                          </span>
                          <h3 className="font-editorial text-lg font-extrabold leading-snug text-ink group-hover:text-ultramarine">
                            {service.name}
                          </h3>
                          <p className="mt-1 text-sm leading-snug text-ink-muted">
                            {service.shortDesc}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between border-t border-ink/10 pt-3 text-xs font-bold text-ink">
                        <span className="truncate pr-2 text-ink-muted">
                          {service.previewLine}
                        </span>
                        <span className="inline-flex shrink-0 items-center gap-1 text-ink group-hover:text-ultramarine">
                          <span>Open</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      ) : (
        <div className="mt-10 rounded-3xl border-2 border-ink bg-ivory-deep/75 p-8 text-center">
          <h2 className="font-editorial text-2xl font-extrabold text-ink">
            No service matches “{query}” yet.
          </h2>
          <p className="mx-auto mt-2 max-w-lg text-base text-ink-muted">
            Try resetting the search, or send us an open project brief describing
            what you want someone to do — we’ll point you to the right setup.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={resetAll}
              className="inline-flex min-h-[46px] items-center gap-2 rounded-full border-2 border-ink bg-ivory px-5 py-2 text-sm font-bold text-ink hover:bg-citron"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>Reset search &amp; filters</span>
            </button>
            <Link
              href={`/contact/?service=help-me-choose&brief=${encodeURIComponent(
                query.trim()
              )}`}
              className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-ink px-5 py-2 text-sm font-bold text-ivory hover:bg-ultramarine"
            >
              <span>Open a project brief</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
