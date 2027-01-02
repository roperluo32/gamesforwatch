#!/usr/bin/env node
/**
 * Comprehensive post-build SEO, Sitemap, hreflang, internal-link, JSON-LD,
 * CJK-leakage, WebP size, and scheduled-article batch verifier.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const DIST = path.join(ROOT, "dist");
const SITE = "https://gamesforwatch.com";

function walkHtml(dir, list = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkHtml(full, list);
    else if (entry.name.endsWith(".html")) list.push(full);
  }
  return list;
}

function fileToRoute(htmlPath) {
  const rel = path.relative(DIST, htmlPath).replace(/\\/g, "/");
  if (rel === "index.html") return "/";
  if (rel.endsWith("/index.html")) {
    return "/" + rel.slice(0, -"index.html".length);
  }
  return "/" + rel;
}

function main() {
  const expectedMode = process.argv[2] || "default"; // "default" (2027-01-02) or "future" (2027-01-10)
  const errors = [];

  // 1. Verify WebP sizes (< 200 KB)
  const webpDirs = [
    path.join(ROOT, "public/games/previews"),
    path.join(ROOT, "public/screenshots/v172/en"),
    path.join(ROOT, "public/screenshots/v172/zh"),
    path.join(ROOT, "public/screenshots/v172/watch-en"),
    path.join(ROOT, "public/screenshots/v172/watch-zh"),
  ];
  let webpCount = 0;
  let maxWebpKb = 0;
  for (const d of webpDirs) {
    for (const f of fs.readdirSync(d)) {
      if (!f.endsWith(".webp")) continue;
      webpCount++;
      const kb = fs.statSync(path.join(d, f)).size / 1024;
      if (kb > maxWebpKb) maxWebpKb = kb;
      if (kb >= 200) {
        errors.push(`WebP >= 200KB: ${path.join(d, f)} (${kb.toFixed(1)} KB)`);
      }
    }
  }

  // 2. Parse sitemap.xml
  const sitemapRaw = fs.readFileSync(path.join(ROOT, "public/sitemap.xml"), "utf8");
  const sitemapLocs = [...sitemapRaw.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) =>
    m[1].trim(),
  );
  const sitemapPaths = new Set(
    sitemapLocs.map((u) => {
      if (!u.startsWith(SITE)) {
        errors.push(`Non-canonical host in sitemap: ${u}`);
        return u;
      }
      return u.slice(SITE.length) || "/";
    }),
  );

  // 3. Inspect all HTML files in dist/
  const htmlFiles = walkHtml(DIST);
  const routeMap = new Map();
  const indexableRoutes = new Set();
  const hreflangGraph = new Map(); // route -> Map(hreflang -> targetRoute)
  let jsonLdBlocks = 0;

  for (const file of htmlFiles) {
    const route = fileToRoute(file);
    const html = fs.readFileSync(file, "utf8");
    routeMap.set(route, { file, html });

    // Skip non-Astro static preview helper page under public/gamehub/preview/index.html
    if (route === "/gamehub/preview/" || route === "/index.html") continue;

    const robotsMatch = html.match(/<meta\s+name=["']robots["']\s+content=["']([^"']+)["']/i);
    const robots = robotsMatch ? robotsMatch[1].trim() : "";
    const isNoindex = /noindex/i.test(robots);
    const isRedirectStub = /http-equiv=["']refresh["']/i.test(html) && !robotsMatch;

    if (!isNoindex && !isRedirectStub) {
      indexableRoutes.add(route);
    }
    if (isNoindex && sitemapPaths.has(route)) {
      errors.push(`NOINDEX page found in sitemap.xml: ${route}`);
    }

    // Parse JSON-LD
    const ldMatches = [
      ...html.matchAll(
        /<script\s+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi,
      ),
    ];
    const ldTypes = [];
    for (const lm of ldMatches) {
      jsonLdBlocks++;
      try {
        const parsed = JSON.parse(lm[1]);
        if (parsed["@type"]) ldTypes.push(parsed["@type"]);
      } catch (e) {
        errors.push(`Invalid JSON-LD on ${route}: ${e.message}`);
      }
    }

    if (/^(?:\/(?:zh|ja|de))?\/articles\/[^/]+\/$/.test(route)) {
      if (!ldTypes.includes("Article") && !ldTypes.includes("BlogPosting")) {
        errors.push(`Missing Article JSON-LD on ${route}`);
      }
      if (!ldTypes.includes("BreadcrumbList")) {
        errors.push(`Missing BreadcrumbList JSON-LD on ${route}`);
      }
      if (!/data-analytics-event=["']cta_click["']/.test(html)) {
        errors.push(`Missing PostHog cta_click on article ${route}`);
      }
    }

    // Collect hreflang
    const alts = new Map();
    for (const am of html.matchAll(
      /<link\s+rel=["']alternate["']\s+hreflang=["']([^"']+)["']\s+href=["']([^"']+)["']/gi,
    )) {
      const hl = am[1];
      const href = am[2];
      const targetPath = href.startsWith(SITE) ? href.slice(SITE.length) || "/" : href;
      alts.set(hl, targetPath);
    }
    if (alts.size > 0) {
      hreflangGraph.set(route, alts);
    }

    // Check internal links on indexable pages
    if (!isNoindex && !isRedirectStub) {
      for (const hm of html.matchAll(/\bhref=["'](\/[^"'#?]*)["']/gi)) {
        let target = hm[1];
        if (
          target.startsWith("/_astro/") ||
          target.startsWith("/brand/") ||
          target.startsWith("/screenshots/") ||
          target.startsWith("/games/previews/") ||
          target.startsWith("/scripts/") ||
          /\.(?:css|js|png|svg|jpg|jpeg|webp|ico|xml|txt|mp4)$/i.test(target)
        ) {
          const assetFile = path.join(DIST, target);
          if (!fs.existsSync(assetFile)) {
            errors.push(`Broken asset link on ${route} -> ${target}`);
          }
          continue;
        }
        if (!target.endsWith("/")) target += "/";
        // Will verify target exists after loop
        routeMap.get(route).links = routeMap.get(route).links || [];
        routeMap.get(route).links.push(target);
      }
    }

    // Check CJK leakage on non-Chinese, non-Japanese, non-/apps/ pages
    const langMatch = html.match(/<html[^>]*\blang=["']([^"']+)["']/i);
    const htmlLang = langMatch ? langMatch[1] : "";
    if (
      htmlLang &&
      htmlLang !== "zh-CN" &&
      htmlLang !== "ja" &&
      !route.startsWith("/apps/") &&
      !isRedirectStub
    ) {
      // Strip legitimate language switcher labels ">中文<" and ">日本語<"
      const cleaned = html
        .replace(/>\s*中文\s*</g, "><")
        .replace(/>\s*日本語\s*</g, "><");
      const cjkMatch = cleaned.match(/[\u4e00-\u9fff]+/g);
      if (cjkMatch) {
        errors.push(
          `Simplified Chinese / CJK leak on ${route} (lang=${htmlLang}): ${cjkMatch.slice(0, 5).join(", ")}`,
        );
      }
    }
  }

  // 4. Verify Sitemap <-> Indexable Routes 100% parity
  for (const r of indexableRoutes) {
    if (!sitemapPaths.has(r)) {
      errors.push(`Indexable page missing from sitemap.xml: ${r}`);
    }
  }
  for (const s of sitemapPaths) {
    if (!indexableRoutes.has(s)) {
      errors.push(`Sitemap URL missing or not indexable in dist/: ${s}`);
    }
  }

  // 5. Verify internal links resolve
  for (const [route, info] of routeMap.entries()) {
    for (const target of info.links || []) {
      if (!routeMap.has(target)) {
        errors.push(`Broken internal link on ${route} -> ${target}`);
      }
    }
  }

  // 6. Verify 100% bidirectional hreflang symmetry
  for (const [route, alts] of hreflangGraph.entries()) {
    const selfEntry = [...alts.entries()].find(
      ([hl, p]) => hl !== "x-default" && p === route,
    );
    if (!selfEntry) {
      errors.push(`Missing self-referencing hreflang on ${route}`);
      continue;
    }
    const selfLang = selfEntry[0];
    for (const [hl, targetRoute] of alts.entries()) {
      if (!routeMap.has(targetRoute)) {
        errors.push(`hreflang target does not exist: ${route} (${hl}) -> ${targetRoute}`);
        continue;
      }
      if (hl === "x-default") continue;
      const targetAlts = hreflangGraph.get(targetRoute);
      if (!targetAlts || targetAlts.get(selfLang) !== route) {
        errors.push(
          `Asymmetric hreflang: ${route} (${selfLang}) -> ${targetRoute} (${hl}), back-link=${targetAlts?.get(selfLang)}`,
        );
      }
    }
  }

  // 7. Verify Scheduled Article Batches
  const batch1Slugs = [
    "apple-watch-mini-games-collection-vs-single-apps",
    "how-to-launch-apple-watch-games-from-watch-face-widgets",
    "best-apple-watch-arcade-fishing-racing-and-black-hole-games",
  ];
  const batch23Slugs = [
    "best-digital-crown-apple-watch-games",
    "best-apple-watch-puzzle-match-3-and-tower-defense-games",
    "offline-apple-watch-games-for-flights-subways-no-wifi",
    "free-ad-free-apple-watch-leaderboard-games-guide",
  ];
  const prefixes = ["", "/zh", "/ja", "/de"];

  for (const slug of batch1Slugs) {
    for (const p of prefixes) {
      const r = `${p}/articles/${slug}/`;
      if (!indexableRoutes.has(r) || !sitemapPaths.has(r)) {
        errors.push(`Batch 1 article missing on ${expectedMode} build: ${r}`);
      }
    }
  }

  for (const slug of batch23Slugs) {
    for (const p of prefixes) {
      const r = `${p}/articles/${slug}/`;
      if (expectedMode === "default") {
        if (routeMap.has(r) || sitemapPaths.has(r)) {
          errors.push(`Future scheduled article leaked prematurely on default build: ${r}`);
        }
      } else if (expectedMode === "future") {
        if (!indexableRoutes.has(r) || !sitemapPaths.has(r)) {
          errors.push(`Scheduled article missing on future build: ${r}`);
        }
      }
    }
  }

  // 8. Verify 61 games × 9 locales = 549 detail pages
  const gameDetailRoutes = [...indexableRoutes].filter((r) =>
    /^(?:\/(?:zh|ja|ko|fr|de|es|pt|ru))?\/games\/[^/]+\/$/.test(r),
  );
  if (gameDetailRoutes.length !== 61 * 9) {
    errors.push(
      `Expected ${61 * 9} game detail routes, found ${gameDetailRoutes.length}`,
    );
  }

  console.log("=== SEO BUILD VERIFICATION SUMMARY ===");
  console.log(`Mode:                   ${expectedMode}`);
  console.log(`Total HTML in dist/:    ${htmlFiles.length}`);
  console.log(`Indexable pages:        ${indexableRoutes.size}`);
  console.log(`Sitemap URLs:           ${sitemapPaths.size}`);
  console.log(`Game detail pages:      ${gameDetailRoutes.length} (61 games × 9 locales)`);
  console.log(`hreflang page nodes:    ${hreflangGraph.size}`);
  console.log(`Validated JSON-LD:      ${jsonLdBlocks} blocks`);
  console.log(`New WebP files checked: ${webpCount} (max ${maxWebpKb.toFixed(1)} KB < 200 KB)`);

  if (errors.length > 0) {
    console.error(`\nFAILED with ${errors.length} error(s):`);
    for (const err of errors.slice(0, 40)) {
      console.error(" -", err);
    }
    process.exit(1);
  }
  console.log("\nALL CHECKS PASSED WITH ZERO ERRORS!");
}

main();
