import { FiAlignJustify } from "react-icons/fi";
import HourList from "./HourList";
import CurrentWeatherItems from "./CurrentWeatherItems";
import "../App.css";
import { useEffect, useState } from "react";
import Loading from "./Loading";
import Error from "./Error"; // Make sure you have this component

function CurrentWeather() {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let intervalId;

    if (navigator.geolocation) {
      const fetchWeather = async () => {
        navigator.geolocation.getCurrentPosition(async (position) => {
          const { latitude, longitude } = position.coords;
          try {
            const res = await fetch(
              `http://localhost:5000/liveweather?lat=${latitude}&lon=${longitude}`
            );
            const data = await res.json();
            setWeather(data);
            setError(false);
          } catch (err) {
            console.error("Error fetching weather:", err);
            setError(true);
          } finally {
            setLoading(false);
          }
        });
      };

      fetchWeather(); // First fetch immediately
      intervalId = setInterval(fetchWeather, 60 * 1000); // Update every 60 seconds
    } else {
      console.log("Geolocation not supported");
      setError(true);
      setLoading(false);
    }

    return () => clearInterval(intervalId); // Cleanup on unmount
  }, []);

  // ✅ Clean return with single parent element
  return (
    <div className="min-h-screen flex justify-center items-start pt-20">
      {loading ? (
        <Loading />
      ) : error ? (

         <Error/>
        
      ) : weather ? (
        <div className="h-full grid grid-cols-3 ml-20 content-start">
          <div className="h-fit col-span-2">
            <p className="text-xs ml-5 mb-2">Your Live Location</p>

            <div className="bg-white/20 backdrop-blur-md px-5 py-1 rounded-2xl shadow-lg w-fit">
              <p>📍 {weather.city}</p>
            </div>

            <p className="text-8xl font-bold text-white mt-5">{weather.description}</p>

            <div className="w-2/3 text-justify mt-3">
              <p className="text-white font-semibold">{weather.text}</p>
            </div>

            <HourList />
          </div>

          <div className="ml-10 pr-20 grid grid-rows-4 gap-3">
            <CurrentWeatherItems item="temp" data={weather.temp} />
            <CurrentWeatherItems item="humidity" data={weather.humidity} />
            <CurrentWeatherItems item="wind" data={weather.windSpeed} />
            <CurrentWeatherItems item="cloud" data={weather.clouds} />
          </div>
        </div>
      ) : (
        <Error />
      )}
    </div>
  );
}

export default CurrentWeather;
