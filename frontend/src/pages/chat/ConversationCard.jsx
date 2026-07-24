import React from "react";

const ConversationCard = ({
    conversation,
    onPin
}) => {

    return (

        <div className="conversation-item">

            <div className="conversation-header">

                <h4 className="conversation-title">
                    {conversation.title}
                </h4>

                <button
                    className="pin-btn"
                    onClick={() => onPin(conversation.id)}
                >
                    {conversation.pinned ? "📌" : "📍"}
                </button>

            </div>

            <div className="conversation-tags">

                {
                    conversation.tags?.map((tag, index) => (

                        <span
                            key={index}
                            className="tag"
                        >
                            🏷 {tag}
                        </span>

                    ))
                }

            </div>

        </div>

    );

};

export default ConversationCard;