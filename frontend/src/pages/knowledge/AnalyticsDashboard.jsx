import { useEffect, useState } from "react";
import API from "../../api/api";


const AnalyticsDashboard = () => {


    const [stats, setStats] = useState(null);



    const loadAnalytics = async () => {

        try {

            const response = await API.get(
                "/rag/analytics"
            );


            setStats(response.data);


        } catch (error) {

            console.error(
                "Analytics error:",
                error
            );

        }

    };



    useEffect(() => {

        loadAnalytics();

    }, []);




    if (!stats) {

        return (

            <div className="p-6">

                Loading Knowledge Analytics...

            </div>

        );

    }




    return (

        <div className="p-6">


            <h1 className="text-3xl font-bold mb-6">

                Knowledge Analytics

            </h1>



            <div className="grid grid-cols-1 md:grid-cols-4 gap-5">



                {/* Documents */}

                <div className="bg-white shadow rounded p-5">

                    <h3 className="text-gray-600">

                        Documents Uploaded

                    </h3>


                    <p className="text-3xl font-bold">

                        {stats.documents_uploaded}

                    </p>


                </div>




                {/* Chunks */}

                <div className="bg-white shadow rounded p-5">

                    <h3 className="text-gray-600">

                        Chunks Generated

                    </h3>


                    <p className="text-3xl font-bold">

                        {stats.chunks_generated}

                    </p>


                </div>





                {/* Embeddings */}

                <div className="bg-white shadow rounded p-5">

                    <h3 className="text-gray-600">

                        Embeddings

                    </h3>


                    <p className="text-3xl font-bold">

                        {stats.embedding_count}

                    </p>


                </div>





                {/* Storage */}

                <div className="bg-white shadow rounded p-5">

                    <h3 className="text-gray-600">

                        Storage Usage

                    </h3>


                    <p className="text-2xl font-bold">

                        {
                            (
                                stats.storage_usage_bytes
                                /
                                1024
                                /
                                1024
                            ).toFixed(2)
                        }

                        MB

                    </p>


                </div>





                {/* Search Requests */}

                <div className="bg-white shadow rounded p-5">

                    <h3 className="text-gray-600">

                        Search Requests

                    </h3>


                    <p className="text-3xl font-bold">

                        {stats.search_requests}

                    </p>


                </div>





                {/* Retrieval Time */}

                <div className="bg-white shadow rounded p-5">

                    <h3 className="text-gray-600">

                        Avg Retrieval Time

                    </h3>


                    <p className="text-3xl font-bold">

                        {stats.average_retrieval_time}s

                    </p>


                </div>



            </div>





            {/* Most Queried Documents */}


            <div className="mt-8 bg-white shadow rounded p-5">


                <h2 className="text-xl font-bold mb-4">

                    Most Queried Documents

                </h2>



                {

                    stats.most_queried_documents &&
                    stats.most_queried_documents.length > 0

                    ?

                    stats.most_queried_documents.map(

                        (doc, index) => (

                            <div

                                key={index}

                                className="border-b py-2"

                            >

                                {doc.name}

                            </div>

                        )

                    )


                    :

                    (

                        <p className="text-gray-500">

                            No search data available

                        </p>

                    )

                }


            </div>



        </div>

    );

};



export default AnalyticsDashboard;