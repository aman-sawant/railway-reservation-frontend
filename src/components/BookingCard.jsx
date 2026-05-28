function BookingCard({ booking }) {
    return (
        <div className="bg-white p-6 rounded-2xl shadow-md flex flex-col gap-3">
            <h2 className="text-2xl font-bold text-blue-600">
                {booking.trainName}
            </h2>
            <p>
                <span className="font-semibold">
                    Train Number:
                </span>{" "}
                {booking.trainNumber}
            </p>
            <p>
                <span className="font-semibold">
                    Passenger Name:
                </span>{" "}
                {booking.passengerName}
            </p>
            <p>
                <span className="font-semibold">
                    Journey Date:
                </span>{" "}
                {booking.journeyDate}
            </p>
        </div>
    );
}
export default BookingCard;