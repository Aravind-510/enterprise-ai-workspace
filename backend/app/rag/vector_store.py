"""
Vector Store
Sprint 3 - Task 5

Persistent ChromaDB Storage
"""

from pathlib import Path
from typing import Dict, List, Optional
import uuid

import chromadb
from chromadb.config import Settings


# ==========================================================
# Persistent Database Location
# ==========================================================

BASE_DIR = Path(__file__).resolve().parents[3]

CHROMA_PATH = BASE_DIR / "storage" / "chroma_db"

CHROMA_PATH.mkdir(
    parents=True,
    exist_ok=True
)


# ==========================================================
# Available Collections
# ==========================================================


COLLECTIONS = [
    "human_resources",
    "information_technology",
    "finance",
    "legal"
]
# ==========================================================
# Vector Store
# ==========================================================

class VectorStore:

    def __init__(self):

        self.client = chromadb.PersistentClient(
            path=str(CHROMA_PATH),
            settings=Settings(
                anonymized_telemetry=False
            )
        )

        self.collections = {}

        self._load_collections()


    # ======================================================
    # Load Collections
    # ======================================================

    def _load_collections(self):
        for name in COLLECTIONS:
            self.collections[name] = self.client.get_or_create_collection(
            name=name
        )

    # Backward compatibility alias
        self.collections["General"] = self.collections["human_resources"]

    # ======================================================
    # Get Collection
    # ======================================================

    def get_collection(self, name: str = "human_resources"):

    # Backward compatibility
        if name == "General":
            name = "human_resources"
            if name not in self.collections:
                raise ValueError(f"Collection '{name}' not found.")
            return self.collections[name]

    # ======================================================
    # Add Document
    # ======================================================

    def add_document(

        self,

        collection_name: str,

        chunks: List[str],

        embeddings,

        metadata: Dict

    ):

        collection = self.get_collection(
            collection_name
        )

        ids = []

        metadatas = []

        documents = []

        vectors = []

        for index, chunk in enumerate(chunks):

            ids.append(
                str(uuid.uuid4())
            )

            meta = metadata.copy()

            meta["chunk_number"] = index + 1

            metadatas.append(meta)

            documents.append(chunk)

            vectors.append(
                embeddings[index].tolist()
            )

        collection.add(

            ids=ids,

            embeddings=vectors,

            documents=documents,

            metadatas=metadatas

        )

        return {

            "collection": collection_name,

            "chunks_added": len(chunks),

            "status": "success"

        }


    # ======================================================
    # List Collections
    # ======================================================

    def list_collections(self):

        return list(
            self.collections.keys()
        )


    # ======================================================
    # Collection Count
    # ======================================================

    def collection_count(
        self,
        collection_name: str
    ):

        collection = self.get_collection(
            collection_name
        )

        return collection.count()


    # ======================================================
    # Show Database Information
    # ======================================================

    def database_info(self):

        info = {}

        for collection in self.collections:

            info[collection] = self.collection_count(
                collection
            )

        return info
    
        # ======================================================
    # Search Documents
    # ======================================================

    def search(
        self,
        collection_name: str,
        query_embedding,
        top_k: int = 5,
        metadata_filter: Optional[Dict] = None
    ):

        collection = self.get_collection(collection_name)

        if metadata_filter:

            results = collection.query(
                query_embeddings=[query_embedding.tolist()],
                n_results=top_k,
                where=metadata_filter
            )

        else:

            results = collection.query(
                query_embeddings=[query_embedding.tolist()],
                n_results=top_k
            )

        return results

    # ======================================================
    # Delete Document
    # ======================================================

    def delete_document(
        self,
        collection_name: str,
        ids: List[str]
    ):

        collection = self.get_collection(collection_name)

        collection.delete(
            ids=ids
        )

        return {

            "status": "success",

            "deleted": len(ids)

        }

    # ======================================================
    # Update Document
    # ======================================================

    def update_document(

        self,

        collection_name: str,

        document_id: str,

        embedding,

        document: str,

        metadata: Dict

    ):

        collection = self.get_collection(
            collection_name
        )

        collection.update(

            ids=[document_id],

            embeddings=[embedding.tolist()],

            documents=[document],

            metadatas=[metadata]

        )

        return {

            "status": "updated",

            "document_id": document_id

        }

    # ======================================================
    # Get Collection Statistics
    # ======================================================

    def collection_statistics(
        self,
        collection_name: str
    ):

        collection = self.get_collection(collection_name)

        return {

            "collection": collection_name,

            "total_vectors": collection.count()

        }

    # ======================================================
    # Reset Collection
    # ======================================================

    def reset_collection(
        self,
        collection_name: str
    ):

        self.client.delete_collection(collection_name)

        self.collections[
            collection_name
        ] = self.client.get_or_create_collection(
            collection_name
        )

        return {

            "status": "reset",

            "collection": collection_name

        }


# ==========================================================
# Standalone Test
# ==========================================================

if __name__ == "__main__":

    print("=" * 60)
    print("VECTOR STORE TEST")
    print("=" * 60)

    store = VectorStore()

    print()

    print("Collections")

    print("-" * 60)

    for collection in store.list_collections():

        print(collection)

    print()

    print("Database Information")

    print("-" * 60)

    info = store.database_info()

    for key, value in info.items():

        print(f"{key}: {value}")

    print()

    print("=" * 60)
    print("Vector Store Ready")
    print("=" * 60)