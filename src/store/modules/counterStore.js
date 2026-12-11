import { createSlice } from '@reduxjs/toolkit'

/* createSlice:自动生成 action type、action 函数、reducer。 */
const counterSlice = createSlice({
	// 模块名字，会作为 action type 的前缀。
	name: 'counter',
	// 初始化默认值
	initialState: {
		count: 0
	},
	// 写状态修改的方法：[同步方法，可直接修改]
	reducers: {
		increment: state => {
			// 可以直接改 state，内部用 Immer 实现，不用返回新对象
			state.count++
		},
		decrement: state => {
			state.count--
		},
		addToNum(state, action) {
			state.count = action.payload
		}
	}
})

// 解构，自动生成 action 创建函数
const { increment, decrement, addToNum } = counterSlice.actions
const reducer = counterSlice.reducer

// 导出 action，reducer
export { increment, decrement, addToNum }
export default reducer // 自动生成好的 reducer 函数，交给 `configureStore` 注册到全局仓库。
