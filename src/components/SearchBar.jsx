import { useState } from "react";
import "../App.css";
import { FiSearch } from "react-icons/fi";

function SearchBar({ onSearch }) {

  const [city,setCity] = useState("");

  const handleSearch = () => {
    if (city.trim() !== "") {
      onSearch(city);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };


  return (

    <>
      <div className="flex justify-center mt-4">
        <div className="relative w-full max-w-md">
          <input
            type="text"
            placeholder="Search..."
            value={city}
            onChange={(e)=>setCity(e.target.value)}
            onKeyDown={handleKeyDown}
            className="w-full rounded-full  bg-white py-2 px-4 pr-12 text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent font-bold"
          />
          <FiSearch className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" onClick={handleSearch} />
        </div>
      </div>

    </>
  )

}

export default SearchBar;