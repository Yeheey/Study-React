/**
 * 跨端共享的类型定义。
 * 这里的类型不依赖任何 DOM / React Native 的 API，
 * 所以 web（antd + Vite）和 mobile（React Native + Expo）都能直接 import。
 */

/** 频道接口返回的数据结构（http://geek.itheima.net/v1_0/channels） */
export interface Channel {
	id: number
	name: string
}

/** 接口统一返回结构 */
export interface ApiResult<T> {
	message: string
	data: T
}

/** 频道列表接口的返回体 */
export interface ChannelListResult {
	channels: Channel[]
}

/** 时间参数：Date 对象、时间字符串、时间戳都允许 */
export type DateLike = Date | string | number

/** 用户信息（Day13 的 props 演示也在用） */
export interface User {
	name: string
	age: number
	city?: string
}
