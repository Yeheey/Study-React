import { useCallback, useEffect, useState } from 'react'
import { Button, Card, List, Tag, Toast } from 'antd-mobile'
import { useNavigate } from 'react-router-dom'
import {
	MOBILE_API_ORIGIN,
	fetchChannels,
	formatDate,
	useCounter,
	type Channel
} from 'study-react-shared'

/**
 * 首页（路由 /）
 * 数据来自 packages/shared，UI 全部用 antd-mobile（H5 组件库）
 */
export default function Home() {
	const navigate = useNavigate()

	// ① 共享 hook：上下界 0~99，步长 5
	const { count, increment, decrement, reset } = useCounter({
		initial: 0,
		min: 0,
		max: 99,
		step: 5
	})

	// ② 共享工具函数
	const now = formatDate(new Date())

	// ③ 共享请求函数：H5 里同样没有跨域问题，直连域名
	const [channels, setChannels] = useState<Channel[]>([])
	const [loading, setLoading] = useState<boolean>(false)

	const loadChannels = useCallback(async () => {
		setLoading(true)
		try {
			const list = await fetchChannels({ baseUrl: MOBILE_API_ORIGIN })
			setChannels(list)
		} catch {
			Toast.show({ content: '频道列表请求失败' })
		} finally {
			setLoading(false)
		}
	}, [])

	useEffect(() => {
		loadChannels()
	}, [loadChannels])

	return (
		<div
			style={{ minHeight: '100vh', width: '100%', background: '#f5f5f5', paddingBottom: 24 }}>
			{/* 顶部标题区 */}
			<div
				style={{
					background: 'linear-gradient(135deg, #1677ff 0%, #69b1ff 100%)',
					padding: '32px 16px 24px',
					color: '#fff',
					// 桌面浏览器里也保持手机宽度，居中显示
					maxWidth: 520,
					margin: '0 auto'
				}}>
				<div style={{ fontSize: 20, fontWeight: 700 }}>study-react-mobile</div>
				<div style={{ marginTop: 6, fontSize: 13, opacity: 0.9 }}>
					只做 H5：antd-mobile + react-router + 共享 packages/shared
				</div>
			</div>

			<div style={{ padding: 12, maxWidth: 520, margin: '0 auto' }}>
				{/* 共享 hook 演示 */}
				<Card title='useCounter（来自 shared）' style={{ marginBottom: 12 }}>
					<div style={{ fontSize: 28, fontWeight: 700, color: '#1677ff' }}>
						{count}
					</div>
					<div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
						<Button size='small' onClick={decrement}>
							-5
						</Button>
						<Button size='small' color='primary' onClick={increment}>
							+5
						</Button>
						<Button size='small' fill='outline' onClick={reset}>
							重置
						</Button>
					</div>
					<div style={{ marginTop: 8, fontSize: 12, color: '#8c8c8c' }}>
						范围 0~99，越界会被 clamp
					</div>
				</Card>

				{/* 共享工具演示 */}
				<Card title='formatDate（来自 shared）' style={{ marginBottom: 12 }}>
					<span style={{ color: '#1677ff', fontWeight: 600 }}>{now}</span>
				</Card>

				{/* 共享请求 + 路由跳转 */}
				<Card
					title='频道列表（点任意一项进详情页）'
					extra={<Tag color='primary'>{loading ? '加载中' : `${channels.length} 个`}</Tag>}
					style={{ marginBottom: 12 }}>
					<List>
						{channels.slice(0, 10).map(item => (
							<List.Item
								key={item.id}
								clickable
								onClick={() => navigate(`/detail/${item.id}`)}
								extra={<Tag color='default'>{item.id}</Tag>}>
								{item.name}
							</List.Item>
						))}
					</List>
					<div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
						<Button size='small' onClick={loadChannels} loading={loading}>
							重新获取
						</Button>
						<Button
							size='small'
							color='primary'
							fill='outline'
							onClick={() => navigate('/detail/1')}>
							打开详情页示例
						</Button>
					</div>
				</Card>
			</div>
		</div>
	)
}
