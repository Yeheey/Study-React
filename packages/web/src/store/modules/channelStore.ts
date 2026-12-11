import { createSlice, type Dispatch, type PayloadAction } from '@reduxjs/toolkit'
// Channel 类型和请求函数都来自共享包，mobile 端用的是同一份
import {
	WEB_API_PREFIX,
	fetchChannels,
	type Channel
} from 'study-react-shared'

// 再导出一次，Day2 / Day12 之前是从这里 import 的，保持不变
export type { Channel }

export interface ChannelState {
	channelList: Channel[]
}

const initialState: ChannelState = {
	channelList: []
}

const channelStore = createSlice({
	name: 'channel',
	initialState,
	reducers: {
		setChannels(state, action: PayloadAction<Channel[]>) {
			state.channelList = action.payload
		}
	}
})

const { setChannels } = channelStore.actions

// 异步 action：thunk 返回的函数会收到 dispatch 作为参数，不需要 useDispatch
const fetchChannelList = () => {
	return async (dispatch: Dispatch) => {
		// web 端传 /api 前缀，走 vite 代理转发到 http://geek.itheima.net，避免浏览器跨域
		const channels = await fetchChannels({ baseUrl: WEB_API_PREFIX })
		dispatch(setChannels(channels))
	}
}

export { fetchChannelList }
export default channelStore.reducer
