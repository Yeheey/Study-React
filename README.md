# study-react

React 学习项目，使用 [Vite](https://vite.dev/) 作为开发服务器和打包工具。

页面入口在 `http://localhost:5173/day1`。

## 环境要求

- [Node.js](https://nodejs.org/) 20 或更高版本（自带 npm）
- 终端可以是 PowerShell、命令提示符或 VS Code / Cursor 集成终端

在项目根目录执行下面的命令，确认环境可用：

```bash
node -v
npm -v
```

`node -v` 应显示 `v20` 或更高。

## 第一次启动

在项目根目录 `study-react` 下按顺序执行。

### 1. 安装依赖

```bash
npm install
```

这一步会读取 `package.json`，把 React、React Router 和 Vite 安装到 `node_modules`。只需要在第一次拉取项目，或 `package.json` 里的依赖发生变化之后再执行。

安装完成后，目录里会出现 `node_modules` 和 `package-lock.json`。`node_modules` 不要提交到 Git。

### 2. 启动开发服务器

```bash
npm run dev
```

`npm start` 和上面这条命令相同，也会启动 Vite：

```bash
npm start
```

启动成功后，终端里会出现本地地址，默认是：

```text
http://localhost:5173/
```

配置里打开了 `server.open`，浏览器会自动打开学习页：

```text
http://localhost:5173/day1
```

开发服务器会一直占着这个终端。改 `src` 里的代码后，页面会自动热更新，不用手动刷新，也不用重新执行启动命令。

要停掉服务器，在该终端按 `Ctrl + C`。

### 3. 指定端口（可选）

5173 被占用时，可以临时换一个端口，例如 3000：

```bash
npm run dev -- --port 3000
```

然后打开 `http://localhost:3000/day1`。

默认端口写在 `vite.config.ts` 的 `server.port`。

## 命令说明

在项目根目录执行：

| 命令 | 作用 |
| --- | --- |
| `npm install` | 安装 `package.json` 中的依赖 |
| `npm run dev` | 启动 Vite 开发服务器，支持热更新 |
| `npm start` | 与 `npm run dev` 相同 |
| `npm run typecheck` | 用 TypeScript 检查类型，不生成文件 |
| `npm run build` | 先做类型检查，再打包到 `dist` |
| `npm run preview` | 在本地预览刚才打出来的 `dist` |

### 生产构建

```bash
npm run build
```

这条命令会先执行 `tsc -b` 做类型检查，再由 Vite 把项目打包到 `dist` 目录。只想检查类型、不打包时，执行 `npm run typecheck`。

现有页面仍然是 `.jsx`，可以直接运行。新建组件时把文件写成 `.tsx`，例如 `src/day3/Day3.tsx`，再在 `src/App.jsx` 里引入。类型配置在 `tsconfig.json`、`tsconfig.app.json` 和 `tsconfig.node.json`。

### 本地预览构建结果

先构建，再预览：

```bash
npm run build
npm run preview
```

预览地址一般是 `http://localhost:4173/`，学习页是 `http://localhost:4173/day1`。`preview` 只用来检查打包结果，日常改代码请用 `npm run dev`。

## 项目结构

```text
study-react/
├── index.html          Vite 的页面模板，入口脚本指向 src/index.jsx
├── vite.config.ts      Vite 配置（React 插件、端口、自动打开浏览器）
├── tsconfig.json       TypeScript 工程入口
├── tsconfig.app.json   源码的类型检查配置
├── tsconfig.node.json  vite.config.ts 的类型检查配置
├── package.json        依赖和 npm 脚本
├── public/             不经过打包、原样提供的静态文件
└── src/
    ├── index.jsx       应用入口，把 App 挂到 #root
    ├── App.jsx         路由
    ├── index.css       全局样式
    └── day1/Day1.jsx   第 1 天示例
```

新增页面时，在 `src` 下写组件，再在 `src/App.jsx` 里加一条 `Route`。

## 常见问题

**执行 `npm run dev` 提示找不到 `vite`**

依赖还没装好。在项目根目录重新执行：

```bash
npm install
npm run dev
```

**端口已被占用**

换一个端口：

```bash
npm run dev -- --port 3000
```

**改了代码页面没有变化**

确认改的是 `src` 下的文件，并且 `npm run dev` 的终端还在运行。仍不更新时，用 `Ctrl + C` 停掉服务器，再执行一次 `npm run dev`。

**依赖装乱了或启动报模块找不到**

在项目根目录删掉依赖后重装（PowerShell）：

```powershell
Remove-Item -Recurse -Force node_modules
npm install
npm run dev
```
