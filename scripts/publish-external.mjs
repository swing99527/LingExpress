import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";

const LOG_PATH = path.resolve(process.cwd(), "growth/published-external.json");

function loadLog() {
  if (!fs.existsSync(LOG_PATH)) return { items: [] };
  return JSON.parse(fs.readFileSync(LOG_PATH, "utf-8"));
}

function saveLog(log) {
  fs.mkdirSync(path.dirname(LOG_PATH), { recursive: true });
  fs.writeFileSync(LOG_PATH, JSON.stringify(log, null, 2) + "\n", "utf-8");
}

const args = process.argv.slice(2);
const fileIdx = args.indexOf("--file");
const platformIdx = args.indexOf("--platform");
const titleIdx = args.indexOf("--title");
const canonicalIdx = args.indexOf("--canonical");
const tagsIdx = args.indexOf("--tags");

if (fileIdx === -1 || platformIdx === -1) {
  console.log(
    "Usage: node scripts/publish-external.mjs --platform <gist|devto|hashnode> --file <mdPath> --title <title> [--canonical <url>] [--tags tag1,tag2]"
  );
  process.exit(1);
}

const mdPath = path.resolve(process.cwd(), args[fileIdx + 1]);
const platform = args[platformIdx + 1];
const title = titleIdx !== -1 ? args[titleIdx + 1] : path.basename(mdPath, ".md");
const canonicalUrl = canonicalIdx !== -1 ? args[canonicalIdx + 1] : "https://lingexpress.cyber-router.com/";
const tags =
  tagsIdx !== -1
    ? args[tagsIdx + 1].split(",").map((t) => t.trim()).filter(Boolean)
    : ["ecommerce", "networking", "sdwan", "crossborder"];

const bodyMarkdown = fs.readFileSync(mdPath, "utf-8");
const log = loadLog();

if (log.items.some((i) => i.platform === platform && i.title === title)) {
  console.log(`[publish] Already published on ${platform}: "${title}" (skipping duplicate).`);
  process.exit(0);
}

if (platform === "gist") {
  const out = execFileSync(
    "gh",
    ["gist", "create", "--public", "--desc", title, mdPath],
    { encoding: "utf-8" }
  ).trim();
  log.items.push({
    platform: "github-gist",
    title,
    url: out,
    canonicalUrl,
    publishedAt: new Date().toISOString(),
  });
  saveLog(log);
  console.log(`[publish] Published GitHub Public Gist -> ${out}`);
} else if (platform === "devto") {
  const apiKey = process.env.DEVTO_API_KEY;
  if (!apiKey) {
    throw new Error("DEVTO_API_KEY is not set.");
  }
  const res = await fetch("https://dev.to/api/articles", {
    method: "POST",
    headers: {
      "api-key": apiKey,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      article: {
        title,
        published: true,
        body_markdown: bodyMarkdown,
        canonical_url: canonicalUrl,
        tags: tags.slice(0, 4),
      },
    }),
  });
  if (!res.ok) throw new Error(`Dev.to HTTP ${res.status}: ${await res.text()}`);
  const data = await res.json();
  log.items.push({
    platform: "devto",
    title,
    url: data.url,
    canonicalUrl,
    publishedAt: new Date().toISOString(),
  });
  saveLog(log);
  console.log(`[publish] Published Dev.to article -> ${data.url}`);
} else if (platform === "hashnode") {
  const token = process.env.HASHNODE_TOKEN;
  const pubId = process.env.HASHNODE_PUBLICATION_ID;
  if (!token || !pubId) {
    throw new Error("HASHNODE_TOKEN and HASHNODE_PUBLICATION_ID are required.");
  }
  const res = await fetch("https://gql.hashnode.com/", {
    method: "POST",
    headers: {
      Authorization: token,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      query: `mutation PublishPost($input: PublishPostInput!) { publishPost(input: $input) { post { url title } } }`,
      variables: {
        input: {
          title,
          publicationId: pubId,
          contentMarkdown: bodyMarkdown,
          originalArticleURL: canonicalUrl,
          tags: tags.slice(0, 5).map((slug) => ({ slug, name: slug })),
        },
      },
    }),
  });
  const json = await res.json();
  if (!res.ok || json.errors) {
    throw new Error(`Hashnode error: ${JSON.stringify(json.errors || json)}`);
  }
  const url = json.data.publishPost.post.url;
  log.items.push({
    platform: "hashnode",
    title,
    url,
    canonicalUrl,
    publishedAt: new Date().toISOString(),
  });
  saveLog(log);
  console.log(`[publish] Published Hashnode post -> ${url}`);
} else {
  throw new Error(`Unsupported platform: ${platform}`);
}
