import { useNavigate } from 'react-router-dom'
import { SearchField } from '/src/widgets/search_field';
import { useState } from 'react'



export function Search() {
	const [value, setValue] = useState("");
	const navigate = useNavigate();

	const onKeyPress = (e) => {
		if (e.code == "Enter") {
			
			
			navigate("/");
		}
	}

	return (
		<SearchField 
			onChange={(e) => setValue(e.target.value.toLowerCase())} 
			onKeyPress={onKeyPress}
		/>
	)
}