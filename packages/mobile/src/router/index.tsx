import { createBrowserRouter } from 'react-router-dom'
import Home from '../pages/Home'
import Detail from '../pages/Detail'

export const router = createBrowserRouter([
	{ path: '/', element: <Home /> },
	{ path: '/detail/:id', element: <Detail /> },
	// 兜底：访问不存在的路径时回首页
	{ path: '*', element: <Home /> }
])
