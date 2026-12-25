# ICS' ink

《我怎么可能成为 ICS 的恋人，不行不行！》—— 基于 **Astro** 打造的静态连载阅读站，支持部署到 **GitHub Pages**。

## 特性

- **书架式首页**：汇总章节数、总字数、预计阅读时长与「继续阅读 / 已读」本地记忆
- **沉浸式阅读体验**：
  - 纸白 / 护眼（米黄）/ 墨黑三种主题
  - 宋体（小说质感）/ 黑体（清爽）字体切换
  - 字号（15px–24px）、行间距、版心宽度可调（偏好自动保存在本地）
  - 顶部细线阅读进度条 + 百分比显示 + 自动记住阅读位置
  - 侧滑章节目录抽屉、上下篇导航卡片、键盘 `←` / `→` 切章
- **零外部字体阻塞**：使用系统高品质中文字体栈，国内访问加载更快
- **自动部署**：内置 GitHub Actions，推送到 `main` 分支即自动构建并发布到 GitHub Pages

## 本地开发

```bash
npm install
npm run dev
```

重新从 `ics发电` 文件夹导入最新稿件：

```bash
node scripts/import-chapters.mjs
```

## 部署到 GitHub Pages

1. 在 GitHub 上新建一个**公开（Public）**仓库，例如 `ICSmyBeloved`。
2. 推送本项目到该仓库的 `main` 分支：
   ```bash
   git remote add origin https://github.com/wzq152/ICSmyBeloved.git
   git branch -M main
   git push -u origin main
   ```
3. 打开仓库 **Settings → Pages**，在 **Build and deployment → Source** 中选择 **GitHub Actions**。
4. 等待约 1 分钟构建完成后，即可访问：
   `https://wzq152.github.io/ICSmyBeloved/`

> 注：`astro.config.mjs` 会自动读取 GitHub Actions 的 `GITHUB_REPOSITORY` 环境变量设置 `site` 与 `base`，无需手动改路径。
