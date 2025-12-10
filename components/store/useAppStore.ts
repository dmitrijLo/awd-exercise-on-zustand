import { create, StateCreator } from "zustand";
import { Book } from "../BookList";

// Sample static data
const allBooks: Book[] = [
  { id: 1, title: "The Great Gatsby", price: 10.99 },
  { id: 2, title: "1984", price: 8.99 },
  { id: 3, title: "To Kill a Mockingbird", price: 12.5 },
  // add more if you want
];

interface FilterCtx {
  searchTerm: string;
  setSearchTerm: (slug: string) => void;
}

interface BookCtx {
  allBooks: Book[];
  filteredBooks: Book[];
  updateFilteredBooks: () => void;
}

interface BookCartCtx {
  items: Book[];
  add: (book: Book) => void;
  remove: (byIdx: number) => void;
}

type AppStore = FilterCtx & BookCartCtx & BookCtx;

const createBookSlice: StateCreator<AppStore, [], [], BookCtx> = (set) => ({
  allBooks,
  filteredBooks: allBooks,
  updateFilteredBooks: () =>
    set((state) => {
      const lowerSearch = state.searchTerm.toLowerCase();
      const newBooks = state.allBooks.filter((b) =>
        b.title.toLowerCase().includes(lowerSearch),
      );
      return { filteredBooks: newBooks };
    }),
});

const createFilterSlice: StateCreator<AppStore, [], [], FilterCtx> = (set) => ({
  searchTerm: "",
  setSearchTerm: (slug: string) => set({ searchTerm: slug }),
});

const createCartSlice: StateCreator<AppStore, [], [], BookCartCtx> = (set) => ({
  items: [],
  add: (book) => set((state) => ({ items: [...state.items, book] })),
  remove: (byIdx) =>
    set((state) => {
      const nextItems = [...state.items];
      nextItems.splice(byIdx, 1);
      return { items: nextItems };
    }),
});

export const useAppStore = create<AppStore>((...val) => ({
  ...createFilterSlice(...val),
  ...createCartSlice(...val),
  ...createBookSlice(...val),
}));
