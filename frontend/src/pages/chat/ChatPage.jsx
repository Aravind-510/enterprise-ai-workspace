import React, { useState } from "react";
import API from "../../api/api";

import ChatToolbar from "./ChatToolbar";
import ChatSidebar from "./ChatSidebar";
import ChatMessages from "./ChatMessages";
import ChatInput from "./ChatInput";

const ChatPage = () => {

    const [provider, setProvider] = useState("groq");

    const [messages, setMessages] = useState([]);

    const [conversations, setConversations] = useState([
    {
        id: "chat001",
        title: "Enterprise AI",
        pinned: false,
        tags: ["AI", "Work"]
    },
    {
        id: "chat002",
        title: "HR Assistant",
        pinned: false,
        tags: ["HR"]
    },
    {
        id: "chat003",
        title: "Marketing Plan",
        pinned: true,
        tags: ["Marketing"]
    }
]);

    const [editingMessage, setEditingMessage] = useState(null);

    const sendMessage = async (message) => {

        try {

            const response = await API.post("/chat", {

                provider,

                conversation_id: "chat001",

                message

            });

            setMessages((prev) => {

                let updatedMessages = [...prev];

                if (editingMessage) {

                    updatedMessages = updatedMessages.filter(
                        (msg) => msg !== editingMessage
                    );

                }

                updatedMessages.push(

                    {
                        role: "user",
                        content: message
                    },

                    {
                        role: "assistant",
                        content: response.data.response
                    }

                );

                return updatedMessages;

            });

            setEditingMessage(null);

        } catch (error) {

            console.error(error);

        }

    };

    const handleEdit = (message) => {

        setEditingMessage(message);

    };

    const regenerateResponse = async () => {

        const lastUserMessage = [...messages]
            .reverse()
            .find((msg) => msg.role === "user");

        if (!lastUserMessage) return;

        try {

            const response = await API.post("/chat", {

                provider,

                conversation_id: "chat001",

                message: lastUserMessage.content

            });

            setMessages((prev) => [

                ...prev,

                {
                    role: "assistant",
                    content: response.data.response
                }

            ]);

        } catch (error) {

            console.error(error);

        }

    };

    return (

        <div className="chat-page">

            <ChatSidebar
                conversations={conversations}
                onTogglePin={togglePin}
            />

            <div className="chat-main">


                <ChatToolbar
                    provider={provider}
                    setProvider={setProvider}
                    messages={messages} 
                />

                <ChatMessages
                    messages={messages}
                    onEdit={handleEdit}
                    onRegenerate={regenerateResponse}
                />

                <ChatInput
                    onSend={sendMessage}
                    editingMessage={editingMessage}
                />

            </div>

        </div>

    );

};

export default ChatPage;


const togglePin = (id) => {

    setConversations((prev) =>
        prev.map((conversation) =>
            conversation.id === id
                ? {
                    ...conversation,
                    pinned: !conversation.pinned
                }
                : conversation
        )
    );

};