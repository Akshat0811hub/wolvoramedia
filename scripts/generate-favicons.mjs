import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const MARK_PATH = path.resolve("public/images/wolvora-logo-mark.webp");
const PUBLIC_DIR = path.resolve("public");
const APP_DIR = path.resolve("src/app");

async function makeSquarePng(size, paddingRatio = 0.08) {
  const inner = Math.round(size * (1 - paddingRatio * 2));
  const markBuf = await sharp(MARK_PATH)
    .resize(inner, inner, {
      fit: "contain",
      background: { r: 255, g: 245, b: 231, alpha: 0 },
    })
    .png()
    .toBuffer();

  return sharp({
    create: {
      width: size,
      height: size,
      channels: 4,
      background: { r: 255, g: 245, b: 231, alpha: 1 },
    },
  })
    .composite([{ input: markBuf, gravity: "center" }])
    .png()
    .toBuffer();
}

// Wrap a PNG buffer inside a valid single-image ICO container (supported by all browsers & OSes)
function wrapPngAsIco(pngBuf, size) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0); // reserved
  header.writeUInt16LE(1, 2); // type: 1 = ICO
  header.writeUInt16LE(1, 4); // count: 1 image

  const entry = Buffer.alloc(16);
  entry.writeUInt8(size >= 256 ? 0 : size, 0);
  entry.writeUInt8(size >= 256 ? 0 : size, 1);
  entry.writeUInt8(0, 2); // palette
  entry.writeUInt8(0, 3); // reserved
  entry.writeUInt16LE(1, 4); // color planes
  entry.writeUInt16LE(32, 6); // bpp
  entry.writeUInt32LE(pngBuf.length, 8);
  entry.writeUInt32LE(6 + 16, 12); // offset

  return Buffer.concat([header, entry, pngBuf]);
}

const png32 = await makeSquarePng(32, 0.05);
const png48 = await makeSquarePng(48, 0.06);
const png180 = await makeSquarePng(180, 0.1);
const png192 = await makeSquarePng(192, 0.08);

fs.writeFileSync(path.join(PUBLIC_DIR, "favicon.ico"), wrapPngAsIco(png48, 48));
fs.writeFileSync(path.join(PUBLIC_DIR, "favicon-32x32.png"), png32);
fs.writeFileSync(path.join(PUBLIC_DIR, "favicon-192x192.png"), png192);
fs.writeFileSync(path.join(PUBLIC_DIR, "apple-touch-icon.png"), png180);
fs.writeFileSync(path.join(APP_DIR, "icon.png"), png192);

console.log("Generated favicon.ico, favicon-32x32.png, favicon-192x192.png, apple-touch-icon.png, and src/app/icon.png from official Wolvora logo!");
