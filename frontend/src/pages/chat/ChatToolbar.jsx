import React from "react";

import exportConversationPDF from "./export/ExportPDF";
import exportConversationMarkdown from "./export/ExportMarkdown";
import shareConversation from "./share/ShareConversation";


const ChatToolbar = ({
    provider,
    setProvider,
    messages,
    ragMode,
    setRagMode
}) => {


    return (

        <div className="chat-toolbar">


            <div className="toolbar-left">


                <label>
                    LLM
                </label>


                <select

                    value={provider}

                    onChange={(e)=>
                        setProvider(e.target.value)
                    }

                >

                    <option value="groq">
                        Groq
                    </option>


                    <option value="openai">
                        OpenAI
                    </option>


                    <option value="ollama">
                        Ollama
                    </option>


                </select>



                {/* RAG Toggle */}

                <button
                    onClick={() => {
                        console.log("RAG button clicked");
                        setRagMode(!ragMode);
                    }}
                    style={{
                        backgroundColor: ragMode ? "green" : "gray",
                        color: "white",
                        padding: "10px",
                        borderRadius: "5px"
                    }}
                >
                    📚 Knowledge Mode
                </button>


            </div>




            <div className="toolbar-right">


                <button

                    onClick={() =>
                        exportConversationPDF(messages)
                    }

                >

                    📄 Export PDF

                </button>



                <button

                    onClick={() =>
                        exportConversationMarkdown(messages)
                    }

                >

                    📝 Export Markdown

                </button>




                <button

                    onClick={() =>
                        shareConversation(messages)
                    }

                >

                    🔗 Share

                </button>



            </div>


        </div>

    );

};


export default ChatToolbar;