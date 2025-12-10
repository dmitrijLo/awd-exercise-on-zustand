/* components/FilterBar.js */
import React, { ChangeEvent } from "react";
import { useFilter } from "../context/FilterContext";
import { useAppStore } from "./store/useAppStore";
import { useShallow } from "zustand/shallow";

function FilterBar() {
  // Get searchTerm and setSearchTerm from FilterContext
  // const { searchTerm, setSearchTerm } = useFilter();
  const { searchTerm, setSearchTerm, updateFilteredBooks } = useAppStore(
    useShallow((state) => ({
      searchTerm: state.searchTerm,
      setSearchTerm: state.setSearchTerm,
      updateFilteredBooks: state.updateFilteredBooks,
    })),
  );

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value); // Updates context state
    updateFilteredBooks();
  };

  console.log("FilterBar rendered");

  return (
    <div style={{ marginTop: "20px" }}>
      <input
        type="text"
        placeholder="Search books..."
        value={searchTerm}
        onChange={handleChange} // Causes re-renders on every keystroke
      />
    </div>
  );
}

export default FilterBar;
