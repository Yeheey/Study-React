import type { DateLike } from '../types'

/**
 * 把 DateLike 统一转成 `YYYY-MM-DD HH:mm:ss` 字符串。
 *
 * 这里不用 toLocaleString，是因为 Hermes（React Native 的 JS 引擎）上的
 * Intl 支持并不完整，手写补零在 web 和 mobile 上结果完全一致。
 */
export function formatDate(value: DateLike): string {
	const d = value instanceof Date ? value : new Date(value)
	if (Number.isNaN(d.getTime())) return '无效时间'

	const pad = (n: number): string => String(n).padStart(2, '0')

	return (
		`${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ` +
		`${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`
	)
}

/** 只格式化到日期：YYYY-MM-DD */
export function formatDay(value: DateLike): string {
	return formatDate(value).slice(0, 10)
}

/** 数字千分位，两端表现一致 */
export function formatNumber(value: number): string {
	return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',')
}
