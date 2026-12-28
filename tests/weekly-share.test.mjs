import assert from "node:assert/strict";
import test from "node:test";
import { formatWeeklyShare } from "../scripts/generate-weekly-share.mjs";
import { nationalWeeklyChanges, priorityRegionWeeklyChanges, previousWeeklyChanges, siteCutoff, weeklyChanges, weeklyPeriods } from "../app/policy-data.ts";
import { subsidyPolicies } from "../app/subsidy-data.ts";

test("generates a WeChat-copyable summary with plain URLs", () => {
  const output = formatWeeklyShare({
    cutoff: siteCutoff,
    periods: weeklyPeriods,
    weekly: weeklyChanges,
    previous: previousWeeklyChanges,
    national: nationalWeeklyChanges,
    regional: priorityRegionWeeklyChanges,
    subsidies: subsidyPolicies,
  });

  assert.match(output, /【北京 AI 政策情报周更新｜2026年12月28日】/);
  assert.match(output, /本周（2026-12-21—2026-12-27）北京范围内有新的官方核验政策变化/);
  assert.match(output, /本周（2026-12-21—2026-12-27）北京已核验事项/);
  assert.match(output, /上周（2026-12-14—2026-12-20）北京已核验事项/);
  assert.match(output, /https:\/\/www\.beijing\.gov\.cn\/zhengce\/zhengcefagui\/202612\/t20261223_5012917\.html/);
  assert.match(output, /申报入口：\nhttps:\/\/zhengce\.beijing\.gov\.cn/);
  assert.ok(output.includes("https://zhengce.beijing.gov.cn"));
  assert.doesNotMatch(output, /申报入口：\nhttps:\/\/zcdx\.kfqgw\.beijing\.gov\.cn/);
  assert.doesNotMatch(output, /申报入口：\nliqi@jxj\.beijing\.gov\.cn/);
  assert.match(output, /丰台区支持人工智能OPC创新发展若干措施/);
  assert.match(output, /平谷区支持信息软件服务业科技创新发展资金第二批项目申报/);
  assert.match(output, /国家发展改革委、国家数据局关于开展数据赋能服务业扩能提质行动/);
  assert.match(output, /上海市OPC创新创业生态实施意见及配套措施/);
  assert.doesNotMatch(output, /\]\(/);
  assert.doesNotMatch(output, /`/);
  const currentUpdates = output.split("本周（2026-12-21—2026-12-27）北京已核验事项：")[1]
    .split("上周（2026-12-14—2026-12-20）北京已核验事项：")[0];
  assert.ok(currentUpdates);
  assert.doesNotMatch(currentUpdates, /国家发展改革委、国家数据局关于开展数据赋能服务业扩能提质行动/);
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
    national: nationalWeeklyChanges,
    regional: [],
    subsidies: subsidyPolicies,
  });

  assert.ok(output.includes("北京市第四批人工智能高质量数据集需求清单公开征集建设单位"));
  assert.ok(output.includes("北京市智慧城市场景创新需求清单（第七批）揭榜"));
  assert.ok(output.includes("国家人形机器人产业标准体系建设指南"));
  assert.ok(output.includes("国家政策观察（本周）"));
  assert.ok(output.includes("国家政策观察（上周）"));
  assert.ok(output.includes("北京市绿色低碳先进技术"));
  assert.ok(output.includes("国家发展改革委、国家数据局关于开展数据赋能服务业扩能提质行动"));
});
