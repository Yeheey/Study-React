import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './index.css'
import Day1 from './day1/Day1'

export default function App() {
	return (
		<BrowserRouter>
			<Routes>
				<Route path='/day1' index element={<Day1 />} />
			</Routes>
		</BrowserRouter>
	)
}
