# GitHub Pages 部署状态

## 已上线

- **在线交互报告：** https://wanglexuan111.github.io/rice-aqua-flow/
- **GitHub 仓库：** https://github.com/WangLexuan111/rice-aqua-flow
- **仓库可见性：** Public
- **发布分支：** `main`
- **Pages 来源：** GitHub Actions
- **部署工作流：** `Verify and deploy GitHub Pages`
- **首次部署结果：** `completed / success`
- **站点分发副本：** `outputs/rice-aqua-flow-site.zip`

## 线上检查

- 主页返回 HTTP 200，标题为“稻鱼 × 稻螺｜物质流与能量流交互报告”。
- `assets/app.js` 返回 HTTP 200，内容类型为 JavaScript。
- `data/inputs.csv` 返回 HTTP 200，可在线下载。
- `reproducibility/SKILL.md` 返回 HTTP 200，自建技能可在线查看。
- GitHub Pages 工作流已在发布前通过 Node 行为测试和离线站点静态校验。

## 更新方式

向 `main` 分支推送新提交会重新运行验证与部署工作流。流水线重新计算可使用：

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
