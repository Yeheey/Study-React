import type { StateCreator } from 'zustand'
import type { StoreState } from './index'

// counter 切片的类型
export interface CounterSlice {
	count: number
	increment: () => void
	decrement: () => void
	addToNum: (num: number) => void
	reset: () => void
}

// counter 切片：只负责计数相关的 state 和 action
// 切片是一个普通函数，参数是 zustand 给的 set / get，返回本切片自己的状态和方法
export const createCounterSlice: StateCreator<StoreState, [], [], CounterSlice> =
	set => ({
		// 状态
		count: 0,

		// 方法
		increment: () => set(state => ({ count: state.count + 1 })),
		decrement: () => set(state => ({ count: state.count - 1 })),
		addToNum: (num: number) => set({ count: num }),
		reset: () => set({ count: 0 })
	})
