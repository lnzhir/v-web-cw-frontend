import { Link } from 'react-router-dom';
import { type TAuthor } from '../model'



export function AuthorCard(props: any) {
	const author: TAuthor = props.item;
	const host = import.meta.env.VITE_BACK_HOST;
	const names = `${author.first_name} ${author.sur_name} ${author.last_name}`

	return (
		<div className="flex border border-gray-300 bg-white shadow-md rounded-lg p-3 h-28 mb-4">
			<div className="h-full aspect-square border border-black mr-4">
				<img src={`${host}/api/Asset/${author.image}`} className="h-full m-auto"/>
			</div>
			<div className="flex flex-col">
				<Link 
					className="w-full link text-lg font-medium" 
					to={`/?title=${names}&value=${JSON.stringify({ authors: [{ id: author.id }] })}`}
				>
					{names}
				</Link>
				<span className="">
					{`(${author.year} - ${author.year_end})`}
				</span>
			</div>
		</div>
	)
}