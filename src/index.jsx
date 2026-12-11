import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import store from './store'
import 'antd/dist/reset.css'
import './index.css'
import { Provider } from 'react-redux'
import reportWebVitals from './reportWebVitals'

const rootElement = document.getElementById('root')
const root = ReactDOM.createRoot(rootElement)
root.render(
	<React.StrictMode>
		<Provider store={store}>
			<App />
		</Provider>
	</React.StrictMode>
)

reportWebVitals()
