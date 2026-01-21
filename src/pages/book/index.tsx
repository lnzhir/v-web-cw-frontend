import { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { type TBook, getBook } from '/src/entities/book';
import { MoveLeft } from 'lucide-react';

export function BookPage() {
	const { id } = useParams();
	const [book, setBook] = useState(null)
	const host = import.meta.env.VITE_BACK_HOST;

	let names = book ? `${book.__authors__[0].first_name} ${book.__authors__[0].sur_name} ${book.__authors__[0].last_name}` : ""

	const setBookAsync = async () => {
		setBook(await getBook(id));
	}

	useEffect(() => {
		setBookAsync();
		window.onresize();
	}, [])

	return (
		<>
			<div className="flex h-full mt-8 bg-white shadow-md rounded-lg border border-gray-300">
				<div className="w-[20%] p-4">
					{/*<Link 
						className="" 
						to={document.referrer}
					>
						<MoveLeft/>
					</Link>*/}
					
					<div className="border border-black w-full mb-6 aspect-square">
						{
							book ? 
							<img src={`${host}/api/Asset/${book.image}`} className="h-full m-auto"/>
							: <></>
						}
					</div>
					<Link 
						className="flex justify-center items-center w-full h-8 border-2 border-gray-300 hover:bg-gray-100 rounded-md" 
						to={
						book ?
						`/reader/${book.id}`
						: ""
					}>Читать</Link>
				</div>
				<div className="w-[80%] p-4 text-lg">
					<h2 className="header text-2xl mb-1">{book ? book.title : ""}</h2>
					<span>Автор: {names}</span><br/>
					<span>Издатель: {book ? book.publisher.name : ""}</span><br/>
					<span>Язык: {book ? book.language.name : ""}</span>

					<h3 className="header text-2xl my-2">О книге</h3>
					{book ? book.description : ""}
					<h3 className="header text-2xl my-2">Жанры</h3>
					{book ? book.__genres__.map((g) => g.name) : ""}

				</div>
			</div>
		</>
	);
}