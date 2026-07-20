import React, { useEffect, useState } from "react";

const categories = [
    "Developer",
    "Business Analyst",
    "HR",
    "Marketing",
    "Translator",
    "Documentation"
];

const PromptEditor = ({ prompt, onSave, onCancel }) => {

    const [form, setForm] = useState({
        name: "",
        category: "Developer",
        description: "",
        system_prompt: "",
        favorite: false
    });

    useEffect(() => {

        if (prompt) {

            setForm({
                name: prompt.name || "",
                category: prompt.category || "Developer",
                description: prompt.description || "",
                system_prompt: prompt.system_prompt || "",
                favorite: prompt.favorite || false
            });

        }

    }, [prompt]);

    const handleChange = (e) => {

        setForm({
            ...form,
            [e.target.name]: e.target.value
        });

    };

    const handleSubmit = (e) => {

        e.preventDefault();

        if (!form.name.trim()) {
            alert("Prompt name is required.");
            return;
        }

        if (!form.system_prompt.trim()) {
            alert("System Prompt is required.");
            return;
        }

        onSave(form);

    };

    return (

        <div className="prompt-editor">

            <h2>

                {prompt ? "Edit Prompt" : "Create Prompt"}

            </h2>

            <form onSubmit={handleSubmit}>

                <label>

                    Prompt Name

                </label>

                <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Prompt Name"
                />

                <label>

                    Category

                </label>

                <select
                    name="category"
                    value={form.category}
                    onChange={handleChange}
                >

                    {categories.map((category) => (

                        <option
                            key={category}
                            value={category}
                        >

                            {category}

                        </option>

                    ))}

                </select>

                <label>

                    Description

                </label>

                <textarea
                    name="description"
                    rows="3"
                    value={form.description}
                    onChange={handleChange}
                    placeholder="Prompt Description"
                />

                <label>

                    System Prompt

                </label>

                <textarea
                    name="system_prompt"
                    rows="8"
                    value={form.system_prompt}
                    onChange={handleChange}
                    placeholder="Write the system prompt..."
                />

                <div className="editor-buttons">

                    <button
                        type="submit"
                        className="save-btn"
                    >

                        Save Prompt

                    </button>

                    <button
                        type="button"
                        className="cancel-btn"
                        onClick={onCancel}
                    >

                        Cancel

                    </button>

                </div>

            </form>

        </div>

    );

};

export default PromptEditor;