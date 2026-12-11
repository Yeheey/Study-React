import { configureStore } from '@reduxjs/toolkit'
import counterStore from './modules/counterStore' // 导入子模块
import channelStore from './modules/channelStore'

const store = configureStore({
	reducer: {
		counter: counterStore,
		channel: channelStore
	}
})

// 导出
export default store
