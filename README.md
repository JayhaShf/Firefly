# JayhaShf 的博客

基于 [Astro](https://astro.build) 与 [Firefly](https://github.com/CuteLeaf/Firefly) 主题深度个人化改造的个人博客，配套自研的 `backend/` 管理后台。

- 站点：<https://blog.jayha.top>
- 后台：<https://admin.jayha.top>（独立 Node 服务）
- 部署与后台运维说明：[DEPLOYMENT.md](./DEPLOYMENT.md)

## 当前特性

- **个人化视觉**：单色透明蝉标、中性色界面、基于 RGB 的主题色自动取色与 RGB 调色盘、亮色/深色模式。
- **完整后台闭环**：文章编辑与实时预览、Markdown 工具栏、分类/标签/系列管理、媒体上传裁剪与按用途优化（WebP/PNG），删除支持 2 分钟撤回。
- **手动同步**：后台保存只写入生成的配置 JSON 并加入同步队列，点击「立即同步」后合并提交到 GitHub，避免每次保存都触发部署。
- **可配置页面**：动态、项目、相册（含加密相册）、书签导航、关于页、友链、打赏、公告、评论、音乐、壁纸等由 `src/config/generated/*.json` 驱动，可直接在后台编辑。
- **内容与订阅**：Markdown/MDX 文章、标签/分类/系列/归档、相关文章、RSS/Atom/Sitemap、Pagefind 全文搜索、Open Graph 分享图。
- **按需精简**：Live2D/Spine 看板娘模型、示例音乐、默认打赏码与旧示例内容已从仓库移除；需要时按配置自行补充资源。

## 环境要求

- Node.js **>= 22.23.4**
- pnpm **12.23.0**（仓库通过 `packageManager` 与 `preinstall` 固定）
- 后台服务同样使用 pnpm，生产镜像见 `backend/Dockerfile`

## 本地开发

```bash
pnpm install
pnpm dev        # http://localhost:4321
```

常用命令：

| 命令 | 作用 |
| --- | --- |
| `pnpm dev` / `pnpm start` | 启动 Astro 开发服务器 |
| `pnpm build` | 完整生产构建：GitHub 卡片数据 → LQIP → VNDB 封面（按需）→ Astro 构建 → 字体子集 → 内联脚本压缩 → Pagefind |
| `pnpm preview` | 本地预览 `dist/` |
| `pnpm check` | Astro 诊断 |
| `pnpm type-check` | TypeScript 检查 |
| `pnpm lint` / `pnpm format` | Biome 检查修复 / 格式化（`src` 与 `scripts`）|
| `pnpm new-post <filename>` | 创建文章草稿 |

管理后台本地运行：

```bash
cd backend
pnpm install
PORT=8796 HOST=127.0.0.1 REPO_MODE=local LOCAL_REPO_PATH=/home/jay/blog DEV_LOGIN=1 pnpm dev
```

完整环境变量、GitHub OAuth 与生产部署见 [DEPLOYMENT.md](./DEPLOYMENT.md)。后台测试：

```bash
cd backend
pnpm test
```

## 项目结构

```text
src/
├── config/              # 前台配置（见 src/config/README.md 的来源分工表）
│   ├── generated/       # 后台可编辑配置 JSON（提交到仓库，保存后进入同步队列）
│   ├── siteConfig.ts    # 站点基础默认值 + generated/site.json 合并
│   ├── navBarConfig.ts  # 导航链接预设（仅代码维护）
│   └── ...
├── content/
│   ├── posts/           # 文章（Markdown/MDX）
│   └── spec/            # 留言板/友链补充说明
├── components/          # Astro 静态组件与 Svelte 交互组件
├── layouts/             # 页面布局与全局配置注入
├── pages/               # 路由（含 RSS/Atom/OG 图片）
├── styles/              # 全局样式与页面样式
├── plugins/             # 自定义 remark/rehype 插件
└── utils/               # 排序、日期、图片、Schema 等工具

backend/
├── src/                 # Node 后台：server、settings、sync、repo、media、posts、preview
├── public/              # 后台前端静态资源
├── test/                # node:test 单元测试
└── Dockerfile

scripts/                 # 构建期脚本（LQIP、字体子集、Pagefind、资源裁剪等）
public/                  # 直接复制到 dist 的静态资源（favicon、uploads 等）
```

## 配置从哪里改？

- **后台接管的配置**：保存在 `src/config/generated/*.json`，包括站点设置、个人资料、壁纸、公告、友链、打赏、评论、音乐、许可证、动态、项目、相册、书签导航、关于页；在 `admin.jayha.top` 保存后只加入同步队列，点击「立即同步」才会提交到 GitHub。
- **仅代码维护的配置**：`analyticsConfig.ts`、`coverImageConfig.ts`、`displaySettingsConfig.ts`、`effectsConfig.ts`、`expressiveCodeConfig.ts`、`fontConfig.ts`、`mermaidConfig.ts`、`navBarConfig.ts`、`pioConfig.ts`、`plantumlConfig.ts`、`sidebarConfig.ts`，以及 `siteConfig.ts` 中未被后台 JSON 覆盖的默认值。
- 详细字段与来源分工见 [src/config/README.md](./src/config/README.md)。

## 部署

- 前端静态构建产物在 `dist/`。仓库包含 Vercel 配置（`vercel.json`）、Cloudflare 适配配置（`wrangler.jsonc`）与 GitHub Actions 工作流（`.github/workflows/`）。
- CI 构建使用完整 `pnpm build`，部署工作流使用 `--frozen-lockfile`。
- 后台是独立 Node 服务，SQLite 存待同步队列并推送到 GitHub；Docker 构建通过 `NPM_REGISTRY` 参数选择镜像源（默认官方 npm registry）。
- 页面开关可通过 `.github` 部署环境变量 `PUBLIC_PAGES_<KEY>=true/false` 覆盖，无需改仓库配置。

## 资源说明

- 字体子集、LQIP、Pagefind 搜索结果和内联脚本压缩都在 `pnpm build` 中生成。
- 看板娘模型（Live2D/Spine）与示例音频、示例打赏码不再随仓库分发；启用 `pioConfig.ts` 前请按配置路径自行准备资源。
- 图片上传由后台按用途自动裁剪并转为 WebP/PNG，上传文件位于 `public/uploads/`。

## 致谢与许可

感谢上游 [CuteLeaf/Firefly](https://github.com/CuteLeaf/Firefly) 与 [saicaca/fuwari](https://github.com/saicaca/fuwari) 的设计与实现。原主题部分视觉素材版权归原作者及游戏《崩坏：星穹铁道》开发商米哈游所有。

本项目遵循 [MIT License](./LICENSE)。
