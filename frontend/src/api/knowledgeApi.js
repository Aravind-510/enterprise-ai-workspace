import API from "./api";

/*
    Enterprise Knowledge Base API
*/

// Upload Document
export const uploadDocument = async (formData) => {

    const response = await API.post(
        "/documents/upload",
        formData,
        {
            headers: {
                "Content-Type": "multipart/form-data",
            },
        }
    );

    return response.data;
};

// Get All Documents
export const getDocuments = async () => {

    const response = await API.get(
        "/documents"
    );

    return response.data;
};

// Get One Document
export const getDocument = async (id) => {

    const response = await API.get(
        `/documents/${id}`
    );

    return response.data;
};

// Delete Document
export const deleteDocument = async (id) => {

    const response = await API.delete(
        `/documents/${id}`
    );

    return response.data;
};