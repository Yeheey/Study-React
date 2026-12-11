import { useSelector, useDispatch } from 'react-redux'
import { increment, decrement, addToNum } from '../store/modules/counterStore'
import { fetchChannelList } from '../store/modules/channelStore'
import { useEffect } from 'react'

export default function Day3() {
	// 读取模块中的状态
	const count = useSelector(state => state.counter.count)
	const channelList = useSelector(state => state.channel.channelList)

	// 修改模块中的数据
	const dispatch = useDispatch()
	// useEffect 触发异步请求
	useEffect(()=>{
		dispatch(fetchChannelList())
	},[dispatch])
	return (
		<div>
			<h3>Day3. Redux Toolkit 示例</h3>
			<button id='decrement' onClick={() => dispatch(decrement())}>
				-
			</button>
			<span id='count'>{count}</span>
			<button id='increment' onClick={() => dispatch(increment())}>
				+
			</button>

			{/* 提交action实现传参 */}
			<button id='increment' onClick={() => dispatch(addToNum(10))}>
				直接增加到10
			</button>

			{/* 异步数据修改 */}
			<div>
				<ul>
					{channelList.map(item => (
						<li key={item.id}>{item.name}</li>
					))}
				</ul>
			</div>
		</div>
	)
}
