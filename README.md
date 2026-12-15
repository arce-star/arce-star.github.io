# arce-star.github.io

严亦乐的个人主页：<https://arce-star.github.io/>

这是一个纯静态站点，没有构建步骤。推送到 `main` 分支后，GitHub Pages 会自动发布。

## 本地预览

需要 Node.js 20+（当前 CI 使用 Node 22）。

```powershell
node scripts/serve.mjs          # http://localhost:8000/
node scripts/serve.mjs 8080     # 指定端口
```

## 检查

```powershell
node --test                        # 单元测试（自动发现 tests/ 下的测试文件）
node scripts/check-links.mjs       # 本地链接与资源路径检查
```

GitHub Actions 会在 push 和 pull request 时自动运行这两项（见 `.github/workflows/site-checks.yml`）。

## 目录

- `index.html`：学术主页主页面（关于我、论文、MATLAB 项目、MadEvolve、绘图 Prompt）。
- `complex-lab.html`、`life.html`、`neural-life.html` 等：Complex Systems Lab 交互实验。
- `flipbook/`、`volatility-radar/`、`plan-e/`、`reading.html`、`shijing/`、`keepsakes/`、`video-ai.html`：各独立子站。
- `assets/`：样式、脚本、数据、图片和本地化的第三方资源。
- `scripts/`：本地预览、链接检查和私人区加解密脚本。
- `tests/`：Node 测试。
- `plan-e/archive.html`：Plan E 快照与 CSV 归档；大体积 CSV 数据在 `plan-e/archive-data.js` 中按需加载。

## 内容维护

- 主页面内容在 `index.html`；子站内容分别在各目录的 HTML 或数据文件中。
- 修改后请先在本地预览，并运行上面的检查命令。
- 新增公开页面时，同步更新 `sitemap.xml`（或手动生成）并确认没有把页面放进 robots 禁止抓取的路径。
- 分享封面位于 `assets/images/og-cover.png`（1200×630），各入口页的 Open Graph 元数据引用它。

## 绘图 Prompt

- 数据在 `assets/data/drawing-prompts.json`，示例图在 `assets/images/prompts/`；卡片和详情弹窗由 `index.html` 渲染。
- 新增 Prompt：向 JSON 的 `prompts` 数组追加对象，至少提供 `id`、`title`、`summary`（或 `description`）、`prompt`、`cover`/`images`、`author`、`source`、`sourceUrl`、`collection`、`collectionUrl`、`model`、`ratio`、`tags`。
- 首页只会在打开“绘图 Prompt”面板时请求该 JSON，新增条目不需要改 HTML。
- 提示词和示例图的版权归原作者；新增时请保留 `author`、`sourceUrl`、`collectionUrl` 等来源信息。

## 私人区

- 明文的 `home-content.html` 只在本地保留，已被 `.gitignore` 排除；不要提交。
- 修改明文后运行 `node scripts/encrypt.js`，重新生成 `js/encrypted-content.js` 并提交后者。
- 私人区 iframe 子页面只带客户端 `sessionStorage` 检查，它不是服务端访问控制；敏感材料不要只依赖这个检查，应放入加密的私人区内容中。

## 第三方资源与 Key

- Font Awesome、KaTeX、matter-js、twgl、Neural CA 等已放在 `assets/vendor/`，页面不再依赖 cdnjs / jsDelivr / Google Fonts。
- 需要 DeepSeek Key 的工具页默认把 Key 保存在当前标签页的 `sessionStorage`，关闭标签页即失效；不要把 Key 写进代码或提交到仓库。
- `keepsakes/` 有自己的 `AGENTS.md` 工作约定；该目录的图片与元数据必须先在仓库外准备草稿、本地预览并得到明确确认后才能发布。
