import React from "react";

const UsageCards = ({ summary }) => {

    const cards = [
        {
            title: "Total Tokens Used",
            value: summary.total_tokens
        },
        {
            title: "Prompt Tokens",
            value: summary.prompt_tokens
        },
        {
            title: "Completion Tokens",
            value: summary.completion_tokens
        },
        {
            title: "Daily Usage",
            value: summary.daily_usage
        },
        {
            title: "Monthly Usage",
            value: summary.monthly_usage
        },
        {
            title: "Estimated Cost",
            value: `$${Number(summary.estimated_cost).toFixed(2)}`
        }
    ];

    return (

        <div className="usage-cards">

            {cards.map((card, index) => (

                <div
                    key={index}
                    className="usage-card"
                >

                    <h3>

                        {card.title}

                    </h3>

                    <h2>

                        {card.value}

                    </h2>

                </div>

            ))}

        </div>

    );

};

export default UsageCards;