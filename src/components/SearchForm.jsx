function SearchForm({source,setSource,destination,setDestination,searchTrains}) {
    return (
        <div className="flex flex-col md:flex-row gap-4 p-8">
            <input
                type="text"
                placeholder="Enter Source"
                value={source}
                onChange={(e) =>
                    setSource(e.target.value)
                }
                className="border border-gray-300 p-3 rounded-lg flex-1"
            />
            <input
                type="text"
                placeholder="Enter Destination"
                value={destination}
                onChange={(e) =>
                    setDestination(e.target.value)
                }
                className="border border-gray-300 p-3 rounded-lg flex-1"
            />
            <button
                onClick={searchTrains}
                className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
            >
                Search
            </button>
        </div>
    );
}
export default SearchForm;