import { useState, createContext, useEffect } from 'react'
import { Card, Button, Space, Typography, Divider, Tag, Statistic } from 'antd'
import Son1 from './Son1'
import Son2 from './Son2'

import A from './A'
import B from './B'

const { Title, Text } = Typography

const msg = 'Hello, I am Father'
export const MsgContext = createContext(msg) // 创建一个Context对象

const URL = 'http://geek.itheima.net/v1_0/channels'

/* 组件通信 */
export default function Day2() {
	const [count, setCount] = useState(0)
	const getMsg = msg => {
		console.log('父组件接收到子组件的消息:', msg)
	}

	// 创建一个状态数据
	const [list, setList] = useState([])
	useEffect(() => {
		console.log('useEffect执行了')
		// 额外的操作 获取频道列表
		async function getList() {
			const res = await fetch(URL)
			const jsonResult = await res.json()
			console.log(jsonResult)
			setList(jsonResult.data.channels)
		}
		getList()
		return () => {
			// 清除副作用逻辑，常用于组件卸载时自动清理
		}
	}, [])

	return (
		<Card title='Day2. 组件通信与 useEffect' style={{ margin: 16 }}>
			<Title level={5}>1. 父子组件通信</Title>
			<Space align='center' size='large' wrap>
				<Statistic title='You clicked' value={count} suffix='times' />
				<Button type='primary' onClick={() => setCount(count + 1)}>
					Click me
				</Button>
			</Space>
			<Space size='middle' wrap style={{ marginTop: 12 }}>
				<Son1 count={count} onGetMsg1={getMsg} />
				<Son2 count={count} onGetMsg2={getMsg} />
			</Space>

			<Divider />

			<Title level={5}>2. 跨层级组件通信</Title>
			{/* Day2->A->B */}
			<MsgContext.Provider value={msg}>
				<A />
			</MsgContext.Provider>
			<B />

			<Divider />

			<Title level={5}>3. useEffect 使用</Title>
			<Text type='secondary'>接口返回的频道列表（共 {list.length} 个）</Text>
			<div
				style={{
					marginTop: 8,
					maxWidth: 360,
					maxHeight: 260,
					overflowY: 'auto',
					border: '1px solid #f0f0f0',
					borderRadius: 6,
					padding: 8
				}}>
				<Space orientation='vertical' size={4}>
					{list.map(item => (
						<Space key={item.id} size={6}>
							<Tag color='blue'>{item.id}</Tag>
							<Text>{item.name}</Text>
						</Space>
					))}
				</Space>
			</div>
		</Card>
	)
}
