import "../App.css";
import ReactAnimatedWeather from "react-animated-weather";
import SearchWeatherItems from "./SearchWeatherItems";

function SearchResult({ data, city }) {
    // Mapping OpenWeather 'main' values to ReactAnimatedWeather icons
    const getWeatherIcon = (condition) => {
        switch (condition?.toLowerCase()) {
            case "clear":
                return "CLEAR_DAY";
            case "clouds":
                return "CLOUDY";
            case "rain":
                return "RAIN";
            case "drizzle":
                return "SLEET";
            case "thunderstorm":
                return "WIND";
            case "snow":
                return "SNOW";
            case "mist":
            case "fog":
            case "haze":
                return "FOG";
            default:
                return "PARTLY_CLOUDY_DAY";
        }
    };

    const icon = getWeatherIcon(data?.main); // main = Clear, Clouds, Rain...

    const defaults = {
        color: "yellow",
        size: 70,
        animate: true,
    };

    return (
        <>
            <div className="w-1/2 h-fit bg-white/20 backdrop-blur-md p-6 rounded-2xl shadow-lg mt-10 justify-self-center">
                <p className="text-lg font-semibold">📍 {city}</p>
                <p className="text-xs ml-2 text-gray-200">
                    {data.city} | {data.country}
                </p>

                <div>
                    <div className="mt-10 flex items-center space-x-2">
                        <ReactAnimatedWeather
                            icon={icon}
                            color={defaults.color}
                            size={defaults.size}
                            animate={defaults.animate}
                        />
                        <p className="text-white text-4xl font-bold capitalize">
                            {data.description}
                        </p>
                    </div>

                    <p className="mt-3 text-sm text-gray-200">{data.text}</p>

                    <div className="grid grid-cols-2 gap-4 mt-10">
                         <SearchWeatherItems item="temp" data={data.temp} /> 
                         <SearchWeatherItems item="humidity" data={data.humidity} /> 
                         <SearchWeatherItems item="wind" data={data.windSpeed} /> 
                         <SearchWeatherItems item="cloud" data={data.clouds} /> 
                         </div>
                </div>
            </div>
        </>
    );
}

export default SearchResult;
