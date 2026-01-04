import { useParams, useEffect , useState } from "react";
import { Outlet, Link } from 'react-router-dom';
import { Header } from '/src/widgets/header';
import { Footer } from '/src/widgets/footer';
import { List } from '/src/widgets/list';
import { getGenres } from '/src/entities/book'
import useMainStore from '../store';


export function MainLayout() {
	const store = useMainStore();
	const [genres, setGenres] = useState([])

	const setGenresAsync = async () => {
		setGenres(await getGenres());
	}

	useEffect(() => {
		setGenresAsync();
	}, [])

	const resColor = (s, id) => {
		return s == id ? "bg-gray-200" : "hover:bg-gray-200"
	}

	const selectOrderBy = (e) => {
		store.setOrderBy(e.target.selectedIndex)
	}

	return (
		<>
			<div className="flex justify-center h-14 bg-white shadow-md rounded-lg border border-gray-300">
				<Link to="/" className={`w-[15%] ${resColor(store.section.id, 0)} flex justify-center items-center`}>Книги</Link>
				<Link to="/authors" className={`w-[15%] ${resColor(store.section.id, 1)} flex justify-center items-center`}>Авторы</Link>
				<Link to="/publishers" className={`w-[15%] ${resColor(store.section.id, 2)} flex justify-center items-center`}>Издатели</Link>
				<Link to="/languages" className={`w-[15%] ${resColor(store.section.id, 3)} flex justify-center items-center`}>Языки</Link>
			</div>

			<div className="flex pt-6">
				<div className="h-fit w-[20%] mr-2 bg-white shadow-md rounded-lg border border-gray-300">
					<List caption="Жанры" elements={
						genres.map((genre) =>
							<Link 
								className="flex items-center h-8 px-2 cursor-pointer hover:bg-gray-200" 
								key={genre.id}
								//onClick={() => store.setBrowsing({title: genre.name, value: { genres: [{ id: genre.id }] }})}
								to={`/?title=${genre.name}&value=${JSON.stringify({ genres: [{ id: genre.id }] })}`}
								onClick={() => store.listBooks()}
							>{genre.name}</Link>
						)
					}/>
				</div>
				<div className="h-fit w-[80%] ml-2 p-6 bg-white shadow-md rounded-lg border border-gray-300">
					<div className="flex justify-between mb-4">
						<div className="">
							Просмотр <span className="font-semibold">{store.browsing.title}</span>
						</div>
						<div className="">
							<label htmlFor="order_by">Сортировать по: </label>
							<select 
								id="order_by" 
								className="border border-black" 
								onChange={selectOrderBy}
							>
								{
									store.section.sorts.map((sort, index) => 
										<option key={sort.value} value={sort.value}>{sort.title}</option>
									)
								}
							</select>
						</div>
					</div>
					<div>
						<Outlet/>
						{/*<Card title="Война и мир" subtitle="Автор: Лев Толстой"/>*/}
					</div>
					<div className="flex mt-8">
						<button className="btn-small flex items-center h-6 min-w-8 mr-2 rounded-md cursor-pointer">1</button>
						<button className="btn-small flex items-center h-6 min-w-8 mr-2 rounded-md cursor-pointer">2</button>
						<span className="mr-2">...</span>
						<button className="btn-small flex items-center h-6 min-w-8 mr-2 rounded-md cursor-pointer">3</button>
					</div>
				</div>

			</div>
		</>
	)
}