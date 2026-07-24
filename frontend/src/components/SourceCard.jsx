const SourceCard = ({ source }) => {

    return (

        <div className="border rounded-lg p-3 mt-2 bg-gray-50">

            <h4 className="font-semibold">
                📄 {source.document}
            </h4>

            <p className="text-sm text-gray-600">

                Page: {source.page ?? "N/A"}

            </p>

            <p className="text-sm text-gray-600">

                Chunk: {source.chunk}

            </p>

            {
                source.score && (

                    <p className="text-sm text-green-700">

                        Similarity:

                        {" "}

                        {(source.score * 100).toFixed(2)}%

                    </p>

                )
            }

        </div>

    );

};

export default SourceCard;