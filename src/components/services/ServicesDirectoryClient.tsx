"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Search, X, ArrowUpRight, RotateCcw } from "lucide-react";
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

  // Sync URL query params cleanly without full page reloads
  useEffect(() => {
    const params = new URLSearchParams();
    if (activeFamily !== "all") params.set("family", activeFamily);
    if (query.trim()) params.set("q", query.trim());
    const qs = params.toString();
    const nextUrl = qs ? `/services/?${qs}` : "/services/";
    window.history.replaceState(null, "", nextUrl);
  }, [activeFamily, query]);

  // Also react if user clicks a header link with ?family=...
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
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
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
                    ? {
                        backgroundColor: family.color,
                        color: family.inkOnColor,
                      }
                    : undefined
                }
                data-surface={selected && isDark ? "ultramarine" : undefined}
                className={`flex min-h-[112px] flex-col justify-between rounded-2xl border-2 p-4 text-left transition-all ${
                  selected
                    ? "border-ink shadow-[4px_4px_0_#141311]"
                    : "border-ink/20 bg-ivory hover:border-ink"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-wider">
                    <span
                      className="h-2.5 w-2.5 rounded-full border border-ink/25"
                      style={{
                        backgroundColor: selected
                          ? family.inkOnColor
                          : family.color,
                      }}
                      aria-hidden="true"
                    />
                    <span>{family.name}</span>
                  </span>
                  <span className="font-mono text-[11px] opacity-80">
                    {selected ? "Selected" : family.index}
                  </span>
                </div>
                <span className="font-editorial mt-2 text-xl font-extrabold leading-tight">
                  {family.visitorNeed}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Search bar + common quick-search chips */}
      <section
        aria-label="Search services"
        className="mt-8 rounded-2xl border-2 border-ink bg-ivory-deep/65 p-4 sm:p-5"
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
              className="min-h-[50px] w-full rounded-xl border-2 border-ink bg-ivory pr-11 pl-12 text-base text-ink placeholder:text-ink-muted"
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
              className="inline-flex min-h-[50px] shrink-0 items-center justify-center gap-1.5 rounded-xl border-2 border-ink bg-ivory px-4 text-sm font-bold text-ink hover:bg-citron"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>Show all 18</span>
            </button>
          )}
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-1.5">
          <span className="mr-1 font-mono text-[11px] uppercase tracking-wider text-ink-muted">
            Common searches:
          </span>
          {QUICK_TERMS.map((term) => (
            <button
              key={term}
              type="button"
              onClick={() => {
                setActiveFamily("all");
                setQuery(term);
              }}
              className={`min-h-[32px] rounded-full border px-3 py-1 text-xs font-semibold transition-colors ${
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

      {/* Live results summary */}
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

      {/* Grouped real text links with one-line explanations */}
      {groupedFamilies.length > 0 ? (
        <div className="mt-8 space-y-12">
          {groupedFamilies.map(({ family, services }) => (
            <section
              key={family.id}
              aria-labelledby={`family-heading-${family.id}`}
              className="rounded-2xl border-2 border-ink bg-ivory p-5 sm:p-8"
            >
              <div className="flex flex-col justify-between gap-4 border-b border-ink/15 pb-5 md:flex-row md:items-end">
                <div>
                  <div className="flex items-center gap-2.5">
                    <span
                      className="inline-block rounded-full px-3 py-0.5 font-mono text-xs font-bold uppercase tracking-wider"
                      style={{
                        backgroundColor: family.color,
                        color: family.inkOnColor,
                      }}
                    >
                      Family {family.index} · {family.name}
                    </span>
                  </div>
                  <h2
                    id={`family-heading-${family.id}`}
                    className="font-editorial mt-2 text-2xl font-extrabold text-ink sm:text-3xl"
                  >
                    {family.visitorNeed}
                  </h2>
                  <p className="measure-prose mt-1.5 text-sm text-ink-muted sm:text-base">
                    {family.description}
                  </p>
                </div>

                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-ink-muted tabular-nums">
                  {services.length}{" "}
                  {services.length === 1 ? "service" : "services"}
                </span>
              </div>

              <ul className="mt-4 divide-y divide-ink/12">
                {services.map((service) => (
                  <li key={service.slug}>
                    <Link
                      href={`/services/${service.slug}/`}
                      className="group flex flex-col justify-between gap-3 py-4 transition-colors sm:flex-row sm:items-center sm:gap-6"
                    >
                      <div className="min-w-0">
                        <div className="flex items-baseline gap-2.5">
                          <span className="font-mono text-xs font-bold text-ink-muted tabular-nums">
                            {service.number}
                          </span>
                          <span className="font-editorial text-lg font-extrabold text-ink group-hover:text-ultramarine sm:text-xl">
                            {service.name}
                          </span>
                        </div>
                        <p className="mt-1 pl-7 text-sm text-ink-muted sm:text-base">
                          {service.shortDesc}
                        </p>
                      </div>

                      <span className="inline-flex shrink-0 items-center gap-1.5 pl-7 text-sm font-bold text-ink group-hover:text-ultramarine sm:pl-0">
                        <span>Inspect &amp; try demo</span>
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      ) : (
        /* Empty search state: reset + open project brief */
        <div className="mt-10 rounded-2xl border-2 border-ink bg-ivory-deep/75 p-8 text-center">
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
