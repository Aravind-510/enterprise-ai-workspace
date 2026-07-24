import API from "./api";

/*
    Enterprise RAG API
*/


// =========================================
// Ask AI using Knowledge Base
// =========================================

export const askRAG = async (

    question,

    department = "General",

    topK = 5

) => {

    const response = await API.post(

        "/rag/chat",

        {

            question,

            department,

            top_k: topK

        }

    );

    return response.data;

};


// =========================================
// Collections
// =========================================

export const getCollections = async () => {

    const response = await API.get(

        "/rag/collections"

    );

    return response.data;

};


// =========================================
// Statistics
// =========================================

export const getRAGStats = async () => {

    const response = await API.get(

        "/rag/stats"

    );

    return response.data;

};