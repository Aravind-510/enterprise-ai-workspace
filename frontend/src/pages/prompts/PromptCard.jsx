import React, { useState } from "react";
import { Star, Pencil, Trash2 } from "lucide-react";

import { toggleFavorite } from "../../services/promptService";

const PromptCard = ({ prompt, onEdit, onDelete }) => {

    const [favorite, setFavorite] = useState(
        prompt.favorite || false
    );

    const handleFavorite = async () => {

        try {

            const newValue = !favorite;

            await toggleFavorite(
                prompt.id,
                newValue
            );

            setFavorite(newValue);

        } catch (error) {

            console.log(error);

        }

    };

    return (

        <div className="prompt-card">

            <div className="prompt-header">

                <h3>{prompt.name}</h3>

                <button
                    className="favorite-btn"
                    onClick={handleFavorite}
                    title="Favorite"
                >

                    <Star
                        size={18}
                        fill={favorite ? "gold" : "none"}
                        color={favorite ? "gold" : "gray"}
                    />

                </button>

            </div>

            <span className="prompt-category">

                {prompt.category}

            </span>

            <p className="prompt-description">

                {prompt.description}

            </p>

            <div className="prompt-preview">

                {prompt.system_prompt
                    ? prompt.system_prompt.substring(0, 150)
                    : ""}

                {prompt.system_prompt &&
                    prompt.system_prompt.length > 150
                    ? "..."
                    : ""}

            </div>

            <div className="prompt-actions">

                <button
                    className="edit-btn"
                    onClick={onEdit}
                >

                    <Pencil size={16} />

                    Edit

                </button>

                <button
                    className="delete-btn"
                    onClick={onDelete}
                >

                    <Trash2 size={16} />

                    Delete

                </button>

            </div>

        </div>

    );

};

export default PromptCard;