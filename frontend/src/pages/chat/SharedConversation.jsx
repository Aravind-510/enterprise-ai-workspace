import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const SharedConversation = () => {

    const { shareId } = useParams();

    const [messages, setMessages] = useState([]);

    useEffect(() => {

        const data = localStorage.getItem(`share-${shareId}`);

        if (data) {

            setMessages(JSON.parse(data));

        }

    }, [shareId]);

    return (

        <div
            style={{
                maxWidth: "900px",
                margin: "40px auto",
                padding: "20px"
            }}
        >

            <h1>
                Shared Conversation
            </h1>

            <p>
                Read-only conversation
            </p>

            <hr />

            {
                messages.length === 0 ? (

                    <p>No conversation found.</p>

                ) : (

                    messages.map((message, index) => (

                        <div
                            key={index}
                            style={{
                                marginBottom: "20px",
                                padding: "15px",
                                border: "1px solid #ddd",
                                borderRadius: "8px",
                                background:
                                    message.role === "user"
                                        ? "#eff6ff"
                                        : "#f9fafb"
                            }}
                        >

                            <strong>

                                {
                                    message.role === "user"
                                        ? "User"
                                        : "Assistant"
                                }

                            </strong>

                            <p>
                                {message.content}
                            </p>

                        </div>

                    ))

                )
            }

        </div>

    );

};

export default SharedConversation;