import path from "node:path";
import sharp from "sharp";

const OUT = path.resolve("public/images");

async function blurRegions(srcPath, outSlug, regions) {
  const base = sharp(srcPath);
  const meta = await base.metadata();
  const W = meta.width;
  const H = meta.height;

  const composites = [];
  for (const r of regions) {
    const left = Math.max(0, Math.min(W - 2, r.x));
    const top = Math.max(0, Math.min(H - 2, r.y));
    const width = Math.min(r.w, W - left);
    const height = Math.min(r.h, H - top);
    if (width <= 1 || height <= 1) continue;

    // Extract region, apply strong Gaussian blur (sigma 12) + slight frosted tint so text/logos/numbers are completely unreadable
    const blurred = await sharp(srcPath)
      .extract({ left, top, width, height })
      .blur(r.sigma ?? 11)
      .png()
      .toBuffer();

    composites.push({ input: blurred, left, top });
  }

  const finalBuf = await sharp(srcPath)
    .composite(composites)
    .webp({ quality: 90 })
    .toBuffer();

  await sharp(finalBuf).toFile(path.join(OUT, `${outSlug}.webp`));
  await sharp(finalBuf)
    .resize({ width: 720, withoutEnlargement: true })
    .webp({ quality: 84 })
    .toFile(path.join(OUT, `${outSlug}-sm.webp`));

  console.log(`Anonymized & saved ${outSlug}.webp (${W}x${H})`);
}

// 1. Verification & Operations Dashboard
await blurRegions(
  "C:/Users/D552266/.gemini/antigravity/brain/16b941d5-d25e-4d55-8695-b1025d830889/.user_uploaded/media_1797665218100_80912f3c.jpg",
  "dash-verification",
  [
    { x: 180, y: 50, w: 130, h: 24, sigma: 9 },       // "20 cases · 8 companies"
    { x: 168, y: 124, w: 840, h: 32, sigma: 11 },     // KPI numbers 6,7,0,2,2,3,0
    { x: 168, y: 230, w: 220, h: 158, sigma: 12 },    // Company names column (to bottom edge)
    { x: 406, y: 230, w: 185, h: 158, sigma: 10 },    // Total cases & completed counts
    { x: 688, y: 244, w: 170, h: 144, sigma: 9 },     // Checks counts (0/16, 2/6)
  ]
);

// 2. ATS & Recruitment Workspace Dashboard
await blurRegions(
  "C:/Users/D552266/.gemini/antigravity/brain/16b941d5-d25e-4d55-8695-b1025d830889/.user_uploaded/media_1797665243974_7d6bbaef.jpg",
  "dash-ats",
  [
    { x: 34, y: 2, w: 270, h: 22, sigma: 10 },        // Welcome name | company
    { x: 166, y: 92, w: 128, h: 22, sigma: 9 },       // OrbiTouch Workspace
    { x: 60, y: 222, w: 134, h: 24, sigma: 9 },       // Jinendra Jain dropdown
    { x: 368, y: 304, w: 56, h: 22, sigma: 9 },       // 303 CVs Sent
    { x: 70, y: 332, w: 348, h: 122, sigma: 8 },      // Chart bar numbers
    { x: 440, y: 332, w: 500, h: 42, sigma: 12 },     // 38, 295, 89%
    { x: 440, y: 432, w: 500, h: 44, sigma: 12 },     // 3%, 0, 0
  ]
);

// 3. Sales CRM & Leads Pipeline Dashboard
await blurRegions(
  "C:/Users/D552266/.gemini/antigravity/brain/16b941d5-d25e-4d55-8695-b1025d830889/.user_uploaded/media_1797665266968_6bbe8d55.png",
  "dash-crm",
  [
    { x: 2, y: 4, w: 104, h: 30, sigma: 12 },         // Top-left logo ("orbit sales")
    { x: 748, y: 8, w: 105, h: 24, sigma: 9 },        // Storage count
    { x: 82, y: 140, w: 34, h: 120, sigma: 9 },       // Sidebar numeric badges
    { x: 158, y: 174, w: 840, h: 44, sigma: 10 },     // Total leads + rep filter chips + Hide unclaimed count
    { x: 158, y: 254, w: 270, h: 236, sigma: 12 },    // Contact person & company names (to bottom edge)
    { x: 572, y: 254, w: 165, h: 236, sigma: 11 },    // Deal values & Owner names (to bottom edge)
  ]
);
