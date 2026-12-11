import { Card, Button, Typography, Tag } from 'antd'

const { Text } = Typography

interface Son2Props {
	count: number
	onGetMsg2: (msg: string) => void
}

export default function Son2({ count, onGetMsg2 }: Son2Props) {
	const sonMsg = 'Hello, I am Son2'
	return (
		<Card size='small' title='Son2' style={{ width: 240 }}>
			<Text>
				Son2: <Tag color='purple'>{count}</Tag>
			</Text>
			<Button
				type='primary'
				size='small'
				block
				style={{ marginTop: 8 }}
				onClick={() => onGetMsg2(sonMsg)}>
				儿子2 ：Send Message
			</Button>
		</Card>
	)
}
