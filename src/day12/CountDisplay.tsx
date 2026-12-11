import { useRef } from 'react'
import { Card, Typography, Tag } from 'antd'
import useStore from '../store/modules/zustand'

const { Text } = Typography

// 另一个组件：完全不接收 props，直接订阅同一个 store
export default function CountDisplay() {
	// 只订阅 count 这一个字段
	const count = useStore(state => state.count)

	// 渲染次数：证明只有 count 变化时这个组件才会重新渲染
	const renderTimes = useRef<number>(0)
	renderTimes.current += 1

	return (
		<Card size='small' title='CountDisplay（同级组件，没接任何 props）'>
			<Text>
				我从 store 里读到的 count：
				<Tag color='blue' style={{ fontSize: 16, padding: '2px 10px' }}>
					{count}
				</Tag>
			</Text>
			<div style={{ marginTop: 8 }}>
				<Text type='secondary'>
					本组件渲染次数：<Tag color='orange'>{renderTimes.current}</Tag>
				</Text>
			</div>
		</Card>
	)
}
