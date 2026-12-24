# 配置文件说明

本目录集中放置前台配置。**改哪里生效**取决于配置来源：后台接管的配置写入 `generated/*.json`（推荐在 `admin.jayha.top` 修改并手动同步）；仅代码维护的配置必须直接改对应 `.ts` 文件。

## 配置来源分工

| 配置来源 | 后台可改？ | 文件 |
| --- | --- | --- |
| 站点设置 | 是（后台「站点设置」） | `generated/site.json` ← 与 `siteConfig.ts` 默认值合并 |
| 个人资料 / 头像 | 是 | `generated/profile.json` |
| 壁纸、横幅、首页文字 | 是 | `generated/wallpaper.json` |
| 公告 | 是 | `generated/announcement.json` |
| 友链页面与友链列表 | 是 | `generated/friends.json` |
| 打赏方式与打赏者 | 是 | `generated/sponsor.json` |
| 评论系统配置 | 是 | `generated/comment.json` |
| 音乐播放器 | 是 | `generated/music.json` |
| 许可证 | 是 | `generated/license.json` |
| 动态页面与条目 | 是 | `generated/dynamic.json`（读取：`dynamicData.ts`、`dynamicConfig.ts`） |
| 项目页面与项目列表 | 是 | `generated/projects.json`（读取：`projectsConfig.ts`） |
| 相册 | 是 | `generated/gallery.json` |
| 书签导航 | 是 | `generated/booknav.json` |
| 关于页 | 是 | `generated/about.json` |
| 页脚 HTML | 是 | `FooterConfig.html` |
| 统计分析、封面图、设置面板、特效、代码高亮、字体、Mermaid、PlantUML、导航链接预设、看板娘、侧边栏布局 | 否（仅代码） | `analyticsConfig.ts`、`coverImageConfig.ts`、`displaySettingsConfig.ts`、`effectsConfig.ts`、`expressiveCodeConfig.ts`、`fontConfig.ts`、`mermaidConfig.ts`、`plantumlConfig.ts`、`navBarConfig.ts`、`pioConfig.ts`、`sidebarConfig.ts` |
| `siteConfig.ts` 中未出现在 `site.json` 的默认字段 | 否（仅代码） | `siteConfig.ts`（例如 fullscreen 细项、图像优化默认、部分文章页默认值） |

说明：

- `src/config/generated/*.json` 由后台保存并进入待同步列表，只有点击后台「立即同步」才提交到 GitHub；不要手工改后台已接管的 JSON，否则会与后台状态不一致。
- `siteConfig.ts` 中的默认值用于类型完整性和 `generated/site.json` 缺字段时的兜底；标题、副标题、站点 URL、主题色、导航栏、页面开关等后台字段以 `generated/site.json` 为准。
- `backgroundWallpaper.ts`、`musicConfig.ts`、`commentConfig.ts`、`profileConfig.ts`、`licenseConfig.ts`、`sponsorConfig.ts`、`announcementConfig.ts`、`friendsConfig.ts`、`galleryConfig.ts`、`booknavConfig.ts`、`aboutConfig.ts` 都是对 `generated/*.json` 的读取/类型整理，源数据在 JSON。
- `dynamicConfig.ts` 中仍保留 `profileUrl`、`showComment`、`itemsPerPage`、`apiUrl`、`memos` 等代码配置；动态标题、描述和条目来自 `generated/dynamic.json`。
- `projectsConfig.ts`、`galleryConfig.ts`、`booknavConfig.ts` 中目录/相册/分组数据来自 JSON，对应页面展示逻辑在 `src/pages/` 与 `src/config/` 的读取函数中。

## 配置索引

通过 `src/config/index.ts` 统一导入，例如：

```typescript
import { siteConfig, profileConfig } from "@/config";
```

也可以按模块直接导入，但跨模块请优先使用 `@/config`。

## 常用文件

| 文件 | 说明 |
| --- | --- |
| `siteConfig.ts` | 站点基础配置，与 `generated/site.json` 合并；后台字段见上表 |
| `backgroundWallpaper.ts` | 壁纸/横幅配置读取（`generated/wallpaper.json`） |
| `dynamicData.ts` / `dynamicConfig.ts` | 动态条目 JSON 读取与动态页代码配置 |
| `projectsConfig.ts` | 项目 JSON 读取与项目页配置 |
| `galleryConfig.ts` | 相册 JSON 读取 |
| `booknavConfig.ts` | 书签导航 JSON 读取（外站 favicon 抓取默认关闭） |
| `aboutConfig.ts` | 关于页 JSON 读取 |
| `profileConfig.ts` / `friendsConfig.ts` / `sponsorConfig.ts` / `commentConfig.ts` / `musicConfig.ts` / `licenseConfig.ts` / `announcementConfig.ts` | 对应 `generated/*.json` 的类型化读取 |
| `navBarConfig.ts` | 导航链接与 `LinkPresets`（代码维护） |
| `sidebarConfig.ts` | 桌面/移动端侧边栏组件布局（代码维护） |
| `fontConfig.ts` / `effectsConfig.ts` / `pioConfig.ts` | 字体、特效与看板娘配置（代码维护） |

## 环境变量

- 页面开关：`PUBLIC_PAGES_<KEY>=true/false`（如 `PUBLIC_PAGES_GALLERY=true`）可覆盖 `site.json` 的 `pages` 字段，无需改仓库。
- 设置面板：`PUBLIC_DISPLAY_SETTINGS=true/1/on/yes` 强制开启视图设置面板；`false/0/off/no` 关闭；优先级高于配置文件。
- 后台服务：使用 `backend/` 的环境变量配置（见仓库根目录 `DEPLOYMENT.md`），不要把 GitHub token 或服务密钥写入本目录。

## 资源说明

- 看板娘模型（`public/pio` 下的 Live2D/Spine 资源）与示例音乐、示例打赏码未随仓库分发；启用 `pioConfig.ts` 前请自行准备。
- 后台引用的上传文件路径以 `/uploads/...` 开头，保存设置时后端会校验引用文件是否存在或处于待同步队列。
