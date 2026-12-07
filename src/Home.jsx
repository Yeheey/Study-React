import { useNavigate } from 'react-router-dom'
import { Flex, Layout, Button } from 'antd'
const { Header, Footer, Content } = Layout

const headerStyle = {
	textAlign: 'center',
	color: '#fff',
	height: 64,
	paddingInline: 48,
	lineHeight: '64px'
}

const contentStyle = {
	textAlign: 'center',
	minHeight: 120,
	lineHeight: '120px',
	color: '#000',
	backgroundColor: 'lightblue'
}

const footerStyle = {
	textAlign: 'center',
	color: '#000',
	backgroundColor: '#lightpink'
}

const layoutStyle = {
	borderRadius: 8,
	overflow: 'hidden',
	width: 'calc(100% - 8px)',
	maxWidth: 'calc(100% - 8px)'
}

export default function Dashboard() {
	const navigate = useNavigate()

	const handleEnter = () => {
		navigate('/day1')
	}

	return (
		<div style={{ margin:'20px' }}>
			<Flex gap='medium' wrap>
				<Layout style={layoutStyle}>
					<Header style={headerStyle}>Hello~</Header>
					<Content style={contentStyle}>点击进入成为React大师</Content>
					<Footer style={footerStyle}>
						<Button color='default' variant='outlined' onClick={handleEnter}>
							Enter
						</Button>
					</Footer>
				</Layout>
			</Flex>
		</div>
	)
}
