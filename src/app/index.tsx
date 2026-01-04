import React, { useEffect } from 'react';
import { BrowserRouter, createBrowserRouter, RouterProvider, Outlet } from 'react-router-dom';

import { MainBookPage, MainAuthorPage, MainPublisherPage, MainLanguagePage } from '/src/pages/main';
import { ProfilePage, FavoritesPage } from '/src/pages/cabinet';
import { LoginPage } from '/src/pages/login';
import { RegistrationPage } from '/src/pages/registration';
import { HelpPage } from '/src/pages/help';
import { AboutPage } from '/src/pages/about';
import { NotFoundPage } from '/src/pages/not_found';
import { BookPage } from '/src/pages/book';
import { ReaderPage } from '/src/pages/reader';
import { CabinetLayout, MainLayout, Layout } from './layouts'

import './styles/index.css';


const router = createBrowserRouter([
	{
		path: "/",
		element: <Layout/>,
		children: [
			{
				path: "/",
				element: <MainLayout/>,
				children: [
					{ index: true, element: <MainBookPage/> },
					{ path: "books", element: <MainBookPage/> },
					{ path: "authors", element: <MainAuthorPage/> },
					{ path: "publishers", element: <MainPublisherPage/> },
					{ path: "languages", element: <MainLanguagePage/> },
				]

			},
			{ path: "about", element: <AboutPage/> },
			{ path: "help", element: <HelpPage/>},
			{ path: "login", element: <LoginPage/> },
			{ path: "registration", element: <RegistrationPage/>},
			{
				path: "/cabinet",
				element: <CabinetLayout />,
				children: [
					{ index: true, element: <FavoritesPage/> },
					{ path: "profile", element: <ProfilePage/> },
				],
			},
			{
				path: "/book/:id",
				element: <BookPage/>
			}
		],
	},

	{
		path: "/reader/:id",
		element: <ReaderPage/>
	}
]);


export function App() {
	return <RouterProvider router={router}/>
}


// export function App() {
// 	return (
// 		<Routes>
// 			<Route
// 				path = "/"
// 				element = {
// 					<>
// 						<Header/>
// 						<main>
// 							<Outlet/>
// 						</main>
// 						<Footer/>
// 					</>
// 				}>

// 				<Route
// 					path = "/"
// 					element = {
// 						<MainPage/>
// 					}/>

// 				<Route
// 					path = "book"
// 					element = {
// 						<>
// 							<BookPage/>
// 						</>
// 					}/>

// 				<Route
// 					path = "about"
// 					element = {
// 						<>
// 							<AboutPage/>
// 						</>
// 					}/>

// 				<Route
// 					path = "help"
// 					element = {
// 						<>
// 							<HelpPage/>
// 						</>
// 					}/>

// 				<Route
// 					path = "cabinet"
// 					element = {
// 						<>
// 							<ProfilePage/>
// 						</>
// 					}/>

// 				<Route
// 					path = "login"
// 					element = {
// 						<>
// 							<LoginPage/>
// 						</>
// 					}/>

// 				<Route
// 					path = "registration"
// 					element = {
// 						<>
// 							<RegistrationPage/>
// 						</>
// 					}/>

// 				<Route
// 					path = "not_found"
// 					element = {
// 						<>
// 							<NotFoundPage/>
// 						</>
// 					}/>
// 			</Route>
// 		</Routes>
// 	);
// }
