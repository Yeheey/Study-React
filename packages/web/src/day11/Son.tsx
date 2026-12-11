import { Component } from 'react'
import { Card, Button, Space, Typography, Tag, Divider } from 'antd'

const { Text } = Typography

// 父组件传下来的 props 类型
export interface SonProps {
	msgFromFather: string
	countFromFather: number
	onSendToFather: (msg: string) => void
	onAddForBrother: () => void
}

// 子组件：通过 props 接收父组件数据，通过回调函数把数据传回父组件
export default class Son extends Component<SonProps> {
	render() {
		// 解构父组件传下来的 props
		const { msgFromFather, countFromFather, onSendToFather, onAddForBrother } =
			this.props

		return (
			<Card size='small' title='子组件 Son' style={{ width: 340 }}>
				<Space orientation='vertical' size={4}>
					<Text>
						① 父传子 props.msgFromFather：
						<Tag color='blue'>{msgFromFather}</Tag>
					</Text>
					<Text>
						① 父传子 props.countFromFather：
						<Tag color='blue'>{countFromFather}</Tag>
					</Text>
				</Space>

				<Divider style={{ margin: '12px 0' }} />

				<Space orientation='vertical' size={8} style={{ width: '100%' }}>
					<Button
						type='primary'
						block
						onClick={() => onSendToFather('儿子把消息发给爸爸了')}>
						② 子传父：调用父组件传下来的函数
					</Button>
					<Button block onClick={onAddForBrother}>
						③ 给兄弟 Brother 的数据 +1
					</Button>
				</Space>
			</Card>
		)
	}
}
