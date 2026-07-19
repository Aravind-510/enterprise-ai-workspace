import API from "../api/api";

export const sendMessage = async (message) => {

    const response = await API.post(
        "/chat",
        {
            message: message
        }
    );

    return response.data;

};

export const getChatHistory = async () => {

    const response = await API.get(
        "/chat/history"
    );

    return response.data;

};