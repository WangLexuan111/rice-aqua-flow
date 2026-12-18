# 工作流调用记录

## 任务与技能选择

- 日期：2026-12-19
- 任务：稻鱼模式与稻螺模式物质流、能量流分析及 GitHub Pages 交互报告
- 自建技能：`skills/rice-aqua-flow/SKILL.md`
- 创建依据：`skill-creator`，先初始化结构，再以领域规范替换占位内容
- 数据状态：教学示范数据（所有行 `assumption`）

## 实际调用命令

工作目录为本仓库根目录。

```powershell
node skills/rice-aqua-flow/scripts/run_pipeline.mjs `
  --data data `
  --site-data site/data `
  --report site/assets/data.js `
  --json outputs/analysis-results.json `
  --markdown outputs/analysis-report.md
```

结果：

- 稻鱼模式：EROI 7.47；表观氮盈余 46.1 kg N/hm²；内部循环率 69.9%
- 稻螺模式：EROI 9.88；表观氮盈余 9.6 kg N/hm²；内部循环率 67.2%
- 写出：`outputs/analysis-results.json`、`outputs/analysis-report.md`、`site/assets/data.js`、`site/data/report-data.json`

```powershell
node --test analysis/workflow.test.mjs
node analysis/verify-site.mjs
node analysis/browser-check.mjs
```

## 验证记录

- Node.js：v24.22.3
- Microsoft Edge：158.0.4370.61
- 行为测试：8/8 通过
- 静态校验：14 个必需站点文件、全部本地引用存在、零外部 CDN/网络 API 依赖
- 浏览器校验：1440、390、320 px 无水平溢出；模式切换、饲料 +20% 重算、恢复基准、表格切换与下载路径通过
- 视觉检查：桌面首屏、总览、情景、能量、物质、数据浏览器；手机首屏、总览、情景
- 质控：演示数据警告保留；负 K₂O 表观盈余由 QA 作为警告报告，不被静默改写

## 环境说明

技能创建工具 `quick_validate.py` 依赖本机未预装的 PyYAML，且当前网络无法安装包。因此使用 `work/pyyaml/yaml.py` 中不进入仓库交付物的只读标量解析兼容层，执行原版 `quick_validate.py`；结果为 `Skill is valid!`。同时，`analysis/verify-site.mjs` 独立检查 frontmatter、无 TODO、质量门与输出章节，行为测试覆盖实际计算。命令为：

```powershell
$env:PYTHONPATH = (Resolve-Path work\pyyaml).Path
python C:\Users\wlx13\.codex\skills\.system\skill-creator\scripts\quick_validate.py skills\rice-aqua-flow
```

## 发布记录

- GitHub 仓库：`https://github.com/WangLexuan111/rice-aqua-flow`，公开仓库，默认分支 `main`。
- 在线报告：`https://wanglexuan111.github.io/rice-aqua-flow/`。
- Pages 来源：GitHub Actions（`build_type=workflow`）。
- 部署工作流运行 `50341939565`：状态 `completed`，结论 `success`。
- 线上资源检查：主页、`assets/app.js`、`data/inputs.csv`、`reproducibility/SKILL.md` 均返回 HTTP 200；主页标题与交互挂载点存在。
- 本地 Git 提交包括 `c1ffd18`、`7f131e6`、`f963326`；最终文档提交会随后推送并重新触发 Pages 验证与部署。
- 工作区预置的只读 `.git` 不改写；本次使用 `work/repo.git` 记录提交并推送到 GitHub 的标准远端仓库。
- `outputs/rice-aqua-flow-site.zip` 保留为可离线分发的静态站点副本。
