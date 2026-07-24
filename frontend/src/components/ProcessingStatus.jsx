const STATUS_COLORS = {
    Uploaded: "bg-yellow-100 text-yellow-800",
    Processing: "bg-blue-100 text-blue-800",
    Embedding: "bg-purple-100 text-purple-800",
    Completed: "bg-green-100 text-green-800",
    Failed: "bg-red-100 text-red-800",
};

const ProcessingStatus = ({ status = "Uploaded" }) => {

    const color =
        STATUS_COLORS[status] ||
        "bg-gray-100 text-gray-800";

    return (

        <span
            className={`px-3 py-1 rounded-full text-sm font-medium ${color}`}
        >
            {status}
        </span>

    );

};

export default ProcessingStatus;