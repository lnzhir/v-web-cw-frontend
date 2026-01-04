import { useEffect } from 'react'
import { Card } from '../../widgets/card'
import useMainStore from '/src/app/store';
import { useUserStore } from '/src/entities/user'


function InfoField(props: any) {


	return (
		<div>
			<label
				htmlFor={props.id}
				className="block text-sm font-semibold text-gray-700 mb-2"
			>
			{props.caption}
			</label>
			<div>
				<span>{props.value}</span>
				<input
					id = {props.id}
					className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-400 focus:outline-none"
					placeholder={props.placeholder}
					onChange={props.onChange}
				/>
			</div>
		</div>
	)
}


export function ProfilePage() {
	const store = useUserStore();

	const handleSubmit = async (e) => {
		e.preventDefault();
		try {
			console.log(e)
		} catch (error) {
			const errMsg = error.response?.data?.message;
			console.log(error);
		}
	};

	useEffect(() => {
		window.onresize();
	}, [])

	return (
		<>
			<h3 className="header my-4 text-xl">Настройки профиля</h3>
			<form onSubmit={handleSubmit} className="space-y-6">
				<InfoField id="name" caption="Имя" placeholder="Новое имя"/>
				<InfoField id="email" caption="Почта" placeholder="Новая почта"/>
				<InfoField id="password" caption="Пароль" placeholder="Новый пароль"/>

				{/*<button
					type="submit"
					className="bg-blue-500 text-white font-semibold py-2 px-4 rounded-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2"
				>*/}
				<button
					type="submit"
					className="btn-medium"
				>
				Сохранить
				</button>
			</form>
		</>
	);
}