import assert from "node:assert/strict";
import test from "node:test";
import { describeSogou, sogouMetrics } from "./sogou-index.mjs";

const today = "2026-12-23";
const input = {
  site: "lingexpress.cyber-router.com", status: "ok", dataDate: "2026-12-22",
  includedPages: 5, indexedPages: 0,
};
const previous = {
  sogou_data_date: "2026-12-20", sogou_included_pages: "0", sogou_indexed_pages: "2",
};
const measure = (overrides, prior = previous) =>
  sogouMetrics({ date: today, indexedPages: 19, sogou: { ...input, ...overrides } }, today, prior);

test("uses the two official counts and preserves real zeros", () => {
  const s = measure({});
  assert.equal(s.includedDelta, 5);
  assert.equal(s.indexedDelta, -2);
  assert.match(describeSogou(s), /收录量 5（\+5）.*索引量 0（-2）.*2026-12-20/);
  assert.match(describeSogou(measure({}, null)), /首次/);
});

test("never substitutes web search or previous values for missing observations", () => {
  for (const status of ["no_data", "login_required", "unavailable"]) {
    const s = measure({ status });
    assert.equal(s.status, status);
    assert.deepEqual([s.dataDate, s.includedPages, s.indexedPages, s.includedDelta, s.indexedDelta],
      [null, null, null, null, null]);
  }
  assert.equal(sogouMetrics({ indexedPages: 19 }, today).status, "not_checked");
  assert.equal(measure({ includedPages: null }).includedDelta, null);
  assert.equal(measure({}, { ...previous, sogou_indexed_pages: "" }).indexedDelta, null);
});

test("repeated and older dates do not imply zero growth", () => {
  for (const dataDate of ["2026-12-20", "2026-12-19"]) {
    const s = measure({ dataDate });
    assert.equal(s.includedDelta, null);
    assert.equal(s.indexedDelta, null);
    assert.match(describeSogou(s), /未更新|早于/);
  }
});

test("rejects mismatched site, invalid dates and invalid counts", () => {
  for (const overrides of [
    { site: "cyber-router.com" }, { dataDate: "2026-02-30" }, { dataDate: "2026-12-24" },
    { includedPages: -1 }, { indexedPages: "0" }, { indexedPages: null, includedPages: null },
  ]) assert.equal(measure(overrides).status, "invalid");
  assert.equal(sogouMetrics({ date: "2026-12-22", sogou: input }, today).status, "invalid");
});
