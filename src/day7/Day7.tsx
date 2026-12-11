import { useState } from 'react'
import { Card, Button, Space, Typography, Divider } from 'antd'
import Son from './Son'

const { Text } = Typography

export default function Day7() {
	// 父组件自己的状态，变化只影响父组件
	const [count, setCount] = useState<number>(0)
	// 会作为 props 传给 Son
	const [name, setName] = useState<string>('张三')

	return (
		<Card
			title='Day7. React.memo 避免子组件无效渲染'
			style={{ margin: 16, maxWidth: 560 }}>
			<Text>
				父组件 count：
				<Text strong style={{ fontSize: 18, marginLeft: 4 }}>
					{count}
				</Text>
			</Text>

			<Divider style={{ margin: '16px 0' }} />

			<Space wrap>
				<Button type='primary' onClick={() => setCount(count + 1)}>
					父组件 +1（不影响 Son）
				</Button>

				<Button onClick={() => setName(name === '张三' ? '李四' : '张三')}>
					修改 name（会让 Son 重新渲染）
				</Button>
			</Space>

			{/* props 只有 name，父组件 count 变化时 name 不变，Son 就不会重新渲染 */}
			<Son name={name} />
		</Card>
	)
}
