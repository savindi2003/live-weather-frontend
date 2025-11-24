import "../App.css";
import { DotLottieReact } from '@lottiefiles/dotlottie-react';


function Error() {

    return (

        <>
            <div className="bg-white/20 backdrop-blur-md p-10 rounded-2xl shadow-lg mt-10 w-1/2 h-fit justify-self-center">

                <p className="text-lg justify-self-center font-bold text-white">Weather Data Not Available for Current Location</p>
                <p className="justify-self-center text-gray-900 mb-10">Please try again later</p>
                
                
                <DotLottieReact
                    src="https://lottie.host/3a124523-65b2-4d54-9b6b-02a245b3d756/MM4V7wF6aj.lottie"
                    loop
                    autoplay
                    style={{ width: "300px", justifySelf:"center" }}
                    
                />

                <div className="flex justify-center mt-10">
                <button
                    className=" bg-gray-900 text-white font-semibold px-4 py-2 rounded-2xl shadow-md hover:bg-gray-600 active:bg-gray-700 transition-all text-xs"
                >
                    Search Location
                </button>
                </div>

               


            </div>

        </>
    )

}

export default Error;