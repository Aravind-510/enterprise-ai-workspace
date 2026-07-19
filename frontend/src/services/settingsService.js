import API from "../api/api";

export const getSettings = async () => {

    const response = await API.get(
        "/settings"
    );

    return response.data;

};

export const updateSettings = async (data) => {

    const response = await API.put(
        "/settings",
        data
    );

    return response.data;

};