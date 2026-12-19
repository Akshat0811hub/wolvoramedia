import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const RAW_DIR = path.resolve("public/images/raw");
const OUT_DIR = path.resolve("public/images");

if (!fs.existsSync(RAW_DIR)) {
  console.log("No raw images directory found at", RAW_DIR);
  process.exit(0);
}

fs.mkdirSync(OUT_DIR, { recursive: true });

const files = fs
  .readdirSync(RAW_DIR)
  .filter((f) => /\.(png|jpe?g|webp)$/i.test(f));

const manifest = {};

for (const file of files) {
  const base = path.parse(file).name;
  const inputPath = path.join(RAW_DIR, file);
  const meta = await sharp(inputPath).metadata();

  // Desktop master (max 1600px wide, crisp WebP)
  const mainOut = path.join(OUT_DIR, `${base}.webp`);
  const info = await sharp(inputPath)
    .resize({ width: 1600, withoutEnlargement: true })
    .webp({ quality: 84, effort: 5 })
    .toFile(mainOut);

  // Mobile/card responsive variant (720px wide)
  const smOut = path.join(OUT_DIR, `${base}-sm.webp`);
  await sharp(inputPath)
    .resize({ width: 720, withoutEnlargement: true })
    .webp({ quality: 80, effort: 5 })
    .toFile(smOut);

  manifest[base] = {
    src: `/images/${base}.webp`,
    srcSm: `/images/${base}-sm.webp`,
    width: info.width,
    height: info.height,
    origWidth: meta.width,
    origHeight: meta.height,
  };
  console.log(`Optimized ${file} -> ${base}.webp (${info.width}x${info.height})`);
}

fs.writeFileSync(
  path.join(OUT_DIR, "manifest.json"),
  JSON.stringify(manifest, null, 2) + "\n"
);
console.log(`Wrote manifest for ${Object.keys(manifest).length} images.`);
