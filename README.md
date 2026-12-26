# PotatOS 官网

![PotatOS 官网](public/og-image.png)

一个为生电与术力口打造的 Minecraft 服务器的官方网站。

- **仓库**：<https://github.com/momo-OwO-qwq/PotatOS>
- **QQ 群**：1034786629 · [点击加群](https://qm.qq.com/q/VZow8GrUS6)

> [!NOTE]
> 本仓库原为 PotatOS 文档仓库（Astro + Starlight），现已替换为官网源码。
> 原文档中的机器手册、服务器规则、日志、赞助名单等内容已整理进本站对应页面。

## 特性

- **首页**：左侧标题 / 文案 / 按钮，右侧 320px 服务器 logo（无外框）；Hero 满幅铺开，鼠标网格聚光与页面背景网格对齐；相册区轮播 9 张服务器截图。
- **五档位导航**：指南 / 社区 / 首页 / 日志 / 赞助。滑钮是跨页共享元素，点击或拖拽后页面内容会跟着滑钮方向横向滑动，顶栏与背景保持固定。
- **指南入口**：服务器介绍 / 帮助文档 / 服务器规则三张卡片，各自带按钮进入独立阅读页；规则不再直接展开在指南页。
- **帮助文档**：《生电机器基础手册》整理为 19 台机器、29 个图片空位；语言风格统一为清晰、克制的说明文。
- **内容页**：服务器介绍、帮助文档、服务器规则、社区、日志时间线、赞助横向卡片。
- **主题与交互**：暗色 / 亮色主题；主题切换从右上角按钮中心以圆形扩散铺满页面；选中文字为 MC 金底色；右上角 GitHub 标记；View Transitions 跨页过渡与滚动显现动效，并适配 `prefers-reduced-motion`。
- **视觉**：MC 染料色板；CozyUI+ 材质用于导航、按钮与品牌图标；大面积文本面板使用干净的平面表面与细边框；全站响应式。
- **图片**：首页相册已有 9 张 5120×2160 原图截图（PNG）；帮助文档插图仍为占位画框，补高清图时只需改数据文件，不需要改页面结构。

## 技术栈

- [Astro](https://astro.build) `7.5.3`，`output: 'static'`
- TypeScript
- 原生 CSS 自定义属性（设计 Token 位于 `src/styles/tokens.css`）
- `@fontsource-variable/inter`、`@fontsource-variable/noto-sans-sc`
- CozyUI+ 界面素材（按钮 / 滑轨 / 手柄 / 物品槽）

无前端 UI 框架，无服务端运行时。

## 快速开始

环境要求：Node.js `>=22.23.4`，npm `>=9.6.5`。

```bash
npm install
npm run dev       # 本地开发，默认 http://localhost:4321
npm run build     # 构建静态站点到 dist/
npm run preview   # 预览构建结果
```

## 项目结构

```text
src/
├─ pages/           首页、服务器介绍、指南、帮助文档、服务器规则、社区、日志、赞助
├─ layouts/
│  └─ BaseLayout.astro
├─ components/      顶栏、导航、滑钮、主题切换、品牌图标、按钮、面板、相册、HeroGrid 等
├─ data/            site / slots / guide / handbook / logs / sponsors / gallery
├─ scripts/         slidebar / gallery / tilt / reveal
└─ styles/
   └─ tokens.css    颜色、排版、间距、动效、CozyUI+ 材质别名

public/
├─ icon.png / icon-32.png / favicon.ico / apple-touch-icon.png / og-image.png
├─ avatars/         赞助者 QQ 头像（本地化）
├─ textures/cozyui/ CozyUI+ 按钮、滑轨、手柄、物品槽与许可证
└─ gallery/         首页相册原图截图（slug.png，5120×2160）
```

## 内容维护

| 想修改的内容 | 位置 |
| --- | --- |
| 站点名称、QQ 群、GitHub 地址、图标路径 | `src/data/site.ts` |
| 导航五个档位、主题色、红石亮度 | `src/data/slots.ts` |
| 指南三张卡片、服务器规则正文 | `src/data/guide.ts` |
| 生电机器基础手册（机器、步骤、图片空位） | `src/data/handbook.ts` |
| 日志时间线条目 | `src/data/logs.ts` |
| 赞助者名称、金额、头像 | `src/data/sponsors.ts` |
| 首页相册标题、日期、图片状态 | `src/data/gallery.ts` |
| 页面标题与描述 | `src/pages/*.astro` |
| 颜色、字号、圆角、动效参数 | `src/styles/tokens.css` |

主题存储键沿用旧名 `potatoos-theme`，用于兼容旧数据；界面品牌统一为 **PotatOS**。

## 图片空位

### 首页相册

`src/data/gallery.ts` 中 9 个条目均已 `ready: true`，原图（5120×2160 PNG）重命名后位于 `public/gallery/<slug>.png`。新增或替换时：

1. 把原图重命名为 `slug.png` 放到 `public/gallery/`；
2. 在 `src/data/gallery.ts` 添加条目、填写 `src`（`/gallery/slug.png`）并设为 `ready: true`。

### 帮助文档插图

`src/data/handbook.ts` 中的 `figures` 目前只有 `caption`，没有 `src`，共 29 个空位。补图时给对应 figure 增加 `src` 即可，例如：

```ts
figures: [
  { caption: '沼泽刷怪塔拉杆位置', src: '/handbook/swamp-farm-lever.jpg' },
]
```

`FigurePlaceholder` 组件会自动从占位画框切换为图片；图片建议放在 `public/handbook/`。

## 部署

```bash
npm run build
```

将生成的 `dist/` 部署到任意静态托管即可。站点当前按**根路径**部署：`astro.config.mjs` 未设置 `site` / `base`，资源路径使用 `/...`。如果部署到子路径（例如 GitHub Pages 的 `/<repo>/`），需要同时配置 `site`、`base` 并调整 `public/` 资源引用。

### Cloudflare Workers

仓库根目录的 `wrangler.jsonc` 把 `dist/` 作为 Workers 静态资源目录（`assets.directory`），并配置了自定义 404 页（`assets.not_found_handling: "404-page"`，对应 `src/pages/404.astro`）。在 Cloudflare Dashboard 连接本仓库时使用：

| 设置 | 值 |
| --- | --- |
| 构建命令 | `npm run build` |
| 部署命令 | `npx wrangler deploy` |
| 预览命令 | `npx wrangler preview` |

也可以在本地登录后直接执行 `npx wrangler deploy` 部署。

## 许可与致谢

- **项目代码**：MIT License，见 [`LICENSE`](LICENSE)。
- **CozyUI+ 素材**：作者 零雾〇五 Fogg05，GPLv3；许可证见 [`public/textures/cozyui/LICENSE.txt`](public/textures/cozyui/LICENSE.txt)。CozyUI+ 基于 Fluent Emoji 与 Noto Sans。
- **字体**：Inter、Noto Sans SC，通过 `@fontsource-variable/*` 引入，遵循各自的开源字体许可。
- **《生电机器基础手册》**：整理自用户提供的 PDF（原 PDF 标题《服务器红石机器使用手册》，V1.0，维护人 ASwang2205）；插图为占位，后续补高清图。
- **原文档内容**：原 PotatOS 文档仓库的规则、日志、赞助名单、社区介绍等已迁移到本站；感谢原文档的整理与维护。
- **Minecraft**：服务器图标与 MC 染料配色来自 Minecraft 风格创作；本项目与 Mojang / Microsoft 无关。

## 说明

- 导航滑钮的跨页动画依赖 View Transitions API；不支持的浏览器会退化为普通页面跳转。
- 主题切换的圆形扩散、页面横向滑动与滚动显现动画均尊重 `prefers-reduced-motion`。
- 帮助文档插图未补全前不会请求不存在的图片文件。
