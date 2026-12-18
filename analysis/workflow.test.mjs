import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";
import {
  analyzeMode,
  calculateSensitivity,
  normalizeRows,
  parseCSV,
  quantile,
  runAnalysis,
  validateDataset,
} from "../skills/rice-aqua-flow/scripts/flow-core.mjs";

function loadDataset() {
  const dataDir = new URL("../data/", import.meta.url);
  const readCSV = (name) => fs.readFileSync(new URL(name, dataDir), "utf8");
  return {
    inputs: normalizeRows(parseCSV(readCSV("inputs.csv")), "inputs"),
    outputs: normalizeRows(parseCSV(readCSV("outputs.csv")), "outputs"),
    recycling: normalizeRows(parseCSV(readCSV("recycling_flows.csv")), "recycling"),
    assumptions: JSON.parse(fs.readFileSync(new URL("assumptions.json", dataDir), "utf8")),
    meta: JSON.parse(fs.readFileSync(new URL("meta.json", dataDir), "utf8")),
  };
}

test("CSV parser preserves quoted commas and escaped quotes", () => {
  const rows = parseCSV('a,b,c\r\n1,"甲,乙","他说""好"""\r\n');
  assert.deepEqual(rows, [{ a: "1", b: "甲,乙", c: '他说"好"' }]);
});

test("validation rejects bad fractions and duplicate keys", () => {
  const dataset = loadDataset();
  dataset.inputs[0].dm_fraction = 1.2;
  dataset.inputs.push({ ...dataset.inputs[1] });
  const validation = validateDataset(dataset);
  assert.equal(validation.valid, false);
  assert.ok(validation.errors.some((message) => message.includes("dm_fraction")));
  assert.ok(validation.errors.some((message) => message.includes("重复键")));
});

test("baseline mode calculations match the audited demonstration ledger", () => {
  const dataset = loadDataset();
  const fish = analyzeMode("rice_fish", dataset.inputs, dataset.outputs, dataset.recycling);
  const snail = analyzeMode("rice_snail", dataset.inputs, dataset.outputs, dataset.recycling);

  assert.equal(fish.summary.totalInputEnergyMj.toFixed(2), "27731.30");
  assert.equal(fish.summary.eroi.toFixed(2), "7.47");
  assert.equal(fish.summary.circularityPct.toFixed(1), "69.9");
  assert.equal(fish.nutrients.N.surplus.toFixed(1), "46.1");
  assert.equal(snail.summary.eroi.toFixed(2), "9.88");
  assert.equal(snail.summary.circularityPct.toFixed(1), "67.2");
  assert.equal(snail.nutrients.N.surplus.toFixed(1), "9.6");
});

test("internal recycling changes output energy and circularity without inflating external inputs", () => {
  const dataset = loadDataset();
  const full = analyzeMode("rice_fish", dataset.inputs, dataset.outputs, dataset.recycling);
  const withoutRecycling = dataset.recycling.filter((row) => row.mode !== "rice_fish");
  const reduced = analyzeMode("rice_fish", dataset.inputs, dataset.outputs, withoutRecycling);

  assert.equal(reduced.summary.totalInputEnergyMj, full.summary.totalInputEnergyMj);
  assert.deepEqual(reduced.nutrients.N.input, full.nutrients.N.input);
  assert.ok(reduced.summary.totalOutputEnergyMj < full.summary.totalOutputEnergyMj);
  assert.equal(reduced.summary.circularityPct, 0);
});

test("uncertainty simulation is deterministic and ordered", () => {
  const dataset = loadDataset();
  const first = runAnalysis(dataset, { iterations: 250, seed: 12345 });
  const second = runAnalysis(dataset, { iterations: 250, seed: 12345 });
  assert.deepEqual(first.modes[0].uncertainty, second.modes[0].uncertainty);
  for (const mode of first.modes) {
    for (const interval of Object.values(mode.uncertainty)) {
      assert.ok(interval.low <= interval.median, `${mode.id}: low should be <= median`);
      assert.ok(interval.median <= interval.high, `${mode.id}: median should be <= high`);
    }
  }
});

test("one-at-a-time sensitivity brackets baseline EROI for every driver", () => {
  const dataset = loadDataset();
  const result = analyzeMode("rice_fish", dataset.inputs, dataset.outputs, dataset.recycling);
  const drivers = calculateSensitivity(result);
  assert.equal(drivers.length, 10);
  for (const driver of drivers) {
    assert.ok(driver.low < result.summary.eroi, `${driver.label}: low should be below baseline`);
    assert.ok(driver.high > result.summary.eroi, `${driver.label}: high should be above baseline`);
    assert.ok(driver.swing > 0);
  }
});

test("analysis retains the demonstration-data warning and passes blocking QA", () => {
  const result = runAnalysis(loadDataset(), { iterations: 100 });
  assert.equal(result.qa.passed, true);
  assert.ok(result.qa.warnings.some((warning) => warning.includes("教学示范")));
  const provenance = result.qa.checks.find((check) => check.id === "provenance");
  assert.equal(provenance.status, "warn");
});

test("linear quantile handles endpoints and median", () => {
  assert.equal(quantile([4, 1, 3, 2], 0), 1);
  assert.equal(quantile([4, 1, 3, 2], 1), 4);
  assert.ok(Math.abs(quantile([4, 1, 3, 2], .5) - 2.5) < 1e-12);
});
