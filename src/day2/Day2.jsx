import { useState, createContext, useEffect } from 'react'
import Son1 from './Son1'
import Son2 from './Son2'

import A from './A'
import B from './B'

const msg = 'Hello, I am Father'
export const MsgContext = createContext(msg) // 创建一个Context对象

const URL = 'http://geek.itheima.net/v1_0/channels'

/* 组件通信 */
export default function Day2() {
	const [count, setCount] = useState(0)
	const getMsg = msg => {
		console.log('父组件接收到子组件的消息:', msg)
	}

    // 创建一个状态数据
    const [list, setList] = useState([])
	useEffect(() => {
        console.log('useEffect执行了')
		// 额外的操作 获取频道列表
		async function getList() {
			const res = await fetch(URL)
			const jsonResult = await res.json()
			console.log(jsonResult)
            setList(jsonResult.data.channels)
		}
		getList()
        return () => {
            // 清除副作用逻辑，常用于组件卸载时自动清理
        }
	}, [])

	return (
		<div>
			<div>
				<h3>1.父子组件通信</h3>
				<p>You clicked {count} times</p>
				<button onClick={() => setCount(count + 1)}>Click me</button>
				<Son1 count={count} onGetMsg1={getMsg} />
				<Son2 count={count} onGetMsg2={getMsg} />
			</div>

			<div>
				<h3>2.跨层级组件通信</h3>
				{/* Day2->A->B */}
				<MsgContext.Provider value={msg}>
					<A />
				</MsgContext.Provider>

				<B />
			</div>

			<div>
				<h3>3.useEffect使用</h3>
                <ul>
                    {list.map(item => (
                        <li key={item.id}>{item.name}</li>
                    ))}
                </ul>
			</div>
		</div>
	)
}
