import { useState } from "react";
import { uploadDocument } from "../api/knowledgeApi";

const UploadDocument = ({ onUploadSuccess }) => {

    const [file, setFile] = useState(null);

    const [loading, setLoading] = useState(false);

    const [message, setMessage] = useState("");

    const handleFileChange = (event) => {

        setFile(event.target.files[0]);

    };

    const handleUpload = async () => {

        if (!file) {

            setMessage("Please select a file.");

            return;

        }

        try {

            setLoading(true);

            setMessage("");

            const formData = new FormData();

            formData.append("file", file);

            const result = await uploadDocument(
                formData
            );

            setMessage(result.message || "Upload successful.");

            setFile(null);

            document.getElementById("fileInput").value = "";

            if (onUploadSuccess) {

                onUploadSuccess();

            }

        } catch (error) {

            setMessage(

                error.response?.data?.detail ||

                "Upload failed."

            );

        } finally {

            setLoading(false);

        }

    };

    return (

        <div className="bg-white rounded shadow p-4">

            <h2 className="text-xl font-semibold mb-4">

                Upload Document

            </h2>

            <input

                id="fileInput"

                type="file"

                onChange={handleFileChange}

                className="mb-4 block w-full"

                accept=".pdf,.docx,.txt,.md"

            />

            <button

                onClick={handleUpload}

                disabled={loading}

                className="bg-blue-600 text-white px-4 py-2 rounded"

            >

                {loading

                    ? "Uploading..."

                    : "Upload"}

            </button>

            {message && (

                <p className="mt-4">

                    {message}

                </p>

            )}

        </div>

    );

};

export default UploadDocument;