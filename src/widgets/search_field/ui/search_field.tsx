

export function SearchField(props: any) {
	return (
		<div className="flex border border-gray-500 rounded-sm p-1">

			<input placeholder="Поиск..." className="border-0 w-56 active:border-0 focus:outline-none" onChange={props.onChange} onKeyPress={props.onKeyPress}/>
			<div>🔍</div>
		</div>
	)
}