import API from "../api/api";

export const getKnowledgeBase = async () => {

    const response = await API.get(
        "/knowledge"
    );

    return response.data;

};

export const uploadDocument = async (data) => {

    const response = await API.post(
        "/knowledge/upload",
        data
    );

    return response.data;

};