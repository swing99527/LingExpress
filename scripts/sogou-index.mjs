const SITE = "lingexpress.cyber-router.com";
export const SOGOU_URL = "https://zhanzhang.sogou.com/index.php/analysis/index";

const missing = {
  no_data: "后台暂未提供收录和索引数据",
  login_required: "搜狗资源平台需要重新登录",
  unavailable: "未能读取后台统计",
  not_checked: "本次未查询",
  invalid: "站点、日期或数量校验失败",
};

function validDate(value, today) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value) || value > today) return false;
  const date = new Date(value + "T00:00:00Z");
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

const isCount = (n) => Number.isSafeInteger(n) && n >= 0;

// The probe date is the observation day. The date on Sogou's chart can lag behind it.
export function sogouMetrics(probe, today, previous) {
  const empty = (status) => ({
    site: SITE, source: SOGOU_URL, status, dataDate: null,
    includedPages: null, indexedPages: null, previousDataDate: null,
    includedDelta: null, indexedDelta: null,
  });
  const input = probe?.sogou;
  if (!input) return empty("not_checked");
  if (probe.date !== today || input.site !== SITE) return empty("invalid");
  const { status, dataDate, includedPages, indexedPages } = input;
  if (status !== "ok") return empty(typeof status === "string" && Object.hasOwn(missing, status) ? status : "invalid");
  const counts = [includedPages, indexedPages];
  if (!validDate(dataDate, today) || !counts.some(isCount) ||
      !counts.every(n => n === null || isCount(n))) return empty("invalid");

  const result = { ...empty("ok"), dataDate, includedPages, indexedPages };
  if (!previous) return result;
  result.previousDataDate = previous.sogou_data_date;
  // A repeated snapshot isn't a new day with zero growth.
  if (dataDate <= result.previousDataDate) return result;
  const delta = (current, prior) =>
    current !== null && /^\d+$/.test(prior) && isCount(Number(prior)) ? current - Number(prior) : null;
  result.includedDelta = delta(includedPages, previous.sogou_included_pages);
  result.indexedDelta = delta(indexedPages, previous.sogou_indexed_pages);
  return result;
}

export function describeSogou(s) {
  if (s.status !== "ok") return missing[s.status];
  const change = n => n === null ? "" : `（${n > 0 ? "+" : ""}${n}）`;
  const summary = `统计日期 ${s.dataDate}，收录量 ${s.includedPages ?? "—"}${change(s.includedDelta)}，索引量 ${s.indexedPages ?? "—"}${change(s.indexedDelta)}`;
  if (!s.previousDataDate) return summary + "，首次取得有效数据";
  if (s.dataDate === s.previousDataDate) return summary + "，统计日期未更新";
  if (s.dataDate < s.previousDataDate) return summary + "，统计日期早于上次，不计算变化";
  return summary + `，与 ${s.previousDataDate} 对比`;
}
