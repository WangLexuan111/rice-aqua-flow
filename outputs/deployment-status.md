# GitHub Pages 部署状态

## 已完成

- 静态报告站点位于 `site/`，可完全离线打开。
- 8 项分析行为测试通过。
- 静态站点校验通过：所需文件、本地引用和数据一致性。
- Microsoft Edge 浏览器校验通过：1440、390、320 px，以及模式切换、情景重算、恢复基准和数据表切换。
- GitHub Pages 工作流位于 `.github/workflows/pages.yml`，发布前会再次执行测试和静态校验。
- 本站点压缩包：`outputs/rice-aqua-flow-site.zip`。

## 尚未完成

本环境没有 GitHub 账户登录凭据，因此无法创建远端仓库、推送提交或启用 Pages。站点已准备好，但**没有公开的 Pages URL**，不应记录为已上线。

## 两种完成发布的方法

### 方法 A：通过 GitHub Actions 发布完整仓库

1. 在 GitHub 新建公开仓库，例如 `rice-aqua-flow`。
2. 将本项目提交并推送到该仓库的 `main` 分支。
3. 打开 **Settings → Pages → Build and deployment**，把 **Source** 设为 **GitHub Actions**。
4. 推送后等待 `Verify and deploy GitHub Pages` 工作流完成，网址通常为：

   `https://<你的用户名>.github.io/rice-aqua-flow/`

### 方法 B：只发布压缩包中的站点

1. 在 GitHub 新建仓库。
2. 解压 `outputs/rice-aqua-flow-site.zip`，把其中所有内容放在仓库根目录。
3. 打开 **Settings → Pages**，选择 **Deploy from a branch**，分支选 `main`、目录选 `/ (root)`。
4. 保存后等待 Pages 构建。

方法 A 会同时公开技能、源数据、代码、测试和工作流日志；方法 B 更快，但只公开静态报告。
