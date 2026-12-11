import { memo, useRef } from 'react'

// 用 memo 包裹：只要 props 没变，父组件重新渲染时这个组件会被跳过
const Son = memo(function Son({ name }) {
	// 渲染计数器：每次组件函数真正执行时 +1（用 ref 存，不会因为自身更新再触发渲染）
	const renderTimes = useRef(0)
	renderTimes.current += 1

	console.log('Son 渲染了', renderTimes.current, '次')

	return (
		<div
			style={{
				marginTop: '12px',
				padding: '12px',
				background: '#f5f5f5',
				borderRadius: '6px'
			}}
		>
			<p>我是 Son 组件，收到 props.name = {name}</p>
			<p>Son 实际渲染次数：{renderTimes.current}</p>
		</div>
	)
})

export default Son
