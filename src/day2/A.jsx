import { Card, Typography } from 'antd'

const { Text } = Typography

export default function A() {
	return (
		<Card size='small' style={{ width: 240, marginBottom: 8 }}>
			<Text strong>组件A</Text>
		</Card>
	)
}
