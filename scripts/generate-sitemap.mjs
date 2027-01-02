#!/usr/bin/env node
/**
 * Rebuild public/sitemap.xml including landing, guides, published articles, own games + catalog URLs.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const SITE = "https://gamesforwatch.com";

const staticPaths = [
  "/",
  "/apple-watch-games/",
  "/offline-apple-watch-games/",
  "/watchos-games/",
  "/zh/",
  "/zh/apple-watch-games/",
  "/zh/offline-apple-watch-games/",
  "/zh/watchos-games/",
  "/ja/",
  "/ja/apple-watch-games/",
  "/ja/offline-apple-watch-games/",
  "/ja/watchos-games/",
  "/ko/",
  "/fr/",
  "/de/",
  "/de/apple-watch-games/",
  "/de/offline-apple-watch-games/",
  "/de/watchos-games/",
  "/es/",
  "/pt/",
  "/ru/",
  "/articles/",
  "/zh/articles/",
  "/ja/articles/",
  "/de/articles/",
  "/games/",
  "/zh/games/",
  "/ja/games/",
  "/ko/games/",
  "/fr/games/",
  "/de/games/",
  "/es/games/",
  "/pt/games/",
  "/ru/games/",
  "/apps/",
];

const gamesLocalePrefixes = ["", "/zh", "/ja", "/ko", "/fr", "/de", "/es", "/pt", "/ru"];
const articleLocaleSegment = {
  en: "",
  "zh-CN": "/zh",
  zh: "/zh",
  ja: "/ja",
  de: "/de",
};

function getPublishAsOfDate() {
  const envVal = (process.env.PUBLISH_AS_OF_DATE || "").trim();
  if (/^\d{4}-\d{2}-\d{2}$/.test(envVal)) {
    return envVal;
  }
  return new Date().toISOString().slice(0, 10);
}

function loadArticlePaths(asOfDate = getPublishAsOfDate()) {
  const articlesRoot = path.join(ROOT, "src/content/articles");
  if (!fs.existsSync(articlesRoot)) return [];

  const results = [];
  for (const dirEntry of fs.readdirSync(articlesRoot, { withFileTypes: true })) {
    if (!dirEntry.isDirectory()) continue;
    const dirPath = path.join(articlesRoot, dirEntry.name);
    const files = fs
      .readdirSync(dirPath)
      .filter((f) => f.endsWith(".md") || f.endsWith(".mdx"))
      .sort();

    for (const file of files) {
      const raw = fs.readFileSync(path.join(dirPath, file), "utf8");
      const fmMatch = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/);
      if (!fmMatch) continue;
      const fm = fmMatch[1];
      if (/^draft:\s*true\b/m.test(fm)) continue;

      const dateMatch = fm.match(/^publishDate:\s*["']?(\d{4}-\d{2}-\d{2})/m);
      if (dateMatch) {
        const publishDate = dateMatch[1].trim();
        if (publishDate > asOfDate) continue;
      }

      const localeMatch = fm.match(/^locale:\s*["']?([^"'\r\n]+)["']?/m);
      const slugMatch = fm.match(/^articleSlug:\s*["']?([^"'\r\n]+)["']?/m);
      const locale = (localeMatch ? localeMatch[1].trim() : dirEntry.name);
      const slug = (slugMatch ? slugMatch[1].trim() : file.replace(/\.mdx?$/, ""));
      const prefix = articleLocaleSegment[locale] ?? (dirEntry.name === "en" ? "" : `/${dirEntry.name}`);
      results.push(`${prefix}/articles/${slug}/`);
    }
  }
  return results;
}

function loadOwnGamePaths() {
  const file = path.join(ROOT, "src/data/own-games.json");
  if (!fs.existsSync(file)) return [];
  const data = JSON.parse(fs.readFileSync(file, "utf8"));
  return (data.games || []).flatMap((g) =>
    gamesLocalePrefixes.map((prefix) => `${prefix}/games/${g.slug}/`),
  );
}

function loadCuratedAppPaths() {
  const indexFile = path.join(ROOT, "src/data/catalog-index.json");
  const curatedFile = path.join(ROOT, "src/data/curated-apps.json");
  if (!fs.existsSync(indexFile) || !fs.existsSync(curatedFile)) return [];
  const indexData = JSON.parse(fs.readFileSync(indexFile, "utf8"));
  const curatedData = JSON.parse(fs.readFileSync(curatedFile, "utf8"));
  const curatedIds = new Set((curatedData.trackIds || []).map((id) => String(id)));
  const byId = new Map(
    (indexData.apps || []).map((app) => [String(app.trackId), app.path]),
  );
  return [...curatedIds]
    .map((id) => byId.get(id))
    .filter(Boolean);
}

const urls = [
  ...new Set([
    ...staticPaths,
    ...loadArticlePaths(),
    ...loadOwnGamePaths(),
    ...loadCuratedAppPaths(),
  ]),
];
const body = urls
  .map(
    (p) => `  <url>
    <loc>${SITE}${p}</loc>
  </url>`
  )
  .join("\n");

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${body}
</urlset>
`;

fs.writeFileSync(path.join(ROOT, "public/sitemap.xml"), xml);
console.log(
  `sitemap.xml written with ${urls.length} URLs (asOfDate=${getPublishAsOfDate()})`,
);
