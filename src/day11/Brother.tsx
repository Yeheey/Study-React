import { Component } from 'react'
import { Card, Space, Typography, Tag, Divider } from 'antd'

const { Text } = Typography

// 父组件转发下来的共享数据
interface BrotherProps {
	sharedCount: number
	msgFromSon: string
}

// 兄弟组件：自己不能直接和 Son 通信，只能靠父组件把数据传下来
export default class Brother extends Component<BrotherProps> {
	render() {
		const { sharedCount, msgFromSon } = this.props
		return (
			<Card size='small' title='兄弟组件 Brother' style={{ width: 340 }}>
				<Space orientation='vertical' size={4}>
					<Text>
						③ 兄弟通信（父组件转发的共享数据）：
						<Tag color='purple'>{sharedCount}</Tag>
					</Text>
					<Text>
						③ 兄弟通信（Son 通过父组件传过来的话）：
						<Tag color='purple'>{msgFromSon || '（还没收到）'}</Tag>
					</Text>
				</Space>

				<Divider style={{ margin: '12px 0' }} />

				<Text type='secondary'>
					兄弟之间没有直接的 props 关系，数据必须提升到父组件
				</Text>
			</Card>
		)
	}
}
