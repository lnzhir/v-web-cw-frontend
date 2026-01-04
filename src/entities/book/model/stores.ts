import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { getBooksEx } from '/src/entities/book'





const mainStore = (set, get) => ({
  section: {id: 0, sorts: []},
  browsing: {title: "", value: {}},
  index: 0,
  count: 10,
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

});

const usePersist = {
  name: "main-store",
  storage: createJSONStorage(() => localStorage),
};

const useMainStore = create(persist(mainStore, usePersist));

export default useMainStore;
