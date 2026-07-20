from typing import Dict, List
from uuid import uuid4

# Temporary in-memory storage
# Later replace with PostgreSQL
conversations: Dict[str, dict] = {}


class ConversationService:

    # ==========================================
    # Create Conversation
    # ==========================================
    @staticmethod
    def create_conversation(user_id: str, title: str):

        conversation_id = str(uuid4())

        conversations[conversation_id] = {
            "conversation_id": conversation_id,
            "user_id": user_id,
            "title": title,
            "archived": False,
            "messages": []
        }

        return conversations[conversation_id]

    # ==========================================
    # Rename Conversation
    # ==========================================
    @staticmethod
    def rename_conversation(conversation_id: str, title: str):

        if conversation_id not in conversations:
            return None

        conversations[conversation_id]["title"] = title

        return conversations[conversation_id]

    # ==========================================
    # Delete Conversation
    # ==========================================
    @staticmethod
    def delete_conversation(conversation_id: str):

        if conversation_id not in conversations:
            return False

        del conversations[conversation_id]

        return True

    # ==========================================
    # Archive Conversation
    # ==========================================
    @staticmethod
    def archive_conversation(conversation_id: str):

        if conversation_id not in conversations:
            return None

        conversations[conversation_id]["archived"] = True

        return conversations[conversation_id]

    # ==========================================
    # Restore Conversation
    # ==========================================
    @staticmethod
    def restore_conversation(conversation_id: str):

        if conversation_id not in conversations:
            return None

        conversations[conversation_id]["archived"] = False

        return conversations[conversation_id]

    # ==========================================
    # Search Conversations
    # ==========================================
    @staticmethod
    def search_conversations(user_id: str, keyword: str):

        result = []

        for conversation in conversations.values():

            if (
                conversation["user_id"] == user_id
                and keyword.lower() in conversation["title"].lower()
                and not conversation["archived"]
            ):
                result.append(conversation)

        return result

    # ==========================================
    # Get Conversations
    # Supports:
    # Pagination
    # Sorting
    # User Isolation
    # ==========================================
    @staticmethod
    def get_conversations(
        user_id: str,
        page: int = 1,
        size: int = 10,
        sort_by: str = "title",
        ascending: bool = True
    ):

        # User Isolation
        user_conversations = [
            conversation
            for conversation in conversations.values()
            if conversation["user_id"] == user_id
            and not conversation["archived"]
        ]

        # Sorting
        user_conversations = sorted(
            user_conversations,
            key=lambda x: x.get(sort_by, ""),
            reverse=not ascending
        )

        # Pagination
        start = (page - 1) * size
        end = start + size

        return {
            "page": page,
            "size": size,
            "total": len(user_conversations),
            "data": user_conversations[start:end]
        }

    # ==========================================
    # Get Conversation By ID
    # ==========================================
    @staticmethod
    def get_conversation(conversation_id: str):

        return conversations.get(conversation_id)

    # ==========================================
    # Add Message
    # ==========================================
    @staticmethod
    def add_message(
        conversation_id: str,
        role: str,
        content: str
    ):

        if conversation_id not in conversations:
            return None

        conversations[conversation_id]["messages"].append(
            {
                "role": role,
                "content": content
            }
        )

        return conversations[conversation_id]