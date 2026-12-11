import type { MouseEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import {
	Layout,
	Typography,
	Row,
	Col,
	Card,
	Button,
	Space,
	Tag,
	Divider
} from 'antd'

const { Header, Content, Footer } = Layout
const { Title, Text, Paragraph } = Typography

// 首页卡片的入口配置
interface DayItem {
	path: string
	title: string
	desc: string
	extra?: { path: string; text: string }[]
}

// 每一课的入口配置，新增课程时只改这里
const days: DayItem[] = [
	{ path: '/day1', title: 'Day1', desc: 'JSX 基础语法' },
	{ path: '/day2', title: 'Day2', desc: '组件通信与 useEffect' },
	{ path: '/day3', title: 'Day3', desc: 'Redux Toolkit' },
	{
		path: '/day4',
		title: 'Day4',
		desc: '路由跳转',
		extra: [
			{ path: '/day4/login', text: '登录页' },
			{ path: '/day4/article', text: '文章页' }
		]
	},
	{ path: '/day5', title: 'Day5', desc: 'useReducer 计数器' },
	{ path: '/day6', title: 'Day6', desc: 'useMemo 缓存' },
	{ path: '/day7', title: 'Day7', desc: 'React.memo 避免无效渲染' },
	{ path: '/day8', title: 'Day8', desc: 'useCallback 缓存函数' },
	{ path: '/day9', title: 'Day9', desc: 'forwardRef 暴露子组件' },
	{ path: '/day10', title: 'Day10', desc: '类组件实现自增' },
	{
		path: '/day11',
		title: 'Day11',
		desc: '生命周期与组件通信',
		extra: [
			{ path: '/day11/details', text: '生命周期详解' },
			{ path: '/day11/father', text: '父子兄弟通信' }
		]
	},
	{ path: '/day12', title: 'Day12', desc: 'zustand 状态管理' }
]

export default function Home() {
	const navigate = useNavigate()

	return (
		<Layout style={{ minHeight: '100vh', background: '#f5f5f5' }}>
			<Header
				style={{
					display: 'flex',
					alignItems: 'center',
					justifyContent: 'space-between',
					paddingInline: 32
				}}>
				<Text style={{ color: '#fff', fontSize: 18, fontWeight: 600 }}>
					study-react
				</Text>
				<Tag color='blue'>React 19 学习笔记</Tag>
			</Header>

			<Content style={{ padding: '32px 32px 0' }}>
				{/* 顶部欢迎区 */}
				<Card
					style={{
						borderRadius: 12,
						background: 'linear-gradient(135deg, #1677ff 0%, #69b1ff 100%)',
						border: 'none'
					}}
					styles={{ body: { padding: '40px 32px' } }}>
					<Space orientation='vertical' size='middle'>
						<Title level={2} style={{ color: '#fff', margin: 0 }}>
							Hello，欢迎回来
						</Title>
						<Paragraph
							style={{ color: 'rgba(255,255,255,0.9)', margin: 0, fontSize: 16 }}>
							从 JSX 到 Redux、zustand，一天一个知识点，把 React 的常用能力过一遍
						</Paragraph>
						<Space wrap style={{ marginTop: 8 }}>
							<Button size='large' onClick={() => navigate('/day1')}>
								从 Day1 开始
							</Button>
							<Button
								size='large'
								type='text'
								style={{ color: '#fff' }}
								onClick={() => navigate('/day12')}>
								看最近的 Zustand →
							</Button>
						</Space>
					</Space>
				</Card>

				<Divider style={{ margin: '32px 0 16px' }}>
					<Text type='secondary'>共 {days.length} 天的练习</Text>
				</Divider>

				{/* 课程卡片 */}
				<Row gutter={[16, 16]}>
					{days.map(item => (
						<Col xs={24} sm={12} lg={8} xl={6} key={item.path}>
							<Card
								hoverable
								onClick={() => navigate(item.path)}
								style={{ height: '100%', borderRadius: 10 }}>
								<Title level={5} style={{ margin: 0 }}>
									{item.title}
								</Title>
								<Paragraph
									type='secondary'
									style={{ margin: '8px 0 0', minHeight: 44 }}>
									{item.desc}
								</Paragraph>

								{item.extra && (
									<Space size={4} wrap>
										{item.extra.map(sub => (
											<Tag
												key={sub.path}
												color='processing'
												style={{ cursor: 'pointer' }}
												onClick={(e: MouseEvent<HTMLElement>) => {
													// 阻止冒泡，否则会同时触发外层卡片的跳转
													e.stopPropagation()
													navigate(sub.path)
												}}>
												{sub.text}
											</Tag>
										))}
									</Space>
								)}
							</Card>
						</Col>
					))}
				</Row>
			</Content>

			<Footer style={{ textAlign: 'center', background: 'transparent' }}>
				<Text type='secondary'>study-react · 学习用 demo 合集</Text>
			</Footer>
		</Layout>
	)
}
