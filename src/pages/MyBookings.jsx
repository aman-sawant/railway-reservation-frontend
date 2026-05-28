import { useEffect, useState } from "react";

import Navbar from "../components/Navbar";
import BookingCard from "../components/BookingCard";

function MyBookings() {
    const [bookings, setBookings] =useState([]);
    const fetchBookings = async () => {
        try {
            const token =localStorage.getItem("token");
            const response = await fetch(
                "http://localhost:8080/book/my",
                {
                    method: "GET",
                    headers: {
                        Authorization:
                            `Bearer ${token}`
                    }
                }
            );
            if (!response.ok) {
                alert("Failed to fetch bookings");
                return;
            }
            const data = await response.json();
            setBookings(data);
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        fetchBookings();
    }, []);
    return (
        <div className="min-h-screen bg-gray-100">
            <Navbar />
            <div className="p-8">
                <h1 className="text-3xl font-bold mb-6">
                    My Bookings
                </h1>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {
                        bookings.map((booking) => (
                            <BookingCard
                                key={booking.bookingId}
                                booking={booking}
                            />
                        ))
                    }
                </div>
            </div>
        </div>
    );
}
export default MyBookings;