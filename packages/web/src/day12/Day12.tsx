import {
	Card,
	Button,
	Space,
	Typography,
	Divider,
	Statistic,
	Alert,
	Tag
} from 'antd'
import useStore from '../store/modules/zustand'
import CountDisplay from './CountDisplay'

const { Text } = Typography

export default function Day12() {
	// 从 store 里按需取：state 用 selector，方法直接解构
	const count = useStore(state => state.count)
	const increment = useStore(state => state.increment)
	const decrement = useStore(state => state.decrement)
	const addToNum = useStore(state => state.addToNum)
	const reset = useStore(state => state.reset)
	// 异步 action 和 loading 状态
	const fetchChannelList = useStore(state => state.fetchChannelList)
	const loading = useStore(state => state.loading)
	// 接口返回的频道列表
	const channelList = useStore(state => state.channelList)

	return (
		<Card
			title='Day12. zustand 管理计数器'
			style={{ margin: 16, maxWidth: 620 }}>
			<Alert
				type='info'
				showIcon
				style={{ marginBottom: 16 }}
				title='zustand 不需要 Provider，任何组件直接 import 就能读写同一份状态'
			/>

			<Statistic title='store 里的 count' value={count} />

			<Divider style={{ margin: '16px 0' }} />

			<Space wrap>
				<Button onClick={decrement}>-</Button>
				<Button type='primary' onClick={increment}>
					+
				</Button>
				<Button onClick={() => addToNum(100)}>直接设为 100</Button>
				<Button onClick={reset}>重置</Button>
			</Space>

			<Divider style={{ margin: '16px 0' }} />

			<Text>异步 action：点击调用接口获取频道列表，数据直接写进 store</Text>
			<div style={{ marginTop: 8 }}>
				<Button type='primary' loading={loading} onClick={fetchChannelList}>
					{loading ? '请求中...' : '获取频道列表'}
				</Button>
			</div>

			<div style={{ marginTop: 12 }}>
				<Text type='secondary'>已获取 {channelList.length} 个频道</Text>
				<div
					style={{
						marginTop: 8,
						maxWidth: 360,
						maxHeight: 220,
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

			<Divider style={{ margin: '16px 0' }} />

			{/* 兄弟组件共享同一份状态，中间没有任何 props 传递 */}
			<CountDisplay />

			<div style={{ marginTop: 12 }}>
				<Text type='secondary'>
					store 拆成了 counterSlice.ts 和 channelSlice.ts 两个切片，在
					src/store/modules/zustand/index.ts 里合并
				</Text>
			</div>
		</Card>
	)
}
