"use client";

import React from "react";
import {
  BarterDemo,
  MicroDemo,
  MacroDemo,
  RegionalDemo,
  StoreVisitDemo,
} from "./demos/InfluencerDemos";
import {
  UgcDemo,
  AiVideoDemo,
  PrMemeDemo,
  SeoDemo,
} from "./demos/ContentDemos";
import {
  WebsiteDemo,
  SoftwareDemo,
  AutomationDemo,
  VoiceCallerDemo,
  MaintenanceDemo,
} from "./demos/WebAutomationDemos";
import {
  CrmDemo,
  AtsDemo,
  CompanyDashboardDemo,
  SalesPurchaseDemo,
} from "./demos/SystemsDemos";

export function ServiceDemoRouter({ slug }: { slug: string }) {
  switch (slug) {
    case "barter-influencer-marketing":
      return <BarterDemo />;
    case "micro-influencer-marketing":
      return <MicroDemo />;
    case "macro-influencer-marketing":
      return <MacroDemo />;
    case "regional-influencer-marketing":
      return <RegionalDemo />;
    case "store-visit-influencer-marketing":
      return <StoreVisitDemo />;
    case "ugc-content":
      return <UgcDemo />;
    case "ai-influencer-videos":
      return <AiVideoDemo />;
    case "pr-and-meme-marketing":
      return <PrMemeDemo />;
    case "seo":
      return <SeoDemo />;
    case "website-development":
      return <WebsiteDemo />;
    case "software-development":
      return <SoftwareDemo />;
    case "workflow-automations":
      return <AutomationDemo />;
    case "ai-voice-caller":
      return <VoiceCallerDemo />;
    case "website-maintenance-dashboards":
      return <MaintenanceDemo />;
    case "crm-development":
      return <CrmDemo />;
    case "applicant-tracking-systems":
      return <AtsDemo />;
    case "company-dashboards":
      return <CompanyDashboardDemo />;
    case "sales-purchase-tracking":
      return <SalesPurchaseDemo />;
    default:
      return null;
  }
}
