import { deleteDocument } from "../api/knowledgeApi";
import ProcessingStatus from "./ProcessingStatus";

const DocumentCard = ({ document, onDelete }) => {

    const handleDelete = async () => {

        if (!window.confirm(`Delete "${document.title}"?`))
            return;

        try {

            await deleteDocument(document.id);

            onDelete?.();

        } catch (error) {

            alert(
                error.response?.data?.detail ||
                "Delete failed."
            );

        }

    };

    return (

        <div className="bg-white rounded-lg shadow p-5 mb-4">

            <div className="flex justify-between items-start">

                <div>

                    <h3 className="font-bold text-lg">

                        {document.title}

                    </h3>

                    <p className="text-gray-600">

                        {document.file_name}

                    </p>

                    <p className="text-sm text-gray-500 mt-1">

                        {document.document_type}

                    </p>

                    <p className="text-sm text-gray-500">

                        {document.file_size} bytes

                    </p>

                    <div className="mt-3">

                        <ProcessingStatus
                            status={document.status}
                        />

                    </div>

                </div>

                <button

                    onClick={handleDelete}

                    className="bg-red-600 text-white px-3 py-2 rounded"

                >

                    Delete

                </button>

            </div>

        </div>

    );

};

export default DocumentCard;