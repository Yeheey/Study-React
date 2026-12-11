import { memo, useRef } from 'react'
import { Card, Typography, Tag } from 'antd'

const { Text } = Typography

// props 类型
interface SonProps {
	name: string
}

// 用 memo 包裹：只要 props 没变，父组件重新渲染时这个组件会被跳过
const Son = memo(function Son({ name }: SonProps) {
	// 渲染计数器：每次组件函数真正执行时 +1（用 ref 存，不会因为自身更新再触发渲染）
	const renderTimes = useRef<number>(0)
	renderTimes.current += 1

	console.log('Son 渲染了', renderTimes.current, '次')

	return (
		<Card size='small' title='Son 组件' style={{ marginTop: 16 }}>
			<Text>
				我是 Son 组件，收到 props.name = <Tag color='blue'>{name}</Tag>
			</Text>
			<div style={{ marginTop: 8 }}>
				<Text type='secondary'>
					Son 实际渲染次数：<Tag color='orange'>{renderTimes.current}</Tag>
				</Text>
			</div>
		</Card>
	)
})

export default Son
