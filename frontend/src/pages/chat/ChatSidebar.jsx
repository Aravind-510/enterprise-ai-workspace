import React, { useMemo, useState } from "react";
import ConversationCard from "./ConversationCard";

const ChatSidebar = ({
    conversations,
    onPin
}) => {

    const [search, setSearch] = useState("");

    const [tagFilter, setTagFilter] = useState("All");

    const tags = useMemo(() => {

        const uniqueTags = new Set();

        conversations.forEach((conversation) => {

            conversation.tags?.forEach((tag) => {

                uniqueTags.add(tag);

            });

        });

        return ["All", ...uniqueTags];

    }, [conversations]);

    const filteredConversations = [...conversations]

        .filter((conversation) => {

            const matchesSearch =
                conversation.title
                    .toLowerCase()
                    .includes(search.toLowerCase());

            const matchesTag =
                tagFilter === "All" ||
                conversation.tags?.includes(tagFilter);

            return matchesSearch && matchesTag;

        })

        .sort((a, b) => Number(b.pinned) - Number(a.pinned));

    return (

        <div className="chat-sidebar">

            <h2 className="sidebar-title">
                Conversations
            </h2>

            <input
                className="search-box"
                type="text"
                placeholder="Search..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />

            <select
                value={tagFilter}
                onChange={(e) => setTagFilter(e.target.value)}
                style={{
                    marginBottom: "15px",
                    padding: "10px",
                    borderRadius: "6px"
                }}
            >

                {
                    tags.map((tag) => (

                        <option
                            key={tag}
                            value={tag}
                        >
                            {tag}
                        </option>

                    ))
                }

            </select>

            <div className="conversation-list">

                {
                    filteredConversations.length === 0 ? (

                        <p className="empty-text">
                            No conversations found.
                        </p>

                    ) : (

                        filteredConversations.map((conversation) => (

                            <ConversationCard
                                key={conversation.id}
                                conversation={conversation}
                                onPin={onPin}
                            />

                        ))

                    )
                }

            </div>

        </div>

    );

};

export default ChatSidebar;