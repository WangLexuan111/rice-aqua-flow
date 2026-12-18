export const VERSION = "1.0.0";

export const CATEGORY_LABELS = {
  rice_material: "稻作材料",
  aquatic_stock: "水产种苗",
  feed: "饲料",
  fertilizer: "肥料",
  soil_amendment: "土壤调理剂",
  water: "灌溉水",
  electricity: "电力",
  fuel: "燃油",
  labor: "人工",
  machinery: "机械与服务",
  exported_rice: "带出稻谷",
  exported_straw: "带出稻草",
  aquatic_product: "水产品",
  straw_return: "秸秆还田",
  bran_recycle: "米糠循环",
};

export const MODE_LABELS = {
  rice_fish: "稻鱼模式",
  rice_snail: "稻螺模式",
};

const COMMON = [
  "mode",
  "item_id",
  "item",
  "category",
  "unit",
  "dm_fraction",
  "n_pct_dm",
  "p2o5_pct_dm",
  "k2o_pct_dm",
  "uncertainty_pct",
  "data_status",
  "note",
];

export const SCHEMAS = {
  inputs: [
    "mode", "item_id", "item", "category", "quantity", "unit",
    "dm_fraction", "n_pct_dm", "p2o5_pct_dm", "k2o_pct_dm",
    "energy_mj_per_unit", "uncertainty_pct", "data_status", "note",
  ],
  outputs: [
    "mode", "item_id", "item", "category", "quantity", "unit",
    "dm_fraction", "n_pct_dm", "p2o5_pct_dm", "k2o_pct_dm",
    "energy_mj_per_kg_dm", "uncertainty_pct", "data_status", "note",
  ],
  recycling: [
    "mode", "item_id", "item", "category", "gross_fresh_kg",
    "dm_fraction", "recovery_fraction", "n_pct_dm", "p2o5_pct_dm",
    "k2o_pct_dm", "energy_mj_per_kg_dm", "uncertainty_pct",
    "data_status", "note",
  ],
};

const NUMERIC_FIELDS = {
  inputs: [
    "quantity", "dm_fraction", "n_pct_dm", "p2o5_pct_dm", "k2o_pct_dm",
    "energy_mj_per_unit", "uncertainty_pct",
  ],
  outputs: [
    "quantity", "dm_fraction", "n_pct_dm", "p2o5_pct_dm", "k2o_pct_dm",
    "energy_mj_per_kg_dm", "uncertainty_pct",
  ],
  recycling: [
    "gross_fresh_kg", "dm_fraction", "recovery_fraction", "n_pct_dm",
    "p2o5_pct_dm", "k2o_pct_dm", "energy_mj_per_kg_dm", "uncertainty_pct",
  ],
};

const ALLOWED = {
  inputUnits: new Set(["kg", "L", "kWh", "m3", "person_day", "ha_service"]),
  inputCategories: new Set([
    "rice_material", "aquatic_stock", "feed", "fertilizer", "soil_amendment",
    "water", "electricity", "fuel", "labor", "machinery",
  ]),
  outputUnits: new Set(["kg"]),
  outputCategories: new Set(["exported_rice", "exported_straw", "aquatic_product"]),
  recyclingCategories: new Set(["straw_return", "bran_recycle"]),
  statuses: new Set(["measured", "reported", "assumption"]),
};

export function parseCSV(text) {
  const source = text.replace(/^\uFEFF/, "");
  const rows = [];
  let row = [];
  let cell = "";
  let quoted = false;

  for (let index = 0; index < source.length; index += 1) {
    const char = source[index];
    if (quoted) {
      if (char === '"' && source[index + 1] === '"') {
        cell += '"';
        index += 1;
      } else if (char === '"') {
        quoted = false;
      } else {
        cell += char;
      }
      continue;
    }

    if (char === '"') {
      quoted = true;
    } else if (char === ",") {
      row.push(cell);
      cell = "";
    } else if (char === "\n" || char === "\r") {
      if (char === "\r" && source[index + 1] === "\n") index += 1;
      row.push(cell);
      if (row.some((value) => value !== "")) rows.push(row);
      row = [];
      cell = "";
    } else {
      cell += char;
    }
  }

  if (quoted) throw new Error("CSV 中存在未闭合的引号");
  if (cell !== "" || row.length > 0) {
    row.push(cell);
    if (row.some((value) => value !== "")) rows.push(row);
  }
  if (rows.length === 0) return [];

  const headers = rows[0].map((header) => header.trim());
  return rows.slice(1).map((values, rowIndex) => {
    if (values.length !== headers.length) {
      throw new Error(`CSV 第 ${rowIndex + 2} 行有 ${values.length} 列，应为 ${headers.length} 列`);
    }
    return Object.fromEntries(headers.map((header, col) => [header, values[col]?.trim() ?? ""]));
  });
}

export function normalizeRows(rawRows, table) {
  return rawRows.map((row, index) => {
    const result = { ...row, _row: index + 2 };
    for (const field of NUMERIC_FIELDS[table]) {
      const value = Number(row[field]);
      if (!Number.isFinite(value)) {
        throw new Error(`${table} 第 ${index + 2} 行字段 ${field} 不是有限数值：${row[field]}`);
      }
      result[field] = value;
    }
    return result;
  });
}

export function validateDataset(dataset) {
  const errors = [];
  const warnings = [];

  for (const table of ["inputs", "outputs", "recycling"]) {
    const rows = dataset[table];
    if (!Array.isArray(rows)) {
      errors.push(`${table} 不是数组`);
      continue;
    }
    const required = SCHEMAS[table];
    required.forEach((column) => {
      if (rows.some((row) => !(column in row))) errors.push(`${table} 缺少字段 ${column}`);
    });

    const seen = new Set();
    rows.forEach((row) => {
      const label = `${table} 第 ${row._row ?? "?"} 行`;
      if (!row.mode || !row.item_id || !row.item || !row.category) errors.push(`${label} 标识字段为空`);
      if (!row.note) errors.push(`${label} 缺少 note`);
      if (!ALLOWED.statuses.has(row.data_status)) errors.push(`${label} data_status 无效`);

      const key = `${row.mode}::${row.item_id}`;
      if (seen.has(key)) errors.push(`${label} 存在重复键 ${key}`);
      seen.add(key);

      const primaryMass = table === "recycling" ? row.gross_fresh_kg : row.quantity;
      if (primaryMass < 0) errors.push(`${label} 主数量为负`);
      if (row.energy_mj_per_unit < 0 || row.energy_mj_per_kg_dm < 0) errors.push(`${label} 能值为负`);
      if (row.dm_fraction < 0 || row.dm_fraction > 1) errors.push(`${label} dm_fraction 不在 0–1`);
      if (row.recovery_fraction !== undefined && (row.recovery_fraction < 0 || row.recovery_fraction > 1)) {
        errors.push(`${label} recovery_fraction 不在 0–1`);
      }
      for (const nutrient of ["n_pct_dm", "p2o5_pct_dm", "k2o_pct_dm"]) {
        if (row[nutrient] < 0 || row[nutrient] > 100) errors.push(`${label} ${nutrient} 不在 0–100`);
      }
      if (row.uncertainty_pct < 0 || row.uncertainty_pct > 1) errors.push(`${label} uncertainty_pct 不在 0–1`);

      if (table === "inputs") {
        if (!ALLOWED.inputUnits.has(row.unit)) errors.push(`${label} unit 无效`);
        if (!ALLOWED.inputCategories.has(row.category)) errors.push(`${label} category 无效`);
      } else if (table === "outputs") {
        if (!ALLOWED.outputUnits.has(row.unit)) errors.push(`${label} unit 必须为 kg`);
        if (!ALLOWED.outputCategories.has(row.category)) errors.push(`${label} category 无效`);
      } else if (!ALLOWED.recyclingCategories.has(row.category)) {
        errors.push(`${label} category 无效`);
      }
    });
  }

  const inputModes = [...new Set(dataset.inputs.map((row) => row.mode))];
  const outputModes = new Set(dataset.outputs.map((row) => row.mode));
  const recyclingModes = new Set(dataset.recycling.map((row) => row.mode));
  if (inputModes.length < 2) errors.push("至少需要两个模式");
  for (const mode of outputModes) if (!inputModes.includes(mode)) errors.push(`outputs 出现未知模式 ${mode}`);
  for (const mode of recyclingModes) if (!inputModes.includes(mode)) errors.push(`recycling 出现未知模式 ${mode}`);
  for (const mode of inputModes) if (!outputModes.has(mode)) errors.push(`模式 ${mode} 没有导出产品`);

  if (!dataset.meta || !dataset.meta.dataset_status) errors.push("meta.json 缺少 dataset_status");
  if (!dataset.assumptions || !dataset.assumptions.functional_unit) errors.push("assumptions.json 缺少 functional_unit");
  if (inputModes.length !== 2) warnings.push("当前比较并非恰好两个模式，网页对比文案需相应调整");
  if (dataset.meta?.dataset_status === "illustrative_demonstration") {
    warnings.push("数据集被标记为教学示范数据；不得用于真实农场、区域或政策结论");
  }

  const statusCounts = { measured: 0, reported: 0, assumption: 0 };
  for (const table of ["inputs", "outputs", "recycling"]) {
    for (const row of dataset[table]) statusCounts[row.data_status] += 1;
  }
  if (statusCounts.assumption > 0) warnings.push(`共有 ${statusCounts.assumption} 行参数标记为 assumption`);

  return { valid: errors.length === 0, errors, warnings, statusCounts };
}

function nutrientContribution(quantity, dmFraction, pct) {
  return quantity * dmFraction * pct / 100;
}

function emptyNutrients() {
  return {
    N: { input: 0, export: 0, recycle: 0 },
    P2O5: { input: 0, export: 0, recycle: 0 },
    K2O: { input: 0, export: 0, recycle: 0 },
  };
}

function factorKey(table, row) {
  return `${table}::${row.mode}::${row.item_id}`;
}

function buildContributions(mode, inputs, outputs, recycling, factors) {
  const inputRows = inputs.filter((row) => row.mode === mode).map((row) => {
    const scale = factors?.get(factorKey("inputs", row)) ?? 1;
    return {
      ...row,
      scale,
      dryMatter: row.quantity * row.dm_fraction * scale,
      energy: row.quantity * row.energy_mj_per_unit * scale,
    };
  });
  const outputRows = outputs.filter((row) => row.mode === mode).map((row) => {
    const scale = factors?.get(factorKey("outputs", row)) ?? 1;
    const dryMatter = row.quantity * row.dm_fraction * scale;
    return { ...row, scale, dryMatter, energy: dryMatter * row.energy_mj_per_kg_dm };
  });
  const recyclingRows = recycling.filter((row) => row.mode === mode).map((row) => {
    const scale = factors?.get(factorKey("recycling", row)) ?? 1;
    const recoveredDryMatter = row.gross_fresh_kg * row.dm_fraction * row.recovery_fraction * scale;
    return {
      ...row,
      scale,
      recoveredDryMatter,
      energy: recoveredDryMatter * row.energy_mj_per_kg_dm,
    };
  });
  return { inputRows, outputRows, recyclingRows };
}

export function analyzeMode(mode, inputs, outputs, recycling, factors = null) {
  const { inputRows, outputRows, recyclingRows } = buildContributions(
    mode, inputs, outputs, recycling, factors,
  );
  const nutrients = emptyNutrients();
  const inputByCategory = new Map();
  const inputDmByCategory = new Map();
  const outputEnergyByCategory = new Map();

  for (const row of inputRows) {
    nutrients.N.input += nutrientContribution(row.quantity, row.dm_fraction, row.n_pct_dm) * row.scale;
    nutrients.P2O5.input += nutrientContribution(row.quantity, row.dm_fraction, row.p2o5_pct_dm) * row.scale;
    nutrients.K2O.input += nutrientContribution(row.quantity, row.dm_fraction, row.k2o_pct_dm) * row.scale;
    inputByCategory.set(row.category, (inputByCategory.get(row.category) ?? 0) + row.energy);
    inputDmByCategory.set(row.category, (inputDmByCategory.get(row.category) ?? 0) + row.dryMatter);
  }

  for (const row of outputRows) {
    nutrients.N.export += nutrientContribution(row.quantity, row.dm_fraction, row.n_pct_dm) * row.scale;
    nutrients.P2O5.export += nutrientContribution(row.quantity, row.dm_fraction, row.p2o5_pct_dm) * row.scale;
    nutrients.K2O.export += nutrientContribution(row.quantity, row.dm_fraction, row.k2o_pct_dm) * row.scale;
    outputEnergyByCategory.set(row.category, (outputEnergyByCategory.get(row.category) ?? 0) + row.energy);
  }

  for (const row of recyclingRows) {
    const recoveredScale = row.scale * row.recovery_fraction;
    nutrients.N.recycle += nutrientContribution(row.gross_fresh_kg, row.dm_fraction, row.n_pct_dm) * recoveredScale;
    nutrients.P2O5.recycle += nutrientContribution(row.gross_fresh_kg, row.dm_fraction, row.p2o5_pct_dm) * recoveredScale;
    nutrients.K2O.recycle += nutrientContribution(row.gross_fresh_kg, row.dm_fraction, row.k2o_pct_dm) * recoveredScale;
    outputEnergyByCategory.set(row.category, (outputEnergyByCategory.get(row.category) ?? 0) + row.energy);
  }

  for (const nutrient of Object.values(nutrients)) {
    nutrient.surplus = nutrient.input - nutrient.export;
    nutrient.nuePct = nutrient.input === 0 ? 0 : nutrient.export / nutrient.input * 100;
  }

  const externalDm = inputRows.reduce((sum, row) => sum + row.dryMatter, 0);
  const recycledDm = recyclingRows.reduce((sum, row) => sum + row.recoveredDryMatter, 0);
  const totalInputEnergy = inputRows.reduce((sum, row) => sum + row.energy, 0);
  const exportedEnergy = outputRows.reduce((sum, row) => sum + row.energy, 0);
  const recycledEnergy = recyclingRows.reduce((sum, row) => sum + row.energy, 0);
  const totalOutputEnergy = exportedEnergy + recycledEnergy;
  const exportedRice = outputRows
    .filter((row) => row.category === "exported_rice")
    .reduce((sum, row) => sum + row.quantity, 0);
  const exportedRiceEnergy = outputRows
    .filter((row) => row.category === "exported_rice")
    .reduce((sum, row) => sum + row.energy, 0);
  const aquaticYield = outputRows
    .filter((row) => row.category === "aquatic_product")
    .reduce((sum, row) => sum + row.quantity, 0);
  const exportedFreshMass = outputRows.reduce((sum, row) => sum + row.quantity, 0);
  const exportedDm = outputRows.reduce((sum, row) => sum + row.dryMatter, 0);

  const toBreakdown = (map, type) => [...map.entries()]
    .filter(([, value]) => value > 0)
    .map(([category, value]) => ({
      key: category,
      label: CATEGORY_LABELS[category] ?? category,
      value,
      sharePct: type === "input"
        ? (totalInputEnergy > 0 ? value / totalInputEnergy * 100 : 0)
        : (totalOutputEnergy > 0 ? value / totalOutputEnergy * 100 : 0),
    }))
    .sort((a, b) => b.value - a.value);

  return {
    id: mode,
    name: MODE_LABELS[mode] ?? mode,
    summary: {
      exportedRiceKg: exportedRice,
      aquaticYieldKg: aquaticYield,
      exportedFreshMassKg: exportedFreshMass,
      exportedDryMatterKg: exportedDm,
      externalInputDryMatterKg: externalDm,
      recycledDryMatterKg: recycledDm,
      circularityPct: externalDm + recycledDm === 0 ? 0 : recycledDm / (externalDm + recycledDm) * 100,
      totalInputEnergyMj: totalInputEnergy,
      exportedEnergyMj: exportedEnergy,
      recycledEnergyMj: recycledEnergy,
      totalOutputEnergyMj: totalOutputEnergy,
      eroi: totalInputEnergy === 0 ? 0 : totalOutputEnergy / totalInputEnergy,
      energyPerTonneRiceMj: exportedRice === 0 ? 0 : totalInputEnergy / (exportedRice / 1000),
      exportedRiceEnergyMj: exportedRiceEnergy,
      recycledEnergySharePct: totalOutputEnergy === 0 ? 0 : recycledEnergy / totalOutputEnergy * 100,
      aquaticEnergySharePct: totalOutputEnergy === 0
        ? 0
        : (outputEnergyByCategory.get("aquatic_product") ?? 0) / totalOutputEnergy * 100,
    },
    nutrients,
    energyInputBreakdown: toBreakdown(inputByCategory, "input"),
    dryMatterInputBreakdown: toBreakdown(inputDmByCategory, "input"),
    energyOutputBreakdown: toBreakdown(outputEnergyByCategory, "output"),
    rows: { inputs: inputRows, outputs: outputRows, recycling: recyclingRows },
  };
}

export function createRng(seed) {
  let state = seed >>> 0;
  return () => {
    state += 0x6D2B79F5;
    let value = state;
    value = Math.imul(value ^ value >>> 15, value | 1);
    value ^= value + Math.imul(value ^ value >>> 7, value | 61);
    return ((value ^ value >>> 14) >>> 0) / 4294967296;
  };
}

function truncatedNormal(rng, stdDev) {
  if (stdDev === 0) return 1;
  let u1 = 0;
  let u2 = 0;
  while (u1 === 0) u1 = rng();
  u2 = rng();
  const z = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
  return Math.min(1.6, Math.max(0.5, 1 + z * stdDev));
}

export function quantile(values, probability) {
  if (values.length === 0) return 0;
  const sorted = [...values].sort((a, b) => a - b);
  const position = (sorted.length - 1) * probability;
  const lower = Math.floor(position);
  const upper = Math.ceil(position);
  if (lower === upper) return sorted[lower];
  return sorted[lower] + (sorted[upper] - sorted[lower]) * (position - lower);
}

function summarizeDraws(draws) {
  const result = {};
  for (const [name, values] of Object.entries(draws)) {
    result[name] = {
      low: quantile(values, 0.025),
      median: quantile(values, 0.5),
      high: quantile(values, 0.975),
    };
  }
  return result;
}

export function simulateUncertainty(dataset, modes, iterations, seed) {
  const rng = createRng(seed);
  const draws = Object.fromEntries(modes.map((mode) => [mode, {
    eroi: [],
    energyPerTonneRiceMj: [],
    circularityPct: [],
    nSurplusKg: [],
    nUseEfficiencyPct: [],
    p2o5SurplusKg: [],
    k2oSurplusKg: [],
  }]));

  for (let draw = 0; draw < iterations; draw += 1) {
    const factors = new Map();
    for (const table of ["inputs", "outputs", "recycling"]) {
      for (const row of dataset[table]) {
        factors.set(factorKey(table, row), truncatedNormal(rng, row.uncertainty_pct));
      }
    }
    for (const mode of modes) {
      const result = analyzeMode(mode, dataset.inputs, dataset.outputs, dataset.recycling, factors);
      draws[mode].eroi.push(result.summary.eroi);
      draws[mode].energyPerTonneRiceMj.push(result.summary.energyPerTonneRiceMj);
      draws[mode].circularityPct.push(result.summary.circularityPct);
      draws[mode].nSurplusKg.push(result.nutrients.N.surplus);
      draws[mode].nUseEfficiencyPct.push(result.nutrients.N.nuePct);
      draws[mode].p2o5SurplusKg.push(result.nutrients.P2O5.surplus);
      draws[mode].k2oSurplusKg.push(result.nutrients.K2O.surplus);
    }
  }

  return Object.fromEntries(modes.map((mode) => [mode, summarizeDraws(draws[mode])]));
}

export function calculateSensitivity(modeResult, change = 0.2) {
  const drivers = [];
  const inputTotal = modeResult.summary.totalInputEnergyMj;
  const outputTotal = modeResult.summary.totalOutputEnergyMj;

  for (const row of modeResult.rows.inputs) {
    if (row.energy === 0) continue;
    const low = outputTotal / (inputTotal + row.energy * change);
    const high = outputTotal / (inputTotal - row.energy * change);
    drivers.push({
      id: row.item_id,
      label: row.item,
      table: "inputs",
      category: row.category,
      low,
      high,
      swing: Math.abs(high - low),
    });
  }
  for (const [table, rows] of [
    ["outputs", modeResult.rows.outputs],
    ["recycling", modeResult.rows.recycling],
  ]) {
    for (const row of rows) {
      if (row.energy === 0) continue;
      const low = (outputTotal - row.energy * change) / inputTotal;
      const high = (outputTotal + row.energy * change) / inputTotal;
      drivers.push({
        id: row.item_id,
        label: row.item,
        table,
        category: row.category,
        low,
        high,
        swing: Math.abs(high - low),
      });
    }
  }
  return drivers.sort((a, b) => b.swing - a.swing).slice(0, 10);
}

function round(value, digits = 4) {
  return Number(value.toFixed(digits));
}

function cleanRows(rows) {
  return rows.map((row) => Object.fromEntries(
    Object.entries(row).map(([key, value]) => [key, typeof value === "number" ? round(value, 6) : value]),
  ));
}

export function runAnalysis(dataset, options = {}) {
  const validation = validateDataset(dataset);
  if (!validation.valid) throw new Error(`数据验证失败：\n${validation.errors.join("\n")}`);

  const iterations = options.iterations ?? dataset.assumptions.simulation?.iterations ?? 5000;
  const seed = options.seed ?? dataset.assumptions.simulation?.seed ?? 20261219;
  const modes = [...new Set(dataset.inputs.map((row) => row.mode))];
  const uncertainty = simulateUncertainty(dataset, modes, iterations, seed);

  const modeResults = modes.map((mode) => {
    const result = analyzeMode(mode, dataset.inputs, dataset.outputs, dataset.recycling);
    const sensitivity = calculateSensitivity(result);
    return {
      ...result,
      uncertainty: uncertainty[mode],
      sensitivity,
    };
  });

  const byId = Object.fromEntries(modeResults.map((result) => [result.id, result]));
  const comparison = [];
  if (modeResults.length === 2) {
    const [first, second] = modeResults;
    const metrics = [
      ["eroi", "EROI", first.summary.eroi, second.summary.eroi, ""],
      ["energyPerTonneRiceMj", "稻谷吨能值", first.summary.energyPerTonneRiceMj, second.summary.energyPerTonneRiceMj, "MJ/t"],
      ["circularityPct", "干物质内部循环率", first.summary.circularityPct, second.summary.circularityPct, "%"],
      ["nSurplusKg", "表观氮盈余", first.nutrients.N.surplus, second.nutrients.N.surplus, "kg N"],
      ["nUseEfficiencyPct", "氮输出效率", first.nutrients.N.nuePct, second.nutrients.N.nuePct, "%"],
      ["aquaticYieldKg", "水产品产量", first.summary.aquaticYieldKg, second.summary.aquaticYieldKg, "kg"],
    ];
    for (const [key, label, firstValue, secondValue, unit] of metrics) {
      comparison.push({
        key,
        label,
        unit,
        first: round(firstValue),
        second: round(secondValue),
        difference: round(secondValue - firstValue),
        changePct: firstValue === 0 ? null : round((secondValue - firstValue) / firstValue * 100, 2),
      });
    }
  }

  const checks = [
    {
      id: "schema",
      status: "pass",
      title: "结构与单位",
      detail: `${dataset.inputs.length} 条投入、${dataset.outputs.length} 条输出、${dataset.recycling.length} 条循环流通过校验。`,
    },
    {
      id: "provenance",
      status: validation.statusCounts.assumption > 0 ? "warn" : "pass",
      title: "数据来源",
      detail: validation.statusCounts.assumption > 0
        ? `${validation.statusCounts.assumption} 行仍是假设参数，结论只能用于流程演示。`
        : "所有条目均有 measured 或 reported 来源。",
    },
    {
      id: "mass",
      status: "info",
      title: "干物质闭合",
      detail: "开放稻田还受光合、沉降、生物固氮与水分交换影响，本核算不强制输入输出干物质相等。",
    },
    {
      id: "internal",
      status: "pass",
      title: "内部流去重",
      detail: "秸秆还田与自产米糠仅进入循环表；带出稻谷已扣除自产米糠当量。",
    },
    {
      id: "interpretation",
      status: "info",
      title: "边界解释",
      detail: "表观盈余不是排放；EROI 分母不含太阳辐射；吨强度仅以带出稻谷为分母。",
    },
  ];

  for (const result of modeResults) {
    for (const [nutrient, values] of Object.entries(result.nutrients)) {
      if (values.surplus < 0) {
        checks.push({
          id: `negative_${result.id}_${nutrient}`,
          status: "warn",
          title: `${result.name} ${nutrient} 表观负盈余`,
          detail: `外部投入减带出产品为 ${round(values.surplus, 2)} kg；需核查土壤供给、未记投入或口径错误。`,
        });
      }
    }
  }

  return {
    meta: {
      engine: "rice-aqua-flow",
      version: VERSION,
      generatedOn: dataset.meta.created,
      datasetId: dataset.meta.dataset_id,
      datasetVersion: dataset.meta.version,
      datasetStatus: dataset.meta.dataset_status,
      iterations,
      seed,
      currency: "none",
    },
    study: {
      title: dataset.assumptions.study_title,
      functionalUnit: dataset.assumptions.functional_unit,
      boundary: dataset.assumptions.boundary,
      allocation: dataset.assumptions.allocation,
      interpretationLimits: dataset.assumptions.interpretation_limits,
      methodReferences: dataset.assumptions.method_references,
      simulationMethod: dataset.assumptions.simulation?.method,
      energyRules: dataset.assumptions.energy_rules,
    },
    dataset: {
      meta: dataset.meta,
      statusCounts: validation.statusCounts,
    },
    modes: modeResults,
    comparison,
    qa: {
      passed: true,
      warnings: validation.warnings,
      checks,
    },
    raw: {
      inputs: cleanRows(dataset.inputs),
      outputs: cleanRows(dataset.outputs),
      recycling: cleanRows(dataset.recycling),
    },
    categoryLabels: CATEGORY_LABELS,
    modeLabels: MODE_LABELS,
    _byId: Object.keys(byId),
  };
}
