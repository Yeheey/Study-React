import { useReducer } from 'react'

// 初始状态
const initialState = { count: 0 }

// reducer：根据 action.type 返回不同的新状态
function reducer(state, action) {
	switch (action.type) {
		case 'increment':
			return { count: state.count + 1 }
		case 'decrement':
			return { count: state.count - 1 }
		case 'reset':
			return initialState
		case 'set':
			// payload 是数字，要包进对象，保持 state 结构一致
			return { count: action.payload }
		default:
			return state
	}
}

export default function Day5() {
	// state：当前状态；dispatch：触发状态修改
	const [state, dispatch] = useReducer(reducer, initialState)

	return (
		<div>
			<h3>Day5. useReducer 计数器</h3>
			<button onClick={() => dispatch({ type: 'decrement' })}>-</button>
			<span style={{ margin: '0 12px' }}>{state.count}</span>
			<button onClick={() => dispatch({ type: 'increment' })}>+</button>
			<button
				style={{ marginLeft: '12px' }}
				onClick={() => dispatch({ type: 'reset' })}>
				重置
			</button>
			<button
				style={{ marginLeft: '12px' }}
				onClick={() => dispatch({ type: 'set', payload: 100 })}>
				增加到100
			</button>
		</div>
	)
}
