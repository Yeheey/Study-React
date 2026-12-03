import { useState } from 'react'
import './index.css'
import classNames from 'classnames'

const count1 = 1000
const list = [
	{ id: 1001, name: 'jack' },
	{ id: 1002, name: 'rose' },
	{ id: 1003, name: 'tom' }
]
const isLogin = true

function getMessage() {
	return 'this is message'
}

const articleType = 1 // 文章类型
function getArticleType() {
	switch (articleType) {
		case 1:
			return <div>前端</div>
		case 2:
			return <div>后端</div>
		case 3:
			return <div>运维</div>
		default:
			return <div>未知类型</div>
	}
}
// 事件绑定
const handleClick = (e, name) => {
	alert('点击了按钮')
	console.log('event事件', e) // 事件对象
	console.log('name', name)
}

// 定义组件
function Header() {
	return <h1>this is header</h1>
}
// 箭头函数定义组件
const Button = () => {
	return <h1>this is button</h1>
}

const style = {
	color: 'red',
	fontSize: '30px'
}

function App() {
	// useState是一个hook函数，返回一个数组，数组中有两个元素，第一个是状态值，第二个是修改状态值的方法
	// 实现一个计数器
	// count是状态值，setCount是修改状态值的方法，useState(0)表示初始值为0
	const [count, setCount] = useState(0)
	const handleAdd = () => {
		// 实现新值替换旧值 引发视图更新
		setCount(count + 1)
	}

	// 修改对象状态属性
	const [form, setForm] = useState({
		username: 'jack'
	})
	const handleChange = e => {
		// error
		// form.username = 'kitty';
		// correct
		setForm({
			...form,
			username: 'kitty'
		})
	}

	return (
		// jsx语法中，{}中可以放置js表达式
		<div className='App'>
			{/* 1.引号传递字符串 */}
			this is APP
			{'this is message'}
			{/* 2.识别js变量 */}
			{count1}
			{/* 3.函数调用 */}
			{getMessage()}
			{/* 4.方法调用 */}
			{new Date().toLocaleDateString()}
			{/* 5.使用js对象 */}
			<div style={{ color: 'red', fontSize: '30px' }}>this is red</div>
			{/* 6.渲染列表 */}
			{/* map循环那个结构 就return出去 需要加key(用于提升性能) */}
			<ul>
				{list.map(item => {
					return <li key={item.id}>{item.name}</li>
				})}
			</ul>
			{/* 7.条件渲染[三元表达式] */}
			{isLogin ? <span>欢迎回来</span> : <span>请先登录</span>}
			{/* 8.复杂条件渲染[加载方法] */}
			{getArticleType()}
			{/* 9.事件绑定 */}
			<button onClick={e => handleClick(e, 'john')}>点击</button>
			{/* 10.组件使用 */}
			<Header />
			<Button></Button>
			{/* 11.状态管理 */}
			<div>
				<h1>计数器</h1>
				<p>{count}</p>
				<button onClick={handleAdd}>+1</button>
			</div>
			<button onClick={handleChange}>修改对象状态属性{form.username}</button>
			{/* 12.行内样式控制 */}
			<div>
				<span style={style}>行内样式控制</span>
				<span style={{ color: 'blue', fontSize: '20px' }}>行内样式控制</span>
				<span className='foo'>类名样式控制</span>
			</div>
			{/* 13.类名样式控制 */}
			<div>
				<span
					className={classNames('nav-item', {
						active: articleType === 1
					})}>  classNames 用法 </span>
			</div>
		</div>
	)
}

export default App
