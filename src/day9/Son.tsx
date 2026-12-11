import { forwardRef, useImperativeHandle, useRef, useState } from 'react'
import { Card, Input, Typography, Tag } from 'antd'
import type { InputRef } from 'antd'

const { Text } = Typography

// 父组件能通过 ref 调用的方法类型
export interface SonRef {
	focus: () => void
	clear: () => void
	getValue: () => string
}

// forwardRef：把父组件传进来的 ref 转发到组件内部，让父组件能拿到这个组件的实例/方法
// 第一个泛型是 ref 暴露出去的类型，第二个是 props 的类型（这里不用 props）
const Son = forwardRef<SonRef>(function Son(_props, ref) {
	// 组件内部的输入框实例（antd Input 的 ref 类型是 InputRef）
	const inputRef = useRef<InputRef>(null)
	// 输入框的值由子组件自己维护
	const [value, setValue] = useState<string>('')

	// useImperativeHandle：自定义 ref 暴露给父组件的内容
	// 只有这里返回的方法，父组件才调得到，内部状态不会被随便改
	useImperativeHandle(
		ref,
		() => ({
			// 聚焦输入框
			focus: () => {
				inputRef.current?.focus()
			},
			// 清空输入框并聚焦
			clear: () => {
				setValue('')
				inputRef.current?.focus()
			},
			// 把当前输入值交给父组件
			getValue: () => value
		}),
		[value]
	)

	return (
		<Card size='small' title='Son 组件（forwardRef + useImperativeHandle）'>
			<Text type='secondary'>
				我的输入框由我自己维护值，父组件只能通过 ref 操作我
			</Text>
			<Input
				ref={inputRef}
				style={{ marginTop: 8 }}
				placeholder='在子组件里输入点什么'
				value={value}
				onChange={e => setValue(e.target.value)}
			/>
			<div style={{ marginTop: 8 }}>
				<Text>
					子组件当前值：<Tag color='blue'>{value || '（空）'}</Tag>
				</Text>
			</div>
		</Card>
	)
})

export default Son
