# 稻鱼 × 稻螺：物质流与能量流可复现工作流

**在线交互报告：** https://wanglexuan111.github.io/rice-aqua-flow/  
**GitHub 仓库：** https://github.com/WangLexuan111/rice-aqua-flow

一个面向真实科研数据协作场景的 AI4S 教学项目。它把稻鱼和稻螺共作的外部投入、带出产品和田内循环分开记账，在同一系统边界下计算养分平衡、干物质循环、能值回报和稻谷强度，并用固定种子的参数扰动与单项敏感性检查结论稳健性。

项目包含自定义技能、零依赖分析引擎、示例数据、行为测试、离线交互式网页和 GitHub Pages 自动部署配置。

> **数据声明：** 仓库自带的是教学示范数据，`meta.json` 标记为 `illustrative_demonstration`，所有数据行均为 `assumption`。量级用于跑通工作流，不是任何试验站的实测结果，也不能用于真实农场或区域外推。

## 快速运行

要求 Node.js 20 或更高版本，不需要安装第三方包。

```powershell
node skills/rice-aqua-flow/scripts/run_pipeline.mjs `
  --data data `
  --site-data site/data `
  --report site/assets/data.js `
  --json outputs/analysis-results.json `
  --markdown outputs/analysis-report.md

node --test analysis/workflow.test.mjs
node analysis/verify-site.mjs
```

本地直接双击 `site/index.html` 即可浏览，无需服务器、数据库或外部 CDN。安装 Microsoft Edge 后可再运行：

```powershell
node analysis/browser-check.mjs
```

它通过浏览器调试协议在 1440、390 和 320 px 宽度检查横向溢出、模式切换、情景重算、恢复基准与数据表切换，并把验证截图写入被 Git 忽略的 `work/`。

## 项目结构

| 路径 | 内容 |
|---|---|
| `skills/rice-aqua-flow/SKILL.md` | 自建技能入口：目标、输入、步骤、公式、质量门和输出 |
| `skills/rice-aqua-flow/references/schema-and-methods.md` | 字段、边界、公式、抽样和发布规范 |
| `skills/rice-aqua-flow/scripts/flow-core.mjs` | 校验、物质/能量核算、蒙特卡洛筛查、敏感性 |
| `skills/rice-aqua-flow/scripts/run_pipeline.mjs` | 命令行入口和报告产物写出 |
| `data/inputs.csv` | 外部投入台账 |
| `data/outputs.csv` | 带出产品台账 |
| `data/recycling_flows.csv` | 田内循环流台账 |
| `data/assumptions.json` | 边界、规则、模拟设置、解释限制与参考文献 |
| `analysis/workflow.test.mjs` | 公式、去重、确定性、区间与质控行为测试 |
| `analysis/verify-site.mjs` | 静态站点引用、离线性和数据一致性校验 |
| `analysis/browser-check.mjs` | Edge 真实浏览器交互与响应式检查 |
| `site/` | GitHub Pages 发布目录 |
| `outputs/` | 机器可读结果、Markdown 报告和预览 |
| `workflow-log.md` | 实际调用、检查和发布记录 |

## 核算设计

主功能单位是 **1 hm² 稻田、一个稻作季、农场门**。基准结果不做产品间分配；稻谷吨强度只以带出农场的稻谷为分母。

三张台账互斥：

1. `inputs.csv` 只记跨入农场边界的物料与能量。
2. `outputs.csv` 只记离开农场门的稻谷、稻草和鱼/螺。
3. `recycling_flows.csv` 记未带出秸秆和自产米糠的田内回收。

核心指标：

- 表观养分盈余 = 外部投入养分 − 带出产品养分。
- 养分输出效率 = 带出产品养分 ÷ 外部投入养分 × 100%。
- EROI = 总输出生物质能 ÷ 外部投入能。
- 内部循环率 = 回收干物质 ÷（外部投入干物质 + 回收干物质）× 100%。

表观盈余不是径流、淋溶或排放；EROI 的分母不含太阳辐射；内部循环率不是生态服务评分。这些边界同时写在技能、报告和网页中。

## 当前示范结果

| 指标 | 稻鱼模式 | 稻螺模式 |
|---|---:|---:|
| EROI | 7.47 | 9.88 |
| 外部投入能（MJ/hm²） | 27,731 | 21,236 |
| 输出生物质能（MJ/hm²） | 207,192 | 209,729 |
| 稻谷吨能值（MJ/t） | 4,473 | 3,481 |
| 表观氮盈余（kg N/hm²） | 46.1 | 9.6 |
| 氮输出效率 | 63.8% | 90.0% |
| 干物质内部循环率 | 69.9% | 67.2% |

页面同时显示 5,000 次逐行参数筛查区间和 ±20% 单项敏感性。区间是核算筛查，不是统计置信区间。

## 替换为真实数据

1. 保持 CSV 字段，逐行填写数量、单位、干物质与养分口径、能值系数、`data_status` 和来源备注。
2. `n_pct_dm`、`p2o5_pct_dm`、`k2o_pct_dm` 为干基百分数；非物料行填 0。
3. 自产米糠进入循环表时，必须从带出稻谷当量中扣除，避免重复计数。
4. 更新 `meta.json` 的项目来源与 `assumptions.json` 的边界、模拟设置和限制。
5. 重新运行流水线与全部验证。若有任何 `assumption` 行，网页与报告必须保留醒目警告。

## 发布到 GitHub Pages

`.github/workflows/pages.yml` 在推送到 `main` 或手动触发时执行：

1. 运行 Node 行为测试与静态站点校验。
2. 将 `site/` 作为 Pages artifact 上传。
3. 通过 GitHub Pages 官方部署动作发布。

仓库 **Settings → Pages → Build and deployment → Source** 设为 **GitHub Actions** 后即可生成公开网址。页面没有外部脚本、字体或图表库依赖，发布目录与本地页面一致。

## 方法参考

- IPCC (2006), *2006 IPCC Guidelines for National Greenhouse Gas Inventories*, Vol. 4。
- FAO (2022), *The State of World Fisheries and Aquaculture 2022*。
- Pretty & Bharucha (2014), Sustainable intensification in agricultural systems, *Annals of Botany* 114:1571–1596。

这些文献支撑系统边界和多重指标意识，不代表示范参数已经过当地验证。
