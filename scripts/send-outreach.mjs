import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import nodemailer from "nodemailer";

// Load local .env if present (gitignored), with fallback to main repo .env in git worktrees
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
const DAILY_CAP = Number(process.env.OUTREACH_DAILY_CAP || 25);
const PER_ACCOUNT_CAP = Number(process.env.OUTREACH_PER_ACCOUNT_CAP || 25);
const MIN_DELAY_MS = Number(process.env.OUTREACH_MIN_DELAY_MS || 12000);
const MAX_DELAY_MS = Number(process.env.OUTREACH_MAX_DELAY_MS || 25000);
const REPLY_TO = process.env.OUTREACH_REPLY_TO || "lingexpress@cyber-router.com";

function findLatestBatch() {
  const dir = path.resolve(process.cwd(), "growth/outreach");
  if (!fs.existsSync(dir)) return null;
  const files = fs
    .readdirSync(dir)
    .filter((f) => /-batch\d*\.json$/.test(f))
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

function randomDelayMs() {
  const min = Math.max(3000, MIN_DELAY_MS);
  const max = Math.max(min, MAX_DELAY_MS);
  return Math.floor(min + Math.random() * (max - min));
}

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

function buildSmtpConfig(user, pass, explicitHost = "", explicitPort = 0) {
  const u = (user || "").trim();
  const p = (pass || "").trim();
  if (!u || !p) return null;

  let host = (explicitHost || "").trim();
  let port = Number(explicitPort || 0);

  if (!host) {
    const domain = (u.split("@")[1] || "").toLowerCase();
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
    host = preset ? preset.host : `smtp.${domain}`;
    port = port || (preset ? preset.port : 465);
  }
  if (!port) port = 465;
  const secure = port === 465;
  return { host, port, secure, user: u, pass: p };
}

function resolveSmtpAccounts() {
  const accounts = [];
  const primary = buildSmtpConfig(
    process.env.SMTP_USER,
    process.env.SMTP_PASS,
    process.env.SMTP_HOST,
    process.env.SMTP_PORT
  );
  if (primary) accounts.push(primary);

  for (let i = 2; i <= 5; i++) {
    const extra = buildSmtpConfig(
      process.env[`SMTP_USER_${i}`],
      process.env[`SMTP_PASS_${i}`],
      process.env[`SMTP_HOST_${i}`],
      process.env[`SMTP_PORT_${i}`]
    );
    if (extra) accounts.push(extra);
  }
  return accounts;
}

const smtpAccounts = resolveSmtpAccounts();
const transporters = new Map();

function getTransporter(acct) {
  const key = `${acct.host}:${acct.port}:${acct.user}`;
  if (!transporters.has(key)) {
    transporters.set(
      key,
      nodemailer.createTransport({
        host: acct.host,
        port: acct.port,
        secure: acct.secure,
        auth: { user: acct.user, pass: acct.pass },
      })
    );
  }
  return transporters.get(key);
}

async function sendViaProvider({ to, subject, text, account }) {
  const footer =
    "\n\n---\nLingExpress 灵思跨境专线 | https://lingexpress.cyber-router.com/\n商务邮箱：lingexpress@cyber-router.com | 客服 QQ：258368913\n如本封邮件打扰到您，请直接回复“退订 / Unsubscribe”，我们将立即把贵司邮箱移出联系名单。";
  const bodyText = text.trim() + footer;

  if (account) {
    const transporter = getTransporter(account);
    const fromHeader =
      process.env.OUTREACH_FROM || `"LingExpress 灵思跨境专线" <${account.user}>`;
    const info = await transporter.sendMail({
      from: fromHeader,
      to,
      replyTo: REPLY_TO,
      subject,
      text: bodyText,
    });
    return {
      provider: `smtp:${account.host}`,
      sender: account.user,
      data: { messageId: info.messageId },
    };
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
    return { provider: "resend", sender: apiFrom, data: await res.json() };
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
    return { provider: "brevo", sender: REPLY_TO, data: await res.json() };
  }

  throw new Error(
    "No sender configured. Set SMTP_USER + SMTP_PASS (and optional SMTP_USER_2/SMTP_PASS_2) or RESEND_API_KEY / BREVO_API_KEY."
  );
}

const hasConfiguredSender = Boolean(
  smtpAccounts.length > 0 || process.env.RESEND_API_KEY || process.env.BREVO_API_KEY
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
    text: `这是一封来自 LingExpress 发信脚本的自测邮件。\n\n发信时间：${new Date().toISOString()}\n已配置 SMTP 账号数：${smtpAccounts.length}\n回复地址（Reply-To）：${REPLY_TO}`,
    account: smtpAccounts[0] || null,
  });
  console.log(`[outreach] TEST SENT (${res.provider} as ${res.sender}) -> ${target}`, res.data);
  process.exit(0);
}

if (!batchFile || !fs.existsSync(batchFile)) {
  console.error("[outreach] No batch file found in growth/outreach/*-batch*.json");
  process.exit(1);
}

const batch = JSON.parse(fs.readFileSync(batchFile, "utf-8"));
const log = loadSentLog();
const alreadySent = new Set(log.sent.map((x) => x.email.toLowerCase()));

const today = new Date().toISOString().slice(0, 10);
const sentTodayEntries = log.sent.filter((x) => x.sentAt.startsWith(today));
const totalCap =
  smtpAccounts.length > 1
    ? Math.max(DAILY_CAP, smtpAccounts.length * PER_ACCOUNT_CAP)
    : DAILY_CAP;
const remainingQuota = Math.max(0, totalCap - sentTodayEntries.length);

const queue = batch
  .filter((item) => item.email && !alreadySent.has(item.email.toLowerCase()))
  .slice(0, remainingQuota);

console.log(
  `[outreach] Batch: ${path.basename(batchFile)} | Total: ${batch.length} | Eligible unsent: ${queue.length} | Daily cap: ${totalCap} (sent today: ${sentTodayEntries.length}, remaining: ${remainingQuota}) | Delay: ${Math.round(MIN_DELAY_MS / 1000)}-${Math.round(MAX_DELAY_MS / 1000)}s | Senders: ${
    smtpAccounts.length
      ? smtpAccounts.map((a) => `${a.user}@${a.host}`).join(", ")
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
  console.error("[outreach] Refusing to send: no sender configured in .env or environment.");
  process.exit(2);
}

let delivered = 0;
for (let idx = 0; idx < queue.length; idx++) {
  const item = queue[idx];
  const account = smtpAccounts.length ? smtpAccounts[idx % smtpAccounts.length] : null;
  try {
    const result = await sendViaProvider({
      to: item.email,
      subject: item.subject,
      text: item.body,
      account,
    });
    log.sent.push({
      company: item.company,
      email: item.email.toLowerCase(),
      subject: item.subject,
      provider: result.provider,
      sender: result.sender,
      sentAt: new Date().toISOString(),
    });
    saveSentLog(log);
    delivered += 1;
    console.log(
      `[outreach] SENT (${result.provider} via ${result.sender}) -> ${item.company} <${item.email}>`
    );
    if (idx < queue.length - 1) {
      const waitMs = randomDelayMs();
      console.log(`[outreach] Waiting ${(waitMs / 1000).toFixed(1)}s before next email...`);
      await sleep(waitMs);
    }
  } catch (err) {
    console.error(`[outreach] FAILED -> ${item.company} <${item.email}>: ${err.message}`);
  }
}

console.log(`[outreach] Completed. Delivered ${delivered}/${queue.length} email(s).`);
