import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom';
import { Card } from '/src/widgets/card';
import { getPublishers } from '/src/entities/publisher'
import useMainStore from '/src/app/store';

export function MainPublisherPage() {
	const store = useMainStore();
	const navigate = useNavigate();
	const [publishers, setPublishers] = useState([])
	const host = import.meta.env.VITE_BACK_HOST;

	const setPublishersAsync = async () => {
		setPublishers(await getPublishers());
	}

	useEffect(() => {
		setPublishersAsync();
		store.setSection({id: 2, sorts: [
			{ title: "Название", value: "name" }, 
		]});
		store.setBrowsing({title: "Издательства", value: {}})

		window.onresize();
	}, [])

	const select = (item) => {
		store.setBrowsing({title: item.name, value: { publisher: { id: item.id } }})
		//navigate(`/authors`)
	
		JSON.stringify({title: publisher.name, value: { publisher: { id: publisher.id } }})
	}

	return (
		<>
			{
				publishers.map((publisher) => 
					//<Card key={publisher.id} title={publisher.name} subtitle={publisher.country} onClick={() => select(publisher)}/>
					<Card 
						key={publisher.id} 
						title={publisher.name} 
						subtitle={publisher.country} 
						href={`/?title=${publisher.name}&value=${JSON.stringify({ publisher: { id: publisher.id } })}`}
						image = {`${host}/api/Asset/${publisher.image}`}
					/>
				)
			
			}
			
		</>
	)
}