import { useState, useCallback, useRef } from 'react'
import { Card, Button, Space, Switch, Divider, Typography, Tag } from 'antd'
import Son from './Son'

const { Text } = Typography

export default function Day8() {
	// 父组件自己的状态，变化会触发父组件重新渲染
	const [count, setCount] = useState<number>(0)
	// 子组件调用回调后累加，证明函数确实被执行了
	const [total, setTotal] = useState<number>(0)
	// 开关：是否使用 useCallback 版本的回调
	const [useCb, setUseCb] = useState<boolean>(false)

	// 父组件渲染次数（只做展示用）
	const renderTimes = useRef<number>(0)
	renderTimes.current += 1

	// ① 用 useCallback 缓存：依赖为空，组件怎么重新渲染都是同一个函数引用
	const stableFn = useCallback(() => {
		setTotal(t => t + 1)
	}, [])

	// ② 普通函数：每次父组件渲染都会重新创建，引用一直在变
	const unstableFn = () => {
		setTotal(t => t + 1)
	}

	// ③ 根据开关决定传给 Son 的是哪个函数
	const onAction = useCb ? stableFn : unstableFn

	return (
		<Card
			title='Day8. useCallback 缓存函数'
			style={{ margin: 16, maxWidth: 620 }}>
			<Space align='center' size='middle' wrap>
				<Text>使用 useCallback：</Text>
				<Switch
					checked={useCb}
					onChange={setUseCb}
					checkedChildren='开'
					unCheckedChildren='关'
				/>
				<Tag color={useCb ? 'green' : 'red'}>
					{useCb ? '函数引用稳定' : '函数每次都是新的'}
				</Tag>
			</Space>

			<Divider style={{ margin: '16px 0' }} />

			<Space align='center' size='middle' wrap>
				<Text>
					父组件 count：
					<Text strong style={{ fontSize: 18, margin: '0 4px' }}>
						{count}
					</Text>
				</Text>
				<Button type='primary' onClick={() => setCount(count + 1)}>
					父组件 +1
				</Button>
				<Text type='secondary'>
					父组件渲染次数：<Tag>{renderTimes.current}</Tag>
				</Text>
			</Space>

			<div style={{ marginTop: 12 }}>
				<Text>
					子组件回调累计执行：
					<Text strong style={{ fontSize: 18, margin: '0 4px' }}>
						{total}
					</Text>
					次
				</Text>
			</div>

			<Divider style={{ margin: '16px 0' }} />

			{/* onAction 的引用是否稳定，决定了 memo 能不能挡住这次重渲染 */}
			<Son onAction={onAction} />
		</Card>
	)
}
