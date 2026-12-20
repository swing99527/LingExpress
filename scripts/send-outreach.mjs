import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import nodemailer from "nodemailer";

// Load local .env if present (gitignored) without overwriting explicit process.env
// In git worktrees, fall back to the main repository checkout's .env if absent locally.
function resolveEnvPath() {
  const localEnv = path.resolve(process.cwd(), ".env");
  if (fs.existsSync(localEnv)) return localEnv;
  try {
    const commonDir = execFileSync("git", ["rev-parse", "--git-common-dir"], {
      encoding: "utf-8",
      stdio: ["ignore", "pipe", "ignore"],
    }).trim();
    if (commonDir) {
      const mainRepoEnv = path.resolve(process.cwd(), commonDir, "..", ".env");
      if (fs.existsSync(mainRepoEnv)) return mainRepoEnv;
    }
  } catch {}
  return null;
}

function loadLocalEnv() {
  const envPath = resolveEnvPath();
  if (!envPath) return;
  const lines = fs.readFileSync(envPath, "utf-8").split(/\r?\n/);
  for (const raw of lines) {
    const line = raw.trim();
    if (!line || line.startsWith("#")) continue;
    const eq = line.indexOf("=");
    if (eq === -1) continue;
    const key = line.slice(0, eq).trim();
    let val = line.slice(eq + 1).trim();
    if (
      (val.startsWith('"') && val.endsWith('"')) ||
      (val.startsWith("'") && val.endsWith("'"))
    ) {
      val = val.slice(1, -1);
    }
    if (key && !(key in process.env)) {
      process.env[key] = val;
    }
  }
}

loadLocalEnv();

const args = process.argv.slice(2);
const isSend = args.includes("--send");
const isTestSelf = args.includes("--test-self");
const batchArgIdx = args.indexOf("--batch");
const batchFile =
  batchArgIdx !== -1 && args[batchArgIdx + 1]
    ? path.resolve(process.cwd(), args[batchArgIdx + 1])
    : findLatestBatch();

const SENT_LOG_PATH = path.resolve(process.cwd(), "growth/sent-log.json");
const DAILY_CAP = 15;
const REPLY_TO = process.env.OUTREACH_REPLY_TO || "lingexpress@cyber-router.com";

function findLatestBatch() {
  const dir = path.resolve(process.cwd(), "growth/outreach");
  if (!fs.existsSync(dir)) return null;
  const files = fs
    .readdirSync(dir)
    .filter((f) => f.endsWith("-batch.json"))
    .sort()
    .reverse();
  return files.length ? path.join(dir, files[0]) : null;
}

function loadSentLog() {
  if (!fs.existsSync(SENT_LOG_PATH)) return { sent: [] };
  return JSON.parse(fs.readFileSync(SENT_LOG_PATH, "utf-8"));
}

function saveSentLog(log) {
  fs.mkdirSync(path.dirname(SENT_LOG_PATH), { recursive: true });
  fs.writeFileSync(SENT_LOG_PATH, JSON.stringify(log, null, 2) + "\n", "utf-8");
}

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

function resolveSmtpConfig() {
  const user = (process.env.SMTP_USER || "").trim();
  const pass = (process.env.SMTP_PASS || "").trim();
  if (!user || !pass) return null;

  let host = (process.env.SMTP_HOST || "").trim();
  let port = Number(process.env.SMTP_PORT || 0);

  if (!host) {
    const domain = (user.split("@")[1] || "").toLowerCase();
    const presets = {
      "qq.com": { host: "smtp.qq.com", port: 465 },
      "foxmail.com": { host: "smtp.qq.com", port: 465 },
      "163.com": { host: "smtp.163.com", port: 465 },
      "126.com": { host: "smtp.126.com", port: 465 },
      "gmail.com": { host: "smtp.gmail.com", port: 465 },
      "googlemail.com": { host: "smtp.gmail.com", port: 465 },
      "exmail.qq.com": { host: "smtp.exmail.qq.com", port: 465 },
      "feishu.cn": { host: "smtp.feishu.cn", port: 465 },
    };
    const preset = presets[domain];
    if (preset) {
      host = preset.host;
      port = port || preset.port;
    } else {
      host = `smtp.${domain}`;
      port = port || 465;
    }
  }
  if (!port) port = 465;
  const secure = process.env.SMTP_SECURE
    ? process.env.SMTP_SECURE === "true"
    : port === 465;

  return { host, port, secure, user, pass };
}

let cachedTransporter = null;

async function sendViaProvider({ to, subject, text }) {
  const footer =
    "\n\n---\nLingExpress 灵思跨境专线 | https://lingexpress.cyber-router.com/\n商务邮箱：lingexpress@cyber-router.com | 客服 QQ：258368913\n如本封邮件打扰到您，请直接回复“退订 / Unsubscribe”，我们将立即把贵司邮箱移出联系名单。";
  const bodyText = text.trim() + footer;

  const smtp = resolveSmtpConfig();
  if (smtp) {
    if (!cachedTransporter) {
      cachedTransporter = nodemailer.createTransport({
        host: smtp.host,
        port: smtp.port,
        secure: smtp.secure,
        auth: { user: smtp.user, pass: smtp.pass },
      });
    }
    const fromHeader =
      process.env.OUTREACH_FROM || `"LingExpress 灵思跨境专线" <${smtp.user}>`;
    const info = await cachedTransporter.sendMail({
      from: fromHeader,
      to,
      replyTo: REPLY_TO,
      subject,
      text: bodyText,
    });
    return { provider: `smtp:${smtp.host}`, data: { messageId: info.messageId } };
  }

  const apiFrom =
    process.env.OUTREACH_FROM || "LingExpress <lingexpress@cyber-router.com>";

  if (process.env.RESEND_API_KEY) {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: apiFrom,
        to: [to],
        reply_to: REPLY_TO,
        subject,
        text: bodyText,
      }),
    });
    if (!res.ok) throw new Error(`Resend HTTP ${res.status}: ${await res.text()}`);
    return { provider: "resend", data: await res.json() };
  }

  if (process.env.BREVO_API_KEY) {
    const res = await fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      headers: {
        "api-key": process.env.BREVO_API_KEY,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        sender: { name: "LingExpress 灵思跨境专线", email: REPLY_TO },
        to: [{ email: to }],
        replyTo: { email: REPLY_TO },
        subject,
        textContent: bodyText,
      }),
    });
    if (!res.ok) throw new Error(`Brevo HTTP ${res.status}: ${await res.text()}`);
    return { provider: "brevo", data: await res.json() };
  }

  throw new Error(
    "No sender configured. Set SMTP_USER + SMTP_PASS (or RESEND_API_KEY / BREVO_API_KEY) in .env or environment."
  );
}

const hasConfiguredSender = Boolean(
  resolveSmtpConfig() || process.env.RESEND_API_KEY || process.env.BREVO_API_KEY
);

if (isTestSelf) {
  if (!hasConfiguredSender) {
    console.error("[outreach] No SMTP or API sender configured for --test-self.");
    process.exit(2);
  }
  const target = process.env.TEST_TO || REPLY_TO;
  const res = await sendViaProvider({
    to: target,
    subject: "[自测通过] LingExpress 自动发信通道测试邮件",
    text: `这是一封来自 LingExpress 发信脚本的自测邮件。\n\n发信时间：${new Date().toISOString()}\n回复地址（Reply-To）：${REPLY_TO}\n\n收到此邮件说明您的 SMTP/API 发信通道、中文编码与回复路由均已正常工作。`,
  });
  console.log(`[outreach] TEST SENT (${res.provider}) -> ${target}`, res.data);
  process.exit(0);
}

if (!batchFile || !fs.existsSync(batchFile)) {
  console.error("[outreach] No batch file found in growth/outreach/*-batch.json");
  process.exit(1);
}

const batch = JSON.parse(fs.readFileSync(batchFile, "utf-8"));
const log = loadSentLog();
const alreadySent = new Set(log.sent.map((x) => x.email.toLowerCase()));

const today = new Date().toISOString().slice(0, 10);
const sentToday = log.sent.filter((x) => x.sentAt.startsWith(today)).length;
const remainingQuota = Math.max(0, DAILY_CAP - sentToday);

const queue = batch
  .filter((item) => item.email && !alreadySent.has(item.email.toLowerCase()))
  .slice(0, remainingQuota);

const smtpInfo = resolveSmtpConfig();
console.log(
  `[outreach] Batch: ${path.basename(batchFile)} | Total: ${batch.length} | Eligible unsent: ${queue.length} | Daily quota remaining: ${remainingQuota} | Sender: ${
    smtpInfo
      ? `SMTP(${smtpInfo.host}:${smtpInfo.port} as ${smtpInfo.user})`
      : process.env.RESEND_API_KEY
      ? "Resend"
      : process.env.BREVO_API_KEY
      ? "Brevo"
      : "NOT_CONFIGURED"
  }`
);

if (!isSend) {
  console.log("[outreach] DRY-RUN mode (pass --send to deliver live):");
  for (const item of queue) {
    console.log(`  -> ${item.company} <${item.email}> | Subject: ${item.subject}`);
  }
  process.exit(0);
}

if (!hasConfiguredSender) {
  console.error(
    "[outreach] Refusing to send: configure SMTP_USER + SMTP_PASS (or RESEND_API_KEY / BREVO_API_KEY) in .env first."
  );
  process.exit(2);
}

let delivered = 0;
for (const item of queue) {
  try {
    const result = await sendViaProvider({
      to: item.email,
      subject: item.subject,
      text: item.body,
    });
    log.sent.push({
      company: item.company,
      email: item.email.toLowerCase(),
      subject: item.subject,
      provider: result.provider,
      sentAt: new Date().toISOString(),
    });
    saveSentLog(log);
    delivered += 1;
    console.log(`[outreach] SENT (${result.provider}) -> ${item.company} <${item.email}>`);
    await sleep(5000);
  } catch (err) {
    console.error(`[outreach] FAILED -> ${item.company} <${item.email}>: ${err.message}`);
  }
}

console.log(`[outreach] Completed. Delivered ${delivered}/${queue.length} email(s).`);
