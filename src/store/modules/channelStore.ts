import { createSlice, type Dispatch, type PayloadAction } from '@reduxjs/toolkit'

// 接口地址：走 vite 的 /api 代理转发到 http://geek.itheima.net，避免浏览器跨域
const URL = '/api/v1_0/channels'

// 频道数据结构
export interface Channel {
	id: number
	name: string
}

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
		const res = await fetch(URL)
		const jsonResult = (await res.json()) as { data: { channels: Channel[] } }
		dispatch(setChannels(jsonResult.data.channels))
	}
}

export { fetchChannelList }
export default channelStore.reducer
