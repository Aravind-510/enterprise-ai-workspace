const shareConversation = async (messages) => {

    const shareId = Date.now().toString();

    localStorage.setItem(

        `share-${shareId}`,

        JSON.stringify(messages)

    );

    const shareUrl =
        `${window.location.origin}/shared/${shareId}`;

    await navigator.clipboard.writeText(
        shareUrl
    );

    alert(
        "Share link copied to clipboard!"
    );

};

export default shareConversation;