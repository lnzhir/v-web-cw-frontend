import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import md5 from "js-md5";
import useMainStore from '/src/app/store';
import { useUserStore } from '/src/entities/user'


export function LoginPage()
{
	const store = useUserStore();
	const navigate = useNavigate();

	const [form, setForm] = useState({
		email: "",
		password: "",
	});

	const handleOnchange = (e) => {
		setForm({
			...form,
			[e.target.name]: e.target.value,
		});
	};

	const handleSubmit = async (e) => {
		e.preventDefault();
		try {
			const newForm = {...form, password: md5(form.password)}
			console.log(newForm);
			await store.login(newForm);
			navigate('/');
		} catch (error) {
			const errMsg = error.response?.data?.message;
			console.log(error);
		}
	};

	useEffect(() => {
		window.onresize();
	}, [])

	return (
		<div className="w-[50%] p-8 m-auto mt-8 bg-white shadow-md rounded-lg border border-gray-300">
			<h3 className="header mb-2 text-xl text-center">Войти</h3>

			{/*<form className="flex flex-col" onSubmit={handleSubmit}>
				<span>Почта</span>
				<input id="login" placeholder="Ваша почта" className="mb-4 p-1 border border-gray-500"/>
				<span>Пароль</span>
				<input id="password" placeholder="Ваш пароль" className="mb-4 p-1 border border-gray-500"/>
				<input type="submit" className="button h-8"/>
			</form>*/}
			<form onSubmit={handleSubmit} className="space-y-6">

          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-gray-700"
            >
              Почта
            </label>
            <input
              type="email"
              name="email"
              id="email"
              className="mt-1 block w-full px-4 py-2 text-gray-900 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400 placeholder-gray-400"
              placeholder="Введите вашу почту"
              onChange={handleOnchange}
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="block text-sm font-medium text-gray-700"
            >
              Пароль
            </label>
            <input
              type="password"
              name="password"
              id="password"
              className="mt-1 block w-full px-4 py-2 text-gray-900 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400 placeholder-gray-400"
              placeholder="Введите ваш пароль"
              onChange={handleOnchange}
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-500 to-blue-700 text-white font-semibold py-2 px-4 rounded-lg shadow-md hover:from-blue-600 hover:to-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2"
          >
            Войти
          </button>

          <div className="text-sm text-center text-gray-600 mt-4">
            <Link
              to="/registration"
              className="text-blue-500 hover:underline hover:text-blue-700 font-medium"
            >
              Зарегистрироваться
            </Link>
          </div>
        </form>
		</div>
	);
}