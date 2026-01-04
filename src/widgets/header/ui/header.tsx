import { Link } from 'react-router-dom';
import { Search } from '/src/features/search';
import useMainStore from '/src/app/store';
import { useUserStore } from '/src/entities/user'

export function Header() {
	const store = useUserStore();

	return (
		<header className="flex shrink-0 justify-between items-center py-4 px-[10%] h-28 bg-white shadow-md">
			<div className="">
				<Link to="/" className="border border-black p-4 px-10">
					Logo
				</Link>
			</div>
			<div className="flex flex-col justify-between items-end h-full">
				<nav className="">
					<Link to="/" className="link ml-4">Главная</Link>
					<Link to="/about" className="link ml-4">О сайте</Link>
					<Link to="/help" className="link ml-4">Помощь</Link>
					{
						store.user ?
						<Link to="/cabinet" className="link ml-4">Профиль</Link>
						: <Link to="/login" className="link ml-4">Войти</Link>
					}
					
				</nav>
				<Search/>
			</div>
			
		</header>
	);
}