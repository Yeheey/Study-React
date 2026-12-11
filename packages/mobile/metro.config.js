// Metro 打包配置：Monorepo 下要让 Metro 能看见仓库根目录和 shared 包
const path = require('path')
const { getDefaultConfig } = require('expo/metro-config')

const projectRoot = __dirname
const monorepoRoot = path.resolve(projectRoot, '../..')

const config = getDefaultConfig(projectRoot)

// 1. 除本包之外，还要监听仓库根（这样改 shared 里的代码会触发热更新）
config.watchFolders = [monorepoRoot]

// 2. 依赖解析顺序：先找本包的 node_modules，再找根目录被提升的 node_modules
config.resolver.nodeModulesPaths = [
	path.resolve(projectRoot, 'node_modules'),
	path.resolve(monorepoRoot, 'node_modules')
]

// 3. 保留 Metro 默认的逐级查找（不要设 disableHierarchicalLookup = true）
//    像 antd-mobile 这种把 @react-spring/web、staged-components
//    嵌在自己 node_modules 里的包，关掉逐级查找会直接报 "Unable to resolve module"。
//    重复 react 的隐患由 nodeModulesPaths 的顺序控制即可。

module.exports = config
