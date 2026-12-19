import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ARTIFACT_DIR =
  "C:\\Users\\D552266\\.gemini\\antigravity\\brain\\16b941d5-d25e-4d55-8695-b1025d830889";
const RAW_DIR = path.resolve("public/images/raw");
const OUT_DIR = path.resolve("public/images");

fs.mkdirSync(RAW_DIR, { recursive: true });
fs.mkdirSync(OUT_DIR, { recursive: true });

const SOURCE_MAP = {
  "hero-wolf": "hero_wolf_1797662433782.jpg",
  "peel-session-hero": "peel_session_hero_1797662453114.jpg",
  "split-time-hero": "split_time_hero_1797662464839.jpg",
  "home-receipt": "home_receipt_1797662476668.jpg",
  "about-worktable": "about_worktable_1797662436114.jpg",
  "contact-playkey": "contact_playkey_1797662457836.jpg",
  "not-found-wolf": "not_found_wolf_1797662474221.jpg",
  "svc-micro": "svc_micro_1797662458952.jpg",
  "svc-macro": "svc_macro_1797662469804.jpg",
  "svc-pr-meme": "svc_pr_meme_1797662459576.jpg",
  "svc-voice": "svc_voice_1797662479422.jpg",
  "svc-maintenance": "svc_maintenance_1797662458001.jpg",
  "svc-crm": "svc_crm_1797662467758.jpg",
};

const manifest = {};

async function emitWebpPair(slug, pipeline) {
  const buf = await pipeline.toBuffer();
  const mainOut = path.join(OUT_DIR, `${slug}.webp`);
  const smOut = path.join(OUT_DIR, `${slug}-sm.webp`);

  const info = await sharp(buf)
    .resize({ width: 1600, withoutEnlargement: true })
    .webp({ quality: 86, effort: 5 })
    .toFile(mainOut);

  await sharp(buf)
    .resize({ width: 720, withoutEnlargement: true })
    .webp({ quality: 82, effort: 5 })
    .toFile(smOut);

  manifest[slug] = {
    src: `/images/${slug}.webp`,
    srcSm: `/images/${slug}-sm.webp`,
    width: info.width,
    height: info.height,
  };
  console.log(`Built ${slug}.webp (${info.width}x${info.height})`);
}

// 1. Copy and optimize the 13 bespoke generated studio photographs
for (const [slug, filename] of Object.entries(SOURCE_MAP)) {
  const srcPath = path.join(ARTIFACT_DIR, filename);
  if (!fs.existsSync(srcPath)) {
    throw new Error(`Missing generated master: ${srcPath}`);
  }
  fs.copyFileSync(srcPath, path.join(RAW_DIR, `${slug}.jpg`));
  await emitWebpPair(slug, sharp(srcPath));
}

// 2. Helper to compose bespoke tactile print-proof / architectural editorial studio plates
//    blending real photographic details with bold geometric studio colour paper compositions (zero text)
async function buildStudioComposite({
  slug,
  bgHex,
  accentHex,
  secondaryHex,
  photoSlug,
  photoCrop,
  svgDecor,
}) {
  const W = 1600;
  const H = 1200;

  const photoPath = path.join(RAW_DIR, `${photoSlug}.jpg`);
  const meta = await sharp(photoPath).metadata();
  const extractRegion = {
    left: Math.round((photoCrop.x ?? 0) * meta.width),
    top: Math.round((photoCrop.y ?? 0) * meta.height),
    width: Math.round((photoCrop.w ?? 1) * meta.width),
    height: Math.round((photoCrop.h ?? 1) * meta.height),
  };

  const photoInsetW = photoCrop.destW ?? 920;
  const photoInsetH = photoCrop.destH ?? 840;
  const insetBuf = await sharp(photoPath)
    .extract(extractRegion)
    .resize(photoInsetW, photoInsetH, { fit: "cover" })
    .modulate({
      saturation: photoCrop.sat ?? 1.04,
      brightness: photoCrop.bright ?? 1.0,
    })
    .png()
    .toBuffer();

  const baseSvg = Buffer.from(`
    <svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <filter id="paperShadow" x="-10%" y="-10%" width="130%" height="130%">
          <feDropShadow dx="14" dy="22" stdDeviation="20" flood-color="#141311" flood-opacity="0.18"/>
        </filter>
        <pattern id="grid" width="48" height="48" patternUnits="userSpaceOnUse">
          <path d="M 48 0 L 0 0 0 48" fill="none" stroke="#141311" stroke-opacity="0.06" stroke-width="1"/>
        </pattern>
      </defs>
      <rect width="${W}" height="${H}" fill="${bgHex}"/>
      <rect width="${W}" height="${H}" fill="url(#grid)"/>
      ${svgDecor}
    </svg>
  `);

  // Subtle paper frame behind photographic plate
  const frameX = photoCrop.destX ?? 340;
  const frameY = photoCrop.destY ?? 180;
  const frameSvg = Buffer.from(`
    <svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <filter id="sh" x="-10%" y="-10%" width="130%" height="130%">
          <feDropShadow dx="12" dy="18" stdDeviation="16" flood-color="#141311" flood-opacity="0.2"/>
        </filter>
      </defs>
      <rect x="${frameX - 24}" y="${frameY - 24}" width="${photoInsetW + 48}" height="${photoInsetH + 48}" rx="4" fill="#FFF5E7" filter="url(#sh)"/>
      <rect x="${frameX - 24}" y="${frameY - 24}" width="${photoInsetW + 48}" height="${photoInsetH + 48}" rx="4" fill="none" stroke="#141311" stroke-opacity="0.12" stroke-width="2"/>
      <!-- Tape / proof corners -->
      <rect x="${frameX - 42}" y="${frameY + 24}" width="84" height="24" rx="2" fill="${accentHex}" fill-opacity="0.88" transform="rotate(-14 ${frameX} ${frameY + 36})"/>
      <rect x="${frameX + photoInsetW - 42}" y="${frameY + photoInsetH - 44}" width="88" height="24" rx="2" fill="${secondaryHex}" fill-opacity="0.9" transform="rotate(-10 ${frameX + photoInsetW} ${frameY + photoInsetH - 32})"/>
    </svg>
  `);

  const composed = sharp(baseSvg).composite([
    { input: frameSvg, top: 0, left: 0 },
    { input: insetBuf, top: frameY, left: frameX },
  ]);

  await emitWebpPair(slug, composed);
}

// Derived macro & distinct editorial studio plates for remaining 14 visual slots
// 1. peel-pour-detail: tight sunlit macro of chilled guava can + blood oranges with warm tangerine studio framing
await emitWebpPair(
  "peel-pour-detail",
  sharp(path.join(RAW_DIR, "peel-session-hero.jpg"))
    .extract({ left: 180, top: 60, width: 880, height: 660 })
    .resize(1600, 1200, { fit: "cover" })
    .modulate({ saturation: 1.1, brightness: 1.03 })
);

// 2. enquiry-desk-hero: Cobalt phone + guava pink message slip studio composition
await buildStudioComposite({
  slug: "enquiry-desk-hero",
  bgHex: "#FFF5E7",
  accentHex: "#FFA2BA",
  secondaryHex: "#2848E8",
  photoSlug: "svc-voice",
  photoCrop: { x: 0.08, y: 0.06, w: 0.84, h: 0.88, destW: 840, destH: 780, destX: 110, destY: 210 },
  svgDecor: `
    <rect x="1030" y="130" width="450" height="620" rx="8" fill="#FFA2BA" filter="url(#paperShadow)"/>
    <line x1="1080" y1="260" x2="1430" y2="260" stroke="#141311" stroke-opacity="0.22" stroke-width="3"/>
    <line x1="1080" y1="330" x2="1400" y2="330" stroke="#141311" stroke-opacity="0.22" stroke-width="3"/>
    <line x1="1080" y1="400" x2="1360" y2="400" stroke="#141311" stroke-opacity="0.22" stroke-width="3"/>
    <line x1="1080" y1="470" x2="1420" y2="470" stroke="#141311" stroke-opacity="0.22" stroke-width="3"/>
    <polygon points="1080,620 1150,660 1080,700" fill="#FF681D"/>
    <rect x="980" y="810" width="520" height="250" rx="8" fill="#2848E8" filter="url(#paperShadow)"/>
    <circle cx="1050" cy="880" r="18" fill="#DFFF59"/>
    <rect x="1095" y="868" width="240" height="24" rx="12" fill="#FFF5E7" fill-opacity="0.88"/>
    <rect x="1032" y="936" width="380" height="18" rx="9" fill="#FFF5E7" fill-opacity="0.45"/>
    <rect x="1032" y="976" width="290" height="18" rx="9" fill="#FFF5E7" fill-opacity="0.35"/>
  `,
});

// 3. svc-barter: Tangerine mailer box + peel session product proof
await buildStudioComposite({
  slug: "svc-barter",
  bgHex: "#FF681D",
  accentHex: "#FFF5E7",
  secondaryHex: "#DFFF59",
  photoSlug: "peel-session-hero",
  photoCrop: { x: 0.05, y: 0.05, w: 0.9, h: 0.9, destW: 920, destH: 760, destX: 540, destY: 220 },
  svgDecor: `
    <rect x="85" y="110" width="560" height="980" rx="6" fill="#FFF5E7" filter="url(#paperShadow)"/>
    <rect x="135" y="170" width="460" height="280" rx="4" fill="#F4E7D3"/>
    <polygon points="210,250 320,310 210,370" fill="#FF681D"/>
    <circle cx="460" cy="310" r="68" fill="#FFA2BA"/>
    <rect x="135" y="510" width="320" height="24" rx="4" fill="#141311" fill-opacity="0.82"/>
    <rect x="135" y="560" width="420" height="16" rx="4" fill="#141311" fill-opacity="0.22"/>
    <rect x="135" y="596" width="380" height="16" rx="4" fill="#141311" fill-opacity="0.22"/>
    <rect x="135" y="632" width="340" height="16" rx="4" fill="#141311" fill-opacity="0.22"/>
    <rect x="135" y="720" width="180" height="44" rx="22" fill="#DFFF59"/>
    <rect x="135" y="880" width="460" height="140" rx="4" fill="#141311"/>
    <circle cx="205" cy="950" r="24" fill="#FF681D"/>
    <rect x="255" y="936" width="260" height="28" rx="4" fill="#FFF5E7" fill-opacity="0.88"/>
  `,
});

// 4. svc-regional: Split diptych neighbourhood colour swatches + receipt texture
await buildStudioComposite({
  slug: "svc-regional",
  bgHex: "#FFF5E7",
  accentHex: "#FF681D",
  secondaryHex: "#2848E8",
  photoSlug: "home-receipt",
  photoCrop: { x: 0.06, y: 0.06, w: 0.88, h: 0.88, destW: 720, destH: 820, destX: 110, destY: 190 },
  svgDecor: `
    <rect x="890" y="130" width="600" height="440" rx="8" fill="#FF681D" filter="url(#paperShadow)"/>
    <circle cx="1010" cy="250" r="64" fill="#FFF5E7"/>
    <polygon points="992,222 1044,250 992,278" fill="#FF681D"/>
    <rect x="1110" y="216" width="310" height="24" rx="4" fill="#141311"/>
    <rect x="1110" y="262" width="240" height="18" rx="4" fill="#141311" fill-opacity="0.55"/>
    <rect x="945" y="370" width="490" height="140" rx="6" fill="#FFF5E7"/>
    <rect x="890" y="630" width="600" height="440" rx="8" fill="#2848E8" filter="url(#paperShadow)"/>
    <circle cx="1010" cy="750" r="64" fill="#DFFF59"/>
    <rect x="1110" y="716" width="310" height="24" rx="4" fill="#FFF5E7"/>
    <rect x="1110" y="762" width="240" height="18" rx="4" fill="#FFF5E7" fill-opacity="0.65"/>
    <rect x="945" y="870" width="490" height="140" rx="6" fill="#FFF5E7" fill-opacity="0.16"/>
  `,
});

// 5. svc-store-visit: Fold-out illustrated store route with sunlit hero crop
await buildStudioComposite({
  slug: "svc-store-visit",
  bgHex: "#FFF5E7",
  accentHex: "#FF681D",
  secondaryHex: "#FFA2BA",
  photoSlug: "peel-session-hero",
  photoCrop: { x: 0.14, y: 0.08, w: 0.72, h: 0.84, destW: 700, destH: 820, destX: 780, destY: 190 },
  svgDecor: `
    <rect x="95" y="130" width="610" height="940" rx="8" fill="#141311" filter="url(#paperShadow)"/>
    <path d="M 190 270 C 260 270, 260 470, 390 470 C 520 470, 480 680, 320 710 C 210 730, 230 900, 520 910" fill="none" stroke="#FF681D" stroke-width="14" stroke-linecap="round" stroke-dasharray="22 18"/>
    <circle cx="190" cy="270" r="34" fill="#DFFF59"/>
    <circle cx="390" cy="470" r="34" fill="#FFA2BA"/>
    <circle cx="320" cy="710" r="34" fill="#2848E8"/>
    <circle cx="520" cy="910" r="38" fill="#FF681D"/>
    <polygon points="508,892 544,910 508,928" fill="#141311"/>
    <rect x="255" y="254" width="280" height="22" rx="4" fill="#FFF5E7" fill-opacity="0.88"/>
    <rect x="455" y="454" width="190" height="22" rx="4" fill="#FFF5E7" fill-opacity="0.88"/>
    <rect x="385" y="694" width="240" height="22" rx="4" fill="#FFF5E7" fill-opacity="0.88"/>
  `,
});

// 6. svc-ugc: Vertical 9:16 creator storyboard film frames on guava studio mat
await buildStudioComposite({
  slug: "svc-ugc",
  bgHex: "#FFA2BA",
  accentHex: "#FF681D",
  secondaryHex: "#141311",
  photoSlug: "peel-session-hero",
  photoCrop: { x: 0.22, y: 0.04, w: 0.56, h: 0.92, destW: 540, destH: 880, destX: 530, destY: 160 },
  svgDecor: `
    <rect x="90" y="220" width="370" height="760" rx="18" fill="#141311" filter="url(#paperShadow)"/>
    <rect x="116" y="270" width="318" height="580" rx="6" fill="#FFF5E7"/>
    <circle cx="275" cy="560" r="76" fill="#FF681D"/>
    <polygon points="256,522 318,560 256,598" fill="#FFF5E7"/>
    <rect x="1140" y="220" width="370" height="760" rx="18" fill="#141311" filter="url(#paperShadow)"/>
    <rect x="1166" y="270" width="318" height="580" rx="6" fill="#DFFF59"/>
    <rect x="1206" y="340" width="238" height="260" rx="8" fill="#141311"/>
    <rect x="1206" y="640" width="210" height="24" rx="4" fill="#141311"/>
    <rect x="1206" y="684" width="160" height="20" rx="4" fill="#141311" fill-opacity="0.5"/>
  `,
});

// 7. svc-ai-video: Guava & ink director storyboard desk with studio proof crop
await buildStudioComposite({
  slug: "svc-ai-video",
  bgHex: "#141311",
  accentHex: "#FFA2BA",
  secondaryHex: "#DFFF59",
  photoSlug: "about-worktable",
  photoCrop: { x: 0.0, y: 0.0, w: 0.52, h: 1.0, destW: 680, destH: 820, destX: 110, destY: 190 },
  svgDecor: `
    <rect x="860" y="130" width="640" height="940" rx="10" fill="#FFA2BA" filter="url(#paperShadow)"/>
    <rect x="915" y="190" width="530" height="330" rx="8" fill="#141311"/>
    <circle cx="1180" cy="355" r="88" fill="#FFA2BA" fill-opacity="0.22"/>
    <circle cx="1180" cy="330" r="46" fill="#FFF5E7"/>
    <path d="M 1105 460 C 1105 405, 1255 405, 1255 460" fill="#FFF5E7"/>
    <rect x="915" y="565" width="530" height="120" rx="8" fill="#FFF5E7"/>
    <rect x="955" y="610" width="320" height="24" rx="4" fill="#141311"/>
    <rect x="915" y="725" width="245" height="280" rx="8" fill="#DFFF59"/>
    <rect x="1200" y="725" width="245" height="280" rx="8" fill="#2848E8"/>
    <polygon points="1010,830 1075,865 1010,900" fill="#141311"/>
    <circle cx="1322" cy="865" r="44" fill="#FFF5E7"/>
  `,
});

// 8. svc-seo: Bright archival index-card filing system & editorial annotations
await buildStudioComposite({
  slug: "svc-seo",
  bgHex: "#FFF5E7",
  accentHex: "#FFA2BA",
  secondaryHex: "#DFFF59",
  photoSlug: "about-worktable",
  photoCrop: { x: 0.25, y: 0.04, w: 0.5, h: 0.92, destW: 660, destH: 760, destX: 820, destY: 220 },
  svgDecor: `
    <rect x="110" y="160" width="600" height="220" rx="10" fill="#FF681D" filter="url(#paperShadow)"/>
    <rect x="110" y="250" width="600" height="260" rx="10" fill="#FFA2BA" filter="url(#paperShadow)"/>
    <rect x="110" y="360" width="600" height="280" rx="10" fill="#DFFF59" filter="url(#paperShadow)"/>
    <rect x="110" y="480" width="600" height="560" rx="10" fill="#141311" filter="url(#paperShadow)"/>
    <rect x="165" y="545" width="490" height="72" rx="36" fill="#FFF5E7"/>
    <circle cx="215" cy="581" r="18" fill="none" stroke="#141311" stroke-width="5"/>
    <line x1="229" y1="595" x2="244" y2="610" stroke="#141311" stroke-width="5" stroke-linecap="round"/>
    <rect x="275" y="570" width="280" height="22" rx="4" fill="#141311" fill-opacity="0.25"/>
    <rect x="165" y="665" width="490" height="120" rx="8" fill="#FFF5E7" fill-opacity="0.1"/>
    <rect x="195" y="695" width="260" height="22" rx="4" fill="#DFFF59"/>
    <rect x="195" y="735" width="380" height="16" rx="4" fill="#FFF5E7" fill-opacity="0.5"/>
    <rect x="165" y="820" width="490" height="160" rx="8" fill="#2848E8"/>
    <rect x="195" y="860" width="320" height="24" rx="4" fill="#FFF5E7"/>
    <rect x="195" y="905" width="410" height="18" rx="4" fill="#FFF5E7" fill-opacity="0.65"/>
  `,
});

// 9. svc-website: Physical geometric layout proof sheet on ultramarine desk
await buildStudioComposite({
  slug: "svc-website",
  bgHex: "#2848E8",
  accentHex: "#DFFF59",
  secondaryHex: "#FF681D",
  photoSlug: "about-worktable",
  photoCrop: { x: 0.45, y: 0.05, w: 0.55, h: 0.9, destW: 720, destH: 820, destX: 760, destY: 190 },
  svgDecor: `
    <rect x="100" y="140" width="580" height="920" rx="10" fill="#FFF5E7" filter="url(#paperShadow)"/>
    <rect x="145" y="190" width="490" height="60" rx="6" fill="#141311"/>
    <circle cx="185" cy="220" r="10" fill="#FF681D"/>
    <circle cx="218" cy="220" r="10" fill="#DFFF59"/>
    <circle cx="251" cy="220" r="10" fill="#FFA2BA"/>
    <rect x="145" y="285" width="490" height="310" rx="6" fill="#FF681D"/>
    <polygon points="350,385 450,440 350,495" fill="#FFF5E7"/>
    <rect x="145" y="630" width="230" height="220" rx="6" fill="#DFFF59"/>
    <rect x="405" y="630" width="230" height="220" rx="6" fill="#FFA2BA"/>
    <rect x="145" y="885" width="490" height="125" rx="6" fill="#2848E8"/>
  `,
});

// 10. svc-software: Operations desk clipboard + approval stamp layout
await buildStudioComposite({
  slug: "svc-software",
  bgHex: "#2848E8",
  accentHex: "#FF681D",
  secondaryHex: "#DFFF59",
  photoSlug: "svc-maintenance",
  photoCrop: { x: 0.06, y: 0.08, w: 0.88, h: 0.84, destW: 760, destH: 800, destX: 110, destY: 200 },
  svgDecor: `
    <rect x="940" y="130" width="550" height="940" rx="10" fill="#FFF5E7" filter="url(#paperShadow)"/>
    <rect x="1115" y="96" width="200" height="68" rx="12" fill="#141311"/>
    <rect x="1000" y="220" width="430" height="140" rx="8" fill="#F4E7D3"/>
    <rect x="1030" y="255" width="240" height="22" rx="4" fill="#141311"/>
    <rect x="1030" y="295" width="350" height="16" rx="4" fill="#141311" fill-opacity="0.35"/>
    <rect x="1000" y="395" width="430" height="140" rx="8" fill="#F4E7D3"/>
    <rect x="1030" y="430" width="200" height="22" rx="4" fill="#141311"/>
    <rect x="1030" y="470" width="320" height="16" rx="4" fill="#141311" fill-opacity="0.35"/>
    <rect x="1000" y="595" width="430" height="160" rx="12" fill="#DFFF59" stroke="#141311" stroke-width="6"/>
    <path d="M 1070 675 L 1115 715 L 1195 635" fill="none" stroke="#141311" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="1235" y="660" width="150" height="26" rx="4" fill="#141311"/>
    <rect x="1000" y="810" width="430" height="190" rx="8" fill="#141311"/>
    <circle cx="1055" cy="870" r="14" fill="#DFFF59"/>
    <circle cx="1055" cy="925" r="14" fill="#FF681D"/>
    <rect x="1095" y="860" width="270" height="18" rx="4" fill="#FFF5E7" fill-opacity="0.8"/>
    <rect x="1095" y="915" width="230" height="18" rx="4" fill="#FFF5E7" fill-opacity="0.5"/>
  `,
});

// 11. svc-automation: Three colour-coded routing trays (Tangerine, Ultramarine, Citron)
await buildStudioComposite({
  slug: "svc-automation",
  bgHex: "#FFF5E7",
  accentHex: "#2848E8",
  secondaryHex: "#FF681D",
  photoSlug: "contact-playkey",
  photoCrop: { x: 0.08, y: 0.06, w: 0.84, h: 0.88, destW: 640, destH: 760, destX: 840, destY: 220 },
  svgDecor: `
    <rect x="100" y="130" width="650" height="260" rx="10" fill="#FF681D" filter="url(#paperShadow)"/>
    <rect x="145" y="175" width="560" height="170" rx="6" fill="#FFF5E7"/>
    <polygon points="195,220 265,260 195,300" fill="#FF681D"/>
    <rect x="305" y="232" width="320" height="24" rx="4" fill="#141311"/>
    <rect x="305" y="274" width="240" height="16" rx="4" fill="#141311" fill-opacity="0.35"/>

    <rect x="100" y="470" width="650" height="260" rx="10" fill="#2848E8" filter="url(#paperShadow)"/>
    <rect x="145" y="515" width="560" height="170" rx="6" fill="#FFF5E7"/>
    <circle cx="225" cy="600" r="36" fill="#2848E8"/>
    <rect x="305" y="572" width="320" height="24" rx="4" fill="#141311"/>
    <rect x="305" y="614" width="260" height="16" rx="4" fill="#141311" fill-opacity="0.35"/>

    <rect x="100" y="810" width="650" height="260" rx="10" fill="#DFFF59" filter="url(#paperShadow)"/>
    <rect x="145" y="855" width="560" height="170" rx="6" fill="#FFF5E7"/>
    <path d="M 195 940 L 225 970 L 275 910" fill="none" stroke="#141311" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="305" y="912" width="320" height="24" rx="4" fill="#141311"/>
    <rect x="305" y="954" width="220" height="16" rx="4" fill="#141311" fill-opacity="0.35"/>
  `,
});

// 12. svc-ats: Sharply lit stack of citron, ivory and charcoal interview folders
await buildStudioComposite({
  slug: "svc-ats",
  bgHex: "#DFFF59",
  accentHex: "#141311",
  secondaryHex: "#FF681D",
  photoSlug: "svc-crm",
  photoCrop: { x: 0.1, y: 0.06, w: 0.8, h: 0.88, destW: 660, destH: 780, destX: 820, destY: 210 },
  svgDecor: `
    <path d="M 110 210 L 340 210 L 390 270 L 720 270 L 720 1030 L 110 1030 Z" fill="#141311" filter="url(#paperShadow)"/>
    <path d="M 150 310 L 420 310 L 470 370 L 720 370 L 720 1030 L 150 1030 Z" fill="#FFF5E7" filter="url(#paperShadow)"/>
    <path d="M 190 430 L 490 430 L 540 490 L 720 490 L 720 1030 L 190 1030 Z" fill="#FFA2BA" filter="url(#paperShadow)"/>
    <rect x="245" y="560" width="410" height="120" rx="8" fill="#FFF5E7"/>
    <circle cx="305" cy="620" r="30" fill="#141311"/>
    <rect x="360" y="596" width="240" height="20" rx="4" fill="#141311"/>
    <rect x="360" y="630" width="180" height="16" rx="4" fill="#141311" fill-opacity="0.4"/>
    <rect x="245" y="720" width="410" height="120" rx="8" fill="#FFF5E7"/>
    <circle cx="305" cy="780" r="30" fill="#2848E8"/>
    <rect x="360" y="756" width="240" height="20" rx="4" fill="#141311"/>
    <rect x="360" y="790" width="160" height="16" rx="4" fill="#141311" fill-opacity="0.4"/>
    <rect x="245" y="880" width="410" height="90" rx="8" fill="#DFFF59"/>
  `,
});

// 13. svc-company-dash: Three perspectives on Monday meeting table
await buildStudioComposite({
  slug: "svc-company-dash",
  bgHex: "#141311",
  accentHex: "#DFFF59",
  secondaryHex: "#2848E8",
  photoSlug: "svc-crm",
  photoCrop: { x: 0.04, y: 0.08, w: 0.92, h: 0.84, destW: 680, destH: 780, destX: 110, destY: 210 },
  svgDecor: `
    <rect x="860" y="130" width="630" height="270" rx="10" fill="#DFFF59" filter="url(#paperShadow)"/>
    <rect x="910" y="185" width="160" height="160" rx="8" fill="#141311"/>
    <rect x="1105" y="205" width="320" height="28" rx="4" fill="#141311"/>
    <rect x="1105" y="255" width="240" height="20" rx="4" fill="#141311" fill-opacity="0.5"/>
    <rect x="1105" y="295" width="280" height="20" rx="4" fill="#141311" fill-opacity="0.35"/>

    <rect x="860" y="455" width="630" height="270" rx="10" fill="#2848E8" filter="url(#paperShadow)"/>
    <rect x="910" y="510" width="160" height="160" rx="8" fill="#FFF5E7"/>
    <rect x="1105" y="530" width="320" height="28" rx="4" fill="#FFF5E7"/>
    <rect x="1105" y="580" width="240" height="20" rx="4" fill="#FFF5E7" fill-opacity="0.65"/>

    <rect x="860" y="780" width="630" height="270" rx="10" fill="#FFF5E7" filter="url(#paperShadow)"/>
    <rect x="910" y="835" width="160" height="160" rx="8" fill="#FF681D"/>
    <rect x="1105" y="855" width="320" height="28" rx="4" fill="#141311"/>
    <rect x="1105" y="905" width="260" height="20" rx="4" fill="#141311" fill-opacity="0.45"/>
  `,
});

// 14. svc-sales-purchase: Kraft carton label & carbon-copy stock receipt
await buildStudioComposite({
  slug: "svc-sales-purchase",
  bgHex: "#DFFF59",
  accentHex: "#FF681D",
  secondaryHex: "#141311",
  photoSlug: "home-receipt",
  photoCrop: { x: 0.08, y: 0.08, w: 0.84, h: 0.84, destW: 680, destH: 780, destX: 110, destY: 210 },
  svgDecor: `
    <rect x="860" y="130" width="630" height="470" rx="8" fill="#C99B6B" filter="url(#paperShadow)"/>
    <rect x="920" y="190" width="510" height="350" rx="6" fill="#DFFF59"/>
    <rect x="960" y="235" width="220" height="44" rx="4" fill="#141311"/>
    <rect x="960" y="310" width="420" height="22" rx="4" fill="#141311" fill-opacity="0.7"/>
    <rect x="960" y="355" width="340" height="22" rx="4" fill="#141311" fill-opacity="0.45"/>
    <rect x="960" y="425" width="160" height="72" rx="6" fill="#141311"/>
    <rect x="1150" y="425" width="160" height="72" rx="6" fill="#FF681D"/>
    <rect x="860" y="655" width="630" height="405" rx="8" fill="#FFF5E7" filter="url(#paperShadow)"/>
    <rect x="860" y="655" width="630" height="78" rx="8" fill="#FFA2BA"/>
    <line x1="910" y1="805" x2="1440" y2="805" stroke="#141311" stroke-opacity="0.2" stroke-width="3"/>
    <line x1="910" y1="875" x2="1440" y2="875" stroke="#141311" stroke-opacity="0.2" stroke-width="3"/>
    <line x1="910" y1="945" x2="1440" y2="945" stroke="#141311" stroke-opacity="0.2" stroke-width="3"/>
    <line x1="910" y1="1015" x2="1440" y2="1015" stroke="#141311" stroke-opacity="0.2" stroke-width="3"/>
  `,
});

fs.writeFileSync(
  path.join(OUT_DIR, "manifest.json"),
  JSON.stringify(manifest, null, 2) + "\n"
);
console.log(`\nSuccessfully prepared ${Object.keys(manifest).length} WebP assets in public/images/`);
