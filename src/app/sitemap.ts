import type { MetadataRoute } from "next";
import { SERVICES } from "@/data/services";
import { CASE_STUDIES } from "@/data/work";
import { JOURNAL_ARTICLES } from "@/data/journal";
import { siteConfig } from "@/data/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const host = siteConfig.baseUrl || "https://wolvoramedia.com";
  const now = new Date();

  const staticRoutes = [
    "",
    "/work/",
    "/services/",
    "/about/",
    "/process/",
    "/journal/",
    "/contact/",
    "/privacy/",
  ].map((path) => ({
    url: `${host}${path}`,
    lastModified: now,
  }));

  const serviceRoutes = SERVICES.map((s) => ({
    url: `${host}/services/${s.slug}/`,
    lastModified: now,
  }));

  const workRoutes = CASE_STUDIES.map((w) => ({
    url: `${host}/work/${w.slug}/`,
    lastModified: now,
  }));

  const journalRoutes = JOURNAL_ARTICLES.map((j) => ({
    url: `${host}/journal/${j.slug}/`,
    lastModified: now,
  }));

  return [...staticRoutes, ...serviceRoutes, ...workRoutes, ...journalRoutes];
}
