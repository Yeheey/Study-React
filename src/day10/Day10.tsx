import { Component } from 'react'
import { Card, Button, Space, Typography, Divider, Statistic } from 'antd'

const { Text } = Typography

// 类组件不需要 props，state 只有 count
interface Day10State {
	count: number
}

export default class Day10 extends Component<Record<string, never>, Day10State> {
	// 构造函数里初始化 state，必须调用 super(props)
	constructor(props: Record<string, never>) {
		super(props)
		this.state = {
			count: 0
		}
	}

	// 用箭头函数定义方法，this 自动指向组件实例，不需要 bind
	// 点一次让 count 自增 1
	handleAdd = () => {
		// 函数式 setState：基于上一次的结果计算，最稳妥
		this.setState(prev => ({ count: prev.count + 1 }))
	}

	// 归零
	handleReset = () => {
		this.setState({ count: 0 })
	}

	render() {
		const { count } = this.state
		return (
			<Card title='Day10. 类组件实现自增' style={{ margin: 16, maxWidth: 480 }}>
				<Statistic title='当前值' value={count} />

				<Divider style={{ margin: '16px 0' }} />

				<Space wrap>
					<Button type='primary' onClick={this.handleAdd}>
						自增 +1
					</Button>
					<Button onClick={this.handleReset}>重置</Button>
				</Space>

				<Divider style={{ margin: '16px 0' }} />

				<Text type='secondary'>
					改 state 必须用 this.setState，直接赋值不会触发渲染
				</Text>
			</Card>
		)
	}
}
