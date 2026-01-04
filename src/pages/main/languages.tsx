import { useState, useEffect } from 'react'
import { Card } from '/src/widgets/card';
import { getLanguages } from '/src/entities/book'
import useMainStore from '/src/app/store';

export function MainLanguagePage() {
	const store = useMainStore();
	const [languages, setLanguages] = useState([])

	const setLanguagesAsync = async () => {
		setLanguages(await getLanguages());
	}

	useEffect(() => {
		setLanguagesAsync();
		store.setSection({id: 3, sorts: [
			{ title: "Название", value: "name" }, 
		]});
		store.setBrowsing({title: "Языки", value: {}})

		window.onresize();
	}, [])

	return (
		<>
			{
				languages.map((language) => 
					<Card 
						key={language.id} 
						title={language.name} 
						subtitle="" 
						href={`/?title=${language.name}&value=${JSON.stringify({ language_id: language.id })}`}
					/>
				)
			
			}
			
		</>
	)
}