import fs from "node:fs";
import path from "node:path";

const SITE_HOST = "lingexpress.cyber-router.com";
const INDEXNOW_KEY = "8f3c9a2e4b7d1065e8a2c4f9b1d7036e";
const KEY_LOCATION = `https://${SITE_HOST}/${INDEXNOW_KEY}.txt`;
const SITEMAP_PATH = path.resolve(process.cwd(), "public/sitemap.xml");

const isDryRun = process.argv.includes("--dry-run");

if (!fs.existsSync(SITEMAP_PATH)) {
  throw new Error(`Sitemap not found: ${SITEMAP_PATH}`);
}

const xml = fs.readFileSync(SITEMAP_PATH, "utf-8");
const urlList = [...xml.matchAll(/<loc>(https?:\/\/[^<]+)<\/loc>/g)].map(
  (m) => m[1].trim()
);

if (urlList.length === 0) {
  throw new Error("No <loc> URLs found in public/sitemap.xml");
}

const payload = {
  host: SITE_HOST,
  key: INDEXNOW_KEY,
  keyLocation: KEY_LOCATION,
  urlList,
};

if (isDryRun) {
  console.log("[indexnow] Dry run payload:");
  console.log(JSON.stringify(payload, null, 2));
  process.exit(0);
}

const response = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify(payload),
});

console.log(
  `[indexnow] Submitted ${urlList.length} URL(s) -> HTTP ${response.status} ${response.statusText}`
);

if (!response.ok) {
  const body = await response.text();
  console.error(body);
  process.exit(1);
}
