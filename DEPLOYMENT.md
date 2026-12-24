# Firefly 博客完整部署方案

本文对应仓库当前状态：已迁移旧博客文章、站点域名已指向 `https://blog.jayha.top`，并新增了位于 `backend/` 的管理后台。

## 1. 总体架构

```
浏览器访客
   │
   ▼
blog.jayha.top ──► 静态博客（Vercel / Cloudflare Pages / GitHub Pages 三选一）
                       ▲
                       │ 每次 push 自动重新构建
GitHub: JayhaShf/Firefly ◄──┐
   ▲                        │ git commit（Git Data API）
   │ 首次启动读取配置/文章    │
   │                        │
admin.jayha.top ──► Caddy(HTTPS) ──► 127.0.0.1:8787
                                      └─ backend（Node + SQLite + 管理面板）
                                         登录：GitHub OAuth（仅 JayhaShf）
```

| 组件 | 作用 | 部署位置 |
| --- | --- | --- |
| 静态博客 | 展示文章、壁纸、配置 | Vercel / Cloudflare Pages / GitHub Pages 三选一 |
| 管理后台 `backend/` | 改配置、写文章、传图片，并提交到 GitHub | 你的 VPS（Docker Compose） |
| 管理员域名 | 访问管理后台 | `admin.jayha.top`（需新增 DNS A 记录） |
| 博客域名 | 访问新博客 | `blog.jayha.top` |
| GitHub 仓库 | 源码与配置的唯一来源 | `https://github.com/JayhaShf/Firefly` |

数据流：后台保存 → 写入 `src/config/generated/*.json`、文章或 `public/uploads/*` → 提交到 GitHub `master` → 前端平台构建上线（约 1～3 分钟）。

## 2. 前置准备

需要准备以下账号和凭据：

1. **GitHub 账号**：`JayhaShf`，仓库 `JayhaShf/Firefly` 已存在。
2. **GitHub OAuth App**：用于登录管理后台。
3. **GitHub Fine-grained PAT**：给后端提交代码用，权限最小化。
4. **VPS**：安装 Linux、Docker、Docker Compose、Caddy（或 Nginx）。
5. **域名 DNS 控制权**：`jayha.top` 当前托管在 DNSPod（NS 为 `sea.dnspod.net`、`jujube.dnspod.net`）。
6. **前端托管平台账号**：Vercel 或 Cloudflare（GitHub Pages 无需额外注册）。

## 3. 配置 DNS（DNSPod）

先确认当前记录：

- `blog.jayha.top` 目前是 `CNAME → huadao1108.github.io`（旧 Hexo 站，GitHub Pages）
- 旧站仓库为 `JayhaShf/Huadao1108.github.io`

需要新增/修改：

| 主机记录 | 类型 | 记录值 | 说明 |
| --- | --- | --- | --- |
| `admin` | A | 你的 VPS 公网 IPv4 | 管理后台，**先不要开 CDN 代理** |
| `blog` | CNAME | 见下表对应平台 | 等前端平台创建完成后再改 |

如果 VPS 有 IPv6，可再加一条 `admin` 的 AAAA 记录。

`blog` 的 CNAME 目标取决于前端平台：

| 平台 | `blog` 的 CNAME 记录 |
| --- | --- |
| Vercel | `cname.vercel-dns.com`（以 Vercel 控制台显示为准） |
| Cloudflare Pages | `<项目名>.pages.dev`（Cloudflare 托管 DNS 时自动生成） |
| GitHub Pages | `jayhashf.github.io` |

> 修改 DNS 后旧站可能还会保留一段时间，受原 TTL（当前 3600 秒）影响；建议改前把 TTL 调小到 600。

## 4. 部署静态博客前端

三选一即可，推荐 **Vercel**（文章原方案推荐，配置最简单）或 **Cloudflare Pages**（国内访问通常更好）。三个平台都直接连接 GitHub 仓库，push 后自动构建。

### 方案 A：Vercel（推荐）

1. 打开 `https://vercel.com`，用 GitHub 登录。
2. `Add New → Project`，Import `JayhaShf/Firefly`。
3. 确认配置：
   - Framework Preset：`Astro`
   - Install Command：`pnpm install`
   - Build Command：`pnpm build`
   - Output Directory：`dist`
   - 仓库根目录已有 `vercel.json`，会自动提供上述值，仍需在界面确认。
4. 环境变量：
   - `NODE_VERSION=22`（如果平台允许选具体版本，选 24 也可以，仓库要求 `>=22.23.4`）
5. Deploy，完成后得到 `xxx.vercel.app` 临时地址。
6. 打开生成的临时地址确认首页、文章能访问后，进入项目 `Settings → Domains → Add`，添加 `blog.jayha.top`。
7. 到 DNSPod 把 `blog` 的 CNAME 改为 Vercel 给出的目标（一般为 `cname.vercel-dns.com`），等待证书签发完成。

### 方案 B：Cloudflare Pages

1. 打开 `https://dash.cloudflare.com`，左侧 `Workers 和 Pages → 创建 → Pages → 连接到 Git`。
2. 授权 GitHub，选择 `JayhaShf/Firefly`。
3. 构建设置：
   - Framework preset：`Astro`
   - Build command：`pnpm build`
   - Build output directory：`dist`
4. 环境变量：`NODE_VERSION=22`。
5. 保存并部署，得到 `<项目名>.pages.dev`。
6. 项目 → `自定义域` → 设置 `blog.jayha.top`。如果域名 DNS 不在 Cloudflare，到 DNSPod 添加 `blog CNAME <项目名>.pages.dev`。
7. 若构建时提示 pnpm 版本问题，可额外加 `PNPM_VERSION=12.23.0`。

### 方案 C：GitHub Pages（仓库已自带工作流）

仓库已有 `.github/workflows/deploy.yml`，push 到 `master` 后会自动构建并部署到 GitHub Pages。

1. 打开 `https://github.com/JayhaShf/Firefly/settings/pages`。
2. `Build and deployment → Source` 选择 `GitHub Actions`。
3. `Custom domain` 填 `blog.jayha.top`，保存。
4. 到 DNSPod 把 `blog` 的 CNAME 改为 `jayhashf.github.io`。
5. 等 Action 完成、证书签发后，勾选 `Enforce HTTPS`。
6. 如果 Actions 还没有自动运行，到仓库 `Actions` 页手动运行 `Deploy to GitHub Pages`。

### 旧站清理（重要）

确认新站 `blog.jayha.top` 可以访问后，处理旧仓库 `JayhaShf/Huadao1108.github.io`：

1. 打开旧仓库 `Settings → Pages`，把 `Custom domain` 中的 `blog.jayha.top` 移除并保存（或直接关闭旧仓库 Pages）。
2. 如果旧仓库根目录仍有 `CNAME` 文件，删除它并提交。
3. 不要删除旧仓库本身，保留历史内容即可。

否则两个仓库都声明 `blog.jayha.top`，可能造成 GitHub Pages 域名冲突或证书异常。

## 5. 准备管理后台的 GitHub 凭据

### 5.1 创建 GitHub OAuth App（管理员登录）

1. 打开 GitHub `Settings → Developer settings → OAuth Apps → New OAuth App`。
2. 填写：

| 字段 | 值 |
| --- | --- |
| Application name | `Firefly Admin`（任意） |
| Homepage URL | `https://admin.jayha.top` |
| Authorization callback URL | `https://admin.jayha.top/auth/github/callback` |

3. 创建后复制 `Client ID`，点 `Generate a new client secret` 生成并复制 `Client secret`。

> 回调地址必须与 `PUBLIC_BASE_URL` 拼接 `/auth/github/callback` 完全一致；不要带多余斜杠或端口。

### 5.2 创建 Fine-grained PAT（给后端推送代码）

1. GitHub `Settings → Developer settings → Personal access tokens → Fine-grained tokens → Generate new token`。
2. Repository access：`Only select repositories` → 只选 `JayhaShf/Firefly`。
3. Repository permissions：
   - `Contents`：`Read and write`
   - `Metadata`：`Read-only`（自动包含）
4. 生成并保存 token。只有这一个 token 有仓库写权限，OAuth App 只用于登录。

## 6. 部署管理后台到 VPS

以下步骤假设 VPS 为 Ubuntu/Debian；其他发行版换成对应包管理命令即可。

### 6.1 安装依赖

```bash
sudo apt update
sudo apt install -y ca-certificates curl git caddy
# 安装 Docker（如尚未安装）
curl -fsSL https://get.docker.com | sudo sh
sudo usermod -aG docker "$USER"
```

重新登录 SSH 让 docker 组生效。

防火墙/安全组至少放行：

- 22/tcp（SSH，建议限制来源 IP）
- 80/tcp、443/tcp（Caddy 申请证书和 HTTPS）
- 不要对外暴露 8787，Compose 已将它绑定在 `127.0.0.1`

### 6.2 拉取代码并配置环境变量

```bash
sudo mkdir -p /opt/firefly
sudo chown "$USER":"$USER" /opt/firefly
git clone --depth 1 https://github.com/JayhaShf/Firefly.git /opt/firefly
cd /opt/firefly/backend
cp .env.example .env
chmod 600 .env
```

编辑 `.env`：

```dotenv
PORT=8787
HOST=0.0.0.0
PUBLIC_BASE_URL=https://admin.jayha.top
DATA_DIR=/data

GITHUB_CLIENT_ID=你的 OAuth App Client ID
GITHUB_CLIENT_SECRET=你的 OAuth App Client Secret
ADMIN_GITHUB_LOGIN=JayhaShf

REPO_MODE=github
GITHUB_REPO=JayhaShf/Firefly
GITHUB_BRANCH=master
GITHUB_TOKEN=你的 Fine-grained PAT

SESSION_TTL_DAYS=30
MAX_UPLOAD_MB=15
MAX_BODY_MB=25
MAX_MEDIA_MB=512
MAX_ASSET_CACHE_MB=128
MAX_UNDO_MB=64
MAX_UNDO_ITEMS=50
GITHUB_TIMEOUT_MS=15000
```

后端安全护栏：GitHub API/OAuth 请求设有 15 秒超时（`GITHUB_TIMEOUT_MS` 可调）；同步前校验远端文件版本，若文件被外部修改会返回 409 并停止覆盖；后台同步列表会展开冲突详情，可选择「拉取远端（放弃本地改动）」恢复为远端版本，或「保留本地并刷新基线」后重新同步；媒体上传拒绝 SVG、检查文件签名与单文件/总量上限（`MAX_UPLOAD_MB` / `MAX_MEDIA_MB`）；远端资源缓存与撤回内存分别受 `MAX_ASSET_CACHE_MB`、`MAX_UNDO_MB` / `MAX_UNDO_ITEMS` 限制。

不要设置 `DEV_LOGIN=1`，生产环境必须关闭。

### 6.3 启动容器

```bash
cd /opt/firefly/backend
docker compose up -d --build
```

> 镜像入口脚本会先修正挂载到 `/data` 的目录权限，然后以非 root 的 `node` 用户（uid 1000）运行应用，因此不需要手动 `chown`；如果日志仍提示无法写入 `/data`，再手动执行 `sudo chown -R 1000:1000 ./data` 并重启容器。

首次启动时后端会：

1. 创建 `/data/admin.db`（SQLite）；
2. 从 GitHub 读取 `src/config/generated/*.json` 初始化配置；
3. 从 GitHub 读取 `src/content/posts/**.md(x)` 初始化文章列表。

如果启动报 GitHub 相关错误，优先检查 `GITHUB_TOKEN`、仓库名、分支名和 VPS 访问 GitHub 的网络。

> 如果 VPS 在中国大陆且拉取 `node:24-alpine` 很慢，请先给 Docker 配置镜像加速器，或把 `backend/Dockerfile` 的基础镜像换成可访问的镜像源。

### 6.4 配置 Caddy HTTPS 反向代理

```bash
sudo tee /etc/caddy/Caddyfile >/dev/null <<'EOF'
admin.jayha.top {
    reverse_proxy 127.0.0.1:8787
}
EOF
sudo caddy validate --config /etc/caddy/Caddyfile
sudo systemctl enable --now caddy
sudo systemctl reload caddy
```

确保 `admin.jayha.top` 的 A 记录已经指向 VPS 公网 IP，且 80/443 可从公网访问，Caddy 会自动申请 Let's Encrypt 证书。

访问 `https://admin.jayha.top`：

1. 点击「使用 GitHub 登录」；
2. 使用 `JayhaShf` 账号授权；
3. 登录成功后进入管理面板。

如果使用 Nginx 而不是 Caddy，核心配置是反代到 `http://127.0.0.1:8787` 并配置证书；注意保留 `Host` 头（`proxy_set_header Host $host;`）并支持普通 HTTP/1.1 即可，本项目没有 WebSocket 需求。

## 7. 上线验收流程

按顺序做一次完整验证：

1. **后台登录**：访问 `https://admin.jayha.top`，GitHub 登录成功，顶部显示 `@JayhaShf`。
2. **配置保存与手动同步**：进入「公告」修改内容 → 点「保存」→ 此时只加入同步列表，仓库文件不变；站点设置、壁纸与横幅、公告、个人资料、页脚 HTML 可先点「预览效果」查看当前草稿（支持亮色/深色切换），再保存并点击顶部「N 项待同步」→「立即同步」→ 到 GitHub 仓库看到后台生成的 commit。站点设置已按「基础信息 / 主题与基础布局 / 导航栏与站点图标 / 页面开关 / 文章列表与分页 / 文章页面 / 图片优化与订阅 / 第三方页面集成」分组，亮色与深色 Logo、favicon 可分别设置。主题色使用 RGB 模型（`themeColor.rgb.r/g/b`，0-255），后台提供取色器 + R/G/B 滑块 + HEX 预览；`autoColor` 默认开启，前台与后台都会从当前壁纸提取主 RGB 色自动更新主题色，关闭后使用手动 RGB 颜色。
3. **文章管理、编辑与实时预览**：编辑页采用三栏布局（文章信息 / Markdown 编辑器 / 实时预览）。文章路径统一放在「文章路径」分组内（文件路径、slug、最终 URL 和复制按钮）；分类可选择已有分类或直接输入新分类，标签支持选择已有标签、输入新建、回车/逗号添加和移除；工具栏支持加粗、斜体、删除线、标题、引用、列表、任务列表、行内代码、代码块、链接、图片上传、表格、提示框和分隔线，并支持 `Ctrl+B/I/K/S`、Tab 缩进、列表回车续写及粘贴/拖拽上传图片。右侧实时预览约 280ms 防抖更新并支持亮色/深色切换；点击「预览文章」可放大查看。勾选「隐藏文章」后，文章仍会生成详情页并可通过链接访问，但不会出现在首页、归档、分类、标签、搜索、相关推荐、系列列表和 RSS 中；勾选「草稿」则生产构建不生成该文章。保存（只进入同步列表）→ 立即同步 → 确认仓库出现 `src/content/posts/xxx.md`；删除文章后可在右下角提示中点击「撤回」恢复（2 分钟内有效，撤回后会重新进入同步列表）。
4. **媒体上传与针对性优化**：进入「媒体库」上传图片前会打开手动裁剪窗口，并按资源用途自动套用优化规格：头像/打赏者头像 1:1 裁剪并压到 512/256px WebP，Logo 限制 1024×512 WebP，桌面壁纸 2560×1600 WebP，移动壁纸 1280×1920 WebP，文章封面 1600×1200，文章配图 1600px，音乐封面 512px，站点图标按目标尺寸输出 PNG，收款码保留 PNG；GIF/SVG/ICO 保留原图，选择「原图上传」会跳过优化。媒体库上传按钮左侧还可手动选择通用、文章、头像、Logo、壁纸、音乐封面、收款码或站点图标预设，默认按文件名自动识别。→ 立即同步 → 确认仓库出现 `public/uploads/...` → 复制路径 `/uploads/...`，设置到头像或壁纸 → 保存 → 立即同步 → 等前端重新构建后访问图片 URL。
5. **站点资源管理**：进入「媒体库 → 站点资源」，确认资源按壁纸、头像与 Logo、文章图片、站点图标等分类筛选，并可再按亮色模式 / 深色模式 / 通用筛选；带模式标签的资源替换或删除只影响当前文件，不会同步替换另一模式文件。试一次「替换」（可先裁剪，扩展名必须与原文件一致，替换后未同步前即可预览待同步内容），再试删除未被引用的资源（支持提示内撤回）；被配置或文章引用的资源应返回 409 并列出引用位置。
6. **壁纸切换**：进入「壁纸与横幅」，替换桌面/移动壁纸路径或上传新图，保存后点「立即同步」，部署后确认首页生效。
7. **同步失败恢复**：可在网络异常时验证顶部「待同步」提示、同步列表和「立即同步」按钮；恢复后应能把 SQLite 中待同步内容补推到 GitHub。

> 后台保存不会立即触发构建；只有点击「立即同步」生成 GitHub commit 后，已连接 GitHub 的前端平台才会构建。如果同步成功但平台没有自动构建，检查平台的 Git 集成/分支是否为 `master`。后台管理界面的主题 RGB 与亮色/深色模式跟随「站点设置 → 主题与基础布局 → themeColor」同步；开启 `autoColor` 时前后台均按当前壁纸主色取色，关闭后使用手动 RGB 颜色；旧版 `themeColor.hue` / `autoHue` 配置会在后台启动时自动迁移为 RGB。后台侧栏使用单色蝉标与「JayhaShf 管理后台」品牌，界面配色与前台保持一致的中性色方案（浅色白侧栏 / 深色中性背景，仅交互与主按钮使用主题色）；同步说明收在「立即同步」旁的 `?` 提示中；文章列表为带分隔线的扁平列表，支持关键词搜索、状态（全部/已发布/隐藏）和分类筛选。后台「我的页面」分组可直接编辑动态、项目、相册、书签导航与关于页内容，保存后写入 `src/config/generated/{dynamic,projects,gallery,booknav,about}.json` 并进入同步列表。升级后会清理已删除的 Firefly 示例文章，并将旧 Logo/favicon 路径迁移到 `chunqiu-*` 透明蝉标文件。

> 国内访问速度说明：页面静态资源本身已做 Brotli 压缩与 `_astro`/`/uploads` 长缓存；若首字节仍慢，主要是部署平台到国内线路问题（当前 Vercel 香港边缘节点 TTFB 通常约 0.7–2.5 秒）。可优先替换大体积壁纸/头像为 WebP，其次考虑 Cloudflare Workers 或国内主机/CDN；新增上传图片已自动转 WebP 并限制尺寸。

## 8. 日常运维

### 更新后台代码

```bash
cd /opt/firefly
git pull
cd backend
docker compose up -d --build
```

### 查看日志

```bash
cd /opt/firefly/backend
docker compose logs -f --tail=200
```

### 备份

后端数据全部在 `backend/data/admin.db`。仓库本身已有配置、文章、媒体的历史版本，GitHub 就是它们的备份。

SQLite 备份建议先停容器再复制（保证一致性）：

```bash
cd /opt/firefly/backend
docker compose stop
cp data/admin.db "data/admin.db.$(date +%F).bak"
docker compose start
```

只备份仓库内配置/文章即可时，直接备份 GitHub 仓库；恢复时把 `admin.db` 放回 `backend/data/` 后重启容器。

### 回滚线上内容

后台点击「立即同步」时会生成一次 GitHub commit（同步列表中的多项修改会合并为一次提交）：

- 前端平台：在 Vercel/Cloudflare 的 Deployments 里回滚到上一版本，或 `git revert` 后台提交；
- 后台数据库：用 `admin.db` 备份恢复；恢复后到后台重新保存并点击「立即同步」即可让仓库与数据库一致；
- 删除撤回：文章 / 已上传媒体 / 站点资源的删除按钮会在提示中提供「撤回」，有效期为 2 分钟，撤回本身也会加入同步列表，需要再点「立即同步」才会推送。

### 安全清单

- `.env` 权限 `600`，不要提交到仓库；
- `GITHUB_TOKEN` 只授予 `JayhaShf/Firefly` 的 `Contents: read/write`，泄露后立即吊销；
- `DEV_LOGIN` 绝不能在生产设置；
- `admin.jayha.top` 保持 HTTPS，不要裸露 8787 端口；
- `ADMIN_GITHUB_LOGIN=JayhaShf`，其他 GitHub 账号登录会被拒绝；
- 定期查看 GitHub `Settings → Sessions` 和 PAT 有效期。

## 9. 常见问题排查

| 现象 | 原因与处理 |
| --- | --- |
| `/auth/github` 返回 503 | `.env` 缺少 `GITHUB_CLIENT_ID` / `GITHUB_CLIENT_SECRET`，或容器没重启 |
| GitHub 回调报 redirect_uri 错误 | OAuth App 的 callback URL 必须是 `https://admin.jayha.top/auth/github/callback`，且 `PUBLIC_BASE_URL=https://admin.jayha.top` |
| 登录后提示无权登录 | 登录的 GitHub 账号不是 `ADMIN_GITHUB_LOGIN` 指定的账号 |
| 后台保存后只显示「待同步」 | 正常行为：保存只加入同步列表，点击顶部待同步数量或「立即同步」后才会推送到 GitHub |
| 点击「立即同步」后显示「同步失败」 | `GITHUB_TOKEN` 过期/权限不足/仓库或分支名错误；修复后点「立即同步」重试，待同步内容不会丢失 |
| 保存成功但线上没变化 | 前端平台未连接 GitHub、分支不是 `master`，或构建仍在进行；查看平台的 Deployments 日志 |
| `blog.jayha.top` 仍显示旧博客 | DNSPod 的 `blog` 记录还没改/缓存未过期；旧仓库 Pages 仍声明自定义域名，需移除 |
| 图片上传成功但线上 404 | 前端尚未重新构建完成；确认 `public/uploads/` 已出现在 GitHub 仓库并重新部署 |
| Vercel/Cloudflare 构建失败提示 Node 版本 | 设置 `NODE_VERSION=22`（或 24）；本仓库要求 Node `>=22.23.4` |
| 平台构建失败提示 npx 不存在 | 构建脚本已改用 `pnpm exec`；请确保使用仓库要求的 pnpm 12.23.0 与 Node.js >= 22.23.4 |
| 后台启动失败，提示缺少 `src/config/generated/*.json` | 先确认最新提交已推到 GitHub，且 `GITHUB_TOKEN` 有 Contents 读取权限 |
| 容器构建时下载依赖失败 | 通过 `NPM_REGISTRY` 指定可访问的 npm 镜像（默认官方源），例如 `NPM_REGISTRY=https://registry.npmmirror.com docker compose up -d --build` |
| `admin.jayha.top` 返回 502 | Nginx/Caddy 反代目标未监听：在 VPS 执行 `cd /opt/firefly/backend && docker compose ps && docker compose logs --tail=100` 查看容器状态；若容器反复重启，优先检查 `.env`、数据目录权限与 GitHub 网络 |
| `admin.jayha.top` 打不开 HTTPS | 检查 `admin` A 记录、VPS 80/443 端口、Caddy 日志 `journalctl -u caddy -n 50` |

## 10. 当前仓库已完成的准备工作

- `src/config/siteConfig.ts`：`site_url = https://blog.jayha.top`
- `src/content/posts/openwrt-compile.md` + `public/images/fireware.png`：旧博客文章迁移完成
- `src/config/generated/*.json`：后台管理的配置数据文件
- `backend/`：管理后台源码、Dockerfile、docker-compose、`.env.example`
- `vercel.json`：Vercel 构建命令 `pnpm build`、输出目录 `dist`
- `.github/workflows/deploy.yml`：GitHub Pages 自动部署工作流
- `backend/.env.example`：后台环境变量模板
