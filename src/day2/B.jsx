import { useContext } from 'react'
import { MsgContext } from './Day2'

export default function B() {
    const msg = useContext(MsgContext)
    return (
        <div>
            <p>组件B接收到的消息：{msg}</p>
        </div>
    )
}
