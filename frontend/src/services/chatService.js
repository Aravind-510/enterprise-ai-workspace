import axios from "axios";

const API = axios.create({
    baseURL: "http://127.0.0.1:8000",
    headers: {
        "Content-Type": "application/json",
    },
});

// ===============================
// Send Chat Message
// POST /api/chat
// ===============================
export const sendMessage = async (conversationId, message) => {

    const response = await API.post("/api/chat", {
        conversation_id: conversationId,
        message: message,
    });

    return response.data;
};

// ===============================
// Stream Chat Response
// GET /api/chat/stream
// ===============================
export const streamMessage = (prompt, onMessage, onComplete) => {

    const eventSource = new EventSource(
        `http://127.0.0.1:8000/api/chat/stream?prompt=${encodeURIComponent(prompt)}`
    );

    eventSource.onmessage = (event) => {
        onMessage(event.data);
    };

    eventSource.onerror = () => {
        eventSource.close();

        if (onComplete) {
            onComplete();
        }
    };

    return eventSource;
};

// ===============================
// Conversation History
// GET /api/chat/history
// ===============================
export const getHistory = async () => {

    const response = await API.get("/api/chat/history");

    return response.data;
};

// ===============================
// Get Conversation
// GET /api/chat/{conversation_id}
// ===============================
export const getConversation = async (conversationId) => {

    const response = await API.get(
        `/api/chat/${conversationId}`
    );

    return response.data;
};

// ===============================
// Delete Conversation
// DELETE /api/chat/{conversation_id}
// ===============================
export const deleteConversation = async (conversationId) => {

    const response = await API.delete(
        `/api/chat/${conversationId}`
    );

    return response.data;
};

// ===============================
// Rename Conversation
// PUT /api/chat/{conversation_id}/rename
// ===============================
export const renameConversation = async (
    conversationId,
    title
) => {

    const response = await API.put(
        `/api/chat/${conversationId}/rename`,
        {
            title: title,
        }
    );

    return response.data;
};