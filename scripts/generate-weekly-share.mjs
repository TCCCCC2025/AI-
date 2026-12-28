import { writeFile } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";

import { nationalWeeklyChanges, priorityRegionWeeklyChanges, previousWeeklyChanges, siteCutoff, weeklyChanges, weeklyPeriods } from "../app/policy-data.ts";
import { subsidyPolicies } from "../app/subsidy-data.ts";

export const WEEKLY_SHARE_PATH = path.resolve("public/weekly-share.txt");
export const PUBLIC_SITE_URL = "https://tccccc2025.github.io/AI-/";

function formatChineseDate(date) {
  const parts = date.split("-");
  return parts[0] + "年" + Number(parts[1]) + "月" + Number(parts[2]) + "日";
}

function officialSource(policy) {
  const policySource = policy.sources.find((source) =>
    ["official", "official_repost"].includes(source.sourceGrade) &&
    !/(申报入口|填报入口|政策兑现综合服务平台|科技项目统筹管理信息系统|公共服务平台|平台说明)/i.test(source.title),
  );
  return policySource ?? policy.sources.find((source) => source.sourceGrade === "official") ?? policy.sources[0];
}

function lastDate(value) {
  const matches = [...String(value).matchAll(/\d{4}-\d{2}-\d{2}/g)];
  return matches.length ? matches[matches.length - 1][0] : null;
}

function deadlineSortValue(policy) {
  const window = String(policy.applicationWindow);
  const dates = [...window.matchAll(/\d{4}-\d{2}-\d{2}/g)];
  if (dates.length < 2 && /常态化申领|持续开放|额度发完即止/.test(window)) return Number.POSITIVE_INFINITY;
  const end = lastDate(window);
  return end ? Date.parse(end + "T23:59:59Z") : Number.POSITIVE_INFINITY;
}

function recentClosedPolicies(policies, cutoffDate) {
  const cutoff = Date.parse(cutoffDate + "T00:00:00Z");
  const maxAge = 7 * 24 * 60 * 60 * 1000;
  return policies
    .filter((policy) => policy.status === "closed")
    .filter((policy) => {
      const end = lastDate(policy.applicationWindow);
      if (!end) return false;
      const age = cutoff - Date.parse(end + "T23:59:59Z");
      return age >= 0 && age <= maxAge;
    })
    .sort((a, b) => deadlineSortValue(b) - deadlineSortValue(a));
}

function plainUrlBlock(label, url) {
  return label + "：\n" + url;
}

function formatApplicationEntry(entry) {
  const text = String(entry);
  const urls = [...text.matchAll(/https?:\/\/[^\s，,；;。)）]+/g)]
    .map((match) => match[0].replace(/[，,；;。)）]+$/g, ""));
  if (!urls.length) return "申报入口：\n" + text;

  const remainder = text.replace(/https?:\/\/[^\s，,；;。)）]+/g, "")
    .replace(/或/g, " ")
    .replace(/[，,；;。()（）\s]+/g, " ")
    .trim();
  return ["申报入口：", ...urls, ...(remainder ? ["补充说明：" + remainder] : [])].join("\n");
}

function formatApplicationWindow(policy) {
  const directions = policy.supportDirections.join("、");
  const beneficiaries = policy.beneficiaries.slice(0, 3).join("、");
  const amount = (policy.amount || "待核").replace(/[。；;]+$/g, "");
  return policy.title + "：" + policy.applicationWindow + "；支持方向：" + directions + "；支持/金额：" + amount + "；适用对象：" + (beneficiaries || "待核") + "。";
}

function formatCurrentWindows(policies, cutoffDate) {
  const current = policies
    .filter((policy) => policy.status === "current" && (policy.region === "北京市级" || policy.region === "北京经开区" || policy.region.endsWith("区")))
    .filter((policy) => {
      const end = lastDate(policy.applicationWindow);
      return !end || end >= cutoffDate || /常态化申领|持续开放|额度发完即止/.test(policy.applicationWindow);
    })
    .sort((a, b) => deadlineSortValue(a) - deadlineSortValue(b));

  if (!current.length) return "本周暂无已核验的有效申报窗口";

  return current.flatMap((policy) => {
    const source = officialSource(policy);
    const blocks = [formatApplicationWindow(policy), plainUrlBlock("政策原文", source?.url ?? "待核")];
    if (policy.applicationUrl && !policy.applicationEntry) blocks.push(plainUrlBlock("申报入口", policy.applicationUrl));
    if (policy.applicationEntry) blocks.push(formatApplicationEntry(policy.applicationEntry));
    return blocks;
  }).join("\n\n");
}

function formatPolicyChanges(current, previous, periods) {
  const render = (items) => items.map((change) => [
    change.changeType + " " + change.title + "：" + change.detail,
    plainUrlBlock("政策原文", change.href ?? "待核"),
  ].join("\n")).join("\n\n");

  return [
    "本周（" + periods.current + "）北京已核验事项：",
    current.length ? render(current) : "本周无已核验重大变化。",
    "上周（" + periods.previous + "）北京已核验事项：",
    previous.length ? render(previous) : "上周无已核验重大变化。",
  ].join("\n\n");
}

function formatStatusReminders(policies, cutoffDate) {
  const closed = recentClosedPolicies(policies, cutoffDate)
    .filter((policy) => ["北京市级", "北京经开区"].includes(policy.region));
  if (!closed.length) return "";

  return [
    "状态提醒：",
    closed.map((policy) => policy.title + "（" + policy.applicationWindow + "）").join("、") + "本轮已截止，后续关注下一批通知。",
    closed.map((policy) => {
      const source = officialSource(policy);
      return policy.title + "政策原文：\n" + (source?.url ?? "待核");
    }).join("\n\n"),
  ].join("\n\n");
}

function changesInPeriod(changes, period) {
  const [start, end] = period.split("—");
  return changes.filter((change) => change.date >= start && change.date <= end);
}

function renderChanges(changes, locationLabel = "") {
  return changes.map((change) => [
    change.changeType + " " + change.title + "：" + change.detail + locationLabel,
    plainUrlBlock("政策原文", change.href ?? "待核"),
  ].join("\n")).join("\n\n");
}

function formatNationalObservations(national, periods) {
  const current = changesInPeriod(national, periods.current);
  const previous = changesInPeriod(national, periods.previous);
  if (!current.length && !previous.length) return "";
  return [
    "国家政策观察（本周）：",
    current.length ? renderChanges(current) : "本周无已核验国家层面新增或修订事项。",
    "国家政策观察（上周）：",
    previous.length ? renderChanges(previous) : "上周无已核验国家层面新增或修订事项。",
  ].join("\n\n");
}

function formatRegionalObservations(regional, periods) {
  const current = changesInPeriod(regional, periods.current);
  const previous = changesInPeriod(regional, periods.previous);
  if (!current.length && !previous.length) return "";
  const localNote = "以上事项仅适用于当地项目或主体，不作为北京申报依据。";
  return [
    "外省市政策观察（本周）：",
    current.length ? renderChanges(current, localNote) : "本周无已核验外省市新增或修订事项。",
    "外省市政策观察（上周）：",
    previous.length ? renderChanges(previous, localNote) : "上周无已核验外省市新增或修订事项。",
  ].join("\n\n");
}

export function formatWeeklyShare({ cutoff = siteCutoff, periods = weeklyPeriods, weekly = weeklyChanges, previous = previousWeeklyChanges, national = nationalWeeklyChanges, regional = priorityRegionWeeklyChanges, subsidies = subsidyPolicies, includeRegional = true } = {}) {
  const sections = [
    "【北京 AI 政策情报周更新｜" + formatChineseDate(cutoff.date) + "】",
    weekly.length
      ? "本周（" + periods.current + "）北京范围内有新的官方核验政策变化，以下为当前仍可行动的申报窗口及近期重点变化。"
      : "本周（" + periods.current + "）未发现北京范围内经官方核验的重大新增政策，以下为当前仍可行动的申报窗口及近期重点变化。",
    "本周申报窗口：",
    formatCurrentWindows(subsidies, cutoff.date),
    "政策更新：",
    formatPolicyChanges(weekly, previous, periods),
  ];

  const status = formatStatusReminders(subsidies, cutoff.date);
  if (status) sections.push(status);

  const nationalText = formatNationalObservations(national, periods);
  if (nationalText) sections.push(nationalText);

  const regionalText = includeRegional ? formatRegionalObservations(regional, periods) : "";
  if (regionalText) sections.push(regionalText);

  sections.push("完整政策、申报入口和核验依据：", PUBLIC_SITE_URL);
  return sections.join("\n\n").trim() + "\n";
}

export async function generateWeeklyShare(options = {}) {
  const output = formatWeeklyShare(options);
  await writeFile(WEEKLY_SHARE_PATH, output, "utf8");
  return { path: WEEKLY_SHARE_PATH, output };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const result = await generateWeeklyShare();
  console.log("Weekly share summary generated: " + result.path);
}
