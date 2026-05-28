import { useNavigate } from "react-router-dom";

function Navbar({handleLogout}){
    const navigate=useNavigate();
    return(
        <div className="bg-blue-600 text-white px-8 py-4 flex justify-between items-center">

                <h1 className="text-2xl font-bold">
                    Railway Reservation
                </h1>
                <button
                    onClick={()=>navigate("/mybookings")}
                    className="bg-white text-blue-600 px-4 py-2 rounded-lg font-semibold"
                >
                    My Bookings
                </button>
                <button
                    onClick={handleLogout}
                    className="bg-white text-blue-600 px-4 py-2 rounded-lg font-semibold"
                >
                    Logout
                </button>
            </div>
    );
}
export default Navbar;