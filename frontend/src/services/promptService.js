import API from "../api/api";

// ===============================
// Get All Prompts
// GET /api/prompts
// ===============================
export const getPrompts = async () => {
    try {
        const response = await API.get("/prompts");
        return response.data;
    } catch (error) {
        console.error("Error fetching prompts:", error);
        throw error;
    }
};

// ===============================
// Create Prompt
// POST /api/prompts
// ===============================
export const createPrompt = async (promptData) => {
    try {
        const response = await API.post("/prompts", promptData);
        return response.data;
    } catch (error) {
        console.error("Error creating prompt:", error);
        throw error;
    }
};

// ===============================
// Update Prompt
// PUT /api/prompts/{id}
// ===============================
export const updatePrompt = async (id, promptData) => {
    try {
        const response = await API.put(
            `/prompts/${id}`,
            promptData
        );

        return response.data;
    } catch (error) {
        console.error("Error updating prompt:", error);
        throw error;
    }
};

// ===============================
// Delete Prompt
// DELETE /api/prompts/{id}
// ===============================
export const deletePrompt = async (id) => {
    try {
        const response = await API.delete(
            `/prompts/${id}`
        );

        return response.data;
    } catch (error) {
        console.error("Error deleting prompt:", error);
        throw error;
    }
};

// ===============================
// Toggle Favorite
// (Uses Update API)
// ===============================
export const toggleFavorite = async (
    id,
    favorite
) => {
    try {
        const response = await API.put(
            `/prompts/${id}`,
            {
                favorite: favorite,
            }
        );

        return response.data;
    } catch (error) {
        console.error("Error updating favorite:", error);
        throw error;
    }
};