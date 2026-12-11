import { Component, type ErrorInfo, type ReactNode } from 'react'
import {
	Card,
	Table,
	Button,
	Space,
	Typography,
	Divider,
	Tag,
	Alert,
	Result
} from 'antd'
import type { ColumnsType } from 'antd/es/table'

const { Text } = Typography

/* ---------------- 1. 生命周期方法一览 ---------------- */
// 表格每一行的类型
interface LifecycleRow {
	key: number
	stage: string
	name: string
	when: string
	use: string
}

const columns: ColumnsType<LifecycleRow> = [
	{
		title: '阶段',
		dataIndex: 'stage',
		width: 100,
		render: (t: string) => <Tag>{t}</Tag>
	},
	{ title: '生命周期方法', dataIndex: 'name', width: 260 },
	{ title: '执行时机', dataIndex: 'when', width: 220 },
	{ title: '主要用途', dataIndex: 'use' }
]

const data: LifecycleRow[] = [
	{
		key: 1,
		stage: '挂载',
		name: 'constructor',
		when: '实例初始化',
		use: '初始化 state、绑定 this'
	},
	{
		key: 2,
		stage: '挂载/更新',
		name: 'static getDerivedStateFromProps',
		when: 'render 之前',
		use: '根据 props 派生 state（少用）'
	},
	{
		key: 3,
		stage: '挂载/更新',
		name: 'render',
		when: '生成虚拟 DOM',
		use: '返回 JSX，纯渲染，不要有副作用'
	},
	{
		key: 4,
		stage: '挂载',
		name: 'componentDidMount',
		when: '首次 DOM 挂载完成',
		use: '接口请求、监听、DOM 初始化'
	},
	{
		key: 5,
		stage: '更新',
		name: 'shouldComponentUpdate',
		when: 'render 前',
		use: '控制是否重渲染，性能优化'
	},
	{
		key: 6,
		stage: '更新',
		name: 'getSnapshotBeforeUpdate',
		when: 'render 后、DOM 更新前',
		use: '获取 DOM 快照（滚动位置等）'
	},
	{
		key: 7,
		stage: '更新',
		name: 'componentDidUpdate',
		when: 'DOM 更新完成',
		use: '更新后副作用、同步 DOM'
	},
	{
		key: 8,
		stage: '卸载',
		name: 'componentWillUnmount',
		when: '组件销毁前',
		use: '清理定时器、监听、订阅'
	},
	{
		key: 9,
		stage: '错误边界',
		name: 'static getDerivedStateFromError',
		when: '子组件报错',
		use: '修改 state 展示降级页面'
	},
	{
		key: 10,
		stage: '错误边界',
		name: 'componentDidCatch',
		when: '捕获错误',
		use: '错误日志上报'
	}
]

/* ---------------- 2. 完整生命周期演示 ---------------- */
interface LifecycleChildProps {
	step: number
}

interface LifecycleChildState {
	count: number
}

class LifecycleChild extends Component<LifecycleChildProps, LifecycleChildState> {
	constructor(props: LifecycleChildProps) {
		super(props)
		this.state = { count: 0 }
		console.log('① constructor —— 初始化 state')
	}

	// 必须声明成 static，拿不到 this；返回 null 表示不更新 state
	static getDerivedStateFromProps(
		props: LifecycleChildProps,
		state: LifecycleChildState
	): Partial<LifecycleChildState> | null {
		console.log('② static getDerivedStateFromProps —— render 之前执行')
		return null
	}

	// 返回 false 时组件不会重新渲染，后面的生命周期也不会执行
	shouldComponentUpdate(
		nextProps: LifecycleChildProps,
		nextState: LifecycleChildState
	): boolean {
		console.log('③ shouldComponentUpdate —— 要不要重新渲染')
		return true
	}

	// 在 DOM 更新之前执行，返回值会作为 componentDidUpdate 的第三个参数
	getSnapshotBeforeUpdate(
		prevProps: LifecycleChildProps,
		prevState: LifecycleChildState
	): string {
		console.log('④ getSnapshotBeforeUpdate —— DOM 还是旧的')
		return `上一次的 props.step = ${prevProps.step}`
	}

	componentDidUpdate(
		prevProps: LifecycleChildProps,
		prevState: LifecycleChildState,
		snapshot: string
	) {
		console.log('⑥ componentDidUpdate —— DOM 已更新，快照：', snapshot)
	}

	componentDidMount() {
		console.log('⑤ componentDidMount —— 首次挂载完成，适合发请求')
	}

	componentWillUnmount() {
		console.log('⑦ componentWillUnmount —— 卸载前清理定时器、监听')
	}

	render() {
		console.log('   render —— 返回 JSX')
		return (
			<div style={{ padding: 12, background: '#fafafa', borderRadius: 6 }}>
				<Text>
					子组件 props.step：<Tag color='blue'>{this.props.step}</Tag>
				</Text>
				<Button
					size='small'
					style={{ marginLeft: 12 }}
					onClick={() => this.setState({ count: this.state.count + 1 })}>
					子组件自身 state +1（{this.state.count}）
				</Button>
			</div>
		)
	}
}

/* ---------------- 3. 错误边界演示 ---------------- */
interface ErrorBoundaryProps {
	children?: ReactNode
	onReset: () => void
}

interface ErrorBoundaryState {
	hasError: boolean
	message: string
}

class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
	state: ErrorBoundaryState = { hasError: false, message: '' }

	// 子组件报错时立刻执行，用返回值更新 state，渲染降级 UI
	static getDerivedStateFromError(error: Error): Partial<ErrorBoundaryState> {
		console.log('错误边界：static getDerivedStateFromError —— 展示降级页面')
		return { hasError: true, message: error.message }
	}

	// 错误捕获后执行，适合上报日志
	componentDidCatch(error: Error, info: ErrorInfo) {
		console.log('错误边界：componentDidCatch —— 上报错误日志', error, info)
	}

	render() {
		if (this.state.hasError) {
			return (
				<Result
					status='error'
					title='子组件崩溃了，已被错误边界接住'
					subTitle={this.state.message}
					extra={
						<Button type='primary' onClick={this.props.onReset}>
							重试
						</Button>
					}
				/>
			)
		}
		return this.props.children
	}
}

interface BoomProps {
	boom: boolean
}

class Boom extends Component<BoomProps> {
	render() {
		if (this.props.boom) {
			throw new Error('这是子组件故意抛出的错误')
		}
		return (
			<div style={{ padding: 12, background: '#f6ffed', borderRadius: 6 }}>
				<Text>子组件运行正常</Text>
			</div>
		)
	}
}

/* ---------------- 4. 页面本体 ---------------- */
interface DetailsState {
	show: boolean
	step: number
	boom: boolean
	retry: number
}

export default class Details extends Component<Record<string, never>, DetailsState> {
	state: DetailsState = { show: true, step: 0, boom: false, retry: 0 }

	render() {
		return (
			<div>
				<Card title='Day11. 类组件生命周期详解' style={{ margin: 16 }}>
					<Table
						columns={columns}
						dataSource={data}
						size='small'
						pagination={false}
						bordered
					/>
					<Text type='secondary' style={{ display: 'block', marginTop: 12 }}>
						注意：componentWillMount、componentWillReceiveProps、componentWillUpdate
						这三个旧生命周期已在 React 19 中移除，不要再用。
					</Text>
				</Card>

				<Card
					title='生命周期演示（打开 F12 控制台看 ①~⑦ 的打印顺序）'
					style={{ margin: 16 }}>
					<Alert
						type='info'
						showIcon
						style={{ marginBottom: 12 }}
						title='开发模式下 StrictMode 会把挂载流程重复执行一次，属于正常现象'
					/>
					<Space wrap>
						<Button
							type='primary'
							onClick={() => this.setState({ step: this.state.step + 1 })}>
							改 props（触发更新流程）
						</Button>
						<Button onClick={() => this.setState({ show: !this.state.show })}>
							{this.state.show
								? '卸载子组件（触发 ⑦）'
								: '挂载子组件（触发 ① ⑤）'}
						</Button>
					</Space>

					<Divider style={{ margin: '16px 0' }} />

					{this.state.show && <LifecycleChild step={this.state.step} />}
				</Card>

				<Card title='错误边界演示' style={{ margin: 16 }}>
					<Space style={{ marginBottom: 12 }} wrap>
						<Button danger onClick={() => this.setState({ boom: true })}>
							让子组件抛错
						</Button>
						<Text type='secondary'>
							错误边界只能拦住渲染期报错，拦不住事件回调里的报错
						</Text>
					</Space>

					<ErrorBoundary
						key={this.state.retry}
						onReset={() =>
							this.setState({ boom: false, retry: this.state.retry + 1 })
						}>
						<Boom boom={this.state.boom} />
					</ErrorBoundary>
				</Card>
			</div>
		)
	}
}
