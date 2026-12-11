import { configureStore } from '@reduxjs/toolkit'
import counterStore from './modules/counterStore' // 导入子模块
import channelStore from './modules/channelStore'

const store = configureStore({
	reducer: {
		counter: counterStore,
		channel: channelStore
	}
})

// 从 store 反推出全局 state 和 dispatch 的类型，组件里直接用
export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch

// 导出
export default store
