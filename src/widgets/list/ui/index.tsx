

export function List(props: any) {
	return (
		<div className="flex flex-col w-full py-2">
			<span className="w-full py-1 px-2 mb-2 font-medium">{props.caption}</span>

			<ul className="w-full">
				{props.elements}
			</ul>
		</div>
	);
}