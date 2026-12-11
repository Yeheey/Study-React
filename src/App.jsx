import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './Home'
import Day1 from './day1/Day1'
import Day2 from './day2/Day2'
import Day3 from './day3/Day3'

export default function App() {
	return (
		<BrowserRouter>
			<Routes>
				<Route index element={<Home />} />
				<Route path='/day1' element={<Day1 />} />
				<Route path='/day2' element={<Day2 />} />
				<Route path='/day3' element={<Day3 />} />
			</Routes>
		</BrowserRouter>
	)
}
