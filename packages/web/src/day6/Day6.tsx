import { useState, useMemo } from 'react'
import { Card, Button, Space, Typography, Divider, Tag } from 'antd'

const { Text } = Typography

// 计算斐波那契数列前 n 项之和：0、1、1、2、3、5、8……
// 注意：这是递归写法，n 超过 35 左右页面会明显卡顿
function fibSum(n: number): number {
	console.log('fibSum计算执行了')
	if (n < 3) {
		return 1
	}
	return fibSum(n - 2) + fibSum(n - 1)
}

export default function Day6() {
	const [num1, setNum1] = useState<number>(0)

	// 只有 num1 变化时才重新计算，num2 变化会直接复用上次的结果
	const result = useMemo(() => {
		console.log('useMemo')
		return fibSum(num1)
	}, [num1])

	const [num2, setNum2] = useState<number>(0)
	console.log('组件重新渲染了')

	return (
		<Card
			title='Day6. useMemo 缓存斐波那契求和'
			style={{ margin: 16, maxWidth: 560 }}>
			<Space size='middle' wrap>
				<Button type='primary' onClick={() => setNum1(num1 + 1)}>
					num1: {num1}
				</Button>
				<Button onClick={() => setNum2(num2 + 1)}>num2: {num2}</Button>
			</Space>

			<Divider style={{ margin: '16px 0' }} />

			<Text>
				结果是：
				<Tag color='blue' style={{ fontSize: 16, padding: '2px 12px' }}>
					{result}
				</Tag>
			</Text>
		</Card>
	)
}
