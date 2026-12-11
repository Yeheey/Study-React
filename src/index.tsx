import React from 'react'
import ReactDOM from 'react-dom/client'
import { Provider } from 'react-redux'
import App from './App'
import store from './store'
import 'antd/dist/reset.css'
import './index.css'
import reportWebVitals from './reportWebVitals'

const rootElement = document.getElementById('root')
// strict 模式下要排除 null，否则 createRoot 参数类型不通过
if (!rootElement) {
	throw new Error('找不到 id 为 root 的挂载节点')
}

const root = ReactDOM.createRoot(rootElement)
root.render(
	<React.StrictMode>
		<Provider store={store}>
			<App />
		</Provider>
	</React.StrictMode>
)

reportWebVitals()
