export default function Son2({ count, onGetMsg2 }) {
	const sonMsg = 'Hello, I am Son2'
	return (
		<div>
			<p>Son2: {count}</p>
			<button onClick={() => onGetMsg2(sonMsg)}>儿子2 ：Send Message</button>
		</div>
	)
}
