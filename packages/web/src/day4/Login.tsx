import { Card, Typography } from 'antd'

const { Title, Text } = Typography

export default function Login() {
	return (
		<Card title='Day4. 登录页' style={{ margin: 16, maxWidth: 480 }}>
			<Title level={4}>我是登录页</Title>
			<Text type='secondary'>这是 /day4/login 路由对应的组件</Text>
		</Card>
	)
}
