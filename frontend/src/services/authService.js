import API from "../api/api";
import { saveTokens, clearTokens } from "../utils/token";

export const loginUser = async (data) => {

    const response = await API.post("/auth/login", data);

    saveTokens(
        response.data.access_token,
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

    clearTokens();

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