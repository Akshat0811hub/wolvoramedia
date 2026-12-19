import fs from "node:fs";
import path from "node:path";

const OUT_DIR = path.resolve("out");

const EXPECTED_ROUTES = [
  "/",
  "/work/",
  "/work/peel-session/",
  "/work/split-time/",
  "/work/enquiry-desk/",
  "/services/",
  "/services/barter-influencer-marketing/",
  "/services/micro-influencer-marketing/",
  "/services/macro-influencer-marketing/",
  "/services/regional-influencer-marketing/",
  "/services/store-visit-influencer-marketing/",
  "/services/ugc-content/",
  "/services/ai-influencer-videos/",
  "/services/pr-and-meme-marketing/",
  "/services/seo/",
  "/services/website-development/",
  "/services/software-development/",
  "/services/workflow-automations/",
  "/services/ai-voice-caller/",
  "/services/website-maintenance-dashboards/",
  "/services/crm-development/",
  "/services/applicant-tracking-systems/",
  "/services/company-dashboards/",
  "/services/sales-purchase-tracking/",
  "/about/",
  "/process/",
  "/journal/",
  "/journal/which-frame-makes-you-stop/",
  "/journal/what-belongs-in-a-creator-brief/",
  "/journal/what-should-an-ai-receptionist-hand-over/",
  "/contact/",
  "/privacy/",
];

let missing = [];
for (const route of EXPECTED_ROUTES) {
  const filePath = path.join(OUT_DIR, route, "index.html");
  if (!fs.existsSync(filePath)) {
    missing.push(route);
  }
}

const requiredFiles = ["404.html", "sitemap.xml", "robots.txt", ".htaccess"];
for (const f of requiredFiles) {
  if (!fs.existsSync(path.join(OUT_DIR, f))) {
    missing.push(`/${f}`);
  }
}

// Verify every /images/... reference in all generated HTML exists inside out/images/
const brokenImages = new Set();
function scanHtml(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      scanHtml(full);
    } else if (entry.name.endsWith(".html")) {
      const html = fs.readFileSync(full, "utf8");
      const matches = html.matchAll(/\/images\/[a-zA-Z0-9._-]+\.webp/g);
      for (const m of matches) {
        const imgPath = path.join(OUT_DIR, m[0]);
        if (!fs.existsSync(imgPath)) {
          brokenImages.add(m[0]);
        }
      }
    }
  }
}

if (fs.existsSync(OUT_DIR)) {
  scanHtml(OUT_DIR);
}

if (missing.length > 0 || brokenImages.size > 0) {
  console.error("Verification failed!");
  if (missing.length) console.error("Missing routes/files:", missing);
  if (brokenImages.size) console.error("Broken images:", [...brokenImages]);
  process.exit(1);
}

console.log(
  `VERIFIED: All ${EXPECTED_ROUTES.length} routes + 404.html + sitemap.xml + robots.txt + .htaccess + all WebP image references exist cleanly in out/.`
);
