/* components/BookList.js */
import BookItem from "./BookItem";
import { useAppStore } from "./store/useAppStore";
import { useShallow } from "zustand/shallow";

export type Book = {
  id: number;
  title: string;
  price: number;
};

function BookList() {
  const { filteredBooks } = useAppStore(
    useShallow((state) => ({
      filteredBooks: state.filteredBooks,
    })),
  );

  console.log("BookList rendered");

  return (
    <div style={{ marginTop: "20px" }}>
      <h2>Available Books</h2>
      {filteredBooks.map((book) => (
        <BookItem key={book.id} book={book} />
      ))}
    </div>
  );
}

export default BookList;
