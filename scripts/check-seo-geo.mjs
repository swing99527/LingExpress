import fs from "node:fs";
import path from "node:path";
import { SOGOU_URL, describeSogou, sogouMetrics } from "./sogou-index.mjs";

const ROOT = process.cwd();
const SITE_ORIGIN = "https://lingexpress.cyber-router.com";
const SITEMAP_PATH = path.join(ROOT, "public", "sitemap.xml");
const PUBLISHED_PATH = path.join(ROOT, "growth", "published-external.json");
const LEADS_PATH = path.join(ROOT, "growth", "leads.csv");
const SENT_LOG_PATH = path.join(ROOT, "growth", "sent-log.json");
const METRICS_DIR = path.join(ROOT, "growth", "metrics");

const today = new Date().toLocaleDateString("sv-SE", { timeZone: "Asia/Shanghai" }); // YYYY-MM-DD

async function timedFetch(url, opts = {}) {
  const start = Date.now();
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), opts.timeoutMs || 12000);
  try {
    const res = await fetch(url, {
      redirect: opts.redirect || "manual",
      headers: {
        "User-Agent": "LingExpress-SEO-GEO-Monitor/1.0 (+https://lingexpress.cyber-router.com/)",
        ...(opts.headers || {}),
      },
      signal: controller.signal,
    });
    const text = opts.readBody ? await res.text() : "";
    return {
      ok: res.status === 200,
      status: res.status,
      location: res.headers.get("location") || "",
      ms: Date.now() - start,
      text,
      error: null,
    };
  } catch (err) {
    return {
      ok: false,
      status: 0,
      location: "",
      ms: Date.now() - start,
      text: "",
      error: err.message,
    };
  } finally {
    clearTimeout(timer);
  }
}

function getSitemapUrls() {
  const xml = fs.readFileSync(SITEMAP_PATH, "utf-8");
  return [...xml.matchAll(/<loc>(https?:\/\/[^<]+)<\/loc>/g)].map((m) => m[1]);
}

function sogouCode(html) {
  const head = html.match(/<head\b[^>]*>([\s\S]*?)<\/head>/i)?.[1] || "";
  return head.match(/<meta\s+name=["']sogou_site_verification["']\s+content=["']([^"']+)["']/i)?.[1];
}

function getGrowthCounts() {
  let leadsTotal = 0;
  let leadsSent = 0;
  if (fs.existsSync(LEADS_PATH)) {
    const lines = fs
      .readFileSync(LEADS_PATH, "utf-8")
      .split(/\r?\n/)
      .filter((l) => l.trim().length > 0);
    leadsTotal = Math.max(0, lines.length - 1);
    leadsSent = lines.slice(1).filter((l) => l.trim().endsWith(",sent")).length;
  }

  let sentTotal = 0;
  let sentToday = 0;
  if (fs.existsSync(SENT_LOG_PATH)) {
    const log = JSON.parse(fs.readFileSync(SENT_LOG_PATH, "utf-8"));
    const items = Array.isArray(log.sent) ? log.sent : [];
    sentTotal = items.length;
    sentToday = items.filter((i) => (i.sentAt || "").startsWith(today)).length;
  }

  let externalItems = [];
  if (fs.existsSync(PUBLISHED_PATH)) {
    const pub = JSON.parse(fs.readFileSync(PUBLISHED_PATH, "utf-8"));
    externalItems = Array.isArray(pub.items)
      ? pub.items
      : Array.isArray(pub.published)
        ? pub.published
        : Array.isArray(pub)
          ? pub
          : [];
  }

  return { leadsTotal, leadsSent, sentTotal, sentToday, externalItems };
}

async function main() {
  fs.mkdirSync(METRICS_DIR, { recursive: true });

  // 1. Check all Sitemap URLs (zero redirects expected)
  const urls = getSitemapUrls();
  const urlResults = [];
  for (const url of urls) {
    const readBody =
      url === `${SITE_ORIGIN}/` || url === `${SITE_ORIGIN}/crossborder-line-guide`;
    const r = await timedFetch(url, { redirect: "manual", readBody });
    urlResults.push({ url, status: r.status, ms: r.ms, location: r.location, error: r.error, text: r.text });
  }

  const healthyUrls = urlResults.filter((r) => r.status === 200).length;
  const avgTtfbMs = Math.round(
    urlResults.reduce((sum, r) => sum + r.ms, 0) / Math.max(1, urlResults.length)
  );

  // 2. Check homepage & robots.txt GEO/Crawler signals
  const homeResult = urlResults.find((r) => r.url === `${SITE_ORIGIN}/`);
  const homeHtml = homeResult?.text || "";
  const robotsRes = await timedFetch(`${SITE_ORIGIN}/robots.txt`, { redirect: "manual", readBody: true });
  const robotsTxt = robotsRes.text || "";
  const expectedSogouCode = sogouCode(fs.readFileSync(path.join(ROOT, "index.html"), "utf-8"));

  const signals = {
    toutiaoVerifyTag: homeHtml.includes('name="bytedance-verification-code"'),
    sogouVerifyTag: homeResult?.status === 200 && !!expectedSogouCode && sogouCode(homeHtml) === expectedSogouCode,
    toutiaoAutoPushJs: homeHtml.includes("ttzz/push.js"),
    bytedanceTimeFactor: homeHtml.includes('property="bytedance:updated_time"'),
    jsonLdPresent: homeHtml.includes('application/ld+json'),
    robotsAllowsBytespider: /User-agent:\s*Bytespider/i.test(robotsTxt),
    robotsAllowsSogou: /User-agent:\s*Sogou web spider/i.test(robotsTxt),
    robotsAllowsGPTBot: /User-agent:\s*GPTBot/i.test(robotsTxt),
    robotsAllowsPerplexity: /User-agent:\s*PerplexityBot/i.test(robotsTxt),
  };

  // 3. Check external published URLs & TokenBuddy reciprocal cross-link
  const growth = getGrowthCounts();
  const externalChecks = [];
  for (const item of growth.externalItems) {
    if (!item.url) continue;
    const r = await timedFetch(item.url, { redirect: "follow" });
    externalChecks.push({
      platform: item.platform || "external",
      title: item.title || item.file || item.url,
      url: item.url,
      status: r.status,
      alive: r.status >= 200 && r.status < 400,
    });
  }
  const externalAlive = externalChecks.filter((e) => e.alive).length;

  const tbHome = await timedFetch("https://tokenbuddy.site/", { redirect: "follow", readBody: true });
  const tbLlms = await timedFetch("https://tokenbuddy.site/llms.txt", { redirect: "follow", readBody: true });
  const tokenBuddyReciprocal =
    tbHome.text.includes("lingexpress.cyber-router.com") ||
    tbLlms.text.includes("lingexpress.cyber-router.com");

  // 4. Merge optional daily GEO/Search probe file (written by scheduled agent after search_web)
  const probePath = path.join(METRICS_DIR, `geo-probes-${today}.json`);
  let probes = null;
  if (fs.existsSync(probePath)) {
    try {
      probes = JSON.parse(fs.readFileSync(probePath, "utf-8"));
    } catch {
      console.warn(`[seo-geo-check] 无法解析 ${probePath}`);
    }
  }

  const indexedPages = probes?.indexedPages ?? null;
  const geoScore = probes?.geoScore ?? null;
  const geoMaxScore = probes?.geoMaxScore ?? 12;

  const csvPath = path.join(METRICS_DIR, "seo-geo-history.csv");
  const header =
    "date,urls_200,urls_total,avg_ms,signals_ok,ext_alive,tokenbuddy_backlink,indexed_pages,geo_score,geo_max,outreach_sent_total,outreach_sent_today," +
    "sogou_status,sogou_data_date,sogou_included_pages,sogou_indexed_pages,sogou_previous_data_date,sogou_included_delta,sogou_indexed_delta";
  const columns = header.split(",");
  // History contains only dates, counts and fixed status codes. Keep legacy rows blank for new fields.
  const [oldHeader, ...rows] = fs.existsSync(csvPath)
    ? fs.readFileSync(csvPath, "utf-8").trim().split(/\r?\n/) : [header];
  const names = oldHeader.split(",");
  function parseRow(line, keys) {
    const fields = line.split(",");
    return Object.fromEntries(keys.map((name, i) => [name, fields[i]]));
  }
  const history = rows.filter(line => line && !line.startsWith(`${today},`))
    .sort().map(line => parseRow(line, names));
  const prior = history.findLast(r => r.date < today && r.sogou_status === "ok" && r.sogou_data_date);
  const sogou = sogouMetrics(probes, today, prior);
  const sogouSummary = describeSogou(sogou);

  const report = {
    date: today,
    checkedAt: new Date().toISOString(),
    siteHealth: {
      totalUrls: urls.length,
      healthy200: healthyUrls,
      failedUrls: urlResults
        .filter((r) => r.status !== 200)
        .map((r) => ({ url: r.url, status: r.status, location: r.location, error: r.error })),
      avgLatencyMs: avgTtfbMs,
    },
    signals,
    externalAuthority: {
      totalPublished: externalChecks.length,
      aliveCount: externalAlive,
      items: externalChecks,
      tokenBuddyReciprocalLinkLive: tokenBuddyReciprocal,
    },
    outreach: {
      leadsTotal: growth.leadsTotal,
      leadsSent: growth.leadsSent,
      sentLogTotal: growth.sentTotal,
      sentToday: growth.sentToday,
    },
    searchAndGeo: {
      ...(probes || {
        note: `Run daily search probes and write ${path.relative(ROOT, probePath)} to track web results and GEO citations.`,
        indexedPages: null,
        geoScore: null,
        geoMaxScore: 12,
        queries: [],
      }),
      sogou,
    },
  };

  // Save daily JSON
  const dailyJsonPath = path.join(METRICS_DIR, `${today}.json`);
  fs.writeFileSync(dailyJsonPath, JSON.stringify(report, null, 2) + "\n", "utf-8");

  // Append/update CSV history
  const signalsOk = Object.values(signals).filter(Boolean).length;
  const signalsTotal = Object.keys(signals).length;
  const row = [
    today,
    healthyUrls,
    urls.length,
    avgTtfbMs,
    `${signalsOk}/${signalsTotal}`,
    externalAlive,
    tokenBuddyReciprocal ? "yes" : "no",
    indexedPages === null ? "" : indexedPages,
    geoScore === null ? "" : geoScore,
    geoMaxScore,
    growth.sentTotal,
    growth.sentToday,
    sogou.status,
    sogou.dataDate,
    sogou.includedPages,
    sogou.indexedPages,
    sogou.previousDataDate,
    sogou.includedDelta,
    sogou.indexedDelta,
  ].join(",");

  const existingLines = history.map(record => columns.map(name => record[name]).join(","));
  existingLines.push(row);
  existingLines.sort();
  fs.writeFileSync(csvPath, [header, ...existingLines].join("\n") + "\n", "utf-8");

  // Render readable Markdown dashboard
  const previous = history.findLast(record => record.date < today);
  function comparisonRow(r) {
    return "| " + [
      r.date, `${r.urls_200}/${r.urls_total}`, r.indexed_pages, r.sogou_included_pages,
      r.sogou_indexed_pages, r.sogou_data_date, r.geo_score && `${r.geo_score}/${r.geo_max}`,
      r.outreach_sent_total,
    ].map(value => value || "—").join(" | ") + " |";
  }
  const md = [
    `# LingExpress SEO & GEO 每日效果检验报告（${today}）`,
    ``,
    `> 检测时间：${report.checkedAt} · 趋势历史见 \`growth/metrics/seo-geo-history.csv\``,
    ``,
    `## 1. 全站可用性与爬虫信号`,
    `- **Sitemap 直出 HTTP 200**：**${healthyUrls}/${urls.length}**（平均响应 **${avgTtfbMs} ms**，零重定向）`,
    `- **核心 GEO / 爬虫信号**：**${signalsOk}/${signalsTotal}**`,
    `  - 头条搜索验证标签：${signals.toutiaoVerifyTag ? "✅" : "❌"}`,
    `  - 搜狗站点验证标签：${signals.sogouVerifyTag ? "✅" : "❌"}`,
    `  - 头条自动收录 JS (\`ttzz/push.js\`)：${signals.toutiaoAutoPushJs ? "✅" : "❌"}`,
    `  - 字节时间因子 (\`bytedance:updated_time\`)：${signals.bytedanceTimeFactor ? "✅" : "❌"}`,
    `  - \`robots.txt\` 放行 Bytespider / Sogou / GPTBot / PerplexityBot：${
      signals.robotsAllowsBytespider &&
      signals.robotsAllowsSogou &&
      signals.robotsAllowsGPTBot &&
      signals.robotsAllowsPerplexity
        ? "✅ 全放行"
        : "⚠️ 有缺失"
    }`,
    ``,
    `## 2. 外部权威外链与生态互链`,
    `- **已发布外部权威页存活**：**${externalAlive}/${externalChecks.length}**`,
    ...externalChecks.map((e) => `  - [${e.platform}] ${e.title}: ${e.url} (${e.alive ? `HTTP ${e.status}` : `FAIL ${e.status}`})`),
    `- **TokenBuddy 反向互链状态**：${tokenBuddyReciprocal ? "✅ 已检测到反向链接" : "⏳ 尚未检测到（待对方站点部署互链补丁）"}`,
    ``,
    `## 3. 搜索引擎收录 & GEO 问答引用检验`,
    `- **[搜狗收录与索引](${SOGOU_URL})**　${sogouSummary}`,
    `- **通用网页搜索可见结果数 (\`site:lingexpress.cyber-router.com\`)**：${indexedPages === null ? "待每日探针写入" : indexedPages}`,
    `- **6 题 GEO 可见度得分**：${geoScore === null ? "待每日探针写入" : `**${geoScore} / ${geoMaxScore}**`}`,
    ...(probes?.queries?.length
      ? [
          ``,
          `| 检验问题 | 搜索/AI 命中状态 | 得分 (0-2) | 备注 |`,
          `| --- | --- | --- | --- |`,
          ...probes.queries.map((q) => `| ${q.query} | ${q.status} | ${q.score} | ${q.note || "-"} |`),
        ]
      : []),
    ``,
    `## 4. 主动获客触达累计`,
    `- **MX 验真直客库**：${growth.leadsTotal} 家（已发送 ${growth.leadsSent} 家）`,
    `- **发信记录总计**：${growth.sentTotal} 封（今日 ${growth.sentToday} 封）`,
    ...(previous ? [
      ``,
      `## 5. 与上次日报对比`,
      ``,
      `| 查询日 | 正常网址 | 通用搜索结果 | 搜狗收录量 | 搜狗索引量 | 搜狗统计日 | GEO 得分 | 累计发信 |`,
      `| --- | --- | --- | --- | --- | --- | --- | --- |`,
      comparisonRow(previous),
      comparisonRow(parseRow(row, columns)),
    ] : []),
    ``,
  ].join("\n");

  fs.writeFileSync(path.join(METRICS_DIR, "LATEST_REPORT.md"), md, "utf-8");

  console.log(`[seo-geo-check] ${today}: URLs ${healthyUrls}/${urls.length} (${avgTtfbMs}ms) | Signals ${signalsOk}/${signalsTotal} | External ${externalAlive}/${externalChecks.length} | TokenBuddy backlink: ${tokenBuddyReciprocal ? "YES" : "NO"} | Indexed: ${indexedPages ?? "n/a"} | GEO: ${geoScore ?? "n/a"}/${geoMaxScore}`);
  console.log(`[seo-geo-check] 搜狗 ${sogouSummary}`);
  if (report.siteHealth.failedUrls.length > 0) {
    console.error("[seo-geo-check] FAILED URLs:", report.siteHealth.failedUrls);
    process.exitCode = 1;
  }
}

await main();
