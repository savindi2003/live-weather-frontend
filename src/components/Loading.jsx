import "../App.css";
import { DotLottieReact } from '@lottiefiles/dotlottie-react';


function Loading() {

    return (

        <>
            <div className="bg-white/20 backdrop-blur-md p-10 rounded-2xl shadow-lg mt-10 w-1/2 h-52 justify-self-center">

                <p className="text-lg justify-self-center font-bold">Fetching Your Live Location</p>

                <DotLottieReact
                    src="https://lottie.host/254a3e2d-56c4-4179-9097-282b32f4c47d/BwWnMim6HM.lottie"
                    loop
                    autoplay
                />

               


            </div>

        </>
    )

}

export default Loading;