import React, { useState } from "react";

const SearchPage = () => {
  const rooms = {
    301: "Computer Lab - Satellite End",
    312: "Classroom - Third floor, Stage end",
    B31: "Classroom - Third floor, Near third lift",
    B32: "Classroom - Third floor, Near third lift",
  };

  const [query, setQuery] = useState("");
  const [result, setResult] = useState("");

  const handleSearch = () => {
    setResult(rooms[query.toUpperCase()] || "Not found. Try again.");
  };

  return (
    <div className="bg-white p-8 rounded-3xl shadow-lg border-2 border-[#945034] max-w-md mx-auto">
      <h2 className="text-2xl font-bold text-[#5F8B4C] mb-4">Search Classroom / Lab</h2>
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="w-full border-2 border-[#945034] px-4 py-2 rounded-xl mb-4"
        placeholder="Enter room code (e.g., B31, 301)"
      />
      <button
        onClick={handleSearch}
        className="bg-[#FF9A9A] text-white px-4 py-2 rounded-xl w-full hover:bg-opacity-80"
      >
        Search
      </button>
      {result && <p className="mt-4 text-gray-700">{result}</p>}
    </div>
  );
};

export default SearchPage;