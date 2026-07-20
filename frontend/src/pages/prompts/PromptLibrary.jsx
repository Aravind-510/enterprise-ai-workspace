import React, { useEffect, useState } from "react";

import "./prompt.css";

import PromptCard from "./PromptCard";
import PromptEditor from "./PromptEditor";
import PromptCategories from "./PromptCategories";

import {
    getPrompts,
    createPrompt,
    updatePrompt,
    deletePrompt,
} from "../../services/promptService";

const PromptLibrary = () => {

    const [prompts, setPrompts] = useState([]);

    const [selectedCategory, setSelectedCategory] = useState("All");

    const [search, setSearch] = useState("");

    const [showEditor, setShowEditor] = useState(false);

    const [editingPrompt, setEditingPrompt] = useState(null);

    useEffect(() => {
        loadPrompts();
    }, []);

    const loadPrompts = async () => {

        try {

            const data = await getPrompts();

            setPrompts(data);

        } catch (error) {

            console.log(error);

        }

    };

    const handleSave = async (prompt) => {

        try {

            if (editingPrompt) {

                await updatePrompt(
                    editingPrompt.id,
                    prompt
                );

            } else {

                await createPrompt(prompt);

            }

            loadPrompts();

            setShowEditor(false);

            setEditingPrompt(null);

        } catch (error) {

            console.log(error);

        }

    };

    const handleDelete = async (id) => {

        if (!window.confirm("Delete this prompt?")) return;

        await deletePrompt(id);

        loadPrompts();

    };

    const filteredPrompts = prompts.filter((prompt) => {

        const categoryMatch =
            selectedCategory === "All" ||
            prompt.category === selectedCategory;

        const searchMatch =
            prompt.name
                .toLowerCase()
                .includes(search.toLowerCase());

        return categoryMatch && searchMatch;

    });

    return (

        <div className="prompt-library">

            <h1>Prompt Library</h1>

            <PromptCategories

                selectedCategory={selectedCategory}

                setSelectedCategory={setSelectedCategory}

            />

            <div className="toolbar">

                <input

                    type="text"

                    placeholder="Search Prompt..."

                    value={search}

                    onChange={(e) =>
                        setSearch(e.target.value)
                    }

                />

                <button

                    onClick={() => {

                        setEditingPrompt(null);

                        setShowEditor(true);

                    }}

                >

                    + New Prompt

                </button>

            </div>

            {showEditor && (

                <PromptEditor

                    prompt={editingPrompt}

                    onSave={handleSave}

                    onCancel={() => {

                        setShowEditor(false);

                        setEditingPrompt(null);

                    }}

                />

            )}

            <div className="prompt-grid">

                {filteredPrompts.map((prompt) => (

                    <PromptCard

                        key={prompt.id}

                        prompt={prompt}

                        onEdit={() => {

                            setEditingPrompt(prompt);

                            setShowEditor(true);

                        }}

                        onDelete={() =>
                            handleDelete(prompt.id)
                        }

                    />

                ))}

            </div>

        </div>

    );

};

export default PromptLibrary;