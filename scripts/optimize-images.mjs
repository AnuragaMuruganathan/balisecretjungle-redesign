// Resizes and compresses the original site photos into public/img as WebP.
// Usage: node scripts/optimize-images.mjs <folder-with-original-downloads>
// Writes data/images.json (name -> widths + aspect) for the <Img> component.
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";

const src = process.argv[2];
if (!src) throw new Error("Pass the folder that holds the original downloads");
const out = path.resolve("public/img");
fs.mkdirSync(out, { recursive: true });

// name: [source file, widths]
const LAND = [720, 1440];
const PORT = [480, 720, 960];
const JOUR = [720, 1080, 1440];
const FACE = [160, 480, 720, 960];
const map = {
  "hero-1": ["header1.webp", [240, 480, 960, 1344]],
  "hero-2": ["header2.webp", [240, 480, 960, 1800]],
  "hero-3": ["header3.webp", [240, 480, 960, 1800]],
  "hero-4": ["header4.webp", [240, 480, 960, 1496]],
  "hero-5": ["header5.webp", [240, 480, 960, 1800]],
  "space-1": ["space1.webp", LAND],
  "space-2": ["space2.webp", LAND],
  "space-3": ["space3.webp", LAND],
  "space-4": ["space4.webp", LAND],
  "space-5": ["space5.webp", LAND],
  "space-6": ["space6.webp", LAND],
  "space-7": ["space7.webp", LAND],
  "stay-3": ["3B2A3773-1.jpg", LAND],
  "stay-5": ["8a870b8f-a8a0-4866-9226-8e4097d4e72b.jpeg", PORT],
  "stay-8": ["Bali-Secret-Jungle-View.jpg", LAND],
  "m-painting": ["1773421312_610.avif", PORT],
  "m-beach": ["1773421312_996.avif", PORT],
  "m-waterfall": ["1781097890_183.avif", PORT],
  "m-canang": ["1787982259_664.avif", PORT],
  "m-meal": ["PHOTO-2026-05-31-17-30-51-1.webp", PORT],
  "m-dogs": ["WhatsApp-Image-2026-08-24-at-17.59.31-edited.jpeg", PORT],
  "g-rachael": ["rachael.avif", FACE],
  "g-nathania": ["1782771734_920.avif", FACE],
  "g-ellie": ["ellie.avif", FACE],
  "g-alyshia": ["alyshia.avif", FACE],
  "j-december": ["Bali-Secret-Jungle-in-December.png", JOUR],
  "j-poster": ["ChatGPT-Image-Sep-28-2026-08_12_51-PM.png", PORT],
  "j-before": ["IMG-20250611-WA0033.webp", JOUR],
  "j-private": ["IMG_3905-1.jpg", JOUR],
  "j-what": ["DJI_20250611091017_0296_D-2-1.jpg", JOUR],
};

const manifest = {};
let total = 0;
for (const [name, [file, widths]] of Object.entries(map)) {
  const input = path.join(src, file);
  const meta = await sharp(input).metadata();
  const used = [];
  for (const w of widths) {
    const width = Math.min(w, meta.width);
    if (used.includes(width)) continue;
    const dest = path.join(out, `${name}-${width}.webp`);
    await sharp(input).rotate().resize({ width, withoutEnlargement: true })
      .webp({ quality: 70, effort: 5 }).toFile(dest);
    total += fs.statSync(dest).size;
    used.push(width);
  }
  manifest[name] = { w: used, ratio: +(meta.width / meta.height).toFixed(4) };
}

// Logo: trim the transparent padding, keep 2x of the displayed size.
await sharp(path.join(src, "logo.png")).trim().resize({ height: 168 })
  .webp({ quality: 90, alphaQuality: 100 }).toFile(path.join(out, "logo.webp"));
const lm = await sharp(path.join(out, "logo.webp")).metadata();
manifest.logo = { w: [lm.width], ratio: +(lm.width / lm.height).toFixed(4) };

// Booking platform badges.
for (const [name, file] of [["bookretreats", "bookretreats.png"], ["tripaneer", "tripaneer.webp"]]) {
  const dest = path.join(out, `${name}.webp`);
  await sharp(path.join(src, file)).resize({ height: 80, withoutEnlargement: true })
    .webp({ quality: 88 }).toFile(dest);
  const m = await sharp(dest).metadata();
  manifest[name] = { w: [m.width], ratio: +(m.width / m.height).toFixed(4) };
}

// App icons from the brand profile mark.
await sharp(path.join(src, "icon.png")).resize(192).png({ palette: true }).toFile("app/icon.png");
await sharp(path.join(src, "icon.png")).resize(180).png({ palette: true }).toFile("app/apple-icon.png");

fs.writeFileSync("data/images.json", JSON.stringify(manifest, null, 1));
console.log(`photos: ${(total / 1024 / 1024).toFixed(2)} MB in ${Object.keys(map).length} images`);
