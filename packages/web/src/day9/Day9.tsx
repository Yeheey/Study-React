import { useRef, useState } from 'react'
import { Card, Button, Space, Divider, Typography, Tag } from 'antd'
import Son, { type SonRef } from './Son'

const { Text } = Typography

export default function Day9() {
	// 父组件创建 ref，并通过 ref 属性传给 Son
	// 泛型写子组件暴露出来的方法类型，这样下面调用时才有代码提示
	const sonRef = useRef<SonRef>(null)
	// 展示"从子组件取回来的值"
	const [fetched, setFetched] = useState<string>('还没取过')

	return (
		<Card
			title='Day9. forwardRef 把子组件暴露给父组件'
			style={{ margin: 16, maxWidth: 620 }}>
			<Text type='secondary'>
				下面三个按钮，都是父组件通过 ref 直接调用子组件内部的方法
			</Text>

			<Divider style={{ margin: '16px 0' }} />

			<Space wrap>
				<Button type='primary' onClick={() => sonRef.current?.focus()}>
					让子组件输入框聚焦
				</Button>
				<Button onClick={() => sonRef.current?.clear()}>
					清空子组件输入框
				</Button>
				<Button
					onClick={() => setFetched(sonRef.current?.getValue() || '（空）')}>
					获取子组件的值
				</Button>
			</Space>

			<div style={{ marginTop: 12 }}>
				<Text>
					父组件拿到的值：<Tag color='green'>{fetched}</Tag>
				</Text>
			</div>

			<Divider style={{ margin: '16px 0' }} />

			{/* 关键：ref 挂到子组件上，子组件用 forwardRef 接收 */}
			<Son ref={sonRef} />
		</Card>
	)
}
