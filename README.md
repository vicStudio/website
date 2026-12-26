# 傻鸡巴士网站

基于 [Astro](https://astro.build/) 构建的静态网站，用于展示傻鸡巴士的线路、站点、菜单等信息。

## 环境要求

- Node.js >= 22（推荐使用 LTS 版本）
- pnpm >= 10

> 如未安装 pnpm，可通过 `npm install -g pnpm` 或 `corepack enable` 安装。

## 快速开始

### 1. 安装依赖

```bash
pnpm install
```

> CI 环境或需要严格还原依赖版本时，可使用 `pnpm install --frozen-lockfile`。

### 2. 启动本地开发服务器

```bash
pnpm dev
```

启动后访问：<http://localhost:4321/website/>

> 注意：由于 `astro.config.mjs` 中配置了 `base: '/website/'`，本地访问路径需带上 `/website/` 前缀。

### 3. 构建生产版本

```bash
pnpm build
```

构建产物输出到 `dist/` 目录。

### 4. 本地预览构建产物

```bash
pnpm preview
```

预览地址同样带有 `/website/` 前缀，具体以终端输出为准。

## 常用命令

| 命令 | 说明 |
| --- | --- |
| `pnpm dev` | 启动开发服务器（支持热更新） |
| `pnpm build` | 构建生产版本到 `dist/` |
| `pnpm preview` | 本地预览构建产物 |

## 项目结构

```
website/
├── astro.config.mjs        # Astro 配置（site、base、trailingSlash 等）
├── package.json            # 项目依赖与脚本
├── public/                 # 静态资源（图片、CSS、JS、robots.txt 等）
│   └── assets/
├── src/
│   ├── components/         # 可复用组件（卡片、语言切换等）
│   ├── layouts/            # 页面布局
│   └── pages/              # 页面路由（index、routes、stations、bus、menu、about）
├── dist/                   # 构建产物（不提交到仓库）
└── .github/workflows/      # GitHub Actions 自动部署配置
```

## 部署

项目通过 GitHub Actions 自动部署到 GitHub Pages：

- 推送到 `main` 分支后触发 [.github/workflows/static.yml](.github/workflows/static.yml)
- 自动执行 `pnpm install --frozen-lockfile` 与 `pnpm build`
- 将 `dist/` 目录发布到 GitHub Pages

也可以在 GitHub 仓库的 Actions 页面手动触发 `workflow_dispatch` 进行部署。
