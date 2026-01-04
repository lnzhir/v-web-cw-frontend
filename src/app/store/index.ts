import { persist, createJSONStorage } from "zustand/middleware";

import { useState, useContext, createContext } from 'react'
import { type StoreApi, createStore, create, useStore as defaultUseStore } from 'zustand';

import { getBooksEx, type TBook } from '/src/entities/book'
import { getFavorites, addFavorite, removeFavorite, login } from '/src/entities/user'



type TMainState = {
  section: any;
  browsing: any;
  slice: number;
  total: number;
  order_by: string;
  books: TBook[];

  listBooks: () => void;
  setSection: (section) => void;
  setOrderBy: (index) => void;
  setBrowsing: (browsing) => void;
  setBrowsingValue: (value) => void;
};

const useMainStore =
  create<TMainState>((set, get) => ({
    section: {id: 0, sorts: []},
    browsing: {title: "", value: {}},
    slice: 0,
    total: 0,
    order_by: "",
    books: [],

    listBooks: async () => {
      const res = await getBooksEx({where: get().browsing.value, order_by:get().order_by});
      set((state) => ({
        books: res
      }));
    },

    setSection: (section) => {
      set((state) => ({
        section: section
      }));
    },

    setIndex: (index) => {
      set((state) => ({
        index: index
      }));
    },

    setOrderBy: (index) => {
      set((state) => ({
        order_by: get().section.sorts[index].value
      }));
      get().listBooks();
    },

    setBrowsing: (browsing) => {
      set((state) => ({
        browsing: browsing
      }));
      //get().listBooks();
    },

    setBrowsingValue: (value) => {
      set((state) => ({
        browsing: {...browsing, value: value}
      }));
    }
  }));



// const mainStore = (set, get) => ({
//   section: {id: 0, sorts: []},
//   browsing: {title: "", value: {}},
//   slice: 0,
//   total: 0,
//   order_by: "",
//   books: [],

//   user: null,
//   favorites: [],
//   cabinetSection: 0,

//   login: async (form) => {
//     const res = await login(form.email, form.password);
//     set((state) => ({
//       user: res
//     }));
//   },

//   logout: async (form) => {
//     set((state) => ({
//       user: null
//     }));
//   },

//   listFavorites: async () => {
//     const res = await getFavorites(get().user.id);
//     set((state) => ({
//       favorites: res
//     }));
//   },

//   setCabinetSection: (section) => {
//     set((state) => ({
//       cabinetSection: section
//     }));
//   },

//   addFavorite: async (book_id) => {
//     await addFavorite(get().user.id, book_id);
//     //await listFavorites();
//   },

//   removeFavorite: async (book_id) => {
//     await removeFavorite(get().user.id, book_id);
//     //await listFavorites()
//   },

//   listBooks: async () => {
//     const res = await getBooksEx({where: get().browsing.value, order_by:get().order_by});
//     set((state) => ({
//       books: res
//     }));
//   },

//   setSection: (section) => {
//     set((state) => ({
//       section: section
//     }));
//   },

//   setIndex: (index) => {
//     set((state) => ({
//       index: index
//     }));
//   },

//   setOrderBy: (index) => {
//     set((state) => ({
//       order_by: get().section.sorts[index].value
//     }));
//     get().listBooks();
//   },

//   setBrowsing: (browsing) => {
//     set((state) => ({
//       browsing: browsing
//     }));
//     //get().listBooks();
//   },

//   setBrowsingValue: (value) => {
//     set((state) => ({
//       browsing: {...browsing, value: value}
//     }));
//   }

// });

// const usePersist = {
//   name: "main-store",
//   storage: createJSONStorage(() => localStorage),
// };

// const useMainStore = create(persist(mainStore, usePersist));

export default useMainStore;
