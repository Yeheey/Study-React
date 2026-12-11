import { useContext } from 'react'
import { Card, Typography, Tag } from 'antd'
import { MsgContext } from './Day2'

const { Text } = Typography

export default function B() {
	const msg = useContext(MsgContext)
	return (
		<Card size='small' style={{ width: 360 }}>
			<Text>
				组件B接收到的消息：<Tag color='green'>{msg}</Tag>
			</Text>
		</Card>
	)
}
