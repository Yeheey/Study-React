import {
	useEffect,
	useRef,
	useState,
	type ChangeEvent,
	type MouseEvent,
	type ReactNode
} from 'react'
import {
	Card,
	Button,
	Space,
	Typography,
	Divider,
	Tag,
	Input,
	Alert,
	Statistic,
	Descriptions
} from 'antd'
import type { InputRef } from 'antd'
// 时间类型和格式化函数来自共享包：web 与 mobile 用的是同一份实现
import { formatDate, type DateLike, type User } from 'study-react-shared'

const { Text, Title, Paragraph } = Typography

/* ==================== 1. 用 interface 描述 props ==================== */
interface UserInfoProps {
	name: string
	age: number
	// 问号表示可选，父组件不传也不报错
	city?: string
}

function UserInfo({ name, age, city = '南京' }: UserInfoProps) {
	return (
		<Space size={6}>
			<Tag color='blue'>{name}</Tag>
			<Tag color='green'>{age} 岁</Tag>
			<Tag color='orange'>{city}</Tag>
		</Space>
	)
}

/* ==================== 2. 特殊的 children 属性 ==================== */
interface PanelProps {
	title: string
	// extra 是可选的任意节点
	extra?: ReactNode
	// children 不用在父组件里显式传，写在标签中间的内容就是它
	children: ReactNode
}

function Panel({ title, extra, children }: PanelProps) {
	return (
		<Card
			size='small'
			title={title}
			extra={extra}
			style={{ marginTop: 8, background: '#fafafa' }}>
			{children}
		</Card>
	)
}

/* ==================== 3. 给时间 prop 加类型 ==================== */
// DateLike（Date | string | number）与 formatDate 都从 packages/shared 引入
// 允许传 Date 对象、时间字符串或时间戳三种形态
interface TimeTagProps {
	date: DateLike
	label?: string
}

function TimeTag({ date, label = '时间' }: TimeTagProps) {
	return (
		<Text>
			{label}：<Tag color='purple'>{formatDate(date)}</Tag>
		</Text>
	)
}

/* ==================== 页面本体 ==================== */
// User 类型来自共享包（packages/shared），用来演示「初始值为 null」时该写成什么类型
export default function Day13() {
	/* ---------- 1. useState 类型自动推导 ---------- */
	// 初始值是数字，count 被推导成 number，setCount 只接受 number
	const [count, setCount] = useState(0)
	// 初始值是字符串，text 推导成 string
	const [text, setText] = useState('hello ts')
	// 初始值是布尔，flag 推导成 boolean
	const [flag, setFlag] = useState(false)
	// 提示：如果写 setCount('abc') 或 setText(1)，编辑器会立刻报类型错误

	/* ---------- 2. 初始值为 null 时要显式标注 ---------- */
	// 直接写 useState(null) 会被推导成 null 类型，后面 setUser(...) 一个对象就报错
	// 所以要用泛型写明「对象 或 null」
	const [currentUser, setCurrentUser] = useState<User | null>(null)

	/* ---------- 3. 时间 state ---------- */
	// initialValue 是 Date，date 的类型就是 Date，setDate('2026-01-01') 会报错
	const [date, setDate] = useState(new Date())

	/* ---------- 4. useRef 与 TS ---------- */
	// ① 存 antd 组件的实例：泛型写该组件对外暴露的实例类型（Input 是 InputRef）
	const inputRef = useRef<InputRef>(null)
	// ② 存原生 DOM：泛型写元素类型，初始值给 null，用时配合 ?. 判空
	const boxRef = useRef<HTMLDivElement>(null)
	const [boxHeight, setBoxHeight] = useState<number | null>(null)
	// ③ 存可变值：泛型写值的类型，current 可以随便改，且改它不会触发渲染
	const renderTimes = useRef(0)
	renderTimes.current += 1
	// ④ 存定时器 id：浏览器里 setInterval 返回 number，初始为 null 所以要写 number | null
	const timerRef = useRef<number | null>(null)
	const [seconds, setSeconds] = useState(0)
	const [running, setRunning] = useState(false)

	// 组件卸载时把定时器清掉，这里 useRef 保存的 id 跨渲染不变
	useEffect(() => {
		return () => {
			if (timerRef.current !== null) {
				window.clearInterval(timerRef.current)
			}
		}
	}, [])

	const handleStart = () => {
		// 已经在跑就不重复开
		if (timerRef.current !== null) return
		timerRef.current = window.setInterval(() => {
			setSeconds(prev => prev + 1)
		}, 1000)
		setRunning(true)
	}

	const handleStop = () => {
		if (timerRef.current === null) return
		window.clearInterval(timerRef.current)
		timerRef.current = null
		setRunning(false)
	}

	/* ---------- 5. 事件对象的类型 ---------- */
	// 输入框的 onChange 事件是 ChangeEvent<HTMLInputElement>，e.target.value 才有 string 类型
	const handleInput = (e: ChangeEvent<HTMLInputElement>) => {
		setText(e.target.value)
	}

	// 按钮的点击事件是 MouseEvent<HTMLButtonElement>
	const handleAlert = (e: MouseEvent<HTMLButtonElement>) => {
		console.log('点击的按钮:', e.currentTarget)
		setFlag(v => !v)
	}

	return (
		<Card title='Day13. TypeScript 与 React 类型实战' style={{ margin: 16 }}>
			<Alert
				type='info'
				showIcon
				style={{ marginBottom: 16 }}
				title='这个页面里的每个泛型都不是装饰：把鼠标放到变量上能看到推断出来的类型'
			/>

			{/* 1. 类型自动推导 */}
			<Title level={5}>① useState 的类型自动推导</Title>
			<Space wrap size='middle'>
				<Statistic title='count（number）' value={count} />
				<Button type='primary' onClick={() => setCount(count + 1)}>
					count +1
				</Button>
				<Text>
					text（string）：<Tag color='blue'>{text}</Tag>
				</Text>
				<Text>
					flag（boolean）：
					<Tag color={flag ? 'green' : 'red'}>{String(flag)}</Tag>
				</Text>
			</Space>
			<Paragraph type='secondary' style={{ marginTop: 8, marginBottom: 0 }}>
				不需要手写
				&lt;number&gt;，初始值就把类型定死了；写错类型编辑器会直接标红
			</Paragraph>

			<Divider />

			{/* 2. 初始值 null */}
			<Title level={5}>
				② 初始值为 null：useState&lt;User | null&gt;(null)
			</Title>
			<Space wrap>
				<Button
					type='primary'
					onClick={() =>
						setCurrentUser({ name: '庾思颖', age: 28, city: '南京' })
					}>
					设置用户
				</Button>
				<Button onClick={() => setCurrentUser(null)}>清空</Button>
				<Text>
					当前值：
					{/* 可能为 null，所以取值要用可选链，渲染不到就给个兜底文案 */}
					<Tag color='geekblue'>{currentUser?.name ?? '（null）'}</Tag>
				</Text>
			</Space>
			<Paragraph type='secondary' style={{ marginTop: 8, marginBottom: 0 }}>
				如果不写 &lt;User | null&gt;，类型就只是 null，setCurrentUser
				传对象会报错
			</Paragraph>

			<Divider />

			{/* 3. props 与 TS */}
			<Title level={5}>③ props 与 TS：interface 约束传参</Title>
			<Space orientation='vertical' size={8}>
				<div>
					<Text type='secondary'>必填 name、age，city 不传就用默认值：</Text>
					<div style={{ marginTop: 4 }}>
						<UserInfo name='王磊' age={30} city='淮安' />
					</div>
				</div>
				<div>
					<Text type='secondary'>不传 city：</Text>
					<div style={{ marginTop: 4 }}>
						<UserInfo name='张三' age={18} />
					</div>
				</div>
			</Space>

			<Divider />

			{/* 4. children */}
			<Title level={5}>④ 特殊的 children 属性</Title>
			<Panel
				title='我是 Panel 的 title'
				extra={<Tag color='blue'>extra 插槽</Tag>}>
				<Text>我是写在 Panel 标签中间的内容，通过 props.children 渲染出来</Text>
				<div style={{ marginTop: 8 }}>
					<Button size='small'>children 里也可以放任意 JSX</Button>
				</div>
			</Panel>

			<Divider />

			{/* 5. 时间 prop */}
			<Title level={5}>⑤ 给时间 prop 加类型</Title>
			<Space orientation='vertical' size={6}>
				{/* date 是 Date，直接传 */}
				<TimeTag date={date} label='Date 对象' />
				{/* 字符串也允许，因为 DateLike 里包含了 string */}
				<TimeTag date='2026-12-11 09:00:00' label='字符串' />
				{/* 时间戳同理 */}
				<TimeTag date={Date.now()} label='时间戳' />
			</Space>
			<div style={{ marginTop: 8 }}>
				<Button onClick={() => setDate(new Date())}>刷新时间</Button>
			</div>

			<Divider />

			{/* 6. useRef */}
			<Title level={5}>⑥ useRef 与 TS</Title>
			<Space wrap size='middle'>
				<Input
					// antd 组件的 ref：类型是 InputRef，所以 .focus() / .select() 有提示
					ref={inputRef}
					style={{ width: 220 }}
					placeholder='点右边按钮让我聚焦'
					value={text}
					onChange={handleInput}
				/>
				<Button onClick={() => inputRef.current?.focus()}>聚焦输入框</Button>
				<Button onClick={() => inputRef.current?.select()}>全选内容</Button>
			</Space>

			<div style={{ marginTop: 12 }}>
				<Text type='secondary'>原生 DOM 的 ref（类型 HTMLDivElement）：</Text>
				{/* 把 ref 挂到真实 DOM 上，current 拿到的就是这个 div */}
				<div
					ref={boxRef}
					style={{
						marginTop: 6,
						padding: 12,
						background: '#f0f5ff',
						borderRadius: 6,
						border: '1px dashed #adc6ff'
					}}>
					<Text>我是被 ref 指向的 div，量一下我的高度</Text>
				</div>
				<Space size='middle' style={{ marginTop: 8 }}>
					<Button
						size='small'
						onClick={() => setBoxHeight(boxRef.current?.offsetHeight ?? null)}>
						测量高度
					</Button>
					<Text type='secondary'>
						boxRef.current.offsetHeight：
						<Tag color='blue'>
							{boxHeight === null ? '还没量' : `${boxHeight}px`}
						</Tag>
					</Text>
				</Space>
			</div>
			<div style={{ marginTop: 8 }}>
				<Text type='secondary'>
					本组件渲染次数（useRef 存的可变值，改它不触发渲染）：
					<Tag color='orange'>{renderTimes.current}</Tag>
				</Text>
			</div>

			<div style={{ marginTop: 12 }}>
				<Space wrap size='middle'>
					<Text>
						定时器秒数：
						<Tag color='blue'>{seconds}</Tag>
						<Tag color={running ? 'green' : 'default'}>
							{running ? '运行中' : '已暂停'}
						</Tag>
					</Text>
					<Button type='primary' onClick={handleStart}>
						开始
					</Button>
					<Button danger onClick={handleStop}>
						暂停
					</Button>
					<Button
						onClick={() => {
							handleStop()
							setSeconds(0)
						}}>
						归零
					</Button>
				</Space>
				<Paragraph type='secondary' style={{ marginTop: 8, marginBottom: 0 }}>
					定时器 id 存在 useRef&lt;number | null&gt;(null) 里，卸载时在
					useEffect 的清理函数中清掉
				</Paragraph>
			</div>

			<Divider />

			{/* 7. 事件类型 */}
			<Title level={5}>⑦ 事件对象的类型</Title>
			<Space wrap>
				<Button type='primary' onClick={handleAlert}>
					点击切换 flag（MouseEvent&lt;HTMLButtonElement&gt;）
				</Button>
				<Text type='secondary'>
					onChange 用 ChangeEvent&lt;HTMLInputElement&gt;，onClick 用
					MouseEvent&lt;HTMLButtonElement&gt;，e.target 就有准确类型了
				</Text>
			</Space>

			<Divider />

			{/* 小结 */}
			<Title level={5}>⑧ 一页速查</Title>
			<Descriptions size='small' bordered column={1}>
				<Descriptions.Item label='useState(0)'>推导为 number</Descriptions.Item>
				<Descriptions.Item label='useState(null)'>
					推导为 null，要写 useState&lt;T | null&gt;(null)
				</Descriptions.Item>
				<Descriptions.Item label='props'>
					用 interface 描述，可选属性加 ?
				</Descriptions.Item>
				<Descriptions.Item label='children'>
					类型是 ReactNode，写在标签中间的内容
				</Descriptions.Item>
				<Descriptions.Item label='时间 prop'>
					Date | string | number 联合类型 + 统一转换
				</Descriptions.Item>
				<Descriptions.Item label='useRef<InputRef>(null)'>
					存 antd 组件实例，用时 ?. 判空
				</Descriptions.Item>
				<Descriptions.Item label='useRef<HTMLDivElement>(null)'>
					存原生 DOM 节点，initialValue 给 null
				</Descriptions.Item>
				<Descriptions.Item label='useRef(0) / useRef&lt;number | null&gt;(null)'>
					存可变值、定时器 id
				</Descriptions.Item>
			</Descriptions>
		</Card>
	)
}
