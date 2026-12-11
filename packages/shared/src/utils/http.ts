import type { Channel, ChannelListResult } from '../types'

/** 接口路径（web 走 vite 代理时只传路径，mobile 需要传完整域名） */
export const CHANNEL_PATH = '/v1_0/channels'

/** web 端走 vite 的 /api 代理，避免浏览器跨域 */
export const WEB_API_PREFIX = '/api'

/** mobile（RN）端直连接口，原生请求没有跨域限制 */
export const MOBILE_API_ORIGIN = 'http://geek.itheima.net'

export interface FetchChannelsOptions {
	/** 接口前缀，web 传 '/api'，mobile 传完整域名 */
	baseUrl?: string
	/** 请求超时时间，默认 10s */
	timeout?: number
}

/**
 * 拉取频道列表。
 * 只用了 fetch（web 与 RN 都内置），所以两个端可以共用这一份实现。
 */
export async function fetchChannels(
	options: FetchChannelsOptions = {}
): Promise<Channel[]> {
	const { baseUrl = '', timeout = 10000 } = options
	const controller = new AbortController()
	const timer = setTimeout(() => controller.abort(), timeout)

	try {
		const res = await fetch(`${baseUrl}${CHANNEL_PATH}`, {
			signal: controller.signal
		})
		if (!res.ok) {
			throw new Error(`请求失败：HTTP ${res.status}`)
		}
		const json = (await res.json()) as { data: ChannelListResult }
		return json.data.channels
	} finally {
		clearTimeout(timer)
	}
}
