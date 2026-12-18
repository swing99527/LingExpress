import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const rootDir = process.cwd();
const buildDir = path.resolve(rootDir, "build");
const ssrDir = path.resolve(rootDir, ".ssr-dist");
const indexPath = path.join(buildDir, "index.html");

const candidates = ["entry-server.mjs", "entry-server.js"].map((name) =>
  path.join(ssrDir, name)
);
const ssrEntryPath = candidates.find((p) => fs.existsSync(p));

if (!fs.existsSync(indexPath)) {
  throw new Error(`Client build not found at ${indexPath}`);
}
if (!ssrEntryPath) {
  throw new Error(`SSR build not found in ${ssrDir}`);
}

const { render } = await import(pathToFileURL(ssrEntryPath).href);
const appHtml = render();

if (!appHtml || !appHtml.includes("hero-heading")) {
  throw new Error("Prerendered HTML appears empty or missing expected content.");
}

const template = fs.readFileSync(indexPath, "utf-8");
const placeholder = "<!--app-html-->";

if (!template.includes(placeholder)) {
  throw new Error(`Placeholder ${placeholder} not found in ${indexPath}`);
}

const finalHtml = template.replace(placeholder, appHtml);

// Validate all JSON-LD blocks parse cleanly
const jsonLdMatches = [
  ...finalHtml.matchAll(
    /<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi
  ),
];
for (const [idx, match] of jsonLdMatches.entries()) {
  try {
    JSON.parse(match[1]);
  } catch (err) {
    throw new Error(`Invalid JSON-LD block #${idx + 1}: ${err.message}`);
  }
}

// Verify local /assets/... references in prerendered HTML exist in build/
const assetMatches = [...appHtml.matchAll(/(?:src|href)=["'](\/assets\/[^"']+)["']/g)];
for (const match of assetMatches) {
  const assetFile = path.join(buildDir, match[1].replace(/^\//, ""));
  if (!fs.existsSync(assetFile)) {
    throw new Error(`Prerendered HTML references missing asset: ${match[1]}`);
  }
}

fs.writeFileSync(indexPath, finalHtml, "utf-8");

// Clean up temporary SSR build directory
fs.rmSync(ssrDir, { recursive: true, force: true });

console.log(
  `[prerender] Injected ${appHtml.length} chars of static HTML into build/index.html (${jsonLdMatches.length} JSON-LD block(s) validated, ${assetMatches.length} local asset(s) verified)`
);
