import { LiaTemperatureHighSolid } from "react-icons/lia";
import { WiHumidity, WiStrongWind, WiCloud } from "react-icons/wi";
import "../App.css";

function SearchWeatherItems({ item, data }) {

    const itemsMap = {
        temp: {
            icon: <LiaTemperatureHighSolid className="w-10 h-10 justify-self-end" />,
            title: "Temperature",
            description: "The current air temperature measured in Celsius (°C) or Fahrenheit (°F).",
            format: (val) => (val !== undefined ? `${val} °C` : "-"),
        },
        humidity: {
            icon: <WiHumidity className="w-10 h-10 justify-self-end" />,
            title: "Humidity",
            description: "The amount of water vapor in the air, measured in percentage.",
            format: (val) => (val !== undefined ? `${val}%` : "-"),
        },
        wind: {
            icon: <WiStrongWind className="w-10 h-10 justify-self-end" />,
            title: "Wind Speed",
            description: "The speed of the wind currently blowing in the area shows how strong it feels",
            format: (val) => (val !== undefined ? `${val} m/s` : "-"),
        },
        cloud: {
            icon: <WiCloud className="w-10 h-10 justify-self-end" />,
            title: "Cloud Coverage",
            description: "The percentage of sky covered by clouds at the moment.",
            format: (val) => (val !== undefined ? `${val}%` : "-"),
        },
    };

    const { icon, title, description, format } = itemsMap[item] || {
        icon: null,
        title: "Unknown",
        description: "No data available.",
        format: () => "-",
    };

    return (

        <>
            <div className="w-full h-fit bg-white p-6 rounded-2xl shadow-lg">

                <p className="text-xs font-semibold">{title}</p>

                <div className="grid grid-flow-row grid-cols-2">

                    {icon}

                    <p className="text-lg font-bold">{format(data)}</p>
                </div>

                <p className="text-xs font-light">{description}</p>


            </div>

        </>
    )

}

export default SearchWeatherItems;