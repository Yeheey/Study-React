import { useCallback, useState } from 'react'

export interface UseCounterOptions {
	/** 初始值，默认 0 */
	initial?: number
	/** 最小值，默认不限 */
	min?: number
	/** 最大值，默认不限 */
	max?: number
	/** 每次递增/递减的步长，默认 1 */
	step?: number
}

export interface UseCounterReturn {
	count: number
	increment: () => void
	decrement: () => void
	reset: () => void
	set: (value: number) => void
}

/**
 * 计数器逻辑封装。
 *
 * 只依赖 react 的 hook，没有 JSX、没有 DOM、没有 RN 组件，
 * 所以 web 页面和 RN 页面可以直接共用同一份逻辑。
 * 这正是"共享公共组件/工具"里最安全的一类：逻辑层共享，UI 层各写各的。
 */
export function useCounter(options: UseCounterOptions = {}): UseCounterReturn {
	const { initial = 0, min = -Infinity, max = Infinity, step = 1 } = options

	const clamp = (value: number): number => Math.min(max, Math.max(min, value))

	const [count, setCount] = useState<number>(initial)

	const increment = useCallback(() => {
		setCount(prev => clamp(prev + step))
	}, [step, min, max])

	const decrement = useCallback(() => {
		setCount(prev => clamp(prev - step))
	}, [step, min, max])

	const reset = useCallback(() => setCount(initial), [initial])

	const set = useCallback((value: number) => setCount(clamp(value)), [min, max])

	return { count, increment, decrement, reset, set }
}
