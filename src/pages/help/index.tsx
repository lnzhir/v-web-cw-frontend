import { useEffect } from 'react'



export function HelpPage()
{
	useEffect(() => {
		window.onresize();
	}, [])

	return (
		<>
			<h3 className="header">Помощь</h3>
		</>
	);
}