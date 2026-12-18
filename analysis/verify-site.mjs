import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";

const root = path.resolve("site");
const requiredFiles = [
  "index.html",
  "assets/styles.css",
  "assets/app.js",
  "assets/data.js",
  ".nojekyll",
  "data/inputs.csv",
  "data/outputs.csv",
  "data/recycling_flows.csv",
  "data/analysis-report.md",
  "data/report-data.json",
  "reproducibility/SKILL.md",
  "reproducibility/schema-and-methods.md",
  "reproducibility/flow-core.mjs",
  "reproducibility/run_pipeline.mjs",
];

for (const relativePath of requiredFiles) {
  assert.ok(fs.existsSync(path.join(root, relativePath)), `Missing site file: ${relativePath}`);
}

const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const css = fs.readFileSync(path.join(root, "assets/styles.css"), "utf8");
const app = fs.readFileSync(path.join(root, "assets/app.js"), "utf8");
const dataSource = fs.readFileSync(path.join(root, "assets/data.js"), "utf8");
const json = JSON.parse(fs.readFileSync(path.join(root, "data/report-data.json"), "utf8"));

assert.match(html, /<html lang="zh-CN">/);
assert.match(html, /<meta name="viewport"/);
assert.match(html, /<title>.+<\/title>/);
assert.match(html, /id="metric-grid"/);
assert.match(html, /id="scenario-reset"/);
assert.match(html, /id="data-table-body"/);
assert.match(css, /@media \(max-width: 620px\)/);
assert.match(app, /window\.REPORT_DATA/);

assert.doesNotMatch(html, /(?:src|href)=["']https?:\/\//, "html must not load an external asset or link");
assert.doesNotMatch(css, /url\(["']?https?:\/\//, "css must not load an external resource");
assert.doesNotMatch(app, /\b(?:fetch|XMLHttpRequest|WebSocket)\b/, "app must run offline without network APIs");

const localReferences = [...html.matchAll(/(?:href|src)="([^"]+)"/g)]
  .map((match) => match[1])
  .filter((value) => !value.startsWith("#") && !value.startsWith("data:"));
for (const reference of localReferences) {
  const target = reference.split("#")[0];
  assert.ok(fs.existsSync(path.join(root, target)), `Broken local site reference: ${reference}`);
}

const context = { window: {} };
vm.runInNewContext(dataSource, context, { filename: "site/assets/data.js" });
assert.deepEqual(
  JSON.parse(JSON.stringify(context.window.REPORT_DATA.modes[0].summary)),
  json.modes[0].summary,
);
assert.equal(context.window.REPORT_DATA.modes.length, 2);
assert.equal(context.window.REPORT_DATA.qa.passed, true);
assert.equal(context.window.REPORT_DATA.meta.engine, "rice-aqua-flow");

const skill = fs.readFileSync("skills/rice-aqua-flow/SKILL.md", "utf8").replaceAll("\r\n", "\n");
assert.doesNotMatch(skill, /\[TODO/);
assert.match(skill, /^---\nname: rice-aqua-flow\n/);
assert.match(skill, /Quality Gates/);
assert.match(skill, /Required Outputs/);

process.stdout.write(`Site verified: ${requiredFiles.length} files, ${localReferences.length} local references, zero external dependencies.\n`);
