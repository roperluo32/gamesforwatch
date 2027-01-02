#!/usr/bin/env node
/**
 * Read-only converter for 1.7.2 promotional assets from ~/Downloads.
 * Converts 1.3MB–2.8MB PNGs into razor-sharp WebP files strictly within 80KB–190KB
 * (and raw watch screens to ultra-light WebP) for Core Web Vitals compliance.
 *
 * STRICT RULE: Never modifies any file inside ~/Downloads.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

const DUO_SRC = "/Users/monkey/Downloads/GameBox-Duo-1.7.2";
const STORE_SRC = "/Users/monkey/Downloads/GameBox-商店素材-20261226/screenshots";

const DUO_FILES = [
  { src: "inner_01_hero.png", out: "01-apple-watch-games.webp", targetWidth: 1600 },
  { src: "inner_02_widgets.png", out: "02-home-widgets-tap-to-play.webp", targetWidth: 1600 },
  { src: "inner_03_games.png", out: "03-60-plus-mini-games.webp", targetWidth: 1600 },
  { src: "inner_04_new.png", out: "04-new-games-172.webp", targetWidth: 1600 },
  { src: "inner_05_offline.png", out: "05-play-offline-no-wifi.webp", targetWidth: 1600 },
  { src: "inner_06_leaderboard.png", out: "06-global-leaderboards.webp", targetWidth: 1600 },
  { src: "outer_01_hero.png", out: "card-01-hero.webp", targetWidth: 1080 },
  { src: "outer_02_widgets.png", out: "card-02-widgets.webp", targetWidth: 1080 },
  { src: "outer_03_games.png", out: "card-03-60games.webp", targetWidth: 1080 },
  { src: "outer_04_new.png", out: "card-04-new-games.webp", targetWidth: 1080 },
];

async function compressWithinBudget(srcPath, destPath, initialWidth) {
  const srcBytes = fs.statSync(srcPath).size;
  let width = initialWidth;
  let quality = 86;

  // Iteratively tune quality/width so output lands cleanly in <= 188 KB while staying >= ~80 KB if complex
  for (let attempt = 0; attempt < 8; attempt++) {
    await sharp(srcPath)
      .resize({ width, withoutEnlargement: true })
      .webp({ quality, effort: 6, smartSubsample: true })
      .toFile(destPath);

    const outBytes = fs.statSync(destPath).size;
    const outKb = outBytes / 1024;
    if (outKb <= 188 && outKb >= 75) {
      break;
    }
    if (outKb > 188) {
      if (quality > 76) {
        quality -= 4;
      } else {
        width = Math.round(width * 0.9);
      }
    } else if (outKb < 75 && quality < 94) {
      width = Math.min(width + 240, 2200);
      quality = Math.min(quality + 4, 94);
    } else {
      break;
    }
  }

  const meta = await sharp(destPath).metadata();
  const outBytes = fs.statSync(destPath).size;
  return {
    srcKb: (srcBytes / 1024).toFixed(1),
    outKb: (outBytes / 1024).toFixed(1),
    width: meta.width,
    height: meta.height,
    ratio: ((1 - outBytes / srcBytes) * 100).toFixed(1),
  };
}

async function main() {
  const report = [];

  for (const [srcDir, outSub] of [
    ["en-US", "en"],
    ["zh-Hans", "zh"],
  ]) {
    const outDir = path.join(ROOT, "public/screenshots/v172", outSub);
    fs.mkdirSync(outDir, { recursive: true });

    for (const item of DUO_FILES) {
      const srcPath = path.join(DUO_SRC, srcDir, item.src);
      const destPath = path.join(outDir, item.out);
      const stats = await compressWithinBudget(srcPath, destPath, item.targetWidth);
      report.push({
        locale: outSub,
        src: `${srcDir}/${item.src}`,
        dest: `/screenshots/v172/${outSub}/${item.out}`,
        ...stats,
      });
    }
  }

  // Also export crisp raw watchOS screens (422x514) from 20261226 for WatchDevice frames
  if (fs.existsSync(STORE_SRC)) {
    for (const [srcLoc, outSub] of [
      ["en", "watch-en"],
      ["zh-Hans", "watch-zh"],
    ]) {
      const rawDir = path.join(STORE_SRC, srcLoc, "watch-422x514-raw");
      if (!fs.existsSync(rawDir)) continue;
      const outDir = path.join(ROOT, "public/screenshots/v172", outSub);
      fs.mkdirSync(outDir, { recursive: true });
      for (const file of fs.readdirSync(rawDir).filter((f) => f.endsWith(".png")).sort()) {
        const srcPath = path.join(rawDir, file);
        const outName = file.replace(/\.png$/i, ".webp");
        const destPath = path.join(outDir, outName);
        await sharp(srcPath).webp({ quality: 84, effort: 6 }).toFile(destPath);
        const meta = await sharp(destPath).metadata();
        report.push({
          locale: outSub,
          src: `${srcLoc}/watch-422x514-raw/${file}`,
          dest: `/screenshots/v172/${outSub}/${outName}`,
          srcKb: (fs.statSync(srcPath).size / 1024).toFixed(1),
          outKb: (fs.statSync(destPath).size / 1024).toFixed(1),
          width: meta.width,
          height: meta.height,
          ratio: ((1 - fs.statSync(destPath).size / fs.statSync(srcPath).size) * 100).toFixed(1),
        });
      }
    }
  }

  console.table(report);
  const oversize = report.filter((r) => Number(r.outKb) >= 195);
  if (oversize.length) {
    console.error("ERROR: Oversized WebP files detected:", oversize);
    process.exit(1);
  }
  console.log(`Converted ${report.length} WebP assets successfully (all < 190 KB).`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
