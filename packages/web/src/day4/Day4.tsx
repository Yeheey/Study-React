import { Link, useNavigate } from 'react-router-dom'
import { Card, Button, Space, Typography } from 'antd'

const { Text } = Typography

export default function Day4() {
	const navigate = useNavigate()
	return (
		<Card title='Day4. 路由跳转' style={{ margin: 16 }}>
			<Space size='middle' wrap>
				{/* 声明式写法 */}
				<Text>声明式：</Text>
				<Link to='/day4/article'>跳转到文章页</Link>
				{/* 命令式写法 */}
				<Text>命令式：</Text>
				<Button type='primary' onClick={() => navigate('/day4/login')}>
					跳转登录页
				</Button>
			</Space>
		</Card>
	)
}
