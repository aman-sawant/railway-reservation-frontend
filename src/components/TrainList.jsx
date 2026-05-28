import TrainCard from "./TrainCard";
function TrainList({ trains }) {
    return (
        <div className="p-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {
                trains.map((train) => (
                    <TrainCard
                        key={train.id}
                        train={train}
                    />
                ))
            }
        </div>
    );
}
export default TrainList;