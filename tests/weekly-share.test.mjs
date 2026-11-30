import assert from "node:assert/strict";
import test from "node:test";
import { formatWeeklyShare } from "../scripts/generate-weekly-share.mjs";
import { priorityRegionWeeklyChanges, previousWeeklyChanges, siteCutoff, weeklyChanges, weeklyPeriods } from "../app/policy-data.ts";
import { subsidyPolicies } from "../app/subsidy-data.ts";

test("generates a WeChat-copyable summary with plain URLs", () => {
  const output = formatWeeklyShare({
    cutoff: siteCutoff,
    periods: weeklyPeriods,
    weekly: weeklyChanges,
    previous: previousWeeklyChanges,
    regional: priorityRegionWeeklyChanges,
    subsidies: subsidyPolicies,
  });

  assert.match(output, /【北京 AI 政策情报周更新｜2026年11月30日】/);
  assert.match(output, /本周（2026-11-23—2026-11-29）北京范围内有新的官方核验政策变化/);
  assert.match(output, /本周（2026-11-23—2026-11-29）北京已核验事项/);
  assert.match(output, /上周（2026-11-16—2026-11-22）北京已核验事项/);
  assert.match(output, /https:\/\/jxj\.beijing\.gov\.cn\/zwgk\/2024zcwj\/202607\/t20260730_4801241\.html/);
  assert.match(output, /申报入口：\nhttps:\/\/zhengce\.beijing\.gov\.cn/);
  assert.match(output, /https:\/\/zhengce\.beijing\.gov\.cn\nhttps:\/\/zcdx\.kfqgw\.beijing\.gov\.cn/);
  assert.match(output, /liqi@jxj\.beijing\.gov\.cn/);
  assert.doesNotMatch(output, /海珠区|江苏省2026年模型券|上海市征集/);
  assert.doesNotMatch(output, /\]\(/);
  assert.doesNotMatch(output, /`/);
  for (const line of output.split("\n")) {
    if (line.includes("https://")) assert.match(line, /^https:\/\//);
    if (line.startsWith("https://")) assert.doesNotMatch(line, /[，。；：）》)]+$/);
  }
});

test("includes the current-week verified change", () => {
  const output = formatWeeklyShare({
    cutoff: siteCutoff,
    periods: weeklyPeriods,
    weekly: weeklyChanges,
    previous: previousWeeklyChanges,
    regional: [],
    subsidies: subsidyPolicies,
  });

  assert.ok(output.includes("北京市第一批可信数据空间创新发展试点"));
  assert.ok(output.includes("数字经济发展“十五五”行动计划"));
  assert.ok(output.includes("赋能人工智能创新发展的若干意见"));
  assert.ok(output.includes("分布式数字身份互通互认应用规定"));
  assert.ok(output.includes("人工智能产业交流活动支持申报"));
});
