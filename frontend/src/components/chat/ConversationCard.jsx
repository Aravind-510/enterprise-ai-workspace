import React from "react";

const ConversationCard = ({
    conversation,
    selected,
    onClick
}) => {

    return (

        <div
            className={
                selected
                    ? "conversation-item active"
                    : "conversation-item"
            }
            onClick={onClick}
            role="button"
            tabIndex={0}
            aria-label={conversation.title}
            onKeyDown={(e) => {
                if (e.key === "Enter") {
                    onClick();
                }
            }}
        >

            <h4>{conversation.title}</h4>

        </div>

    );

};

export default ConversationCard;