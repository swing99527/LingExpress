// Generate tracked KOL / partner / channel attribution links for LingExpress
const args = process.argv.slice(2);
const source = args[0] || "kol_partner";
const page = args[1] || "/network-check";
const campaign = args[2] || "2026q4";

const base = "https://lingexpress.cyber-router.com";
const normalizedPage = page.startsWith("/") ? page : `/${page}`;
const url = `${base}${normalizedPage}?utm_source=${encodeURIComponent(source)}&utm_medium=referral&utm_campaign=${encodeURIComponent(campaign)}`;
const directFormUrl = `${base}/#contact?source=${encodeURIComponent(source)}&utm_source=${encodeURIComponent(source)}&utm_medium=referral&utm_campaign=${encodeURIComponent(campaign)}`;

console.log("KOL / 渠道专属追踪链接已生成（表单自动记录归因并发送到邮箱）：");
console.log("  着陆页链接：", url);
console.log("  直达表单链：", directFormUrl);
