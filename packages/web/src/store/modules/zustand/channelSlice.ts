import type { StateCreator } from 'zustand'
import type { Channel } from '../channelStore'
import type { StoreState } from './index'

// 接口地址：走 vite 的 /api 代理转发到 http://geek.itheima.net，避免浏览器跨域
const URL = '/api/v1_0/channels'

// channel 切片的类型
export interface ChannelSlice {
	channelList: Channel[]
	loading: boolean
	fetchChannelList: () => Promise<void>
}

// channel 切片：只负责频道列表相关的 state 和 action
export const createChannelSlice: StateCreator<StoreState, [], [], ChannelSlice> =
	set => ({
		// 状态
		channelList: [],
		// 请求中的标记，用来控制按钮 loading
		loading: false,

		// 异步 action：请求接口拿到频道列表后写进 store
		fetchChannelList: async () => {
			set({ loading: true })
			try {
				const res = await fetch(URL)
				const jsonResult = (await res.json()) as {
					data: { channels: Channel[] }
				}
				set({ channelList: jsonResult.data.channels })
			} finally {
				// 不管成功失败都关掉 loading
				set({ loading: false })
			}
		}
	})
