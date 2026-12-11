import { createSlice } from '@reduxjs/toolkit'

const channelStore = createSlice({
	name: 'channel',
	initialState: {
		channelList: []
	},
	reducers: {
		setChannels(state, action) {
			state.channelList = action.payload
		}
	}
})

const { setChannels } = channelStore.actions

// 异步 action：thunk 返回的函数会收到 dispatch 作为参数，不需要 useDispatch
const fetchChannelList = () => {
	return async dispatch => {
		const res = await fetch('/api/v1_0/channels')
		const data = await res.json()
		dispatch(setChannels(data.data.channels))
	}
}

export { fetchChannelList }
export default channelStore.reducer
