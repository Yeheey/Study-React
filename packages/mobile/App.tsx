import { RouterProvider } from 'react-router-dom'
import { router } from './src/router'

// App 只做壳：路由表和页面都在 src 里，和 web 包的组织方式一致
export default function App() {
	return <RouterProvider router={router} />
}
