import { useReducer } from 'react'
import { Card, Button, Space, Typography, Divider } from 'antd'

const { Text } = Typography

// 状态类型
interface State {
	count: number
}

// action 类型：用联合类型把每种 action 的形态都列出来，payload 只有 set 才有
type Action =
	| { type: 'increment' }
	| { type: 'decrement' }
	| { type: 'reset' }
	| { type: 'set'; payload: number }

// 初始状态
const initialState: State = { count: 0 }

// reducer：根据 action.type 返回不同的新状态
function reducer(state: State, action: Action): State {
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
		<Card title='Day5. useReducer 计数器' style={{ margin: 16, maxWidth: 560 }}>
			<Space align='center' size='middle' wrap>
				<Button onClick={() => dispatch({ type: 'decrement' })}>-</Button>
				<Text strong style={{ fontSize: 20, minWidth: 40, textAlign: 'center' }}>
					{state.count}
				</Text>
				<Button type='primary' onClick={() => dispatch({ type: 'increment' })}>
					+
				</Button>
			</Space>

			<Divider style={{ margin: '16px 0' }} />

			<Space size='middle' wrap>
				<Button onClick={() => dispatch({ type: 'reset' })}>重置</Button>
				<Button
					type='primary'
					onClick={() => dispatch({ type: 'set', payload: 100 })}>
					增加到100
				</Button>
			</Space>
		</Card>
	)
}
