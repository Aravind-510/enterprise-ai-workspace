import React from "react";

const categories = [
    "All",
    "Developer",
    "Business Analyst",
    "HR",
    "Marketing",
    "Translator",
    "Documentation"
];

const PromptCategories = ({
    selectedCategory,
    setSelectedCategory
}) => {

    return (

        <div className="prompt-categories">

            {categories.map((category) => (

                <button

                    key={category}

                    className={
                        selectedCategory === category
                            ? "category-btn active"
                            : "category-btn"
                    }

                    onClick={() =>
                        setSelectedCategory(category)
                    }

                >

                    {category}

                </button>

            ))}

        </div>

    );

};

export default PromptCategories;