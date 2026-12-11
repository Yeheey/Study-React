import { Card, Typography } from 'antd'

const { Title, Text } = Typography

export default function Article() {
	return (
		<Card title='Day4. 文章页' style={{ margin: 16, maxWidth: 480 }}>
			<Title level={4}>我是文章页</Title>
			<Text type='secondary'>这是 /day4/article 路由对应的组件</Text>
		</Card>
	)
}
