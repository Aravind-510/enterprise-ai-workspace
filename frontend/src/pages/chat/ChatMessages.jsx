import React, { useEffect, useRef } from "react";
import ChatMessage from "./ChatMessage";

const ChatMessages = ({
    messages,
    onEdit,
    onRegenerate
}) => {

    const bottomRef = useRef(null);

    useEffect(() => {

        bottomRef.current?.scrollIntoView({
            behavior: "smooth"
        });

    }, [messages]);

    return (

        <div className="chat-messages">

            {
                messages.length === 0 ? (

                    <div className="empty-chat">

                        <h3>Welcome to Enterprise AI Chat</h3>

                        <p>
                            Start a conversation by typing a message below.
                        </p>

                    </div>

                ) : (

                    messages.map((message, index) => (

                        <ChatMessage
                            key={index}
                            message={message}
                            onEdit={onEdit}
                            onRegenerate={onRegenerate}
                        />

                    ))

                )
            }

            <div ref={bottomRef}></div>

        </div>

    );

};

export default ChatMessages;