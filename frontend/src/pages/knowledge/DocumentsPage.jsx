import { useState } from "react";

import UploadDocument from "../../components/UploadDocument";
import DocumentList from "../../components/DocumentList";

const DocumentsPage = () => {

    const [refreshKey, setRefreshKey] = useState(0);

    const refreshDocuments = () => {

        setRefreshKey((previous) => previous + 1);

    };

    return (

        <div className="p-6">

            <div className="mb-8">

                <h1 className="text-3xl font-bold">

                    Enterprise Knowledge Base

                </h1>

                <p className="text-gray-600 mt-2">

                    Upload, organize and manage company documents.

                </p>

            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                <div className="lg:col-span-1">

                    <UploadDocument
                        onUploadSuccess={refreshDocuments}
                    />

                </div>

                <div className="lg:col-span-2">

                    <DocumentList
                        key={refreshKey}
                    />

                </div>

            </div>

        </div>

    );

};

export default DocumentsPage;