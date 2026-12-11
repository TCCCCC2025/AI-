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

  assert.match(output, /【北京 AI 政策情报周更新｜2026年12月11日】/);
  assert.match(output, /本周（2026-11-30—2026-12-06）北京范围内有新的官方核验政策变化/);
  assert.match(output, /本周（2026-11-30—2026-12-06）北京已核验事项/);
  assert.match(output, /上周（2026-11-23—2026-11-29）北京已核验事项/);
  assert.match(output, /https:\/\/jxj\.beijing\.gov\.cn\/zwgk\/2024zcwj\/202607\/t20260730_4801241\.html/);
  assert.match(output, /申报入口：\nhttps:\/\/zhengce\.beijing\.gov\.cn/);
  assert.ok(output.includes("https://zhengce.beijing.gov.cn"));
  assert.doesNotMatch(output, /申报入口：\nhttps:\/\/zcdx\.kfqgw\.beijing\.gov\.cn/);
  assert.doesNotMatch(output, /申报入口：\nliqi@jxj\.beijing\.gov\.cn/);
  assert.match(output, /南京市人工智能数据券/);
  assert.match(output, /江苏泰州发布Token券、语料券和模型券支持政策/);
  assert.doesNotMatch(output, /海珠区|江苏省2026年模型券|上海市征集/);
  assert.doesNotMatch(output, /\]\(/);
  assert.doesNotMatch(output, /`/);
  const currentUpdates = output.split("本周（2026-11-30—2026-12-06）北京已核验事项：")[1]
    .split("上周（2026-11-23—2026-11-29）北京已核验事项：")[0];
  assert.ok(currentUpdates);
  assert.doesNotMatch(currentUpdates, /国家新一代人工智能重大专项2027年度第一批公开项目申报指南/);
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

  assert.ok(output.includes("北京市高精尖产业数据高质量发展行动计划"));
  assert.ok(output.includes("人工智能+城市治理"));
  assert.ok(output.includes("规范互联网数据中心业务计费管理"));
  assert.ok(output.includes("国家科技重大专项2027年度第一批"));
  assert.ok(output.includes("国家数据局数据规则赋能人工智能创新发展意见征求意见"));
  assert.ok(output.includes("智能机器人创新产品"));
});
