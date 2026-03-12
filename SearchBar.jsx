import { useState } from "react";

function SearchBar({ onSearch }) {
  const [input, setInput] = useState("");

  const handleSearch = () => {
    onSearch(input);
  };

  return (
    <div className="flex items-center gap-4 
                    bg-white/10 
                    backdrop-blur-xl 
                    border border-white/20
                    px-6 py-4 rounded-2xl 
                    shadow-2xl">

      <input
        type="text"
        placeholder="Search movies..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
        className="bg-transparent outline-none 
                   text-white placeholder-gray-300 
                   w-72 text-lg"
      />

      <button
        onClick={handleSearch}
        className="bg-white text-black 
                   px-6 py-2 rounded-xl 
                   font-medium 
                   hover:scale-105 
                   transition duration-300">
        Search
      </button>
    </div>
  );
}

export default SearchBar;