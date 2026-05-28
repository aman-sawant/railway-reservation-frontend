function TrainCard({ train }) {
    const handleBook = async () => {
        try {
            const token =
                localStorage.getItem("token");

            const bookingData = {

                passengerName: "Aman",
                journeyDate: "2026-05-25",
                trainId: train.id

            };
            const response = await fetch(
                "http://localhost:8080/book",
                {
                    method: "POST",
                    headers: {
                        "Content-Type":
                            "application/json",
                        Authorization:
                            `Bearer ${token}`
                    },
                    body: JSON.stringify(
                        bookingData
                    )
                }
            );
            const data =
                await response.text();
            alert(data);
        } catch (error) {
            console.log(error);
        }
    };
    return (

        <div className="bg-white p-6 rounded-2xl shadow-md flex flex-col gap-3">
            <h2 className="text-2xl font-bold text-blue-600">
                {train.trainName}
            </h2>

            <p>
                <span className="font-semibold">
                    Train Number:
                </span>{" "}

                {train.trainNumber}
            </p>

            <p>
                <span className="font-semibold">
                    Source:
                </span>{" "}

                {train.source}
            </p>

            <p>
                <span className="font-semibold">
                    Destination:
                </span>{" "}

                {train.destination}
            </p>

            <p>
                <span className="font-semibold">
                    Available Seats:
                </span>{" "}

                {train.availableSeats}
            </p>

            <button
                onClick={handleBook}
                className="bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition duration-300"
            >
                Book Ticket
            </button>

        </div>

    );

}

export default TrainCard;