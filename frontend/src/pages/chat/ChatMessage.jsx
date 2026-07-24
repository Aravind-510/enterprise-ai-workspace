import React from "react";

const ChatMessage = ({
    message,
    onRegenerate
}) => {

    const isUser = message.role === "user";

    return (

        <div
            className={`chat-message ${isUser ? "user" : "assistant"}`}
        >

            <div className="message-bubble">

                {message.content}

            </div>

            {!isUser && (

                <div className="message-actions">

                    <button
                        onClick={() =>
                            onRegenerate &&
                            onRegenerate(message)
                        }
                    >
                        🔄 Regenerate
                    </button>

                </div>

            )}

        </div>

    );

};

export default ChatMessage;