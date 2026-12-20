import fs from "node:fs";
import path from "node:path";

const SITE_ORIGIN = "https://lingexpress.cyber-router.com";
const BUILD_DIR = path.resolve(process.cwd(), "build");

const htmlPages = [
  { file: "index.html", route: "/", expectFaq: 8, isHome: true },
  { file: "en.html", route: "/en", expectFaq: 4 },
  { file: "zh-tw.html", route: "/zh-tw", expectFaq: 2 },
  { file: "network-check.html", route: "/network-check", expectFaq: 3 },
  { file: "roi-calculator.html", route: "/roi-calculator", expectFaq: 3 },
  { file: "guides.html", route: "/guides", expectFaq: 0 },
  { file: "crossborder-line-guide.html", route: "/crossborder-line-guide", expectFaq: 6 },
  { file: "guide-tiktok-obs.html", route: "/guide-tiktok-obs", expectFaq: 2 },
  { file: "guide-amazon-checklist.html", route: "/guide-amazon-checklist", expectFaq: 2 },
  { file: "guide-payment-risk.html", route: "/guide-payment-risk", expectFaq: 2 },
  { file: "guide-whatsapp-b2b-export.html", route: "/guide-whatsapp-b2b-export", expectFaq: 3 },
  { file: "tiktok-live-line.html", route: "/tiktok-live-line", expectFaq: 4 },
  { file: "amazon-anti-association-ip.html", route: "/amazon-anti-association-ip", expectFaq: 4 },
  { file: "shopify-payment-network.html", route: "/shopify-payment-network", expectFaq: 4 },
  { file: "sd-wan-vs-vpn.html", route: "/sd-wan-vs-vpn", expectFaq: 4 },
  { file: "b2b-export-network.html", route: "/b2b-export-network", expectFaq: 2 },
  { file: "compliance.html", route: "/compliance", expectFaq: 0 },
  { file: "privacy-policy.html", route: "/privacy-policy", expectFaq: 0 },
  { file: "terms-of-service.html", route: "/terms-of-service", expectFaq: 0 },
];

const requiredStaticFiles = [
  "robots.txt",
  "sitemap.xml",
  "rss.xml",
  "llms.txt",
  "llms-full.txt",
  "manifest.webmanifest",
  "404.html",
  "og-image.png",
  "og/network-check.png",
  "og/roi-calculator.png",
  "og/tiktok-live.png",
  "og/amazon-ip.png",
  "og/sd-wan-vs-vpn.png",
  "og/en.png",
  "logo-512.png",
  "apple-touch-icon.png",
  "favicon.svg",
  "images/wechat-qr.webp",
  "images/hero-bg.webp",
  ".well-known/security.txt",
  "humans.txt",
  "_headers",
  "8f3c9a2e4b7d1065e8a2c4f9b1d7036e.txt",
];

const errors = [];
const warnings = [];
let checksPassed = 0;

function check(condition, message) {
  if (!condition) {
    errors.push(message);
  } else {
    checksPassed += 1;
  }
}

function warn(condition, message) {
  if (!condition) {
    warnings.push(message);
  }
}

function resolveRouteToBuildFile(routePath) {
  const rel = routePath.replace(/^\//, "");
  if (!rel) return path.join(BUILD_DIR, "index.html");
  const exact = path.join(BUILD_DIR, rel);
  if (fs.existsSync(exact)) return exact;
  const htmlCandidate = path.join(BUILD_DIR, `${rel}.html`);
  if (fs.existsSync(htmlCandidate)) return htmlCandidate;
  return null;
}

// 1. Verify required static files
for (const file of requiredStaticFiles) {
  const fullPath = path.join(BUILD_DIR, file);
  check(fs.existsSync(fullPath) && fs.statSync(fullPath).size > 0, `Missing or empty file: build/${file}`);
}

// 2. Verify manifest.webmanifest is valid JSON
try {
  JSON.parse(fs.readFileSync(path.join(BUILD_DIR, "manifest.webmanifest"), "utf-8"));
  checksPassed += 1;
} catch (err) {
  errors.push(`Invalid manifest.webmanifest JSON: ${err.message}`);
}

// 3. Verify sitemap.xml uses clean URLs and all resolve
const sitemapXml = fs.readFileSync(path.join(BUILD_DIR, "sitemap.xml"), "utf-8");
const sitemapUrls = [...sitemapXml.matchAll(/<loc>(https?:\/\/[^<]+)<\/loc>/g)].map((m) => m[1]);
check(sitemapUrls.length >= 22, `Expected >= 22 URLs in sitemap.xml, found ${sitemapUrls.length}`);

for (const loc of sitemapUrls) {
  check(loc.startsWith(SITE_ORIGIN), `Sitemap URL outside origin: ${loc}`);
  check(!loc.endsWith(".html"), `Sitemap URL should be clean URL without .html: ${loc}`);
  const routePath = loc.slice(SITE_ORIGIN.length) || "/";
  check(Boolean(resolveRouteToBuildFile(routePath)), `Sitemap URL points to missing build file: ${loc}`);
}

// 4. Verify each HTML page
for (const page of htmlPages) {
  const filePath = path.join(BUILD_DIR, page.file);
  if (!fs.existsSync(filePath)) {
    errors.push(`Missing HTML page: build/${page.file}`);
    continue;
  }
  const html = fs.readFileSync(filePath, "utf-8");

  check(!html.includes("<!--app-html-->"), `${page.file}: unreplaced <!--app-html--> placeholder`);
  check(!html.includes("legal@lingexpress.com"), `${page.file}: legacy email legal@lingexpress.com found`);
  check(!html.includes("og-image.jpg"), `${page.file}: broken og-image.jpg reference found`);
  check(!html.includes("images.unsplash.com"), `${page.file}: unlocalized images.unsplash.com reference found`);
  check(!/href="\/[a-z0-9-]+\.html"/i.test(html), `${page.file}: internal link uses .html suffix instead of clean URL`);

  // Title & description
  const titleMatch = html.match(/<title>([^<]+)<\/title>/i);
  check(Boolean(titleMatch && titleMatch[1].trim().length >= 10), `${page.file}: missing or too-short <title>`);
  warn(Boolean(titleMatch && titleMatch[1].trim().length <= 70), `${page.file}: <title> length is ${titleMatch?.[1].length} chars`);

  const descMatch = html.match(/<meta\s+name=["']description["']\s+content=["']([^"']+)["']/i);
  check(Boolean(descMatch && descMatch[1].trim().length >= 30), `${page.file}: missing or too-short meta description`);

  // Canonical, og:url & og:image (must exist in build/)
  const expectedCanonical = `${SITE_ORIGIN}${page.route}`;
  check(html.includes(`rel="canonical" href="${expectedCanonical}"`), `${page.file}: missing or mismatched canonical (${expectedCanonical})`);
  check(html.includes(`property="og:url" content="${expectedCanonical}"`), `${page.file}: missing or mismatched og:url (${expectedCanonical})`);

  const ogImgMatch = html.match(/property=["']og:image["']\s+content=["'](https:\/\/lingexpress\.cyber-router\.com\/([^"']+))["']/i);
  check(Boolean(ogImgMatch && fs.existsSync(path.join(BUILD_DIR, ogImgMatch[2]))), `${page.file}: missing or broken og:image`);

  // Exactly 1 H1 and no heading level skips
  const h1Matches = [...html.matchAll(/<h1\b[^>]*>[\s\S]*?<\/h1>/gi)];
  check(h1Matches.length === 1, `${page.file}: expected 1 <h1>, found ${h1Matches.length}`);

  const headingLevels = [...html.matchAll(/<h([1-6])\b[^>]*>/gi)].map((m) => Number(m[1]));
  for (let i = 1; i < headingLevels.length; i++) {
    check(
      headingLevels[i] - headingLevels[i - 1] <= 1,
      `${page.file}: heading level skip h${headingLevels[i - 1]} -> h${headingLevels[i]}`
    );
  }

  // Unique DOM IDs
  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]);
  const seen = new Set();
  for (const id of ids) {
    check(!seen.has(id), `${page.file}: duplicate DOM id="${id}"`);
    seen.add(id);
  }

  // Verify local /images/*, /assets/*, /og/* references exist
  const localRefs = [...html.matchAll(/(?:src|href)=["'](\/(?:images|assets|og)\/[^"'#?]+)["']/gi)];
  for (const ref of localRefs) {
    check(Boolean(resolveRouteToBuildFile(ref[1])), `${page.file}: broken local asset ${ref[1]}`);
  }

  // All <img> tags have non-empty alt
  const imgTags = [...html.matchAll(/<img\b[^>]*>/gi)].map((m) => m[0]);
  for (const tag of imgTags) {
    check(/\balt="[^"]+"/.test(tag), `${page.file}: <img> missing alt attribute -> ${tag.slice(0, 80)}`);
  }

  if (page.isHome) {
    check(html.includes('rel="preload"') && html.includes('/images/hero-bg.webp'), `index.html: missing Hero WebP preload link`);
    check(html.includes('258368913'), `index.html: missing QQ 258368913 in prerendered Contact section`);
    check(
      /<img\b[^>]*src="\/images\/hero-bg\.webp"[^>]*loading="eager"[^>]*fetchpriority="high"[^>]*>/i.test(html),
      `index.html: Hero image must use /images/hero-bg.webp with loading="eager" and fetchpriority="high"`
    );
  }

  // JSON-LD parsing & FAQ DOM parity
  const jsonLdBlocks = [
    ...html.matchAll(/<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi),
  ];
  check(jsonLdBlocks.length >= 1, `${page.file}: missing JSON-LD structured data`);

  for (const block of jsonLdBlocks) {
    let parsed;
    try {
      parsed = JSON.parse(block[1]);
      checksPassed += 1;
    } catch (err) {
      errors.push(`${page.file}: invalid JSON-LD (${err.message})`);
      continue;
    }

    const graph = Array.isArray(parsed["@graph"]) ? parsed["@graph"] : [parsed];
    const faqNode = graph.find((n) => n["@type"] === "FAQPage");
    if (page.expectFaq > 0) {
      check(
        Boolean(faqNode && Array.isArray(faqNode.mainEntity) && faqNode.mainEntity.length === page.expectFaq),
        `${page.file}: expected FAQPage with ${page.expectFaq} items`
      );
      if (faqNode?.mainEntity) {
        const plainHtml = html.replace(/<script[\s\S]*?<\/script>/gi, "");
        for (const item of faqNode.mainEntity) {
          check(plainHtml.includes(item.name), `${page.file}: FAQ question not found in visible DOM -> ${item.name}`);
          check(plainHtml.includes(item.acceptedAnswer.text), `${page.file}: FAQ answer not found in visible DOM -> ${item.name}`);
        }
      }
    }
  }
}

// 5. Verify 404.html has noindex
const notFoundHtml = fs.readFileSync(path.join(BUILD_DIR, "404.html"), "utf-8");
check(notFoundHtml.includes('content="noindex, follow"'), "404.html: missing noindex, follow meta tag");

console.log(`[seo-audit] Passed ${checksPassed} checks across ${htmlPages.length} HTML pages & ${requiredStaticFiles.length} static assets.`);
if (warnings.length > 0) {
  console.warn(`[seo-audit] Warnings (${warnings.length}):`);
  for (const w of warnings) console.warn(`  - ${w}`);
}

if (errors.length > 0) {
  console.error(`[seo-audit] FAILED with ${errors.length} error(s):`);
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}

console.log("[seo-audit] ALL SEO & GEO CHECKS PASSED!");
