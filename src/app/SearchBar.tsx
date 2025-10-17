"use client";

import { useState } from "react";

export default function SearchBar({
  onSearch,
  onReset,
}: {
  onSearch: (searchTerm: string) => void;
  onReset: () => void;
}) {
  const [searchTerm, setSearchTerm] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchTerm(value);
    onSearch(value);
  };

  const handleReset = () => {
    setSearchTerm("");
    onReset();
  };

  return (
    <div>
      <p>Search</p>
      <p>Searching for: {searchTerm}</p>
      <input
        style={{ border: "1px solid black" }}
        value={searchTerm}
        onChange={handleChange}
      />
      <button onClick={handleReset}>Reset Search</button>
    </div>
  );
}
