import { useState, useEffect } from 'react'
import { useSearchParams } from "react-router-dom";
import { Card } from '/src/widgets/card';
import { getBooks, getBooksEx, BookCard } from '/src/entities/book'
import useMainStore from '/src/app/store';

export function MainBookPage() {
	const store = useMainStore();
	const [searchParams, setSearchParams] = useSearchParams();
	
	// const [books, setBooks] = useState([])

	// const setBooksAsync = async () => {
	// 	await store.listFavorites();
	// 	setBooks(await getBooksEx({where: { publisher: {id: 1}}, order_by:store.order_by}));
	// }

	useEffect(() => {
		const title = searchParams.has("title") ? searchParams.get("title") : "Книги"
		const value = searchParams.get("value") ? JSON.parse(searchParams.get("value")) : {}
		store.setBrowsing({title: title, value: value});
		
		store.setSection({id: 0, sorts: [
			{ title: "Название", value: "title" }, 
			{ title: "Год выпуска", value: "publish_year" }
		]});
		store.setOrderBy(0);

		window.onresize();
	}, [])
	
	return (
		<>
			{
				store.books.map((book) => 
					<BookCard key={book.id} item={book}/>
				)
			}
		</>
	)
}