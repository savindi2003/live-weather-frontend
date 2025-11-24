import "../App.css";
import SearchBar from "./SearchBar";
import SearchResult from "./SearchResult";
import { useState } from "react";

function SearchWeather() {

    const [weatherData, setWeatherData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [searchedCity, setSearchedCity] = useState("");
    const [noResult, setNoResult] = useState(false);

    const fetchWeather = async (city) =>{
        setLoading(true)
        setError(null)
        setSearchedCity(city);
        setNoResult(false);

        try {

            const response = await fetch(`http://localhost:5000/weather?address=${city}`);
            const data = await response.json();

            if (response.ok && data && Object.keys(data).length > 0) {
                setWeatherData(data);
            } else {
                setWeatherData(null);
                setNoResult(true); // <-- no data found
            }
            
        } catch (error) {
            setError("Failed to fetch weather data");
        }
        setLoading(false);
    };

    return (

        <>
            <div className="w-screen h-screen">

                <SearchBar onSearch={fetchWeather} />
               
                {loading && <p className="mt-6">Loading...</p>}
                {error && <p className="mt-6 text-red-400">{error}</p>}
                {noResult && !error && !loading && (
                    <p className="mt-6 text-yellow-300">No results found for “{searchedCity}” 😕</p>
                )}
                {weatherData && !noResult && <SearchResult data={weatherData} city={searchedCity} />}

            </div>

        </>
    )

}

export default SearchWeather;