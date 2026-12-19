import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const OUT_DIR = path.resolve("public/images");
fs.mkdirSync(OUT_DIR, { recursive: true });

const PHOTO_MAP = {
  // 12 core service heroes replacing previous composites with real, context-specific photography
  "svc-barter": "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&w=1400&h=1050&q=85",
  "svc-regional": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1400&h=1050&q=85",
  "svc-store-visit": "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1400&h=1050&q=85",
  "svc-ugc": "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&w=1400&h=1050&q=85",
  "svc-ai-video": "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=1400&h=1050&q=85",
  "svc-seo": "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1400&h=1050&q=85",
  "svc-website": "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1400&h=1050&q=85",
  "svc-software": "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1400&h=1050&q=85",
  "svc-automation": "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=1400&h=1050&q=85",
  "svc-ats": "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=1400&h=1050&q=85",
  "svc-company-dash": "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1400&h=1050&q=85",
  "svc-sales-purchase": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1400&h=1050&q=85",

  // Unique Enquiry Desk case study hero
  "enquiry-desk-hero": "https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=1400&h=1050&q=85",

  // 19 unique detail & deliverable frames so every service has distinct context-specific photography
  "det-creator-shoot": "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1400&h=1050&q=85",
  "det-influencer-flatlay": "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1400&h=1050&q=85",
  "det-store-counter": "https://images.unsplash.com/photo-1556740738-b6a63e27c4df?auto=format&fit=crop&w=1400&h=1050&q=85",
  "det-video-edit": "https://images.unsplash.com/photo-1579546929518-9e396f3cc809?auto=format&fit=crop&w=1400&h=1050&q=85",
  "det-podcast-mic": "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=1400&h=1050&q=85",
  "det-editorial-press": "https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=1400&h=1050&q=85",
  "det-mobile-ui": "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=1400&h=1050&q=85",
  "det-wireframe-sketch": "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1400&h=1050&q=85",
  "det-server-monitor": "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1400&h=1050&q=85",
  "det-crm-sales": "https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=1400&h=1050&q=85",
  "det-interview-notes": "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1400&h=1050&q=85",
  "det-inventory-shelf": "https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=1400&h=1050&q=85",
  "det-packaging-box": "https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?auto=format&fit=crop&w=1400&h=1050&q=85",
  "det-local-market": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1400&h=1050&q=85",
  "det-creator-camera": "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=1400&h=1050&q=85",
  "det-design-system": "https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?auto=format&fit=crop&w=1400&h=1050&q=85",
  "det-code-review": "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1400&h=1050&q=85",
  "det-automation-flow": "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1400&h=1050&q=85",
  "det-voice-call": "https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&w=1400&h=1050&q=85",
};

// Replace det-video-edit with real cinema filming rig photo
PHOTO_MAP["det-video-edit"] = "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=1400&h=1050&q=85";

let ok = 0;
for (const [slug, url] of Object.entries(PHOTO_MAP)) {
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`Failed ${slug}: ${res.status}`);
  }
  const buf = Buffer.from(await res.arrayBuffer());

  await sharp(buf)
    .resize(1400, 1050, { fit: "cover" })
    .webp({ quality: 84, effort: 4 })
    .toFile(path.join(OUT_DIR, `${slug}.webp`));

  await sharp(buf)
    .resize(720, 540, { fit: "cover" })
    .webp({ quality: 80, effort: 4 })
    .toFile(path.join(OUT_DIR, `${slug}-sm.webp`));

  ok++;
  console.log(`Saved ${slug}.webp + -sm.webp (${ok}/${Object.keys(PHOTO_MAP).length})`);
}

console.log(`\nDone! Downloaded and optimized ${ok} unique context-matched editorial photographs.`);
