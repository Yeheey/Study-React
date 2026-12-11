import type { MouseEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { Layout, Typography, Card, Button, Space, Tag } from 'antd'

const { Header, Content, Footer } = Layout
const { Text } = Typography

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
	{ path: '/day12', title: 'Day12', desc: 'zustand 状态管理' },
	{ path: '/day13', title: 'Day13', desc: 'TypeScript 类型实战' }
]

export default function Home() {
	const navigate = useNavigate()

							// 一行固定 6 个，卡片等宽
	const COLS = 6
	// 最后一行还空几个格子
	const emptyCells = (COLS - (days.length % COLS)) % COLS

	return (
		/* 整页固定成 100vh 并隐藏溢出：无论加多少卡片，都不出现竖直滚动条 */
		<Layout
			style={{
				height: '100vh',
				overflow: 'hidden',
				display: 'flex',
				flexDirection: 'column',
				background: '#f5f5f5'
			}}>
			<Header
				style={{
					flex: '0 0 auto',
					height: 52,
					lineHeight: '52px',
					display: 'flex',
					alignItems: 'center',
					justifyContent: 'space-between',
					paddingInline: 20
				}}>
				<Text style={{ color: '#fff', fontSize: 18, fontWeight: 600 }}>
					study-react
				</Text>
				<Space size={8}>
					<Tag color='blue'>React 19 学习笔记</Tag>
					<Tag>共 {days.length} 天</Tag>
				</Space>
			</Header>

			{/* 中间区域撑满剩余高度：flex 容器，里面三段（banner / 卡片网格）按比例分 */}
			<Content
				style={{
					flex: '1 1 auto',
					minHeight: 0, // flex 子项默认 min-height:auto，会让内容顶开页面，必须归零
					display: 'flex',
					flexDirection: 'column',
					gap: 10,
					padding: '10px 16px 0',
					overflow: 'hidden'
				}}>
				{/* 顶部欢迎条：固定高度，不参与拉伸 */}
				<Card
					style={{
						flex: '0 0 auto',
						borderRadius: 12,
						background: 'linear-gradient(135deg, #1677ff 0%, #69b1ff 100%)',
						border: 'none'
					}}
					styles={{ body: { padding: '12px 18px' } }}>
					<div
						style={{
							display: 'flex',
							alignItems: 'center',
							justifyContent: 'space-between',
							gap: 16,
							flexWrap: 'wrap'
						}}>
						<div style={{ flex: '1 1 240px', minWidth: 0 }}>
							<div style={{ color: '#fff', fontSize: 18, fontWeight: 600 }}>
								Hello，欢迎回来
							</div>
							<div
								style={{
									marginTop: 2,
									color: 'rgba(255,255,255,0.9)',
									fontSize: 13,
									whiteSpace: 'nowrap',
									overflow: 'hidden',
									textOverflow: 'ellipsis'
								}}>
								从 JSX 到 Redux、zustand，一天一个知识点，把 React 的常用能力过一遍
							</div>
						</div>
						<Space size={8} style={{ flex: '0 0 auto' }}>
							<Button onClick={() => navigate('/day1')}>从 Day1 开始</Button>
							<Button
								type='text'
								style={{ color: '#fff' }}
								onClick={() => navigate('/day13')}>
								看最新的 TypeScript →
							</Button>
						</Space>
					</div>
				</Card>

				{/* 卡片区：占满剩余高度，网格自动均分 */}
				<div style={{ flex: '1 1 auto', minHeight: 0 }}>
					<div
						style={{
							height: '100%',
							display: 'grid',
							// 一行固定 6 个，卡片等宽
							gridTemplateColumns: `repeat(${COLS}, minmax(0, 1fr))`,
							// 关键：行高都设成 1fr，行数变多时每行自动变矮，始终填满容器
							gridAutoRows: 'minmax(0, 1fr)',
							gap: 10
						}}>
						{days.map(item => (
							<Card
								key={item.path}
								hoverable
								onClick={() => navigate(item.path)}
								style={{
									height: '100%',
									minHeight: 0,
									overflow: 'hidden',
									borderRadius: 10
								}}
								styles={{
									body: {
										height: '100%',
										padding: 10,
										display: 'flex',
										flexDirection: 'column',
										justifyContent: 'space-between',
										overflow: 'hidden'
									}
								}}>
								<div style={{ minHeight: 0 }}>
									<div
										style={{
											fontSize: 15,
											fontWeight: 600,
											color: 'rgba(0,0,0,0.88)',
											lineHeight: 1.3,
											whiteSpace: 'nowrap',
											overflow: 'hidden',
											textOverflow: 'ellipsis'
										}}>
										{item.title}
									</div>
									<div
										style={{
											marginTop: 4,
											fontSize: 12,
											color: 'rgba(0,0,0,0.45)',
											lineHeight: 1.4,
											// 空间被压缩时最多两行，超出省略
											display: '-webkit-box',
											WebkitLineClamp: 2,
											WebkitBoxOrient: 'vertical',
											overflow: 'hidden'
										}}>
										{item.desc}
									</div>
								</div>

								{item.extra && (
									<div
										style={{
											marginTop: 6,
											display: 'flex',
											gap: 4,
											flexWrap: 'wrap',
											overflow: 'hidden'
										}}>
										{item.extra.map(sub => (
											<Tag
												key={sub.path}
												color='processing'
												style={{
													cursor: 'pointer',
													margin: 0,
													fontSize: 11,
													lineHeight: '18px'
												}}
												onClick={(e: MouseEvent<HTMLElement>) => {
													// 阻止冒泡，否则会同时触发外层卡片的跳转
													e.stopPropagation()
													navigate(sub.path)
												}}>
												{sub.text}
											</Tag>
										))}
									</div>
								)}
							</Card>
						))}

						{/* 最后一行没排满时，用虚线占位卡把剩余格子填上，避免右下角空一大块 */}
						{Array.from({ length: emptyCells }).map((_, i) => (
							<div
								key={`empty-${i}`}
								style={{
									border: '1px dashed #d9d9d9',
									borderRadius: 10,
									display: 'flex',
									alignItems: 'center',
									justifyContent: 'center',
									color: 'rgba(0,0,0,0.2)',
									fontSize: 12,
									minHeight: 0,
									overflow: 'hidden'
								}}>
								待补充
							</div>
						))}
					</div>
				</div>
			</Content>

			<Footer
				style={{
					flex: '0 0 auto',
					height: 30,
					lineHeight: '30px',
					padding: 0,
					textAlign: 'center',
					background: 'transparent'
				}}>
				<Text type='secondary' style={{ fontSize: 12 }}>
					study-react · 学习用 demo 合集
				</Text>
			</Footer>
		</Layout>
	)
}
