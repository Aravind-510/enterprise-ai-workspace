import { useEffect, useState } from "react";

import { getDocuments } from "../api/knowledgeApi";

import DocumentCard from "./DocumentCard";

const DocumentList = () => {

    const [documents, setDocuments] = useState([]);

    const [filteredDocuments, setFilteredDocuments] = useState([]);

    const [search, setSearch] = useState("");

    const [loading, setLoading] = useState(true);

    const loadDocuments = async () => {

        try {

            const data = await getDocuments();

            setDocuments(data);

            setFilteredDocuments(data);

        }

        catch (error) {

            console.error(error);

        }

        finally {

            setLoading(false);

        }

    };

    useEffect(() => {

        loadDocuments();

    }, []);

    useEffect(() => {

        const keyword = search.toLowerCase();

        const results = documents.filter((document) =>

            document.title.toLowerCase().includes(keyword)

            ||

            document.file_name.toLowerCase().includes(keyword)

            ||

            document.document_type.toLowerCase().includes(keyword)

        );

        setFilteredDocuments(results);

    }, [search, documents]);

    if (loading) {

        return <p>Loading documents...</p>;

    }

    return (

        <div>

            <div className="mb-4">

                <input

                    type="text"

                    placeholder="Search documents..."

                    value={search}

                    onChange={(e) =>

                        setSearch(e.target.value)

                    }

                    className="w-full border rounded p-3"

                />

            </div>

            {

                filteredDocuments.length === 0 ?

                (

                    <div className="bg-gray-100 rounded p-6">

                        No documents available.

                    </div>

                )

                :

                (

                    filteredDocuments.map((document) => (

                        <DocumentCard

                            key={document.id}

                            document={document}

                            onDelete={loadDocuments}

                        />

                    ))

                )

            }

        </div>

    );

};

export default DocumentList;