import API from "../api/api";

export const getAgents = async () => {

    const response = await API.get(
        "/agents"
    );

    return response.data;

};

export const createAgent = async (data) => {

    const response = await API.post(
        "/agents",
        data
    );

    return response.data;

};