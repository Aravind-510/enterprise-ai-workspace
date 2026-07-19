import API from "../api/api";

export const getWorkflows = async () => {

    const response = await API.get(
        "/workflows"
    );

    return response.data;

};

export const createWorkflow = async (data) => {

    const response = await API.post(
        "/workflows",
        data
    );

    return response.data;

};