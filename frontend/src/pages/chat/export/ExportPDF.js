import jsPDF from "jspdf";

const exportConversationPDF = (messages) => {

    const pdf = new jsPDF();

    pdf.setFontSize(18);

    pdf.text("Enterprise AI Chat", 20, 20);

    pdf.setFontSize(12);

    let y = 35;

    messages.forEach((message) => {

        const role =
            message.role === "user"
                ? "User"
                : "Assistant";

        const lines = pdf.splitTextToSize(
            `${role}: ${message.content}`,
            170
        );

        pdf.text(lines, 20, y);

        y += lines.length * 8 + 6;

        if (y > 270) {

            pdf.addPage();

            y = 20;

        }

    });

    pdf.save("conversation.pdf");

};

export default exportConversationPDF;