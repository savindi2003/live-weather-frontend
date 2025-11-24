import "../App.css";
import { FiAlignJustify } from "react-icons/fi"

function Header() {

    return (

        <>
            <div className="w-screen h-16 columns-2">

                <div className="w-full h-full content-center">
                    <p className="pl-16 text-xl font-bold text-gray-50">Live Weather</p>
                </div>

                <div className=" w-full h-full content-center ">

                    <div className="justify-self-end pr-16">
                        <FiAlignJustify/>
                    </div>

                </div>




            </div>

        </>
    )

}

export default Header;