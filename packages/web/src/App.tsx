import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { lazy, Suspense } from 'react'
import Day1 from '@/day1/Day1'
import Day2 from '@/day2/Day2'
import Day3 from '@/day3/Day3'
import Day4 from '@/day4/Day4'
import Login from '@/day4/Login'
import Article from '@/day4/Article'
import Day5 from '@/day5/Day5'
import Day6 from '@/day6/Day6'
import Day7 from '@/day7/Day7'
import Day8 from '@/day8/Day8'
import Day9 from '@/day9/Day9'
import Day10 from '@/day10/Day10'
import Day11 from '@/day11/Day11'
import Details from '@/day11/Details'
import Father from '@/day11/Father'
import Day12 from '@/day12/Day12'
import Day13 from '@/day13/Day13'

// 懒加载：首次访问首页时才加载 Home 的代码
const Home = lazy(() => import('@/Home'))

const router = createBrowserRouter([
	{
		path: '/',
		element: (
			// 懒加载组件必须用 Suspense 包裹，加载完成前显示 fallback
			<Suspense fallback={<div>页面加载中...</div>}>
				<Home />
			</Suspense>
		)
	},
	{ path: '/day1', element: <Day1 /> },
	{ path: '/day2', element: <Day2 /> },
	{ path: '/day3', element: <Day3 /> },
	{ path: '/day4', element: <Day4 /> },
	{ path: '/day4/login', element: <Login /> },
	{ path: '/day4/article', element: <Article /> },
	{ path: '/day5', element: <Day5 /> },
	{ path: '/day6', element: <Day6 /> },
	{ path: '/day7', element: <Day7 /> },
	{ path: '/day8', element: <Day8 /> },
	{ path: '/day9', element: <Day9 /> },
	{ path: '/day10', element: <Day10 /> },
	{ path: '/day11', element: <Day11 /> },
	{ path: '/day11/details', element: <Details /> },
	{ path: '/day11/father', element: <Father /> },
	{ path: '/day12', element: <Day12 /> },
	{ path: '/day13', element: <Day13 /> }
])

export default function App() {
	return <RouterProvider router={router} />
}
