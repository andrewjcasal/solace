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
    <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
      <label style={{ fontWeight: "500" }}>Search:</label>
      <input
        style={{
          border: "1px solid #d1d5db",
          borderRadius: "6px",
          padding: "8px 12px",
          flex: "1",
          maxWidth: "400px",
        }}
        value={searchTerm}
        onChange={handleChange}
        placeholder="Search advocates..."
      />
      {searchTerm && (
        <button
          onClick={handleReset}
          style={{
            padding: "8px 16px",
            border: "1px solid #d1d5db",
            borderRadius: "6px",
            background: "white",
            cursor: "pointer",
          }}
        >
          Reset
        </button>
      )}
    </div>
  );
}
