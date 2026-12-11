import { create } from 'zustand'
import { createCounterSlice, type CounterSlice } from './counterSlice'
import { createChannelSlice, type ChannelSlice } from './channelSlice'

// 合并后的完整 store 类型
export type StoreState = CounterSlice & ChannelSlice

/* 切片模式：
   每个切片是一个返回 { 状态, 方法 } 的函数，
   最后用展开运算符合并成一个完整的 store。
   好处是按业务拆分文件，一个切片膨胀了也不会互相牵扯。 */
const useStore = create<StoreState>()((...args) => ({
	...createCounterSlice(...args),
	...createChannelSlice(...args)
}))

export default useStore
