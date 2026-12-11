# study-react

React 学习 Monorepo。同一个仓库里放三个包：网页版、React Native 版，以及两者共用的类型/工具/hooks。

```text
study-react/                 仓库根，只做工作区管理，不写业务代码
├── package.json             workspaces: ["packages/*"]，npm run web / npm run mobile
├── packages/
│   ├── web/                 study-react-web    React 19 + antd + Vite
│   ├── mobile/              study-react-mobile React Native + Expo
│   └── shared/              study-react-shared 共享类型、工具函数、hooks
└── node_modules/            依赖被提升到根目录，三个包共用
```

## 环境要求

- Node.js 20 及以上（自带 npm 7+，才有 workspaces）
- 网页端只需要浏览器；移动端需要手机装 Expo Go，或本机 Android/iOS 模拟器

```bash
node -v
npm -v
```

## 安装

只装一次，在**仓库根目录**执行：

```bash
npm install
```

workspaces 会把三个包的依赖统一装到根 `node_modules`。不要进 `packages/web` 里单独 `npm install`，否则会出现两套依赖。

## 启动

```bash
npm run web       # 网页端，默认 http://localhost:5173/day1
npm run mobile    # 移动端，启动 Expo，用 Expo Go 扫码或按 a / i 开模拟器
```

两个命令互不影响，可以同时开着：改 `packages/web` 里的代码只热更新网页，改 `packages/mobile` 或 `packages/shared` 只重载 App。

## 常用命令

在仓库根目录执行：

| 命令 | 作用 |
| --- | --- |
| `npm run web` | 启动网页端开发服务器（= `packages/web` 的 `vite`） |
| `npm run mobile` | 启动移动端 H5 开发服务器（= `packages/mobile` 的 `expo start --web`） |
| `npm run web:build` | 网页端类型检查 + 打包到 `packages/web/dist` |
| `npm run web:preview` | 预览上次打包结果 |
| `npm run mobile:build` | H5 端打包到 `packages/mobile/dist` |
| `npm run typecheck` | 三个包统一跑类型检查 |
| `npm run build` | 等同 `npm run web:build` |

也可以只对某个包执行：

```bash
npm run dev --workspace study-react-web
npm run start --workspace study-react-mobile
```

## 共享包怎么用

`packages/shared` 里只放**与平台无关**的东西：类型、纯函数、只依赖 React 的 hooks。UI 组件不要往里放——web 用 antd（DOM 标签），mobile 用 antd-mobile，组件本身不通用。

当前共享内容：

| 路径 | 内容 |
| --- | --- |
| `src/types/index.ts` | `Channel`、`User`、`DateLike`、`ApiResult` 等类型 |
| `src/utils/format.ts` | `formatDate` / `formatDay` / `formatNumber` |
| `src/utils/http.ts` | `fetchChannels`（web 传 `/api` 前缀走代理，mobile 传完整域名） |
| `src/hooks/useCounter.ts` | 计数器 hook，带上下界和步长 |

两端引用方式都一样，不用写相对路径：

```ts
import { formatDate, useCounter, type Channel } from 'study-react-shared'
```

已经接上的地方：

- `packages/web/src/store/modules/channelStore.ts` —— `Channel` 类型和 `fetchChannels` 都来自 shared
- `packages/web/src/day13/Day13.tsx` —— `formatDate` / `DateLike` / `User` 来自 shared
- `packages/mobile/src/pages/Home.tsx` —— 共享 hook、格式化、请求三个导出全用上了

共享包直接以 TS 源码被引用（`package.json` 的 `main` 指向 `src/index.ts`），不需要先 build 一次。Vite 端靠 `optimizeDeps.exclude` 让它走源码编译，Metro 端靠 `metro.config.js` 里的 `watchFolders` + `nodeModulesPaths` 找到它。

## 路径别名（两个包都有）

两个包都配了 `@` 指向各自 `src`，`import Home from '@/pages/Home'` 这种写法可以直接用。约定是 **TS 管类型、打包器管解析**，两边必须各配一次、映射保持一致：

| 包 | TS 声明 | 打包器解析 |
| --- | --- | --- |
| `web` | `tsconfig.app.json` 的 `paths` | `vite.config.ts` 的 `resolve.alias` |
| `mobile` | `tsconfig.json` 的 `paths` | `metro.config.js` 的 `resolver.resolveRequest` |

- 只改 tsconfig 的话，编辑器不报错，但 `vite build` / Expo 启动会报 `Failed to resolve import '@/xxx'`，因为 TS 的 `paths` 只影响类型检查，不参与打包
- 别再写 `baseUrl`：本仓库 web 包用 TypeScript 7，`baseUrl` 已被移除，`paths` 里要写相对路径（`"./src/*"` 而不是 `"src/*"`），否则报 `TS5102 / TS5090`
- 共享包不用写别名，装成 workspace 依赖后直接 `import { fetchChannels } from 'study-react-shared'`

## 依赖怎么分层

原则：**两个包都要用的提升到 `shared`，只有一个包用的留在自己包里，UI 组件库一律不进 shared**（`antd` 是 React DOM 的，`antd-mobile` 是 RN / H5 的，混在一起迟早出事）。

| 位置 | 装了什么 | 为什么放这 |
| --- | --- | --- |
| `shared` 的 `dependencies` | `react`、`react-dom`、`react-router-dom` | 两个包都用，只声明一次，npm 会被提升到根 `node_modules`，全仓库只有一份 |
| `shared` 的 `devDependencies` | `@types/react`、`@types/react-dom`、`typescript@7` | 类型和编译器也是公共的 |
| `web` | `antd`（UI）、`@reduxjs/toolkit`、`react-redux`、`redux`、`zustand`、`classnames`、`web-vitals`、`sass`、`source-map-explorer` | web 专属：UI 库 + 状态管理 demo + 构建分析 |
| `mobile` | `antd-mobile`（UI）、`expo`、`react-native`、`react-native-web`、`@expo/metro-runtime`、`typescript@6` | mobile 专属：Expo 那套运行时 |
| 根 `package.json` | `typescript@7`、`@types/node` | 根上跑脚本用；不放业务依赖 |

几个必须知道的点：

- **提升后本地不会再有副本周**：`packages/web/node_modules/react`、`packages/mobile/node_modules/react` 都是空的，只有根 `node_modules/react`，靠 Node 逐级向上查找 + Metro 的 `nodeModulesPaths` 已包含根目录来命中。`npm ls react` 里全是 `deduped` 就说明只有一份
- **`typescript` 故意没合并**：web 用 7.x，`mobile` 锁 `~6.0.3`（Expo 58 的模板版本），强行统一会踩 Expo 的类型/编译兼容问题
- **`axios` 已删**：全仓库没有一处 `import axios`，请求都是 `fetch`（web 走 `/api` 代理，mobile 直连），原来在根和 web 里各声明了一遍属于冗余
- 新增公共依赖时放进 `shared` 的 `dependencies`，然后在根目录 `npm install` 一次即可，两个包都能直接 `import`

## 网页端说明

- 入口 `packages/web/index.html` → `src/index.tsx`
- 路由用 `createBrowserRouter`，页面在 `src/day1` ~ `src/day13`，首页 `src/Home.tsx` 是卡片导航
- React / React DOM 通过 `index.html` 的 `importmap` 走 CDN，不打进 bundle（见 `vite.config.ts` 的 `cdnMap`）
- 接口走 `/api` 代理到 `http://geek.itheima.net`，避开浏览器跨域

## 移动端说明（只做 H5）

`packages/mobile` 定位是**移动端 H5**，已经去掉 iOS / Android 相关的东西：没有 `android` / `ios` 目录，`app.json` 里 `platforms` 只留 `web`，`expo start --android` / `--ios` 脚本和安卓图标资源都删了。

- 技术栈：Expo（`web` 平台）+ `antd-mobile@5` + `react-router-dom@7`
- 入口 `packages/mobile/index.ts` → `App.tsx`（只放 `RouterProvider`）
- 页面在 `src/pages`，路由表在 `src/router/index.tsx`
- H5 里同样没有跨域限制，所以 `fetchChannels` 传的是完整域名 `http://geek.itheima.net`
- 改 `metro.config.js` 里的 `watchFolders` 后需要重启 `npm run mobile`

### 路由

| 路径 | 组件 | 说明 |
| --- | --- | --- |
| `/` | `src/pages/Home.tsx` | 首页：共享 hook、共享格式化、频道列表 |
| `/detail/:id` | `src/pages/Detail.tsx` | 详情页：`useParams` 取 id，再查一次接口 |
| `*` | `Home` | 兜底，未匹配的路径回首页 |

用的是 `createBrowserRouter`（和 web 包一致），Expo 的 dev server 自带 SPA 回退，直接访问 `/detail/4` 也能正常打开。**但 `npm run mobile:build` 导出的静态站点是纯 HTML**，部署到 Nginx / GitHub Pages 这类静态服务器时要配一条 history 回退规则（找不到文件就返回 `index.html`），否则刷新子路由会 404。不想折腾就把 `src/router/index.tsx` 里的 `createBrowserRouter` 换成 `createHashRouter`，URL 会变成 `/#/detail/4`，刷新不再依赖服务端。

### 依赖说明

- `antd-mobile@5` 只装在 `packages/mobile`，`packages/web` 里没有；`antd@6` 只在 `packages/web`，两边互不引用
- web 模式靠 `react-dom` + `react-native-web` + `@expo/metro-runtime` 把 RN 的 `View`/`Text` 编译成 DOM（Expo 的机制），所以 `expo` 和 `react-native` 这两个包仍然保留，但业务代码里不用写 RN 组件
- `react` / `react-dom` 现在由 `shared` 统一声明（`19.3.1`），两个包都不再各自写版本，天然不会出现"两边 react 版本不一致导致 `antd-mobile` 的 peer 报 `ERESOLVE`"的问题；`npm ls react` 里只有一份、全是 `deduped`
- `metro.config.js` 里**不要**设 `resolver.disableHierarchicalLookup = true`。`antd-mobile` 把 `@react-spring/web`、`staged-components` 这类依赖嵌在自己的 `node_modules` 下，关掉逐级查找会直接报 `Unable to resolve module`
- 页面没写 `width: 100%` 时会被压成很窄一条：Expo web 的 `#root` 是 `display: flex; flex-direction: row`，根节点不加宽度就不会撑满，现在两个页面都用 `width: 100%` + `maxWidth: 520` 居中


### antd-mobile 会不会和原生冲突？

不会。现在只打 web 包，`platforms` 只有 `web`，不会生成 android / ios 产物，所以不存在「H5 组件库跑在原生端」的问题。

## 常见问题

**`npm run web` 提示找不到 vite**

在仓库根目录重新 `npm install`，不要在 `packages/web` 里单独装。

**改了 shared 里的代码，网页没热更新 / App 没重载**

先确认 `npm run web`、`npm run mobile` 是从仓库根目录启动的。移动端还要确认 `metro.config.js` 的 `watchFolders` 包含仓库根，改完重启一次。

**移动端报 `Unable to resolve module study-react-shared`**

多半是根目录没装依赖，或 `packages/mobile/node_modules` 里有旧副本。执行 `npm install` 后 `npm run mobile` 重新启动。

**端口 5173 被占用**

```bash
npm run web -- --port 3000
```
