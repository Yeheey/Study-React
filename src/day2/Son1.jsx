export default function Son1({ count, onGetMsg1 }) {
	const sonMsg = 'Hello, I am Son1'
	return (
		<div>
			<p>Son1: {count}</p>
			<button onClick={() => onGetMsg1(sonMsg)}>儿子1 ：Send Message</button>
		</div>
	)
}
