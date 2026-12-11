import { Component } from 'react'
import { Card, Button, Space, Typography, Divider, Tag, Alert } from 'antd'
import Son from './Son'
import Brother from './Brother'

const { Text, Title } = Typography

interface FatherState {
	fatherMsg: string
	sonMsg: string
	sharedCount: number
}

export default class Father extends Component<Record<string, never>, FatherState> {
	// 需要兄弟组件共享的数据，统一放在父组件的 state 里（状态提升）
	state: FatherState = {
		fatherMsg: '爸爸的数据',
		sonMsg: '',
		sharedCount: 0
	}

	// ② 子传父：父组件把函数传给子组件，子组件调用它把数据带回来
	handleReceiveFromSon = (msg: string) => {
		console.log('父组件收到子组件的消息：', msg)
		this.setState({ sonMsg: msg })
	}

	// ③ 兄弟通信：Son 触发，父组件改 state，Brother 通过 props 拿到新值
	handleAddForBrother = () => {
		this.setState({ sharedCount: this.state.sharedCount + 1 })
	}

	// ① 父传子：父组件自己的数据变化，也会通过 props 传给子组件
	handleChangeFatherMsg = () => {
		this.setState({ fatherMsg: '爸爸的数据变了' })
	}

	render() {
		return (
			<Card
				title='Day11. 类组件组件通信（Father / Son / Brother）'
				style={{ margin: 16 }}>
				<Alert
					type='info'
					showIcon
					style={{ marginBottom: 16 }}
					title='① 父传子用 props，② 子传父用回调函数，③ 兄弟通信用状态提升'
				/>

				<Title level={5}>父组件 Father</Title>
				<Space wrap>
					<Text>
						我的 state.fatherMsg：
						<Tag color='green'>{this.state.fatherMsg}</Tag>
					</Text>
					<Button onClick={this.handleChangeFatherMsg}>
						改我自己的数据（看子组件同步变化）
					</Button>
				</Space>
				<div style={{ marginTop: 8 }}>
					<Text>
						收到子组件的消息：
						<Tag color='green'>{this.state.sonMsg || '（还没收到）'}</Tag>
					</Text>
				</div>

				<Divider />

				<Space size='middle' wrap align='start'>
					{/* ① 把数据和方法都以 props 的形式传下去 */}
					<Son
						msgFromFather={this.state.fatherMsg}
						countFromFather={this.state.sharedCount}
						onSendToFather={this.handleReceiveFromSon}
						onAddForBrother={this.handleAddForBrother}
					/>
					{/* ③ 兄弟组件拿到的是父组件转发下来的同一份数据 */}
					<Brother
						sharedCount={this.state.sharedCount}
						msgFromSon={this.state.sonMsg}
					/>
				</Space>
			</Card>
		)
	}
}
