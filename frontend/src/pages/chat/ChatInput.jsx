import React, { useEffect, useState } from "react";
import VoiceInput from "./VoiceInput";

const ChatInput = ({
    onSend,
    editingMessage
}) => {

    const [message, setMessage] = useState("");

    useEffect(() => {

        if (editingMessage) {

            setMessage(editingMessage.content);

        }

    }, [editingMessage]);

    const handleSubmit = (e) => {

        e.preventDefault();

        if (!message.trim()) return;

        onSend(message);

        setMessage("");

    };

    return (

        <form
            className="chat-input"
            onSubmit={handleSubmit}
        >

            <textarea
                rows={3}
                placeholder="Type your message..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
            />

            <div
                style={{
                    display: "flex",
                    gap: "10px",
                    marginTop: "10px"
                }}
            >

                <VoiceInput
                    onTranscript={(text) => setMessage(text)}
                />

                <button type="submit">

                    {editingMessage
                        ? "Update & Send"
                        : "Send"}

                </button>

            </div>

        </form>

    );

};

export default ChatInput;