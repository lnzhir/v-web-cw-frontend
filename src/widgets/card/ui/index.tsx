import { Link } from 'react-router-dom';



export function Card(props: any) {
	const title: string = props.title
	const subtitle: string = props.subtitle
	const image: string = props.image
	const href: string = props.href
	const onClick: any = props.onClick

	return (
		<div className="flex border border-gray-300 bg-white shadow-md rounded-lg p-3 h-28 mb-4">
			<div className="h-full aspect-square border border-black mr-4">
				<img src={image} className="h-full m-auto"/>
			</div>
			<div className="flex flex-col">
				<Link className="link text-lg font-semibold" to={href} onClick={onClick}>{title}</Link>
				<span className="">{subtitle}</span>
			</div>
		</div>
	)
}