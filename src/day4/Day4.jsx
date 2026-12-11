import { Link, useNavigate } from 'react-router-dom'
import { Button } from 'antd'

export default function Day4() {
	const navigate = useNavigate()
	return (
		<div>
			<h3>4.路由跳转</h3>
			{/* 声明式写法 */}
			<Link to='/day4/article'>跳转到文章页</Link>
			{/* 命令式写法 */}
			<Button type='primary' onClick={() => navigate('/day4/login')}>
				跳转登录页
			</Button>
		</div>
	)
}
