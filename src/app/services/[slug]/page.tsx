import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  SERVICES,
  getFamilyById,
  getServiceBySlug,
} from "@/data/services";
import { ZineScrapbookLayout } from "@/components/services/layouts/ZineScrapbookLayout";
import { DarkroomCinemaLayout } from "@/components/services/layouts/DarkroomCinemaLayout";
import { SplitMagazineLayout } from "@/components/services/layouts/SplitMagazineLayout";
import { SwissBlueprintLayout } from "@/components/services/layouts/SwissBlueprintLayout";
import { OperationsLedgerLayout } from "@/components/services/layouts/OperationsLedgerLayout";
import { ExecutiveCommandLayout } from "@/components/services/layouts/ExecutiveCommandLayout";

type LayoutArchetype =
  | "zine"
  | "darkroom"
  | "magazine"
  | "blueprint"
  | "ledger"
  | "executive";

/**
 * Each of the 18 services is assigned a bespoke editorial layout archetype
 * so moving between services feels like flipping through distinct magazine features.
 */
const SERVICE_LAYOUT_MAP: Record<string, LayoutArchetype> = {
  // Family 1 — Influencer Marketing (distinct adjacent spreads)
  "barter-influencer-marketing": "zine",
  "micro-influencer-marketing": "magazine",
  "macro-influencer-marketing": "darkroom",
  "regional-influencer-marketing": "zine",
  "store-visit-influencer-marketing": "magazine",
  // Family 2 — Content & Discovery (all 4 completely distinct!)
  "ugc-content": "zine",
  "ai-influencer-videos": "darkroom",
  "pr-and-meme-marketing": "magazine",
  seo: "blueprint",
  // Family 3 — Websites & Automation (distinct adjacent spreads)
  "website-development": "blueprint",
  "software-development": "ledger",
  "workflow-automations": "executive",
  "ai-voice-caller": "darkroom",
  "website-maintenance-dashboards": "blueprint",
  // Family 4 — Business Systems & Dashboards (all 4 completely distinct!)
  "crm-development": "ledger",
  "applicant-tracking-systems": "magazine",
  "company-dashboards": "blueprint",
  "sales-purchase-tracking": "executive",
};

export function generateStaticParams() {
  return SERVICES.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return { title: "Service not found" };

  return {
    title: `${service.name} — ${service.headline}`,
    description: service.promise,
    openGraph: {
      title: `${service.name} | Wolvora Media`,
      description: service.promise,
      images: [{ url: service.heroImage, alt: service.heroAlt }],
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const family = getFamilyById(service.familyId);
  const adjacent = getServiceBySlug(service.adjacentSlug);
  const archetype = SERVICE_LAYOUT_MAP[service.slug] || "magazine";

  switch (archetype) {
    case "zine":
      return (
        <ZineScrapbookLayout
          service={service}
          family={family}
          adjacent={adjacent}
        />
      );
    case "darkroom":
      return (
        <DarkroomCinemaLayout
          service={service}
          family={family}
          adjacent={adjacent}
        />
      );
    case "blueprint":
      return (
        <SwissBlueprintLayout
          service={service}
          family={family}
          adjacent={adjacent}
        />
      );
    case "ledger":
      return (
        <OperationsLedgerLayout
          service={service}
          family={family}
          adjacent={adjacent}
        />
      );
    case "executive":
      return (
        <ExecutiveCommandLayout
          service={service}
          family={family}
          adjacent={adjacent}
        />
      );
    case "magazine":
    default:
      return (
        <SplitMagazineLayout
          service={service}
          family={family}
          adjacent={adjacent}
        />
      );
  }
}
