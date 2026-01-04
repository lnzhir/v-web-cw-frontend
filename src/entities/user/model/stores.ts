import { persist, createJSONStorage } from "zustand/middleware";

import { useState, useContext, createContext } from 'react'
import { type StoreApi, createStore, create, useStore as defaultUseStore } from 'zustand';
import { getFavorites, addFavorite, removeFavorite, login } from '/src/entities/user'



type TUserState = {
  user: null,
  favorites: [],
  cabinetSection: 0,
}



const userStore = (set, get) => ({
	user: null,
	favorites: [],
	cabinetSection: 0,

	login: async (form) => {
		const res = await login(form.email, form.password);
		set((state) => ({
			user: res
		}));
	},

	logout: async (form) => {
		set((state) => ({
			user: null
		}));
	},

	listFavorites: async () => {
		const res = await getFavorites(get().user.id);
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
		await addFavorite(get().user.id, book_id);
		//await listFavorites();
	},

	removeFavorite: async (book_id) => {
		await removeFavorite(get().user.id, book_id);
		//await listFavorites()
	}

});

const usePersist = {
  name: "user-store",
  storage: createJSONStorage(() => localStorage),
};

export const useUserStore = create(persist(userStore, usePersist));

