import { useState } from 'react'
import Son from './Son'

export default function Day7() {
	// 父组件自己的状态，变化只影响父组件
	const [count, setCount] = useState(0)
	// 会作为 props 传给 Son
	const [name, setName] = useState('张三')

	return (
		<div>
			<h3>Day7. React.memo 避免子组件无效渲染</h3>

			<div style={{ marginBottom: '12px' }}>父组件 count：{count}</div>

			<button onClick={() => setCount(count + 1)}>
				父组件 +1（不影响 Son）
			</button>

			<button
				style={{ marginLeft: '12px' }}
				onClick={() => setName(name === '张三' ? '李四' : '张三')}>
				修改 name（会让 Son 重新渲染）
			</button>

			{/* props 只有 name，父组件 count 变化时 name 不变，Son 就不会重新渲染 */}
			<Son name={name} />
		</div>
	)
}
