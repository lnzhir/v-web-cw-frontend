import { useState, useEffect } from 'react'
import { getAuthors, AuthorCard } from '/src/entities/author'
import useMainStore from '/src/app/store';

export function MainAuthorPage() {
	const store = useMainStore();
	const [authors, setAuthors] = useState([])

	const setAuthorsAsync = async () => {
		setAuthors(await getAuthors());
	}

	useEffect(() => {
		setAuthorsAsync();
		store.setSection({id: 1, sorts: [
			{ title: "Имя", value: "first_name"}
		]});
		store.setBrowsing({title: "Авторы", value: {}})

		window.onresize();
	}, [])

	

	return (
		<>
			{
				authors.map((author) => 
					<AuthorCard key={author.id} item={author}/>
				)
			}
		</>
	)
}