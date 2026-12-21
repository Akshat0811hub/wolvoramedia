import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const SRC =
  "C:/Users/D552266/.gemini/antigravity/brain/16b941d5-d25e-4d55-8695-b1025d830889/.user_uploaded/media_1797663627313_322810a7.webp";
const OUT_DIR = path.resolve("public/images");
fs.mkdirSync(OUT_DIR, { recursive: true });

// Load raw RGB buffer
const { data, info } = await sharp(SRC)
  .ensureAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true });

const { width, height, channels } = info;
console.log(`Source logo: ${width}x${height} (${channels}ch)`);

// Helper: flood-fill only the OUTER white background so white eyes/paws/play interior stay solid crisp ivory/white!
const visited = new Uint8Array(width * height);
const isOuterBg = new Uint8Array(width * height);

function isWhitePixel(idx) {
  const r = data[idx * 4];
  const g = data[idx * 4 + 1];
  const b = data[idx * 4 + 2];
  return r > 235 && g > 235 && b > 235;
}

const queue = [];
for (let x = 0; x < width; x++) {
  queue.push(x, (height - 1) * width + x);
}
for (let y = 0; y < height; y++) {
  queue.push(y * width, y * width + (width - 1));
}

let head = 0;
while (head < queue.length) {
  const pos = queue[head++];
  if (visited[pos]) continue;
  visited[pos] = 1;
  if (!isWhitePixel(pos)) continue;
  isOuterBg[pos] = 1;

  const x = pos % width;
  const y = (pos - x) / width;
  if (x > 0 && !visited[pos - 1]) queue.push(pos - 1);
  if (x < width - 1 && !visited[pos + 1]) queue.push(pos + 1);
  if (y > 0 && !visited[pos - width]) queue.push(pos - width);
  if (y < height - 1 && !visited[pos + width]) queue.push(pos + width);
}

// Create clean transparent-outer-bg RGBA buffer + inverted dark-surface RGBA buffer
const normalRgba = Buffer.from(data);
const invertedRgba = Buffer.from(data);

for (let i = 0; i < width * height; i++) {
  const off = i * 4;
  if (isOuterBg[i]) {
    normalRgba[off + 3] = 0;
    invertedRgba[off + 3] = 0;
  } else {
    const r = data[off];
    const g = data[off + 1];
    const b = data[off + 2];
    const lum = 0.299 * r + 0.587 * g + 0.114 * b;

    // Soft anti-aliased edge cleanup near outer bg
    let nearBg = false;
    const x = i % width;
    const y = (i - x) / width;
    if (
      (x > 0 && isOuterBg[i - 1]) ||
      (x < width - 1 && isOuterBg[i + 1]) ||
      (y > 0 && isOuterBg[i - width]) ||
      (y < height - 1 && isOuterBg[i + width])
    ) {
      nearBg = true;
    }

    if (nearBg && lum > 180) {
      normalRgba[off + 3] = Math.round(((255 - lum) / 75) * 255);
      invertedRgba[off + 3] = Math.round(((255 - lum) / 75) * 255);
    }

    // Inverted for dark backgrounds (#141311):
    // Black outlines (lum < 90) -> Warm Ivory (#FFF5E7)
    // Grey fur (90..210) -> Soft warm grey (#A89E92)
    // Interior white (eyes/paws/play triangle > 210) -> Warm ink (#1E1C19) so details read sharply!
    if (lum < 100) {
      invertedRgba[off] = 255;
      invertedRgba[off + 1] = 245;
      invertedRgba[off + 2] = 231;
    } else if (lum < 220) {
      invertedRgba[off] = 178;
      invertedRgba[off + 1] = 168;
      invertedRgba[off + 2] = 156;
    } else {
      invertedRgba[off] = 28;
      invertedRgba[off + 1] = 26;
      invertedRgba[off + 2] = 23;
    }
  }
}

// 1. Trimmed full stacked logo (normal + inverted)
await sharp(normalRgba, { raw: { width, height, channels: 4 } })
  .trim({ threshold: 10 })
  .webp({ quality: 92, lossless: false })
  .toFile(path.join(OUT_DIR, "wolvora-logo-full.webp"));

await sharp(invertedRgba, { raw: { width, height, channels: 4 } })
  .trim({ threshold: 10 })
  .webp({ quality: 92, lossless: false })
  .toFile(path.join(OUT_DIR, "wolvora-logo-full-inverted.webp"));

// 2. Cropped wolf-over-play mark only (top 61.5% + centered x-crop so zero W tips appear!)
const markHeight = Math.round(height * 0.615);
const markLeft = Math.round(width * 0.28);
const markWidth = Math.round(width * 0.44);
const normalMarkBuf = await sharp(normalRgba, { raw: { width, height, channels: 4 } })
  .extract({ left: markLeft, top: 0, width: markWidth, height: markHeight })
  .png()
  .toBuffer();

await sharp(normalMarkBuf)
  .trim({ threshold: 10 })
  .webp({ quality: 92 })
  .toFile(path.join(OUT_DIR, "wolvora-logo-mark.webp"));

const invertedMarkBuf = await sharp(invertedRgba, { raw: { width, height, channels: 4 } })
  .extract({ left: 0, top: 0, width, height: markHeight })
  .png()
  .toBuffer();

await sharp(invertedMarkBuf)
  .trim({ threshold: 10 })
  .webp({ quality: 92 })
  .toFile(path.join(OUT_DIR, "wolvora-logo-mark-inverted.webp"));

// 3. Favicon PNG (128x128 on warm ivory badge)
const markPng = await sharp(normalMarkBuf)
  .trim({ threshold: 10 })
  .resize(104, 104, { fit: "contain", background: { r: 255, g: 245, b: 231, alpha: 0 } })
  .png()
  .toBuffer();

await sharp({
  create: {
    width: 128,
    height: 128,
    channels: 4,
    background: { r: 255, g: 245, b: 231, alpha: 1 },
  },
})
  .composite([{ input: markPng, gravity: "center" }])
  .png()
  .toFile(path.resolve("src/app/icon.png"));

console.log("Logo assets generated cleanly!");
