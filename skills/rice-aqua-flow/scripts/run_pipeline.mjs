#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import process from "node:process";
import {
  normalizeRows,
  parseCSV,
  runAnalysis,
  validateDataset,
} from "./flow-core.mjs";

function parseArgs(argv) {
  const args = {};
  for (let index = 0; index < argv.length; index += 1) {
    const token = argv[index];
    if (!token.startsWith("--")) continue;
    const key = token.slice(2);
    const value = argv[index + 1];
    if (!value || value.startsWith("--")) throw new Error(`参数 --${key} 缺少值`);
    args[key] = value;
    index += 1;
  }
  return args;
}

function readJson(filePath) {
  return JSON.parse(fs.readFileSync(filePath, "utf8"));
}

function ensureParent(filePath) {
  fs.mkdirSync(path.dirname(path.resolve(filePath)), { recursive: true });
}

function publishReproducibilityFiles(reportPath) {
  const siteRoot = path.dirname(path.dirname(path.resolve(reportPath)));
  if (path.basename(siteRoot) !== "site") return;
  const outputDir = path.join(siteRoot, "reproducibility");
  fs.mkdirSync(outputDir, { recursive: true });
  const scriptDir = path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1"));
  const skillDir = path.resolve(scriptDir, "..");
  const copies = [
    [path.join(skillDir, "SKILL.md"), "SKILL.md"],
    [path.join(skillDir, "references", "schema-and-methods.md"), "schema-and-methods.md"],
    [path.join(scriptDir, "flow-core.mjs"), "flow-core.mjs"],
    [path.join(scriptDir, "run_pipeline.mjs"), "run_pipeline.mjs"],
  ];
  for (const [source, target] of copies) {
    fs.copyFileSync(source, path.join(outputDir, target));
  }
}

function fmt(value, digits = 2) {
  return new Intl.NumberFormat("zh-CN", {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(value);
}

function markdownReport(result) {
  const [first, second] = result.modes;
  const lines = [
    "# 稻鱼模式与稻螺模式的物质流和能量流分析报告",
    "",
    `> **数据状态：** ${result.dataset.meta.provenance}`,
    "",
    `> **复用限制：** ${result.dataset.meta.reuse_rule}`,
    "",
    "## 核算边界",
    "",
    `- **功能单位：** ${result.study.functionalUnit}`,
    `- **边界：** ${result.study.boundary}`,
    `- **分配：** ${result.study.allocation}`,
    "",
    "## 核心结果",
    "",
    "| 指标 | 稻鱼模式 | 稻螺模式 | 单位/解释 |",
    "|---|---:|---:|---|",
    `| EROI | ${fmt(first.summary.eroi)} | ${fmt(second.summary.eroi)} | 输出生物质能 ÷ 外部投入能 |`,
    `| 外部投入能 | ${fmt(first.summary.totalInputEnergyMj, 0)} | ${fmt(second.summary.totalInputEnergyMj, 0)} | MJ/ha |`,
    `| 输出生物质能 | ${fmt(first.summary.totalOutputEnergyMj, 0)} | ${fmt(second.summary.totalOutputEnergyMj, 0)} | MJ/ha，含内部循环 |`,
    `| 稻谷吨能值 | ${fmt(first.summary.energyPerTonneRiceMj, 0)} | ${fmt(second.summary.energyPerTonneRiceMj, 0)} | MJ/t 带出稻谷 |`,
    `| 干物质内部循环率 | ${fmt(first.summary.circularityPct, 1)}% | ${fmt(second.summary.circularityPct, 1)}% | 循环干物质 ÷ 总通过干物质 |`,
    `| 表观氮盈余 | ${fmt(first.nutrients.N.surplus, 1)} | ${fmt(second.nutrients.N.surplus, 1)} | kg N/ha，不是排放量 |`,
    `| 氮输出效率 | ${fmt(first.nutrients.N.nuePct, 1)}% | ${fmt(second.nutrients.N.nuePct, 1)}% | 带出产品氮 ÷ 外部投入氮 |`,
    `| 水产品产量 | ${fmt(first.summary.aquaticYieldKg, 0)} | ${fmt(second.summary.aquaticYieldKg, 0)} | kg 鲜重/ha |`,
    "",
    "## 结果解读",
    "",
    `稻螺模式的 EROI 为 ${fmt(second.summary.eroi)}，稻鱼模式为 ${fmt(first.summary.eroi)}。两者都高于 1，但 EROI 分子包含未计入分母的太阳能驱动生物质，所以它只表示已计外部投入的能值回报，不能当作热力学效率。`,
    "",
    `稻鱼模式的表观氮盈余为 ${fmt(first.nutrients.N.surplus, 1)} kg N/ha，稻螺模式为 ${fmt(second.nutrients.N.surplus, 1)} kg N/ha。该差值是外部投入与带出产品之间的台账差额，可能包括土壤过程、未测投入、气态损失、径流和模型误差，不能直接解释为环境损失。`,
    "",
    `内部循环率分别为 ${fmt(first.summary.circularityPct, 1)}% 与 ${fmt(second.summary.circularityPct, 1)}%。循环流由本田块还田秸秆和自产米糠饲用构成；米糠当量已从带出稻谷中扣除，避免重复计数。`,
    "",
    "## 不确定性与敏感性",
    "",
    `采用固定随机种子 ${result.meta.seed}、${result.meta.iterations} 次逐行参数扰动。区间是筛查区间，不是农场总体的统计置信区间。`,
    "",
    "| 模式的 EROI | 2.5% | 中位数 | 97.5% |",
    "|---|---:|---:|---:|",
    `| ${first.name} | ${fmt(first.uncertainty.eroi.low)} | ${fmt(first.uncertainty.eroi.median)} | ${fmt(first.uncertainty.eroi.high)} |`,
    `| ${second.name} | ${fmt(second.uncertainty.eroi.low)} | ${fmt(second.uncertainty.eroi.median)} | ${fmt(second.uncertainty.eroi.high)} |`,
    "",
    `对 EROI 影响最大的稻鱼模式参数是“${first.sensitivity[0].label}”，稻螺模式是“${second.sensitivity[0].label}”。这是逐项 ±20% 的核算敏感性，不是因果效应。`,
    "",
    "## 质量检查",
    "",
    ...result.qa.checks.map((check) => `- **${check.status.toUpperCase()} · ${check.title}：** ${check.detail}`),
    "",
    "## 方法边界",
    "",
    ...result.study.interpretationLimits.map((item) => `- ${item}`),
    "",
    "本报告与交互网页由同一份 `analysis-results.json` 生成。替换为实测数据时，须逐行补充采样日期、含水率口径、化验方法、系数来源和情景说明后再做管理或政策解释。",
    "",
  ];
  return lines.join("\n");
}

function main() {
  const args = parseArgs(process.argv.slice(2));
  const dataDir = path.resolve(args.data ?? "data");
  const siteDataDir = path.resolve(args["site-data"] ?? "site/data");
  const reportPath = path.resolve(args.report ?? "site/assets/data.js");
  const jsonPath = path.resolve(args.json ?? "outputs/analysis-results.json");
  const markdownPath = path.resolve(args.markdown ?? "outputs/analysis-report.md");

  const dataset = {
    inputs: normalizeRows(parseCSV(fs.readFileSync(path.join(dataDir, "inputs.csv"), "utf8")), "inputs"),
    outputs: normalizeRows(parseCSV(fs.readFileSync(path.join(dataDir, "outputs.csv"), "utf8")), "outputs"),
    recycling: normalizeRows(parseCSV(fs.readFileSync(path.join(dataDir, "recycling_flows.csv"), "utf8")), "recycling"),
    assumptions: readJson(path.join(dataDir, "assumptions.json")),
    meta: readJson(path.join(dataDir, "meta.json")),
  };
  const validation = validateDataset(dataset);
  if (!validation.valid) throw new Error(validation.errors.join("\n"));

  const result = runAnalysis(dataset, {
    iterations: args.iterations ? Number(args.iterations) : undefined,
    seed: args.seed ? Number(args.seed) : undefined,
  });
  const publicResult = { ...result };
  delete publicResult._byId;

  for (const filePath of [reportPath, jsonPath, markdownPath]) ensureParent(filePath);
  fs.mkdirSync(siteDataDir, { recursive: true });

  fs.writeFileSync(reportPath, `window.REPORT_DATA = ${JSON.stringify(publicResult, null, 2)};\n`, "utf8");
  fs.writeFileSync(jsonPath, `${JSON.stringify(publicResult, null, 2)}\n`, "utf8");
  const markdown = markdownReport(result);
  fs.writeFileSync(markdownPath, markdown, "utf8");
  fs.writeFileSync(path.join(siteDataDir, "analysis-report.md"), markdown, "utf8");
  fs.writeFileSync(path.join(siteDataDir, "report-data.json"), `${JSON.stringify(publicResult, null, 2)}\n`, "utf8");

  for (const name of [
    "inputs.csv", "outputs.csv", "recycling_flows.csv", "assumptions.json", "meta.json",
  ]) {
    fs.copyFileSync(path.join(dataDir, name), path.join(siteDataDir, name));
  }
  publishReproducibilityFiles(reportPath);

  const modeSummary = result.modes
    .map((mode) => `${mode.name}: EROI=${mode.summary.eroi.toFixed(2)}, N surplus=${mode.nutrients.N.surplus.toFixed(1)} kg/ha, circularity=${mode.summary.circularityPct.toFixed(1)}%`)
    .join(" | ");
  process.stdout.write(`rice-aqua-flow v${result.meta.version}\n${modeSummary}\n`);
  process.stdout.write(`wrote ${path.relative(process.cwd(), jsonPath)}\n`);
  process.stdout.write(`wrote ${path.relative(process.cwd(), reportPath)}\n`);
  process.stdout.write(`wrote ${path.relative(process.cwd(), markdownPath)}\n`);
}

main();
