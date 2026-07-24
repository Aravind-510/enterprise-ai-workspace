import React, { useState } from "react";

import API from "../../api/api";

import { askRAG } from "../../api/ragApi";

import ChatToolbar from "./ChatToolbar";
import ChatSidebar from "./ChatSidebar";
import ChatMessages from "./ChatMessages";
import ChatInput from "./ChatInput";
import CitationPanel from "../../components/CitationPanel";

import SourceCard from "../../components/SourceCard";


const ChatPage = () => {


    const [ragMode, setRagMode] = useState(false);

    const [sources, setSources] = useState([]);
    const [confidence,setConfidence] = useState(null);  

    const [provider, setProvider] = useState("groq");


    const [messages, setMessages] = useState([]);


    const [conversations, setConversations] = useState([

        {
            id:"chat001",
            title:"Enterprise AI",
            pinned:false,
            tags:["AI","Work"]
        },

        {
            id:"chat002",
            title:"HR Assistant",
            pinned:false,
            tags:["HR"]
        },

        {
            id:"chat003",
            title:"Marketing Plan",
            pinned:true,
            tags:["Marketing"]
        }

    ]);


    const [editingMessage,setEditingMessage] = useState(null);



    // ==========================
    // Normal AI Chat
    // ==========================

    const sendMessage = async(message)=>{


        if(ragMode){

            return sendRAGMessage(message);

        }


        try{


            const response = await API.post("/chat",{

                provider,

                conversation_id:"chat001",

                message

            });


            setMessages(prev=>[

                ...prev,

                {
                    role:"user",
                    content:message
                },

                {
                    role:"assistant",
                    content:response.data.response
                }

            ]);


        }
        catch(error){

            console.error(error);

        }


    };



    // ==========================
    // RAG Chat
    // ==========================

    const sendRAGMessage = async(message)=>{


        try{


            const result = await askRAG(

                message,

                "General",

                5

            );


            setMessages(prev=>[

                ...prev,

                {
                    role:"user",
                    content:message
                },

                {
                    role:"assistant",
                    content:result.answer
                }

            ]);


            setSources(result.sources || []);
            setConfidence(result.confidence || null);


        }

        catch(error){

            console.error(error);

        }

    };



    const handleEdit=(message)=>{

        setEditingMessage(message);

    };



    const regenerateResponse=async()=>{


        const lastUserMessage=[...messages]
        .reverse()
        .find(
            msg=>msg.role==="user"
        );


        if(!lastUserMessage)
            return;



        sendMessage(lastUserMessage.content);


    };



    const togglePin=(id)=>{


        setConversations(prev=>

            prev.map(chat=>

                chat.id===id

                ?

                {
                    ...chat,
                    pinned:!chat.pinned
                }

                :

                chat

            )

        );


    };



return(

<div className="chat-page">


<ChatSidebar

    conversations={conversations}

    onTogglePin={togglePin}

/>



<div className="chat-main">



<ChatToolbar

    provider={provider}

    setProvider={setProvider}

    messages={messages}


    ragMode={ragMode}

    setRagMode={setRagMode}

/>



<ChatMessages

    messages={messages}

    onEdit={handleEdit}

    onRegenerate={regenerateResponse}

/>



{
    ragMode && (

        <>

        <CitationPanel

            sources={sources}

            confidence={confidence}

        />


        {
            sources.map((source,index)=>(

                <SourceCard

                    key={index}

                    source={source}

                />

            ))
        }

        </>

    )
}



</div>



<ChatInput

    onSend={sendMessage}

    editingMessage={editingMessage}

/>


</div>

);


};


export default ChatPage;