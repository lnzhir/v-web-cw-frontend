import { useState, useEffect, useReducer } from 'react'
import { Link } from 'react-router-dom';
import { Star } from 'lucide-react';
import { type TBook } from '../model'
import useMainStore from '/src/app/store';
import { useUserStore } from '/src/entities/user'


export function BookCard(props: any) {
	const store = useMainStore();
	const userStore = useUserStore();
	const [, forceUpdate] = useReducer(x => x + 1, 0);
	const book: TBook = props.item;
	const host = import.meta.env.VITE_BACK_HOST;
	const [bookInFavorite, setBookInFavorite] = useState(userStore.favorites.some((f) => f.book_id == book.id))

	const names = `${book.__authors__[0].first_name} ${book.__authors__[0].sur_name} ${book.__authors__[0].last_name}`

	const setFavorite = async () => {
		console.log("add")
		store.addFavorite(book.id);
		setBookInFavorite(true);
	}

	const removeFavorite = async () => {
		console.log("remove")
		store.removeFavorite(book.id);
		setBookInFavorite(false);
	}

	// useEffect(() => {

	// }, [])


	return (
		<div className="flex border border-gray-300 bg-white hover:bg-gray-200 shadow-md rounded-lg p-3 h-28 mb-4">
			<div className="h-full aspect-square border border-black mr-4">
				{
					bookInFavorite ?
					<Star className="absolute cursor-pointer" color="#ffff00" onClick={removeFavorite}/>
					: <Star className="absolute cursor-pointer" onClick={setFavorite}/>
				}
				
				<img src={`${host}/api/Asset/${book.image}`} className="h-full m-auto"/>

			</div>
			<div className="flex flex-col">
				<Link 
					className="link text-lg font-semibold" 
					to={`/book/${book.id}`}
				>
					{book.title}
				</Link>
				<Link 
					className="link"
					to={`/?title=${names}&value=${JSON.stringify({ authors: [{ id: book.__authors__[0].id }] })}`}
				>
					Автор: {names}
				</Link>
				<span className="">
					{book.language.name}
				</span>
			</div>
		</div>
	)
}