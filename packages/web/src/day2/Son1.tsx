import { Card, Button, Typography, Tag } from 'antd'

const { Text } = Typography

interface Son1Props {
	count: number
	onGetMsg1: (msg: string) => void
}

export default function Son1({ count, onGetMsg1 }: Son1Props) {
	const sonMsg = 'Hello, I am Son1'
	return (
		<Card size='small' title='Son1' style={{ width: 240 }}>
			<Text>
				Son1: <Tag color='blue'>{count}</Tag>
			</Text>
			<Button
				type='primary'
				size='small'
				block
				style={{ marginTop: 8 }}
				onClick={() => onGetMsg1(sonMsg)}>
				儿子1 ：Send Message
			</Button>
		</Card>
	)
}
