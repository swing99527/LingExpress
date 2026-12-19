import fs from "node:fs";
import path from "node:path";

const args = process.argv.slice(2);
const isSend = args.includes("--send");
const batchArgIdx = args.indexOf("--batch");
const batchFile =
  batchArgIdx !== -1 && args[batchArgIdx + 1]
    ? path.resolve(process.cwd(), args[batchArgIdx + 1])
    : findLatestBatch();

const SENT_LOG_PATH = path.resolve(process.cwd(), "growth/sent-log.json");
const DAILY_CAP = 15;
const FROM_EMAIL = process.env.OUTREACH_FROM || "LingExpress <lingexpress@cyber-router.com>";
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

async function sendViaProvider({ to, subject, text }) {
  const footer =
    "\n\n---\nLingExpress 灵思跨境专线 | https://lingexpress.cyber-router.com/\n商务邮箱：lingexpress@cyber-router.com | 客服 QQ：258368913\n如本封合作/诊断信息打扰到您，请直接回复“退订 / Unsubscribe”，我们将立即把贵司邮箱移出联系名单。";
  const bodyText = text.trim() + footer;

  if (process.env.RESEND_API_KEY) {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: FROM_EMAIL,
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
    "No email provider API key configured. Set RESEND_API_KEY or BREVO_API_KEY to send live emails."
  );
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

console.log(
  `[outreach] Batch: ${path.basename(batchFile)} | Total: ${batch.length} | Eligible unsent: ${queue.length} | Daily quota remaining: ${remainingQuota}`
);

if (!isSend) {
  console.log("[outreach] DRY-RUN mode (pass --send with RESEND_API_KEY or BREVO_API_KEY to deliver):");
  for (const item of queue) {
    console.log(`  -> ${item.company} <${item.email}> | Subject: ${item.subject}`);
  }
  process.exit(0);
}

if (!process.env.RESEND_API_KEY && !process.env.BREVO_API_KEY) {
  console.error(
    "[outreach] Refusing to send: neither RESEND_API_KEY nor BREVO_API_KEY is set."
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
    await sleep(3000);
  } catch (err) {
    console.error(`[outreach] FAILED -> ${item.company} <${item.email}>: ${err.message}`);
  }
}

console.log(`[outreach] Completed. Delivered ${delivered}/${queue.length} email(s).`);
