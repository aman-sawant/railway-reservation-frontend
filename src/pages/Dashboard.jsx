import { useState } from "react";
import { useNavigate } from "react-router-dom";

import Navbar from "../components/Navbar";
import SearchForm from "../components/SearchForm";
import TrainList from "../components/TrainList";

function Dashboard() {

    const navigate = useNavigate();

    const [source, setSource] =
        useState("");

    const [destination, setDestination] =
        useState("");

    const [trains, setTrains] =
        useState([]);

    const searchTrains = async () => {

        try {

            const token =
                localStorage.getItem("token");

            const response = await fetch(

                `http://localhost:8080/train/searchtrain?source=${source}&destination=${destination}`,

                {
                    method: "GET",

                    headers: {
                        Authorization:
                            `Bearer ${token}`
                    }
                }

            );

            if (!response.ok) {

                alert("No Trains Found");
                return;

            }

            const data =
                await response.json();

            setTrains(data);

        } catch (error) {

            console.log(error);

        }

    };

    const handleLogout = () => {

        localStorage.removeItem("token");

        navigate("/login");

    };

    return (

        <div className="min-h-screen bg-gray-100">

            <Navbar
                handleLogout={handleLogout}
            />

            <SearchForm

                source={source}
                setSource={setSource}

                destination={destination}
                setDestination={setDestination}

                searchTrains={searchTrains}

            />

            <TrainList
                trains={trains}
            />

        </div>

    );

}

export default Dashboard;