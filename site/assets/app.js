(() => {
  "use strict";

  const data = window.REPORT_DATA;
  if (!data) {
    document.getElementById("main").insertAdjacentHTML(
      "afterbegin",
      '<p role="alert" style="padding:24px;color:#8b2f20">分析数据未能载入，请重新运行工作流生成 assets/data.js。</p>',
    );
    return;
  }

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const modeMap = Object.fromEntries(data.modes.map((mode) => [mode.id, mode]));
  const categoryColors = {
    feed: "#c56f45",
    fertilizer: "#d5a941",
    electricity: "#3d8075",
    fuel: "#7c8d6d",
    labor: "#9b6e50",
    machinery: "#718b9a",
    aquatic_stock: "#b65c4c",
    rice_material: "#8f9c6b",
    water: "#76a8ae",
    soil_amendment: "#b7a17e",
    exported_rice: "#d5a941",
    exported_straw: "#8f9c6b",
    aquatic_product: "#c56f45",
    straw_return: "#6e9b7c",
    bran_recycle: "#b98751",
  };
  const state = {
    mode: data.modes[0].id,
    scenario: { aquatic: 0, feed: 0, fertilizer: 0 },
    table: "inputs",
    tableMode: "all",
  };

  const numberFormat = (value, digits = 1) => new Intl.NumberFormat("zh-CN", {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(Number(value));

  const signed = (value, digits = 1) => `${value > 0 ? "+" : value < 0 ? "−" : "±"}${numberFormat(Math.abs(value), digits)}`;

  const escapeHTML = (value) => String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");

  function setPressedModeButtons() {
    $$(".mode-switch [data-mode]").forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.mode === state.mode));
    });
  }

  function initStaticContent() {
    $("#demo-banner-copy").textContent = `${data.dataset.meta.provenance} ${data.dataset.meta.reuse_rule}`;
    $("#build-date").textContent = data.meta.generatedOn;
    $("#limits-list").innerHTML = data.study.interpretationLimits
      .map((limit) => `<li>${escapeHTML(limit)}</li>`)
      .join("");
    $("#qa-status").textContent = data.qa.passed ? "PASS" : "BLOCKED";
    $("#qa-list").innerHTML = data.qa.checks.map((check) => `
      <div class="qa-item ${escapeHTML(check.status)}">
        <span>${escapeHTML(check.status.toUpperCase())}</span>
        <div><b>${escapeHTML(check.title)}</b><small>${escapeHTML(check.detail)}</small></div>
      </div>
    `).join("");
    $("#source-list").innerHTML = data.study.methodReferences.map((reference) => `
      <div class="source-item">
        <span>${escapeHTML(reference.id)}</span>
        <div><b>${escapeHTML(reference.citation)}</b><small>${escapeHTML(reference.use)}</small></div>
      </div>
    `).join("");
  }

  function renderOverview() {
    const first = data.modes[0];
    const second = data.modes[1];
    const selected = modeMap[state.mode];
    const metrics = [
      {
        label: "能值回报",
        unit: "EROI",
        digits: 2,
        values: [first.summary.eroi, second.summary.eroi],
        intervals: [first.uncertainty.eroi, second.uncertainty.eroi],
        intervalUnit: "EROI",
      },
      {
        label: "稻谷吨能值",
        unit: "MJ / t",
        digits: 0,
        values: [first.summary.energyPerTonneRiceMj, second.summary.energyPerTonneRiceMj],
        intervals: [first.uncertainty.energyPerTonneRiceMj, second.uncertainty.energyPerTonneRiceMj],
        intervalUnit: "MJ/t",
      },
      {
        label: "表观氮盈余",
        unit: "kg N / hm²",
        digits: 1,
        values: [first.nutrients.N.surplus, second.nutrients.N.surplus],
        intervals: [first.uncertainty.nSurplusKg, second.uncertainty.nSurplusKg],
        intervalUnit: "kg N",
      },
      {
        label: "内部循环率",
        unit: "% 干物质",
        digits: 1,
        values: [first.summary.circularityPct, second.summary.circularityPct],
        intervals: [first.uncertainty.circularityPct, second.uncertainty.circularityPct],
        intervalUnit: "%",
      },
    ];

    $("#metric-grid").innerHTML = metrics.map((metric) => {
      const maximum = Math.max(...metric.values.map((value) => Math.abs(value)), 1);
      const selectedIndex = selected.id === first.id ? 0 : 1;
      return `
        <article class="metric-card ${selectedIndex === 0 || selectedIndex === 1 ? "active" : ""}">
          <div class="metric-title"><span>${metric.label}</span><small>${metric.unit}</small></div>
          <div class="metric-primary">
            <strong>${numberFormat(metric.values[selectedIndex], metric.digits)}</strong>
            <span>${escapeHTML(selected.name)}</span>
          </div>
          ${data.modes.map((mode, index) => `
            <div class="metric-row ${mode.id === "rice_fish" ? "fish" : "snail"}">
              <span>${mode.id === "rice_fish" ? "稻鱼" : "稻螺"}</span>
              <div class="bar-track"><div class="bar-fill" style="width:${Math.min(100, Math.abs(metric.values[index]) / maximum * 100)}%"></div></div>
              <b>${numberFormat(metric.values[index], metric.digits)}</b>
            </div>
          `).join("")}
          <div class="metric-interval">
            ${escapeHTML(selected.name)}参数筛查 P2.5–P97.5：
            <b>${numberFormat(metric.intervals[selectedIndex].low, metric.digits)}–${numberFormat(metric.intervals[selectedIndex].high, metric.digits)} ${metric.intervalUnit}</b>
          </div>
        </article>
      `;
    }).join("");

    const eroiComparison = data.comparison.find((item) => item.key === "eroi");
    const nComparison = data.comparison.find((item) => item.key === "nSurplusKg");
    const direction = (value) => value >= 0 ? "高" : "低";
    $("#overview-insight").textContent =
      `按当前示范参数，${second.name}的 EROI 比${first.name}${direction(eroiComparison.changePct)} ${numberFormat(Math.abs(eroiComparison.changePct), 1)}%，`
      + `表观氮盈余${direction(nComparison.changePct)} ${numberFormat(Math.abs(nComparison.changePct), 1)}%。`
      + "这两个方向不能自动合成“更优模式”：饲料结构、单产、土壤供给和参数不确定性都需要进入判断。";
  }

  function scenarioMetrics(modeId, scenario) {
    let inputEnergy = 0;
    let externalDm = 0;
    let inputN = 0;
    let outputEnergy = 0;
    let outputN = 0;

    data.raw.inputs.filter((row) => row.mode === modeId).forEach((row) => {
      let multiplier = 1;
      if (row.category === "feed") multiplier *= 1 + scenario.feed / 100;
      if (row.category === "fertilizer") multiplier *= 1 + scenario.fertilizer / 100;
      inputEnergy += row.quantity * multiplier * row.energy_mj_per_unit;
      externalDm += row.quantity * multiplier * row.dm_fraction;
      inputN += row.quantity * multiplier * row.dm_fraction * row.n_pct_dm / 100;
    });

    data.raw.outputs.filter((row) => row.mode === modeId).forEach((row) => {
      const multiplier = row.category === "aquatic_product" ? 1 + scenario.aquatic / 100 : 1;
      const dryMatter = row.quantity * multiplier * row.dm_fraction;
      outputEnergy += dryMatter * row.energy_mj_per_kg_dm;
      outputN += dryMatter * row.n_pct_dm / 100;
    });

    let recycledDm = 0;
    data.raw.recycling.filter((row) => row.mode === modeId).forEach((row) => {
      const recoveredDm = row.gross_fresh_kg * row.dm_fraction * row.recovery_fraction;
      recycledDm += recoveredDm;
      outputEnergy += recoveredDm * row.energy_mj_per_kg_dm;
    });

    return {
      eroi: outputEnergy / inputEnergy,
      nSurplus: inputN - outputN,
      nue: outputN / inputN * 100,
      circularity: recycledDm / (externalDm + recycledDm) * 100,
    };
  }

  function renderScenario() {
    const selected = modeMap[state.mode];
    const scenario = scenarioMetrics(state.mode, state.scenario);
    const baseline = {
      eroi: selected.summary.eroi,
      nSurplus: selected.nutrients.N.surplus,
      nue: selected.nutrients.N.nuePct,
      circularity: selected.summary.circularityPct,
    };
    $("#scenario-mode-name").textContent = selected.name;
    $("#sc-eroi").textContent = numberFormat(scenario.eroi, 2);
    $("#sc-nsurplus").textContent = `${numberFormat(scenario.nSurplus, 1)} kg N`;
    $("#sc-nue").textContent = `${numberFormat(scenario.nue, 1)}%`;
    $("#sc-circularity").textContent = `${numberFormat(scenario.circularity, 1)}%`;

    const setDelta = (selector, text, value, digits, unit = "") => {
      const element = $(selector);
      element.textContent = text;
      element.classList.toggle("up", value > .0001);
      element.classList.toggle("down", value < -.0001);
      if (digits >= 0) element.dataset.delta = String(value);
      if (unit) element.dataset.unit = unit;
    };
    setDelta("#sc-eroi-delta", `较基准 ${signed(scenario.eroi - baseline.eroi, 2)}`, scenario.eroi - baseline.eroi, 2);
    setDelta("#sc-nsurplus-delta", `较基准 ${signed(scenario.nSurplus - baseline.nSurplus, 1)} kg N`, scenario.nSurplus - baseline.nSurplus, 1);
    setDelta("#sc-nue-delta", `较基准 ${signed(scenario.nue - baseline.nue, 1)} 个百分点`, scenario.nue - baseline.nue, 1);
    setDelta("#sc-circularity-delta", `较基准 ${signed(scenario.circularity - baseline.circularity, 1)} 个百分点`, scenario.circularity - baseline.circularity, 1);

    const eroiDelta = scenario.eroi - baseline.eroi;
    const nDelta = scenario.nSurplus - baseline.nSurplus;
    const atBaseline = Object.values(state.scenario).every((value) => value === 0);
    let explanation;
    if (atBaseline) {
      explanation = "三个旋钮都在基准位置。向右拖动产量，观察输出生物质能如何改变 EROI；向右拖动饲料或肥料，观察投入能、氮盈余和循环率如何同时变化。";
    } else {
      const energyText = eroiDelta > .005 ? "提高" : eroiDelta < -.005 ? "降低" : "基本不改变";
      const nText = nDelta > .05 ? "增加" : nDelta < -.05 ? "减少" : "基本不改变";
      explanation = `在这一组设定下，EROI ${energyText} ${numberFormat(Math.abs(eroiDelta), 2)}，表观氮盈余${nText} ${numberFormat(Math.abs(nDelta), 1)} kg N/hm²。`
        + "该结果只重算台账数量，不包含密度制约、水质反馈、饲料转化率变化或市场行为。";
    }
    $("#scenario-explanation").textContent = explanation;
  }

  function renderEnergy() {
    const selected = modeMap[state.mode];
    $("#energy-mode-note").textContent =
      `当前展示${selected.name}。左侧是外部投入能结构，右侧比较投入与生物质产出；两侧不是桑基守恒图。`;

    $("#input-energy-stack").innerHTML = `
      <div class="stack-bar" role="img" aria-label="${escapeHTML(selected.name)}外部投入能构成">
        ${selected.energyInputBreakdown.map((item) => `
          <div class="stack-segment" style="width:${item.sharePct}%;background:${categoryColors[item.key] ?? "#718b9a"}" title="${escapeHTML(item.label)}：${item.sharePct.toFixed(1)}%">${item.sharePct >= 9 ? `${Math.round(item.sharePct)}%` : ""}</div>
        `).join("")}
      </div>
    `;
    $("#input-energy-list").innerHTML = selected.energyInputBreakdown.map((item) => `
      <div class="bar-item">
        <span class="bar-item-label">${escapeHTML(item.label)}</span>
        <div class="bar-item-track"><div class="bar-item-fill" style="width:${item.sharePct}%;background:${categoryColors[item.key] ?? "#718b9a"}"></div></div>
        <span class="bar-item-value"><b>${numberFormat(item.value, 0)} MJ</b><small>${numberFormat(item.sharePct, 1)}%</small></span>
      </div>
    `).join("");

    const maximum = Math.max(selected.summary.totalInputEnergyMj, selected.summary.totalOutputEnergyMj);
    const inputWidth = selected.summary.totalInputEnergyMj / maximum * 100;
    const outputWidth = selected.summary.totalOutputEnergyMj / maximum * 100;
    $("#energy-ledger").innerHTML = `
      <div class="ledger-row">
        <span class="ledger-label">外部投入</span>
        <div class="ledger-track"><div class="ledger-fill input" style="width:${Math.max(inputWidth, 8)}%">${numberFormat(selected.summary.totalInputEnergyMj, 0)} MJ</div></div>
      </div>
      <div class="ledger-row">
        <span class="ledger-label">生物质产出</span>
        <div class="ledger-track"><div class="ledger-fill output" style="width:${outputWidth}%">${numberFormat(selected.summary.totalOutputEnergyMj, 0)} MJ</div></div>
      </div>
    `;
    $("#eroi-uncertainty").innerHTML = `
      <span class="uncertainty-pill">EROI 筛查区间 <b>${numberFormat(selected.uncertainty.eroi.low, 2)}–${numberFormat(selected.uncertainty.eroi.high, 2)}</b></span>
      <span class="uncertainty-pill">内部循环能占比 <b>${numberFormat(selected.summary.recycledEnergySharePct, 1)}%</b></span>
      <span class="uncertainty-pill">水产品能占比 <b>${numberFormat(selected.summary.aquaticEnergySharePct, 1)}%</b></span>
    `;

    const topDrivers = selected.sensitivity.slice(0, 8);
    const allBounds = topDrivers.flatMap((item) => [item.low, item.high]);
    const minimum = Math.min(...allBounds, selected.summary.eroi);
    const maximumEroi = Math.max(...allBounds, selected.summary.eroi);
    const padding = Math.max((maximumEroi - minimum) * .08, .1);
    const scaleMin = minimum - padding;
    const scaleMax = maximumEroi + padding;
    const position = (value) => (value - scaleMin) / (scaleMax - scaleMin) * 100;
    $("#sensitivity-list").innerHTML = topDrivers.map((item) => {
      const isOutput = item.table !== "inputs";
      const left = position(item.low);
      const right = position(item.high);
      return `
        <div class="sensitivity-row">
          <div class="sens-name"><span class="sens-direction ${isOutput ? "output" : ""}"></span><span>${escapeHTML(item.label)}</span></div>
          <div class="sens-track" aria-label="${escapeHTML(item.label)} EROI ${numberFormat(item.low, 2)} 到 ${numberFormat(item.high, 2)}">
            <span class="sens-span ${isOutput ? "output" : ""}" style="left:${left}%;width:${Math.max(right - left, 1)}%"></span>
            <span class="sens-base" style="left:${position(selected.summary.eroi)}%"></span>
          </div>
          <div class="sens-value"><b>${numberFormat(item.swing, 2)}</b><small>${numberFormat(item.low, 2)}–${numberFormat(item.high, 2)}</small></div>
        </div>
      `;
    }).join("");
  }

  function renderMaterials() {
    $("#nutrient-grid").innerHTML = data.modes.map((mode) => `
      <article class="nutrient-card">
        <div class="nutrient-card-head"><h3>${escapeHTML(mode.name)}</h3><span>kg 养分 / hm²</span></div>
        ${Object.entries(mode.nutrients).map(([symbol, nutrient]) => {
          const maximum = Math.max(nutrient.input, nutrient.export, 1);
          return `
            <div class="nutrient-row">
              <div class="nutrient-symbol">${symbol === "P2O5" ? "P₂O₅" : symbol === "K2O" ? "K₂O" : symbol}</div>
              <div class="nutrient-bars">
                <div class="nutrient-bar-line"><span>外部投入</span><div class="nutrient-track"><div class="nutrient-fill input" style="width:${nutrient.input / maximum * 100}%"></div></div><b>${numberFormat(nutrient.input, 1)}</b></div>
                <div class="nutrient-bar-line"><span>带出产品</span><div class="nutrient-track"><div class="nutrient-fill export" style="width:${nutrient.export / maximum * 100}%"></div></div><b>${numberFormat(nutrient.export, 1)}</b></div>
              </div>
              <div class="nutrient-balance"><span>表观盈余</span><b>${numberFormat(nutrient.surplus, 1)}</b><small>输出效率 ${numberFormat(nutrient.nuePct, 1)}%</small></div>
            </div>
          `;
        }).join("")}
      </article>
    `).join("");

    $("#circularity-grid").innerHTML = data.modes.map((mode) => {
      const color = mode.id === "rice_fish" ? "#e0905d" : "#72b6a6";
      return `
        <article class="circularity-card">
          <div class="circular-ring" style="--pct:${mode.summary.circularityPct}%;--ring-color:${color}"><strong>${numberFormat(mode.summary.circularityPct, 1)}%</strong></div>
          <div class="circular-copy">
            <h3>${escapeHTML(mode.name)}</h3>
            <p>外部投入干物质 ${numberFormat(mode.summary.externalInputDryMatterKg, 0)} kg；田内回收干物质 ${numberFormat(mode.summary.recycledDryMatterKg, 0)} kg。循环流包括未带出秸秆和自产米糠。</p>
          </div>
        </article>
      `;
    }).join("");

    const first = data.modes[0];
    const second = data.modes[1];
    const pair = (key) => `${numberFormat(first.summary[key], 0)} / ${numberFormat(second.summary[key], 0)}`;
    $("#material-ledger").innerHTML = `
      <div class="material-stat"><span>外部投入干物质</span><strong>${pair("externalInputDryMatterKg")}</strong><small>kg / hm² · 稻鱼 / 稻螺</small></div>
      <div class="material-stat"><span>内部回收干物质</span><strong>${pair("recycledDryMatterKg")}</strong><small>kg / hm² · 稻鱼 / 稻螺</small></div>
      <div class="material-stat"><span>带出产品干物质</span><strong>${pair("exportedDryMatterKg")}</strong><small>kg / hm² · 稻鱼 / 稻螺</small></div>
      <div class="material-stat"><span>循环能占产出能</span><strong>${numberFormat(first.summary.recycledEnergySharePct, 1)}% / ${numberFormat(second.summary.recycledEnergySharePct, 1)}%</strong><small>稻鱼 / 稻螺</small></div>
    `;
  }

  const TABLE_COLUMNS = {
    inputs: [
      ["mode", "模式", "text"], ["item", "条目", "text"], ["category", "类别", "category"],
      ["quantity", "数量", "num1"], ["unit", "单位", "text"], ["dm_fraction", "干物质比例", "pct"],
      ["n_pct_dm", "N% DM", "num2"], ["p2o5_pct_dm", "P₂O₅% DM", "num2"],
      ["k2o_pct_dm", "K₂O% DM", "num2"], ["energy_mj_per_unit", "能值 MJ/单位", "num2"],
      ["data_status", "状态", "status"], ["note", "来源备注", "note"],
    ],
    outputs: [
      ["mode", "模式", "text"], ["item", "条目", "text"], ["category", "类别", "category"],
      ["quantity", "带出鲜重 kg", "num1"], ["dm_fraction", "干物质比例", "pct"],
      ["n_pct_dm", "N% DM", "num2"], ["p2o5_pct_dm", "P₂O₅% DM", "num2"],
      ["k2o_pct_dm", "K₂O% DM", "num2"], ["energy_mj_per_kg_dm", "能值 MJ/kg DM", "num2"],
      ["uncertainty_pct", "相对扰动", "pct"], ["data_status", "状态", "status"], ["note", "来源备注", "note"],
    ],
    recycling: [
      ["mode", "模式", "text"], ["item", "条目", "text"], ["category", "类别", "category"],
      ["gross_fresh_kg", "毛鲜重 kg", "num1"], ["dm_fraction", "干物质比例", "pct"],
      ["recovery_fraction", "回收比例", "pct"], ["n_pct_dm", "N% DM", "num2"],
      ["p2o5_pct_dm", "P₂O₅% DM", "num2"], ["k2o_pct_dm", "K₂O% DM", "num2"],
      ["energy_mj_per_kg_dm", "能值 MJ/kg DM", "num2"], ["uncertainty_pct", "相对扰动", "pct"],
      ["data_status", "状态", "status"], ["note", "来源备注", "note"],
    ],
  };

  function tableCell(row, column, type) {
    const value = row[column];
    if (type === "status") return `<span class="status-badge">${escapeHTML(value)}</span>`;
    if (type === "category") return escapeHTML(data.categoryLabels[value] ?? value);
    if (type === "mode") {
      return `<span class="mode-badge ${escapeHTML(value)}">${escapeHTML(data.modeLabels[value] ?? value)}</span>`;
    }
    if (type === "note") return escapeHTML(value);
    if (type === "pct") return numberFormat(value * 100, 1) + "%";
    if (type === "num1") return numberFormat(value, 1);
    if (type === "num2") return numberFormat(value, 2);
    return escapeHTML(value);
  }

  function renderTable() {
    const columns = TABLE_COLUMNS[state.table];
    const rows = data.raw[state.table].filter((row) => state.tableMode === "all" || row.mode === state.tableMode);
    $("#data-table-head").innerHTML = `<tr>${columns.map(([, label]) => `<th scope="col">${label}</th>`).join("")}</tr>`;
    $("#data-table-body").innerHTML = rows.map((row) => `
      <tr>
        ${columns.map(([column, , type]) => {
          const className = type === "num1" || type === "num2" || type === "pct" ? "num" : type === "note" ? "note-cell" : "";
          return `<td class="${className}">${tableCell(row, column, type)}</td>`;
        }).join("")}
      </tr>
    `).join("");
    const names = { inputs: "外部投入", outputs: "带出产品", recycling: "内部循环流" };
    $("#table-caption").textContent =
      `${names[state.table]}共 ${rows.length} 行。百分数字段均按表头注明干物质或比例口径；能量系数是单位数量或每 kg 干物质的 MJ。`
      + "“assumption” 表示当前为教学参数，替换为实测数据后再作实际判断。";
    $("#download-csv").href = `data/${state.table === "recycling" ? "recycling_flows" : state.table}.csv`;
  }

  function renderAll() {
    setPressedModeButtons();
    renderOverview();
    renderScenario();
    renderEnergy();
    renderMaterials();
  }

  $$(".mode-switch [data-mode]").forEach((button) => {
    button.addEventListener("click", () => {
      state.mode = button.dataset.mode;
      renderAll();
    });
  });

  $$("[data-scenario]").forEach((input) => {
    input.addEventListener("input", () => {
      const key = input.dataset.scenario;
      state.scenario[key] = Number(input.value);
      $(`#out-${key}`).textContent = `${state.scenario[key] > 0 ? "+" : ""}${state.scenario[key]}%`;
      renderScenario();
    });
  });

  $("#scenario-reset").addEventListener("click", () => {
    state.scenario = { aquatic: 0, feed: 0, fertilizer: 0 };
    $$("[data-scenario]").forEach((input) => {
      input.value = "0";
      $(`#out-${input.dataset.scenario}`).textContent = "0%";
    });
    renderScenario();
  });

  $$("[data-table]").forEach((button) => {
    button.addEventListener("click", () => {
      state.table = button.dataset.table;
      $$("[data-table]").forEach((tab) => tab.setAttribute("aria-selected", String(tab === button)));
      renderTable();
    });
  });

  $("#table-mode").addEventListener("change", (event) => {
    state.tableMode = event.target.value;
    renderTable();
  });

  initStaticContent();
  renderAll();
  renderTable();
})();
