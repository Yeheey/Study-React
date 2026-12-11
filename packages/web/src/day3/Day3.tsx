import { useSelector, useDispatch } from 'react-redux'
import { Card, Button, Space, Typography, Divider, Tag } from 'antd'
import { increment, decrement, addToNum } from '../store/modules/counterStore'
import { fetchChannelList } from '../store/modules/channelStore'
import { useEffect } from 'react'
import type { RootState, AppDispatch } from '../store'

const { Text } = Typography

export default function Day3() {
	// 读取模块中的状态（给 useSelector 传入 RootState 类型，state 就有提示了）
	const count = useSelector((state: RootState) => state.counter.count)
	const channelList = useSelector((state: RootState) => state.channel.channelList)

	// 修改模块中的数据
	const dispatch = useDispatch<AppDispatch>()
	// useEffect 触发异步请求
	useEffect(() => {
		dispatch(fetchChannelList())
	}, [dispatch])
	return (
		<Card title='Day3. Redux Toolkit 示例' style={{ margin: 16 }}>
			<Space align='center' size='middle' wrap>
				<Button id='decrement' onClick={() => dispatch(decrement())}>
					-
				</Button>
				<span id='count'>
					<Text strong style={{ fontSize: 20, margin: '0 8px' }}>
						{count}
					</Text>
				</span>
				<Button
					id='increment'
					type='primary'
					onClick={() => dispatch(increment())}>
					+
				</Button>

				{/* 提交action实现传参 */}
				<Button id='increment' onClick={() => dispatch(addToNum(10))}>
					直接增加到10
				</Button>
			</Space>

			<Divider />

			{/* 异步数据修改 */}
			<div>
				<Text type='secondary'>
					异步数据修改（接口返回频道列表，共 {channelList.length} 个）
				</Text>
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
						{channelList.map(item => (
							<Space key={item.id} size={6}>
								<Tag color='blue'>{item.id}</Tag>
								<Text>{item.name}</Text>
							</Space>
						))}
					</Space>
				</div>
			</div>
		</Card>
	)
}
