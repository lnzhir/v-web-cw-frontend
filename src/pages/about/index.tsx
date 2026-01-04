import { useEffect } from 'react'


export function AboutPage()
{
	useEffect(() => {
		window.onresize();
	}, [])
	
	return (
		<>
			<h3 className="header">О сайте</h3>
		</>
	);
}