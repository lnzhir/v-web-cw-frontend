import { persist, createJSONStorage } from "zustand/middleware";

import { useState, useContext, createContext } from 'react'
import { type StoreApi, createStore, create, useStore as defaultUseStore } from 'zustand';
import { getFavorites, addFavorite, removeFavorite, login, refreshTokensReq } from '/src/entities/user'



type TUserState = {
  user: any,
  favorites: any[],
  cabinetSection: number,
}



const userStore = (set, get) => ({
	user: null,
	accessToken: null,
	refreshToken: null,
	favorites: [],
	cabinetSection: 0,

	login: async (form) => {
		const res = await login(form.email, form.password);
		console.log(res)
		set((state) => ({
			user: res.user,
			accessToken: res.accessToken,
			refreshToken: res.refreshToken
		}));
	},

	logout: async (form) => {
		set((state) => ({
			user: null,
			accessToken: null,
			refreshToken: null,
			favorites: []
		}));
	},

	refreshTokens: async () => {
		const res = await refreshTokensReq(get().refreshToken);
		set((state) => ({
			accessToken: res.accessToken,
			refreshToken: res.refreshToken
		}));
	},

	listFavorites: async () => {
		// let res: any = await getFavorites(get().accessToken);
		// if (res == null) {
		// 	if (!await refreshTokensReq(get().refreshToken)) {
		// 	}
		// 	res = await getFavorites(get().accessToken);
		// }
		// if (res == null) {
		// 	res = []
		// }
		await refreshTokensReq(get().refreshToken);
		let res: any = await getFavorites(get().accessToken);
		set((state) => ({
			favorites: res
		}));
	},

	setCabinetSection: (section) => {
		set((state) => ({
			cabinetSection: section
		}));
	},

	addFavorite: async (book_id) => {
		let res: bool = await addFavorite(get().accessToken, book_id);
		if (!res) {
			refreshTokens();
			res = await addFavorite(get().accessToken, book_id);
		}
		//await listFavorites();
	},

	removeFavorite: async (book_id) => {
		let res: bool = await removeFavorite(get().accessToken, book_id);
		if (!res) {
			refreshTokens();
			res = await removeFavorite(get().accessToken, book_id);
		}
		//await listFavorites()
	}

});

const usePersist = {
  name: "user-store",
  storage: createJSONStorage(() => localStorage),
};

export const useUserStore = create(persist(userStore, usePersist));

