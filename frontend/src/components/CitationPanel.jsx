import SourceCard from "./SourceCard";


const CitationPanel = ({ sources = [], confidence }) => {


    return (

        <div className="mt-5 border rounded-lg p-4 bg-white">


            <h3 className="text-lg font-bold mb-3">

                📚 Sources

            </h3>



            {
                confidence !== undefined && (

                    <p className="mb-3 text-green-700">

                        Confidence Score:

                        {" "}

                        {(confidence * 100).toFixed(2)}%

                    </p>

                )
            }



            {
                sources.length === 0 ?

                (

                    <p className="text-gray-500">

                        No sources found.

                    </p>

                )

                :

                (

                    sources.map((source,index)=>(

                        <SourceCard

                            key={index}

                            source={source}

                        />

                    ))

                )

            }


        </div>

    );

};


export default CitationPanel;