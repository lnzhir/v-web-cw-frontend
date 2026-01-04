import { useEffect } from 'react'
import { BookCard } from '/src/entities/book'
import useMainStore from '/src/app/store';
import { useUserStore } from '/src/entities/user'


export function FavoritesPage() {
	const store = useUserStore();

	useEffect(() => {
		store.listFavorites();
		window.onresize();
	}, [])

	return (
		<>
			<h3 className="header my-4 text-xl">Избранное</h3>
			{
				store.favorites.map((favorite) => 
					<BookCard key={favorite.book.id} item={favorite.book}/>
				)
			}
		</>
	)
}