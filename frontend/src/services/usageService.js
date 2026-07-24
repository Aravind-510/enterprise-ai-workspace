import API from "../api/api";

// ==============================
// Dashboard Summary
// GET /api/v1/usage
// ==============================

export const getUsageSummary = async () => {

    try {

        const response = await API.get("/usage");

        return response.data;

    } catch (error) {

        console.error("Error fetching usage summary:", error);

        throw error;

    }

};

// ==============================
// Daily Token Usage
// GET /api/v1/usage/daily
// ==============================

export const getDailyUsage = async () => {

    try {

        const response = await API.get("/usage/daily");

        return response.data;

    } catch (error) {

        console.error("Error fetching daily usage:", error);

        throw error;

    }

};

// ==============================
// Top Conversations
// GET /api/v1/usage/conversations
// ==============================

export const getTopConversations = async () => {

    try {

        const response = await API.get(
            "/usage/conversations"
        );

        return response.data;

    } catch (error) {

        console.error(
            "Error fetching conversations:",
            error
        );

        throw error;

    }

};

// ==============================
// Model Usage
// GET /api/v1/usage/models
// ==============================

export const getModelUsage = async () => {

    try {

        const response = await API.get(
            "/usage/models"
        );

        return response.data;

    } catch (error) {

        console.error(
            "Error fetching model usage:",
            error
        );

        throw error;

    }

};