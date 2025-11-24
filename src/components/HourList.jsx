import "../App.css";
import ReactAnimatedWeather from 'react-animated-weather';

function HourList() {

    const defaults = {
        icon: 'CLEAR_DAY',
        color: 'white',
        size: 50,
        animate: true
    };

    return (

        <>
            <div className="h-24 w-full grid grid-cols-6 content-center">

                <div className="w-16 h-16">
                    <p className="text-center text-white">12 AM</p>
                    <div className="flex justify-center">
                        <ReactAnimatedWeather
                            icon={defaults.icon}
                            color={defaults.color}
                            size={defaults.size}
                            animate={defaults.animate}
                        />
                    </div>

                    <p className="text-center text-white font-semibold">11° C</p>

                </div>

                <div className="w-16 h-16">
                    <p className="text-center text-white">12 AM</p>
                    <div className="flex justify-center">
                        <ReactAnimatedWeather
                            icon={defaults.icon}
                            color={defaults.color}
                            size={defaults.size}
                            animate={defaults.animate}
                        />
                    </div>

                    <p className="text-center text-white font-semibold">11° C</p>

                </div>

                <div className="w-16 h-16">
                    <p className="text-center text-white">12 AM</p>
                    <div className="flex justify-center">
                        <ReactAnimatedWeather
                            icon={defaults.icon}
                            color={defaults.color}
                            size={defaults.size}
                            animate={defaults.animate}
                        />
                    </div>

                    <p className="text-center text-white font-semibold">11° C</p>

                </div>

                <div className="w-16 h-16">
                    <p className="text-center text-white">12 AM</p>
                    <div className="flex justify-center">
                        <ReactAnimatedWeather
                            icon={defaults.icon}
                            color={defaults.color}
                            size={defaults.size}
                            animate={defaults.animate}
                        />
                    </div>

                    <p className="text-center text-white font-semibold">11° C</p>

                </div>

                <div className="w-16 h-16">
                    <p className="text-center text-white">12 AM</p>
                    <div className="flex justify-center">
                        <ReactAnimatedWeather
                            icon={defaults.icon}
                            color={defaults.color}
                            size={defaults.size}
                            animate={defaults.animate}
                        />
                    </div>

                    <p className="text-center text-white font-semibold">11° C</p>

                </div>

                <div className="w-16 h-16">
                    <p className="text-center text-white">12 AM</p>
                    <div className="flex justify-center">
                        <ReactAnimatedWeather
                            icon={defaults.icon}
                            color={defaults.color}
                            size={defaults.size}
                            animate={defaults.animate}
                        />
                    </div>

                    <p className="text-center text-white font-semibold">11° C</p>

                </div>

               


            </div>

        </>
    )

}

export default HourList;