import { useEffect, useState } from 'react'
import { Button, Card, List, NavBar, Tag } from 'antd-mobile'
import { useNavigate, useParams } from 'react-router-dom'
import { MOBILE_API_ORIGIN, fetchChannels, type Channel } from 'study-react-shared'

/**
 * 详情页（路由 /detail/:id）
 * 演示三件事：useParams 取路由参数、NavBar 返回、进入页面再请求一次数据
 */
export default function Detail() {
	const navigate = useNavigate()
	// 路由参数：/detail/3 → id = '3'
	const { id } = useParams<{ id: string }>()

	const [channel, setChannel] = useState<Channel | null>(null)
	const [loading, setLoading] = useState<boolean>(true)

	useEffect(() => {
		// 组件卸载后不再 setState，避免路由快速切换时的无效更新
		let alive = true
		async function load() {
			setLoading(true)
			try {
				const list = await fetchChannels({ baseUrl: MOBILE_API_ORIGIN })
				const found = list.find(item => String(item.id) === id) ?? null
				if (alive) setChannel(found)
			} finally {
				if (alive) setLoading(false)
			}
		}
		load()
		return () => {
			alive = false
		}
	}, [id])

	return (
		<div style={{ minHeight: '100vh', width: '100%', background: '#f5f5f5' }}>
			{/* antd-mobile 的导航栏，自带返回箭头 */}
			<NavBar
				onBack={() => navigate(-1)}
				style={{ background: '#fff', maxWidth: 520, margin: '0 auto' }}>
				频道详情
			</NavBar>

			<div style={{ padding: 12, maxWidth: 520, margin: '0 auto' }}>
				<Card title='路由参数' style={{ marginBottom: 12 }}>
					<List>
						<List.Item extra={<Tag color='primary'>{id ?? '无'}</Tag>}>
							useParams().id
						</List.Item>
						<List.Item extra={<Tag color='success'>/detail/:id</Tag>}>
							路由规则
						</List.Item>
					</List>
				</Card>

				<Card title='接口数据' style={{ marginBottom: 12 }}>
					{loading ? (
						<div style={{ color: '#8c8c8c' }}>加载中...</div>
					) : channel ? (
						<List>
							<List.Item extra={<Tag color='primary'>{channel.id}</Tag>}>
								频道 ID
							</List.Item>
							<List.Item extra={channel.name}>频道名称</List.Item>
						</List>
					) : (
						<div style={{ color: '#cf1322' }}>
							没有找到 id 为 {id} 的频道，回首页换一个看看吧
						</div>
					)}
				</Card>

				<div style={{ display: 'flex', gap: 8 }}>
					<Button block onClick={() => navigate(-1)}>
						返回上一页
					</Button>
					<Button block color='primary' onClick={() => navigate('/')}>
						回到首页
					</Button>
				</div>
			</div>
		</div>
	)
}
