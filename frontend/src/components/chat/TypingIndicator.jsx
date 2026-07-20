import React from "react";

const TypingIndicator = () => {

    return (

        <div
            className="typing-indicator"
            aria-live="polite"
        >

            <span></span>

            <span></span>

            <span></span>

            <p>AI is typing...</p>

        </div>

    );

};

export default TypingIndicator;