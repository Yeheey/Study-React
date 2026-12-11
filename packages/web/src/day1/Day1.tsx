import { useState, type MouseEvent, type ReactNode } from 'react'
import classNames from 'classnames'
import {
	Card,
	Button as AntButton,
	Space,
	Typography,
	Divider,
	Tag,
	Statistic
} from 'antd'

const { Title, Text, Paragraph } = Typography

const count1 = 1000
const list: { id: number; name: string }[] = [
	{ id: 1001, name: 'jack' },
	{ id: 1002, name: 'rose' },
	{ id: 1003, name: 'tom' }
]
const isLogin = true

function getMessage(): string {
	return 'this is message'
}

const articleType: number = 1 // 文章类型
function getArticleType(): ReactNode {
	switch (articleType) {
		case 1:
			return <Tag color='blue'>前端</Tag>
		case 2:
			return <Tag color='green'>后端</Tag>
		case 3:
			return <Tag color='orange'>运维</Tag>
		default:
			return <Tag>未知类型</Tag>
	}
}
// 事件绑定
const handleClick = (e: MouseEvent<HTMLElement>, name: string) => {
	alert('点击了按钮')
	console.log('event事件', e) // 事件对象
	console.log('name', name)
}

// 定义组件
function Header() {
	return <Title level={4}>this is header</Title>
}
// 箭头函数定义组件
const Button = () => {
	return <Title level={4}>this is button</Title>
}

const style = {
	color: 'red',
	fontSize: '30px'
}

interface Form {
	username: string
}

export default function Day1() {
	// useState是一个hook函数，返回一个数组，数组中有两个元素，第一个是状态值，第二个是修改状态值的方法
	// 实现一个计数器
	// count是状态值，setCount是修改状态值的方法，useState(0)表示初始值为0
	const [count, setCount] = useState<number>(0)
	const handleAdd = () => {
		// 实现新值替换旧值 引发视图更新
		setCount(count + 1)
	}

	// 修改对象状态属性
	const [form, setForm] = useState<Form>({
		username: 'jack'
	})
	const handleChange = (_e: MouseEvent<HTMLElement>) => {
		// error
		// form.username = 'kitty';
		// correct
		setForm({
			...form,
			username: 'kitty'
		})
	}

	return (
		<Card title='Day1. JSX 基础语法' style={{ margin: 16 }}>
			<Space orientation='vertical' size='middle' style={{ width: '100%' }}>
				{/* jsx语法中，{}中可以放置js表达式 */}
				<Paragraph>
					<Tag color='blue'>1</Tag> 引号传递字符串：this is APP /{' '}
					<Text code>{"'this is message'"}</Text>
				</Paragraph>

				{/* 2.识别js变量 */}
				<Paragraph>
					<Tag color='blue'>2</Tag> 识别 js 变量：<Text strong>{count1}</Text>
				</Paragraph>

				{/* 3.函数调用 */}
				<Paragraph>
					<Tag color='blue'>3</Tag> 函数调用：<Text strong>{getMessage()}</Text>
				</Paragraph>

				{/* 4.方法调用 */}
				<Paragraph>
					<Tag color='blue'>4</Tag> 方法调用：
					<Text strong>{new Date().toLocaleDateString()}</Text>
				</Paragraph>

				{/* 5.使用js对象 */}
				<Paragraph>
					<Tag color='blue'>5</Tag> 使用 js 对象：
					<span style={{ color: 'red', fontSize: '30px' }}>this is red</span>
				</Paragraph>

				<Divider style={{ margin: '4px 0' }} />

				{/* 6.渲染列表 */}
				{/* map循环那个结构 就return出去 需要加key(用于提升性能) */}
				<div>
					<Tag color='blue'>6</Tag> 渲染列表
					<Space
						orientation='vertical'
						size={4}
						style={{ marginTop: 8, marginLeft: 8 }}>
						{list.map(item => (
							<Text key={item.id}>
								{item.id} - {item.name}
							</Text>
						))}
					</Space>
				</div>

				{/* 7.条件渲染[三元表达式] */}
				<Paragraph>
					<Tag color='blue'>7</Tag> 条件渲染：
					{isLogin ? (
						<Tag color='success'>欢迎回来</Tag>
					) : (
						<Tag color='error'>请先登录</Tag>
					)}
				</Paragraph>

				{/* 8.复杂条件渲染[加载方法] */}
				<Paragraph>
					<Tag color='blue'>8</Tag> 复杂条件渲染：{getArticleType()}
				</Paragraph>

				{/* 9.事件绑定 */}
				<Paragraph>
					<Tag color='blue'>9</Tag> 事件绑定：
					<AntButton type='primary' onClick={e => handleClick(e, 'john')}>
						点击
					</AntButton>
				</Paragraph>

				{/* 10.组件使用 */}
				<div>
					<Tag color='blue'>10</Tag> 组件使用
					<Header />
					<Button></Button>
				</div>

				<Divider style={{ margin: '4px 0' }} />

				{/* 11.状态管理 */}
				<div>
					<Tag color='blue'>11</Tag> 状态管理
					<Space align='center' size='large' style={{ marginTop: 8 }}>
						<Statistic title='计数器' value={count} />
						<AntButton type='primary' onClick={handleAdd}>
							+1
						</AntButton>
					</Space>
				</div>

				<Paragraph style={{ marginTop: 12 }}>
					<AntButton onClick={handleChange}>
						修改对象状态属性：{form.username}
					</AntButton>
				</Paragraph>

				{/* 12.行内样式控制 */}
				<div>
					<Tag color='blue'>12</Tag> 样式控制
					<Space wrap style={{ marginTop: 8 }}>
						<span style={style}>行内样式控制</span>
						<span style={{ color: 'blue', fontSize: '20px' }}>行内样式控制</span>
						<span className='foo'>类名样式控制</span>
					</Space>
				</div>

				{/* 13.类名样式控制 */}
				<Paragraph>
					<Tag color='blue'>13</Tag> classNames 用法：
					<span
						className={classNames('nav-item', {
							active: articleType === 1
						})}>
						{' '}
						classNames 用法{' '}
					</span>
				</Paragraph>
			</Space>
		</Card>
	)
}
