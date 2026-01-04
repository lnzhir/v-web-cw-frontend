import { Outlet, Link } from 'react-router-dom';
import { List } from '/src/widgets/list';
import { Card } from '/src/widgets/card';
import useMainStore from '/src/app/store';
import { useUserStore } from '/src/entities/user';


export function CabinetLayout() {
	const store = useUserStore();

	return (
		<>
			<h3 className="header my-4 text-xl">Личный кабинет</h3>

			<div className="flex h-fit">
				<div className="w-[20%] h-fit mr-2 bg-white shadow-md rounded-lg border border-gray-300">
					<List caption="" elements={
						<>
							<Link className="flex items-center h-8 px-2 hover:bg-gray-200" to="/cabinet">Избранное</Link>
							<Link className="flex items-center h-8 px-2 hover:bg-gray-200" to="/cabinet/profile">Настройки профиля</Link>

							<Link className="flex items-center h-8 px-2 mt-4 hover:bg-gray-200" to="/" onClick={store.logout}>Выйти</Link>
						</>
					}/>
				</div>
				<div className="w-[80%] h-fit ml-2 p-6 pt-0  bg-white shadow-md rounded-lg border border-gray-300">
					<Outlet/>
				</div>
			</div>
		</>
	)
}