import API from "../api/api";

export const loginUser = async (data) => {

    const response = await API.post(
        "/auth/login",
        data
    );

    localStorage.setItem(
        "access_token",
        response.data.access_token
    );

    localStorage.setItem(
        "refresh_token",
        response.data.refresh_token
    );

    return response.data;
};

export const registerUser = async (data) => {

    const response = await API.post(
        "/auth/register",
        data
    );

    return response.data;
};

export const logoutUser = () => {

    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");

};

export const forgotPassword = async (data) => {

    const response = await API.post(
        "/auth/forgot-password",
        data
    );

    return response.data;
};

export const resetPassword = async (data) => {

    const response = await API.post(
        "/auth/reset-password",
        data
    );

    return response.data;
};