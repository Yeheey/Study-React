import { Component } from 'react'
import { Card, Button, Space, Typography, Tag, Divider } from 'antd'

const { Text } = Typography

interface ChildState {
	num: number
}

// 子组件：把三个生命周期都打印出来
class Child extends Component<Record<string, never>, ChildState> {
	state: ChildState = { num: 0 }

	// 1. 挂载完成（只执行一次）
	componentDidMount() {
		console.log('① componentDidMount：组件挂载完成')
	}

	// 2. 更新完成（state 或 props 变化后执行）
	componentDidUpdate() {
		console.log('② componentDidUpdate：组件更新完成，num =', this.state.num)
	}

	// 3. 即将卸载（组件被移除前执行）
	componentWillUnmount() {
		console.log('③ componentWillUnmount：组件即将卸载')
	}

	render() {
		return (
			<Card size='small' title='子组件 Child' style={{ marginTop: 12 }}>
				<Text>
					num：<Tag color='blue'>{this.state.num}</Tag>
				</Text>
				<Button
					size='small'
					type='primary'
					style={{ marginLeft: 12 }}
					onClick={() => this.setState({ num: this.state.num + 1 })}>
					num +1
				</Button>
			</Card>
		)
	}
}

interface Day11State {
	show: boolean
}

// 父组件：控制子组件的挂载与卸载
export default class Day11 extends Component<Record<string, never>, Day11State> {
	state: Day11State = { show: true }

	render() {
		return (
			<Card title='Day11. 类组件生命周期' style={{ margin: 16, maxWidth: 520 }}>
				<Button
					type='primary'
					danger={this.state.show}
					onClick={() => this.setState({ show: !this.state.show })}>
					{this.state.show ? '卸载子组件' : '挂载子组件'}
				</Button>

				<Divider style={{ margin: '16px 0' }} />

				<Text type='secondary'>
					按 F12 打开控制台，点按钮观察 ①②③ 的打印顺序
				</Text>

				{/* 条件渲染控制子组件的生死 */}
				{this.state.show && <Child />}
			</Card>
		)
	}
}
