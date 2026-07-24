import { saveAs } from "file-saver";

const exportConversationMarkdown = (messages) => {

    let markdown = "# Enterprise AI Chat\n\n";

    messages.forEach((message) => {

        if (message.role === "user") {

            markdown += `## User\n\n${message.content}\n\n`;

        } else {

            markdown += `## Assistant\n\n${message.content}\n\n`;

        }

    });

    const blob = new Blob(

        [markdown],

        {
            type: "text/markdown;charset=utf-8"
        }

    );

    saveAs(
        blob,
        "conversation.md"
    );

};

export default exportConversationMarkdown;