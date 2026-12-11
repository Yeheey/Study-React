import { defineConfig, searchForWorkspaceRoot } from 'vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath, URL } from 'node:url'

// react / react-dom 通过 CDN 的 ESM 构建加载，不打进 bundle
const cdnMap: Record<string, string> = {
	react: 'https://esm.sh/react@19.3.1',
	'react-dom': 'https://esm.sh/react-dom@19.3.1',
	'react-dom/client': 'https://esm.sh/react-dom@19.3.1/client',
	'react/jsx-runtime': 'https://esm.sh/react@19.3.1/jsx-runtime',
	'react/jsx-dev-runtime': 'https://esm.sh/react@19.3.1/jsx-dev-runtime'
}

export default defineConfig({
	// 路径别名：@ 指向 src，和 tsconfig.app.json 里的 paths 保持一致
	resolve: {
		alias: {
			'@': fileURLToPath(new URL('./src', import.meta.url))
		}
	},
	plugins: [
		react(),
		{
			// dev 模式下把 react 相关模块重写到 CDN，跳过 esbuild 预打包
			name: 'react-cdn',
			apply: 'serve',
			enforce: 'pre',
			configResolved(config) {
				// @vitejs/plugin-react 会自动加入 react 预打包入口，这里移除它们
				config.optimizeDeps.include = (config.optimizeDeps.include ?? []).filter(
					dep => !cdnMap[dep]
				)
			},
			resolveId(source) {
				if (cdnMap[source]) return cdnMap[source]
			}
		}
	],
	optimizeDeps: {
		// 只预打包业务依赖，React 相关包统一交给 CDN
		noDiscovery: true,
		include: [
			'@reduxjs/toolkit',
			'antd',
			'classnames',
			'react-redux',
			'react-router-dom',
			'redux',
			'web-vitals'
		],
		// Vite 预打包器只从这里接收真正的 external 列表
		// 共享包是 TS 源码，直接交给 Vite 编译，不预打包
		exclude: [...Object.keys(cdnMap), 'study-react-shared']
	},
	build: {
		sourcemap: true, // 开启生成 source map
		rollupOptions: {
			external: Object.keys(cdnMap),
			output: {
				paths: cdnMap
			}
		}
	},
	server: {
		port: 5173,
		open: '/day1',
		// Monorepo 下要允许访问仓库根目录，否则 ../../packages/shared 里的源码读不到
		fs: {
			allow: [searchForWorkspaceRoot(process.cwd())]
		},
		proxy: {
			'/api': {
				target: 'http://geek.itheima.net',
				changeOrigin: true,
				rewrite: path => path.replace(/^\/api/, '')
			}
		}
	}
})
