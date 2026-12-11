import { memo, useRef } from 'react'
import { Card, Button, Typography, Tag } from 'antd'

const { Text } = Typography

// props 类型
interface SonProps {
	onAction: () => void
}

// 用 memo 包裹：props 不变时，父组件重新渲染不会带着它一起渲染
const Son = memo(function Son({ onAction }: SonProps) {
	// 渲染计数器：组件函数每次真正执行就 +1
	const renderTimes = useRef<number>(0)
	renderTimes.current += 1

	console.log('Son 渲染了', renderTimes.current, '次')

	return (
		<Card size='small' title='Son 组件（被 memo 包裹）'>
			<Text>
				Son 实际渲染次数：<Tag color='orange'>{renderTimes.current}</Tag>
			</Text>
			<div style={{ marginTop: 12 }}>
				<Button type='primary' size='small' onClick={onAction}>
					调用父组件传下来的函数
				</Button>
			</div>
		</Card>
	)
})

export default Son
